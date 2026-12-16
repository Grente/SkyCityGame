"""Check the island atlas, journal, saved adventure and small touch layouts."""
import argparse
import json
from math import hypot
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


def parse_args():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--url', default='http://localhost:5173/',
                     help='Development URL, file:/// URL, or path to dist/sky-city.html')
    cli.add_argument('--output', type=Path, default=Path('.qa/atlas'))
    cli.add_argument('--channel', default='msedge')
    args = cli.parse_args()
    if urlparse(args.url).scheme not in ('file', 'http', 'https'):
        args.url = Path(args.url).resolve(strict=True).as_uri()
    return args


LANDINGS = [(0, 178), (0, 149), (0, 80), (1.7, 26.5), (-10, 24), (0, -23), (0, -71),
            (-115, 103), (123, 98), (0, 185.6)]


class Atlas:
    def __init__(self, browser, args, name, width, height, touch):
        self.out, self.name, self.touch = args.output, name, touch
        self.result = dict(screenshots=[], boxes={}, errors=[], passed=False)
        self.p = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch,
                                  offline=urlparse(args.url).scheme == 'file')
        self.p.set_default_timeout(15000)
        self.p.on('pageerror', lambda err: self.result['errors'].append(str(err)))
        self.p.on('console', lambda msg: self.result['errors'].append(msg.text)
                  if msg.type == 'error' else None)

    def title(self):
        self.p.locator('body[data-page="title"] #storyStart').wait_for()
        self.p.evaluate('() => document.fonts.ready.then(() => true)')

    def press(self, selector):
        if self.touch:
            self.p.tap(selector)
        else:
            self.p.click(selector)
            self.p.mouse.move(1, 1)

    def shot(self, label):
        self.p.wait_for_timeout(350)
        self.p.screenshot(path=str(self.out / f'{self.name}-{label}.jpg'), quality=94)
        self.result['screenshots'].append(label)
        print(self.name, label, flush=True)

    def inspect(self, label, selectors):
        # A button must fit in the viewport and receive an actual pointer at its centre.
        boxes = self.result['boxes'][label] = {}
        for selector in selectors.split():
            locator = self.p.locator(selector)
            locator.wait_for()
            box = boxes[selector] = locator.bounding_box()
            assert box and box['width'] > 0 and box['height'] > 0, selector
            for axis, side in [('x', 'width'), ('y', 'height')]:
                assert -1 <= box[axis] <= self.p.viewport_size[side] - box[side] + 1, (
                    f'{selector} outside viewport: {box}')
            blocker = locator.evaluate("""el => {
              if (!el.matches('button, #stick')) return ''
              const b = el.getBoundingClientRect()
              const h = document.elementFromPoint(b.x+b.width/2, b.y+b.height/2)
              return el.contains(h) ? '' : (h?.id || h?.tagName || 'outside')
            }""")
            assert not blocker, f'{selector} covered by {blocker}'

    def world(self, step=0, tracked=True):
        self.p.locator('dialog[open]').wait_for(state='hidden')
        self.p.locator(f'body[data-page="world"] #taskCard[data-step="{step}"]'
                       f'[data-tracked="{str(tracked).lower()}"]').wait_for()
        self.p.wait_for_function("() => document.querySelector('#tile').naturalWidth > 0")

    def sheet(self, number):
        self.p.locator(f'#atlas[open] #sheet{number}[aria-pressed="true"]').wait_for()
        self.p.wait_for_function("() => document.querySelector('#chartImage').naturalWidth > 0")

    def guide(self):
        self.press('#how')
        self.p.locator('#how[aria-expanded="true"]').wait_for()
        self.p.locator('#howPanel').wait_for()
        text = self.p.inner_text('#guideLines')
        assert ('摇杆' if self.touch else 'WASD') in text and '飞行' in text, text
        self.shot('help')
        self.inspect('help', '#howPanel #closeHow')
        self.press('#closeHow')
        self.p.locator('#how[aria-expanded="false"]').wait_for()
        if not self.touch:
            self.p.keyboard.press('Shift+/')
            self.p.locator('#howPanel').wait_for()
            self.p.keyboard.press('Escape')
            self.p.locator('#howPanel').wait_for(state='hidden')
            self.world()

    def phone(self):
        self.shot('title')
        self.inspect('title', '#storyStart #enter #recap #options')
        self.press('#storyStart')
        self.world()
        self.shot('world')
        self.inspect('world', '#minimap #taskCard #how #collection #photo #options2 '
                     '#sound #full #time0 #time3 #stick #switch #wings #up #down')
        self.guide()
        self.press('#taskCard')
        self.sheet(1)
        self.shot('journal')
        self.inspect('journal', '#atlas #closeAtlas #sheet0 #sheet1 #sheet2 #chapList')
        self.press('#sheet0')
        self.sheet(0)
        self.shot('map')
        self.inspect('map', '#islandChart #toObjective')
        self.press('#toObjective')
        self.world()
        self.p.locator('#action:not(:empty)').wait_for()
        self.shot('arrival')
        self.inspect('arrival', '#action #stick #switch #wings #up #down')
        self.press('#action')
        self.world(1)
        self.shot('reward')
        self.press('#photo')
        self.p.locator('body[data-page="film"] #film').wait_for()
        self.shot('photography')
        self.inspect('photography', '#back #shots #forward #freeze #snap #hide #exit')
        self.press('#exit')
        self.world(1)
        self.press('#collection')
        self.sheet(2)
        self.press('#pageNotes [data-clue="5"]')
        self.p.locator('#searchZone').wait_for()
        self.shot('clue')
        self.press('#searchZone')
        self.world(1)
        self.press('#minimap')
        x, z = self.location()
        assert hypot(x + 15, z - 185) < 1
        self.press('#closeAtlas')
        assert self.p.inner_text('#secretCount') == '0/10'

    def chart_click(self, x, z):
        chart = self.p.locator('#islandChart')
        chart.click(trial=True)
        box = chart.bounding_box()
        self.p.mouse.click(box['x'] + (265 + x) / 530 * box['width'],
                           box['y'] + (265 + z) / 530 * box['height'])

    def location(self):
        return self.p.locator('#onMap').evaluate(
            'el => [el.style.left,el.style.top].map(v => (parseFloat(v)-50)*5.3)')

    def tracking(self):
        self.press('#taskCard')
        self.sheet(1)
        for i in [1, 3, 0, 2]:
            self.press(f'#chapList [data-view="{i}"]')
            self.p.locator(f'#chapList [data-view="{i}"][aria-pressed="true"]').wait_for()
            assert self.p.locator('#pageNotes li').count() == (4 if i == 3 else 3)
            assert self.p.locator('#pageNotes li.now').count() == int(i == 0)
        self.shot('journal')
        self.press('#backToGoal')
        self.press('#toggleTrack')
        self.world(tracked=False)
        self.p.locator('#miniGoal').wait_for(state='hidden')
        assert not self.p.get_attribute('#smallRoute', 'd')
        self.shot('untracked')
        self.press('#taskCard')
        self.press('#toggleTrack')
        self.world()
        self.p.locator('#miniGoal').wait_for()
        self.p.wait_for_function("() => !!document.querySelector('#smallRoute').getAttribute('d')")

    def travel(self):
        self.press('#minimap')
        self.sheet(0)
        before = self.location()
        self.chart_click(-235, -220)
        self.p.locator('#mapFeedback').filter(has_text='无法落脚').wait_for()
        self.shot('off-island')
        assert self.location() == before
        self.press('#closeAtlas')
        self.world()
        self.press('#minimap')
        self.sheet(0)
        assert self.location() == before
        assert self.p.locator('#quickPlaces button').count() == len(LANDINGS)
        self.result['landings'] = []
        for i in [2, 0, 1, 3, 4, 5, 7, 8, 9, 6]:
            self.press(f'#quickPlaces [data-land="{i}"]')
            self.world()
            self.p.locator('#notice').filter(has_text='已抵达').wait_for()
            self.press('#minimap')
            self.sheet(0)
            x, z = self.location()
            u, v = LANDINGS[i]
            assert hypot(x-u, z-v) < 2, (i, x, z)
            self.result['landings'].append(dict(index=i, x=x, z=z))
        self.shot('landmarks')
        self.press('#closeAtlas')
        self.world()

    def photograph(self):
        self.press('#photo')
        self.p.locator('body[data-page="film"] #film').wait_for()
        self.p.locator('#minimap').wait_for(state='hidden')
        self.press('#forward')
        self.shot('photography')
        self.press('#exit')
        self.world()
        self.press('#minimap')
        self.sheet(0)
        x, z = self.location()
        assert hypot(x, z + 71) < 2, (x, z)
        self.press('#closeAtlas')

    def revisit(self):
        self.press('#minimap')
        self.sheet(0)
        self.chart_click(-69, 85.5)
        self.world()
        self.p.locator('#action').filter(has_text='轻敲水钵').wait_for()
        self.press('#action')
        self.p.locator('#secretCount').filter(has_text='1/10').wait_for()
        self.press('#minimap')
        self.press('#quickPlaces [data-land="0"]')
        self.world()
        self.press('#collection')
        self.sheet(2)
        assert self.p.locator('#pageNotes li').count() == 10
        assert self.p.locator('#pageNotes [data-egg]').count() == 1
        self.shot('collection')
        self.press('#pageNotes [data-egg="1"]')
        self.world()
        self.p.locator('#action').filter(has_text='轻敲水钵').wait_for()
        self.press('#action')
        self.shot('revisit')
        assert self.p.inner_text('#secretCount') == '1/10'

    def restart(self):
        # Isolated save fixture for the last task. The entire route is exercised by
        # verify_quests.py. Finish, reload and reset through real controls here.
        self.p.evaluate("localStorage.setItem('sky.journey.v1', JSON.stringify({index:12,wind:0}))")
        self.p.reload(wait_until='networkidle', timeout=60000)
        self.title()
        self.press('#storyStart')
        self.world(12)
        self.press('#action')
        self.world(13)
        self.p.reload(wait_until='networkidle', timeout=60000)
        self.title()
        self.press('#storyStart')
        self.world(13)
        self.press('#taskCard')
        self.sheet(1)
        self.press('#resetRun')
        self.p.locator('#confirmReset').wait_for()
        self.shot('confirm')
        self.press('#cancelReset')
        self.press('#closeAtlas')
        self.world(13)
        assert self.p.inner_text('#secretCount') == '1/10'
        self.press('#taskCard')
        self.press('#resetRun')
        self.press('#confirmReset')
        self.world(0)
        self.p.reload(wait_until='networkidle', timeout=60000)
        self.title()
        self.press('#storyStart')
        self.world(0)
        self.shot('restarted')
        assert self.p.inner_text('#secretCount') == '0/10'
        assert self.p.evaluate("localStorage.getItem('sky.secret.carp')") is None

    def desktop(self):
        self.press('#storyStart')
        self.world()
        self.guide()
        self.tracking()
        self.travel()
        self.photograph()
        self.revisit()
        self.restart()

    def check(self, url):
        try:
            response = self.p.goto(url, wait_until='networkidle', timeout=60000)
            if response and not response.ok:
                raise RuntimeError(f'HTTP {response.status} loading {url}')
            self.title()
            if self.touch:
                self.phone()
            else:
                self.desktop()
            assert not self.result['errors'], self.result['errors']
            self.result['passed'] = True
        except Exception as exc:
            self.result['failure'] = str(exc)
            print(self.name, 'failed:', ascii(str(exc)), flush=True)
            if not self.p.is_closed():
                self.shot('failure')
        finally:
            self.p.close()


def run(browser, args):
    args.output.mkdir(exist_ok=True, parents=True)
    tests = {}
    for viewport in [('landscape', 844, 390, True), ('small', 320, 568, True),
                     ('desktop', 1280, 720, False)]:
        test = Atlas(browser, args, *viewport)
        test.check(args.url)
        tests[test.name] = test.result
        (args.output / 'atlas-report.json').write_text(
            json.dumps(dict(url=args.url, browser=browser.version, tests=tests),
                       ensure_ascii=False, indent=2), encoding='utf-8')
    failed = [name for name, test in tests.items() if not test['passed']]
    if failed:
        raise AssertionError('Failed checks: ' + ', '.join(failed))
    print(f'Passed atlas, help, tracking, {len(LANDINGS)} landings, photography, collection, restart and touch.')


if __name__ == '__main__':
    options = parse_args()
    with sync_playwright() as pw:
        client = pw.chromium.launch(channel=options.channel, args=[
            '--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11'])
        try:
            run(client, options)
        finally:
            client.close()
