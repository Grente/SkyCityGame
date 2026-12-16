"""End-to-end checks for the running Vite development server. Requires Python Playwright."""
import argparse
import json
from pathlib import Path
from statistics import median
from playwright.sync_api import sync_playwright

cli=argparse.ArgumentParser()
cli.add_argument('--url',default='http://localhost:5173/')
cli.add_argument('--channel',default='msedge')
cli.add_argument('--output',default='.qa/check')
args=cli.parse_args()
out=Path(args.output)
out.mkdir(exist_ok=True,parents=True)
errors=[]
samples={}
def run(p):
    browser=p.chromium.launch(channel=args.channel, args=['--ignore-gpu-blocklist','--enable-gpu','--use-angle=d3d11'])
    page=browser.new_page(viewport={'width':1280,'height':720},accept_downloads=True)
    page.set_default_timeout(45000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
    page.add_init_script("""{
      const connect = AudioNode.prototype.connect
      AudioNode.prototype.connect = function(dest,...args){
        if(dest instanceof AudioDestinationNode) {
          window.meter=this.context.createAnalyser()
          connect.call(this,window.meter)
        }
        return connect.call(this,dest,...args)
      }
    }""")
    page.goto(args.url,wait_until='networkidle')
    page.wait_for_function('window.skyStats?.frames>7')
    print(page.evaluate("""()=>{const gl=document.querySelector('canvas').getContext('webgl2');return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}"""),browser.version,flush=True)
    key=page.keyboard.press
    wait=page.wait_for_timeout
    def shot(label):
        page.mouse.move(1,1)
        wait(280)
        page.screenshot(path=str(out/(label+'.jpg')),quality=95)
        print(label,page.evaluate('window.skyStats.location'),flush=True)
    def sample(label):
        wait(1100)
        values=page.evaluate("""()=>new Promise(resolve=>{
          let p=performance.now(),frames=[],id=skyStats.frames;
          function update(t){
            if(id!==skyStats.frames){
              id=skyStats.frames
              frames.push([t-p,skyStats.calls,skyStats.triangles])
              p=t
            }
            if(frames.length<101)requestAnimationFrame(update)
            else resolve(frames.slice(1))
          }
          requestAnimationFrame(update)
        })""")
        ms,calls,triangles=zip(*values)
        samples[label]=dict(fps=round(100000/sum(ms),1),medianMs=round(median(ms),1),p95ms=round(sorted(ms)[94],1),draws=median(calls),triangles=median(triangles))
        print(label,samples[label],flush=True)
    shot('title')
    sample('opening')
    page.click('#options')
    page.click('#level0')
    page.click('#done')
    page.click('#enter')
    wait(1000)
    assert page.evaluate("meter.context.state")=='running'
    assert page.evaluate("()=>{const b=new Float32Array(meter.fftSize);meter.getFloatTimeDomainData(b);return b.some(v=>Math.abs(v)>1e-6)}")
    sample('low')
    for i in (2,1):
        key('Escape')
        page.click('#level'+str(i))
        page.click('#done')
        sample('high' if i==2 else 'medium')
    key('h')
    shot('garden')
    key('c')
    shot('garden-far')
    key('c')
    key('h')
    key('Space')
    page.wait_for_function('skyStats.location.y>5')
    page.wait_for_function('skyStats.location.y<4.2')
    key('f')
    page.keyboard.down('Space')
    page.wait_for_function('skyStats.location.y>37')
    page.keyboard.up('Space')
    page.keyboard.down('w')
    page.wait_for_function('skyStats.location.z<162')
    page.keyboard.up('w')
    key('h')
    # Keep the historical filename even though no wings or player should be visible.
    shot('wings')
    key('c')
    shot('flight-far')
    key('c')
    key('h')
    print('Captured both camera distances on foot and in flight.',flush=True)
    key('f')
    page.wait_for_function('skyStats.location.y<4.3')
    key('Escape')
    page.click('#respawn')
    key('c')
    page.keyboard.down('Shift')
    page.keyboard.down('w')
    page.wait_for_function('skyStats.location.z<147.5')
    key('e')
    assert '拱影' in page.inner_text('#notice')
    page.wait_for_function('skyStats.location.z<81')
    page.keyboard.up('w')
    key('h')
    shot('bridge')
    key('h')
    page.keyboard.down('w')
    page.wait_for_function('skyStats.location.z<25')
    page.keyboard.up('w')
    page.wait_for_function("document.querySelector('#action').textContent.length>0")
    key('e')
    assert '守望者' in page.inner_text('#notice')
    page.keyboard.down('w')
    page.wait_for_function('skyStats.location.z<-10')
    page.keyboard.up('w')
    key('h')
    shot('palace')
    key('h')
    page.keyboard.down('w')
    page.wait_for_function("skyStats.location.z < -25.5 && document.querySelector('#action').textContent.includes('风之心')")
    page.keyboard.up('w')
    page.keyboard.up('Shift')
    key('e')
    assert '穹顶' in page.inner_text('#notice')
    # Leave room for the obelisks around the central dais, then cross the rear doorway.
    def walk(button,until):
        page.keyboard.down(button)
        page.wait_for_function('skyStats.location.'+until,timeout=11000)
        page.keyboard.up(button)
        wait(330)
    walk('s','z>-22')
    walk('d','x>6.6')
    walk('w','z<-37')
    walk('a','x<.35')
    walk('w','z<-74')
    key('e')
    assert '树根' in page.inner_text('#notice')
    key('h')
    shot('tree')
    key('h')
    key('p')
    key('h')
    for i in range(8):
        if i: key('ArrowRight')
        wait(540)
        shot('film'+str(i+1))
    key('Space')
    with page.expect_download() as download:
        key('k')
    assert download.value.path().stat().st_size>30000
    key('h')
    key('Escape')
    key('Escape')
    page.click('#respawn')
    key('f')
    page.keyboard.down('Shift')
    walk('Space','y>42')
    walk('s','z>369')
    walk('q','y<-231')
    page.keyboard.up('Shift')
    key('h')
    shot('beneath')
    key('h')
    key('Escape')
    page.click('#home')
    for i in (1,3,4):
        key(str(i))
        wait(2850)
        shot('weather'+str(i))
    page.set_viewport_size({'width':390,'height':844})
    key('2')
    wait(2600)
    shot('mobile')
    browser.close()
    (out/'metrics.json').write_text(json.dumps({'benchmarks':samples,'errors':errors},indent=2),encoding='utf-8')
    assert not errors,errors
    print('Checks passed')
with sync_playwright() as pw:
    run(pw)
