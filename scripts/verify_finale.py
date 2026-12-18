"""Verify the final sky, skip, pause menu, and saved game reset in an isolated browser."""
import argparse
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url',default='dist/sky-city.html')
parser.add_argument('--output',type=Path,default=Path('.qa/ending'))
args=parser.parse_args()
if urlparse(args.url).scheme not in ('http','https','file'):
    args.url=Path(args.url).resolve(strict=True).as_uri()
args.output.mkdir(exist_ok=True,parents=True)


def run(browser,width,height,touch):
    errors=[]
    page=browser.new_page(viewport=dict(width=width,height=height),has_touch=touch,
                          offline=urlparse(args.url).scheme=='file')
    page.set_default_timeout(20000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
    # Simulate a saved game in a new, disposable profile only.
    page.add_init_script("""if (!localStorage.getItem('sky.journey.v1')) {
      localStorage.setItem('sky.journey.v1', JSON.stringify({index:11,wind:0}))
      for(const key of ['pinwheel','owl','carp','balloon','orrery','bugle','mine','camera','stew','wind'])
        localStorage.setItem('sky.secret.'+key,'1')
      localStorage.setItem('sky.musicVolume','24')
      localStorage.setItem('sky.quality','1')
    }""")
    click=page.tap if touch else page.click
    def shot(label):
        page.screenshot(path=str(args.output/f'{width}-{label}.jpg'),quality=95)
        print(width,label,flush=True)
        assert not errors,errors

    page.goto(args.url,wait_until='networkidle',timeout=60000)
    click('#storyStart')
    page.locator('#taskCard[data-step="11"]').wait_for()
    click('#action')
    page.locator('#taskCard[data-step="12"]').wait_for()
    page.locator('#action').filter(has_text='乘风前往南岸栈桥').wait_for()
    if touch:
        click('#action')
    else:
        page.keyboard.press('e')
    page.locator('#action').filter(has_text='让滑翔机起飞').wait_for()
    page.wait_for_timeout(800)
    caption=page.locator('#memory').bounding_box()
    assert abs(caption['x']+caption['width']/2-width/2)<1
    assert caption['y']+caption['height']/2<height/2
    assert caption['y']+caption['height']<page.locator('#action').bounding_box()['y']
    shot('glider')
    assert page.inner_text('#secretCount')=='10/10'
    click('#action')
    page.locator('#time3[aria-pressed=true]').wait_for(state='attached')
    page.locator('#interface.launching').wait_for()
    shot('launch')
    page.wait_for_timeout(1850)
    shot('climb')
    page.wait_for_function("document.querySelector('#finaleText').style.opacity==='1'")
    shot('aurora')
    if touch:
        click('#leaveFinale')
    page.locator('#finale').wait_for(state='hidden')
    page.locator('#taskCard[data-step="13"]').wait_for()
    assert page.get_attribute('#time3','aria-pressed')=='true'
    if not touch:
        page.keyboard.press('1')
        page.locator('#time0[aria-pressed=true]').wait_for()
        page.keyboard.press('4')
        page.locator('#time3[aria-pressed=true]').wait_for()
        page.keyboard.press('Escape')
    else:
        click('#options2')
    page.locator('#panel[open]').wait_for()
    shot('pause')
    click('#restart')
    page.locator('#restartDialog[open]').wait_for()
    shot('confirm')
    if touch:
        click('#cancelReset')
    else:
        page.keyboard.press('Escape')
    page.locator('#restartDialog').wait_for(state='hidden')
    assert page.is_visible('#panel') and page.inner_text('#secretCount')=='10/10'
    assert page.evaluate("JSON.parse(localStorage.getItem('sky.journey.v1')).index") == 13
    click('#restart')
    click('#confirmReset')
    page.locator('#taskCard[data-step="0"][data-tracked=true]').wait_for()
    assert page.get_attribute('#time1','aria-pressed')=='true'
    assert page.inner_text('#secretCount')=='0/10'
    shot('reset')
    page.reload(wait_until='networkidle',timeout=60000)
    click('#storyStart')
    page.locator('#taskCard[data-step="0"][data-wind="0"]').wait_for()
    assert page.inner_text('#secretCount')=='0/10'
    assert page.evaluate("Object.keys(localStorage).filter(key=>key.startsWith('sky.secret.')).length") == 0
    assert page.locator('#musicVolume').input_value()=='24'
    assert page.get_attribute('#level1','aria-pressed')=='true'
    click('#collection')
    assert not page.locator('#pageNotes [data-egg],#pins [data-egg]').count()
    assert not errors,errors
    page.close()


with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='msedge',args=['--ignore-gpu-blocklist','--enable-gpu','--use-angle=d3d11'])
    try:
        for case in [(1280,720,False),(390,844,True)]:
            run(browser,*case)
    finally:
        browser.close()
print('Passed finale, skip, cancellation, new game, empty collection and persistence.')
