"""Measure the game mix inside an isolated Edge page, including offline builds."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


# Silent analysis branches only. No extra routes to the speakers or recording
# devices. Short panned tones bypass the soundtrack's volume and ducking nodes.
PROBE = """{
  const edges = new WeakMap(), loops = new Set()
  const connect = AudioNode.prototype.connect, start = AudioBufferSourceNode.prototype.start
  const samples = new Float32Array(4096)
  let master, output, music, tones
  function meter(node=null) {
    const tap = master.context.createAnalyser()
    tap.fftSize = samples.length
    if (node) connect.call(node, tap)
    return tap
  }
  function rms(tap) {
    if (!tap) return 0
    tap.getFloatTimeDomainData(samples)
    let energy = 0
    for (const v of samples) energy += v*v
    return Math.sqrt(energy / samples.length)
  }
  AudioNode.prototype.connect = function(dest, ...args) {
    const result = connect.call(this, dest, ...args)
    edges.set(this, dest)
    if (dest instanceof AudioDestinationNode) {
      master = this
      output = meter(this)
    }
    if (tones && dest === master && this instanceof StereoPannerNode) connect.call(this, tones)
    return result
  }
  AudioBufferSourceNode.prototype.start = function(...args) {
    if (this.loop && this.buffer?.duration > 30) {
      loops.add(this)
      this.addEventListener('ended', () => loops.delete(this), {once:true})
    }
    return start.apply(this, args)
  }
  window.armTones = () => { tones = meter() }
  window.mix = () => {
    const [source] = loops, level = edges.get(source), duck = edges.get(level)
    if (!duck || !output || edges.get(duck) !== master) return null
    if (!music) music = meter(duck)
    return {loops:loops.size, duration:source.buffer.duration, level:level.gain.value,
            duck:duck.gain.value, master:master.gain.value, music:rms(music),
            output:rms(output), tones:rms(tones)}
  }
}"""


def verify(browser, args):
    page = browser.new_page(viewport=dict(width=1280, height=720),
                            offline=urlparse(args.url).scheme == 'file')
    page.set_default_timeout(20000)
    page.add_init_script(PROBE)
    errors, readings = [], {}
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    args.output.mkdir(exist_ok=True, parents=True)

    def measure(label, condition):
        expression = '() => {const m=mix(); return m && (' + condition + ') && m}'
        sample = page.wait_for_function(expression, polling=25).json_value()
        readings[label] = sample
        assert sample['loops'] == 1, sample
        assert not errors, errors
        print(label, sample, flush=True)
        return sample

    passed = False
    try:
        page.goto(args.url, wait_until='networkidle', timeout=60000)
        page.click('#storyStart')
        slider = page.locator('#musicVolume')
        master = page.locator('#volume').input_value()
        assert slider.input_value() == '20'
        first = measure('playing', 'm.music > 1e-5 && m.output > 1e-5 && m.duck > 0.95')

        page.click('#minimap')
        page.evaluate('armTones()')
        page.click('#toObjective')
        popped = measure('teleport', 'm.duck < 0.8 && m.tones > 0.005')
        assert abs(first['master'] - popped['master']) < 0.001
        measure('restored', 'm.duck > 0.97 && m.music > 1e-5')
        page.keyboard.press('m')
        measure('muted', 'm.master < 1e-5 && m.output < 1e-6')
        page.click('#sound')
        measure('unmuted', 'm.master > 0.1 && m.output > 1e-5 && m.music > 1e-5')

        page.click('#options2')
        page.screenshot(path=str(args.output / 'settings.jpg'), quality=93)
        slider.press('Home')
        assert slider.input_value() == '0' and page.locator('#volume').input_value() == master
        page.click('#done')
        measure('ambience-only', 'm.level < 1e-6 && m.music < 1e-7 && m.output > 1e-5')
        page.evaluate('armTones()')
        page.click('#action')
        measure('interaction', 'm.tones > 0.005 && m.music < 1e-7 && m.output > 1e-3')
        page.locator('#taskCard[data-step="1"]').wait_for()

        page.click('#options2')
        slider.evaluate("""el => {
          el.value = '31'
          el.dispatchEvent(new Event('input', {bubbles:true}))
        }""")
        assert page.evaluate("localStorage.getItem('sky.musicVolume')") == '31'
        page.click('#home')
        page.click('#storyStart')
        again = measure('re-entry', 'm.music > 1e-5 && m.duck > 0.97')
        assert again['level'] > first['level'], again

        page.reload(wait_until='networkidle', timeout=60000)
        page.click('#enter')
        assert slider.input_value() == '31' and page.locator('#volume').input_value() == master
        measure('reloaded', f"m.music > 1e-5 && Math.abs(m.level - {again['level']}) < 1e-4")
        passed = True
        print('Passed music, ducking, mute, independent volume, re-entry and reload.')
    finally:
        report = dict(browser=browser.version, readings=readings, errors=errors, passed=passed)
        (args.output / 'music-report.json').write_text(json.dumps(report, indent=2), encoding='utf8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://localhost:5173/')
    parser.add_argument('--channel', default='msedge')
    parser.add_argument('--output', type=Path, default=Path('.qa/music'))
    options = parser.parse_args()
    if urlparse(options.url).scheme not in ('file', 'http', 'https'):
        options.url = Path(options.url).resolve(strict=True).as_uri()
    with sync_playwright() as pw:
        client = pw.chromium.launch(channel=options.channel, args=[
            '--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11'])
        try:
            verify(client, options)
        finally:
            client.close()
