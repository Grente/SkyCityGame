"""Verify that opening and quest captions are silent, with music and effects live."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

from verify_music import PROBE as MIX_PROBE


# Count decoded recordings separately from the synthesized wind and footsteps
# (which also use AudioBufferSourceNode). Retain the counts across all cues.
PROBE = MIX_PROBE + """
{
  localStorage.setItem('sky.voiceVolume','100')
  const counts = window.sourceCounts = {decoded:0,media:0,speech:0}
  const decode = BaseAudioContext.prototype.decodeAudioData
  BaseAudioContext.prototype.decodeAudioData = function(...args) {
    counts.decoded++
    return decode.apply(this, args)
  }
  const play = HTMLMediaElement.prototype.play
  HTMLMediaElement.prototype.play = function(...args) {
    counts.media++
    return play.apply(this, args)
  }
  if (window.speechSynthesis) {
    const speak = speechSynthesis.speak
    speechSynthesis.speak = function(...args) {
      counts.speech++
      return speak.apply(this, args)
    }
  }
}"""


def verify(browser, args):
    page = browser.new_page(viewport=dict(width=1280, height=720),
                            offline=urlparse(args.url).scheme == 'file')
    page.set_default_timeout(20000)
    page.add_init_script(PROBE)
    report = dict(browser=browser.version, readings={}, captions=[], errors=[], passed=False)
    page.on('pageerror', lambda e: report['errors'].append(str(e)))
    page.on('console', lambda msg: report['errors'].append(msg.text) if msg.type == 'error' else None)
    manifest = Path(__file__).resolve().parents[1] / 'src/audio/narration.json'
    captions = json.loads(manifest.read_text(encoding='utf8'))
    args.output.mkdir(exist_ok=True, parents=True)

    def check(name):
        line = page.locator('#memory span')
        line.wait_for()
        assert line.inner_text() == captions[name]['text'], line.inner_text()
        report['captions'].append(name)
        # Allow enough time for any delayed playback after the chime.
        page.wait_for_timeout(1000)
        sample = page.wait_for_function("""() => {
          const m = mix()
          return m?.output > 1e-5 && m.music > 1e-5 && {...m,...sourceCounts}
        }""", polling=25).json_value()
        report['readings'][name] = sample
        assert sample['loops'] == 1 and sample['decoded'] == 1, sample
        assert sample['media'] == sample['speech'] == 0, sample
        assert not report['errors'], report['errors']
        print(name, 'caption OK, instrumental loop only', flush=True)

    try:
        page.goto(args.url, wait_until='networkidle', timeout=60000)
        assert not page.locator('#voiceVolume').count()
        page.click('#storyStart')
        check('opening')
        for name in ('gem', 'photo', 'ore'):
            page.click('#minimap')
            page.click('#toObjective')
            page.click('#action')
            check(name)
        assert '第一章完成' in page.inner_text('#memory strong')
        report['passed'] = True
        print('Passed opening, task and chapter captions without spoken audio.')
    finally:
        (args.output / 'narration-report.json').write_text(json.dumps(report, indent=2), encoding='utf8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://localhost:5173/')
    parser.add_argument('--channel', default='msedge')
    parser.add_argument('--output', type=Path, default=Path('.qa/narration'))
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
