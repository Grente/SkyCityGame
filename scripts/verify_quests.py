"""Play the island quest, board the airship and collect all ten secrets."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


def parse_args():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://localhost:5173/',
                        help='Development URL, file:/// URL or path to dist/sky-city.html')
    parser.add_argument('--channel', default='msedge')
    parser.add_argument('--output', type=Path, default=Path('.qa/quests'))
    args = parser.parse_args()
    if urlparse(args.url).scheme not in ('http', 'https', 'file'):
        args.url = Path(args.url).resolve(strict=True).as_uri()
    return args


# Approach each miniature from the south, facing north.
SECRETS = [
    ('pinwheel', 10, 163, '拨动风车'),
    ('carp', -69, 82, '轻敲水钵'),
    ('balloon', -166, 32, '放飞热气球'),
    ('orrery', 119, -27, '转动星盘'),
    ('owl', 0, -170, '轻唤猫头鹰'),
    ('bugle', -15, 177, '吹响晨号'),
    ('mine', -20, -66, '熄灭矿灯'),
    ('camera', -87, 152, '架好老相机'),
    ('stew', 26, 171, '打开炖锅'),
    ('wind', 88, 71, '校准风向仪'),
]

# Button indices in the order a player must press them.
SOLUTIONS = {
    'bugle': [0, 2, 1, 2],
    'mine': [0, 2],
    'camera': [0, 0, 0, 1],
    'stew': [1, 0, 2],
    'wind': [0, 0],
}


def run(browser, args):
    out = args.output
    captions = json.loads((Path(__file__).parents[1] / 'src/audio/narration.json').read_text(encoding='utf8'))
    beats = ['gem', 'photo', 'ore', 'ship', 'signal', 'storm', 'glider', 'keeper',
             'grave', 'rescue', 'heart', 'roots', 'farewell']
    out.mkdir(exist_ok=True, parents=True)
    report = dict(browser=browser.version, url=args.url, steps=[], rings=[], secrets=[],
                  layouts={}, screenshots=[], errors=[], passed=False)
    page = None
    touch = False

    def launch(width, height, touchscreen=False):
        nonlocal page, touch
        if page is not None:
            page.close()
        touch = touchscreen
        # New contexts isolate mobile and desktop saves, including in file:// builds.
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch,
                                offline=urlparse(args.url).scheme == 'file')
        page.set_default_timeout(20000)
        page.on('pageerror', lambda error: report['errors'].append(str(error)))
        page.on('console', lambda msg: report['errors'].append(msg.text)
                if msg.type == 'error' else None)
        response = page.goto(args.url, wait_until='networkidle', timeout=60000)
        if response and not response.ok:
            raise RuntimeError(f'HTTP {response.status} loading {args.url}')

    def click(selector):
        if touch:
            page.tap(selector)
        else:
            page.click(selector)
            page.mouse.move(1, 1)

    def shot(name):
        page.wait_for_timeout(520)
        page.screenshot(path=str(out / f'{name}.jpg'), quality=94)
        report['screenshots'].append(name)
        print(name, flush=True)
        assert not report['errors'], report['errors']

    def step(index, wind=None):
        selector = f'body[data-page="world"] #taskCard[data-step="{index}"]'
        if wind is not None:
            selector += f'[data-wind="{wind}"]'
        page.locator(selector).wait_for(state='visible')

    def start(index=0, wind=None):
        page.locator('body[data-page="title"] #storyStart').wait_for()
        page.evaluate('() => document.fonts.ready.then(() => true)')
        click('#storyStart')
        step(index, wind)
        page.locator('#minimap').wait_for()
        page.locator('#controls').wait_for()

    def bounds(selector):
        locator = page.locator(selector)
        locator.wait_for()
        rect, screen = locator.bounding_box(), page.viewport_size
        assert rect and rect['width'] > 0 and rect['height'] > 0, selector
        for axis, extent in [('x', 'width'), ('y', 'height')]:
            assert -1 <= rect[axis] <= screen[extent] - rect[extent] + 1, (
                f'{selector} outside {screen}: {rect}')
        return rect

    def inspect_hud(name):
        screen = page.viewport_size
        regions = {s: bounds(s) for s in ['#minimap', '#taskCard', '#controls']}
        report['layouts'][name] = regions
        mini, card, controls = regions.values()
        assert mini['x'] < screen['width'] * .25 and mini['y'] < screen['height'] * .25, mini
        assert card['y'] >= mini['y'] + mini['height'] - 1, (mini, card)
        assert controls['x'] < screen['width'] * .25 and controls['y'] > screen['height'] / 2, controls
        assert page.inner_text('#taskCard').strip(), 'Missing task instructions'

    def atlas(keyboard=False):
        if keyboard:
            page.keyboard.press('Tab')
        else:
            click('#minimap')
        page.locator('dialog#atlas[open]').wait_for()
        page.locator('#islandChart').wait_for()

    def closed():
        page.locator('#atlas').wait_for(state='hidden')
        page.locator('body[data-page="world"] #minimap').wait_for()
        page.locator('dialog[open]').wait_for(state='hidden')

    def objective(screenshot=None):
        atlas()
        page.locator('#toObjective').wait_for()
        if screenshot:
            shot(screenshot)
            bounds('#islandChart')
            bounds('#toObjective')
        click('#toObjective')
        closed()

    def action(use_key=False):
        page.locator('#action:not(:empty)').wait_for()
        if use_key:
            page.keyboard.press('e')
        else:
            click('#action')

    def board():
        objective()
        atlas()
        x, z = page.locator('#onMap').evaluate(
            'el => [el.style.left,el.style.top].map(v => (parseFloat(v)-50)*5.3)')
        assert abs(x) < 1 and abs(z - 185.6) < 1, (x, z)
        report['dock'] = dict(x=x, z=z)
        click('#closeAtlas')
        closed()
        boarding = page.locator('#action').filter(has_text='登上朵拉的飞艇')
        boarding.wait_for()
        shot('chapter-2')
        page.keyboard.down('w')
        try:
            # Walk past the meeting point toward the boarding ramp. The
            # minimap pans with the player, even when rendering is slow.
            page.wait_for_function("""() => {
              const offset = document.querySelector('#tile').style.transform.split(',')[1]
              return (-parseFloat(offset)-50)*5.3 >= 201
            }""")
        finally:
            page.keyboard.up('w')
        shot('ship-gangway')
        boarding.wait_for()
        action(use_key=True)

    def rings():
        for gate in range(3):
            step(5, gate)
            objective()
            if gate == 0:
                shot('wind-gates')
            page.keyboard.down('w')
            try:
                if gate < 2:
                    step(5, gate + 1)
                else:
                    step(6)
            finally:
                page.keyboard.up('w')
            report['rings'].append(gate + 1)
            if gate == 0:
                page.reload(wait_until='networkidle', timeout=60000)
                start(5, 1)
                report['resumed'] = dict(step=5, wind=1)
                shot('resume')

    def expect_count(count):
        page.wait_for_function(r"""expected => {
          const text = document.querySelector('#secretCount')?.textContent || ''
          return text.replace(/\s/g,'') === expected
        }""", arg=f'{count}/{len(SECRETS)}')

    def solve(name, n):
        dialog = page.locator(f'#puzzle[open][data-kind="{name}"]')
        dialog.wait_for()
        shot('puzzle-' + name)
        if name == 'bugle':
            click('#puzzleButtons [data-choice="1"]')
            page.locator('#puzzleTip.retry').wait_for()
            page.keyboard.press('Escape')
            closed()
            expect_count(n - 1)
            action(use_key=True)
            dialog.wait_for()
        for i, choice in enumerate(SOLUTIONS[name]):
            expect_count(n - 1)
            if name == 'wind':
                page.locator('#puzzleTrack.ready').wait_for()
                page.keyboard.press('e')
            else:
                click(f'#puzzleButtons [data-choice="{choice}"]')
            if name == 'camera' and i == 2:
                page.locator('#viewFinder.sharp').wait_for()
                shot('camera-sharp')
        page.locator('#finishPuzzle').wait_for()
        expect_count(n)
        shot('secret-' + name)
        click('#finishPuzzle')
        closed()

    def secrets():
        # Visit the actual chart through its rendered CSS bounds, not the backing
        # canvas resolution. The resulting interaction proves the destination.
        atlas(keyboard=True)
        expect_count(0)
        for n, (name, x, z, label) in enumerate(SECRETS, 1):
            chart = page.locator('#islandChart')
            chart.click(trial=True)  # Wait for the opening animation to settle.
            rect = chart.bounding_box()
            page.mouse.click(rect['x'] + (x + 265) / 530 * rect['width'],
                             rect['y'] + (z + 3.5 + 265) / 530 * rect['height'])
            closed()
            step(13)
            page.locator('#action').filter(has_text=label).wait_for()
            action(use_key=n % 2 == 1)
            if name in SOLUTIONS:
                solve(name, n)
            else:
                shot('secret-' + name)
            atlas()
            expect_count(n)
            report['secrets'].append(name)
        click('#sheet2')
        assert page.locator('#pageNotes [data-egg]').count() == len(SECRETS)
        assert page.locator('#pins [data-egg]').count() == len(SECRETS)
        shot('atlas-collected')
        page.keyboard.press('Escape')
        closed()
        step(13)

    try:
        launch(1280, 720)
        start()
        shot('world-start')
        inspect_hud('desktop')
        page.keyboard.press('e')
        page.wait_for_timeout(550)
        step(0)
        atlas(keyboard=True)
        shot('atlas-keyboard')
        page.keyboard.press('Escape')
        closed()
        chapter_starts = {0: 1, 6: 3, 9: 4}
        for index in range(13):
            step(index)
            if index == 3:
                board()
            elif index == 5:
                rings()
            else:
                objective()
                page.locator('#action:not(:empty)').wait_for()
                if index in chapter_starts:
                    shot(f'chapter-{chapter_starts[index]}')
                else:
                    shot({7: 'gardener', 10: 'crystal'}.get(index, beats[index]))
                action(use_key=index % 2 == 0)
            if index == 12:
                # The HUD recedes during the tracking shot, while the caption stays.
                page.locator('#interface.launching #taskCard[data-step="13"]').wait_for(state='attached')
                shot('departure')
                click('#leaveFinale')
            step(index + 1)
            assert page.inner_text('#memory span') == captions[beats[index]]['text'], beats[index]
            report['steps'].append(index + 1)
            print('Completed task', index + 1, flush=True)
        shot('world-complete')
        step(13)
        secrets()

        for width, height, name, touchscreen in [(390, 844, 'mobile', True),
                                                 (473, 570, 'narrow', False)]:
            launch(width, height, touchscreen)
            start()
            shot(name + '-world')
            inspect_hud(name)
            objective(name + '-atlas')
            page.locator('#action:not(:empty)').wait_for()
            shot(name + '-arrival')
            bounds('#action')
            action()
            step(1)
        assert not report['errors'], report['errors']
        report['passed'] = True
        print('Passed 13 tasks, boarding, 3 wind gates, reload, 10 secrets, desktop, touch and narrow HUD.')
    except Exception as exc:
        report['failure'] = str(exc)
        if page and not page.is_closed():
            report['state'] = page.evaluate("""() => ({
              page: document.body?.dataset.page,
              task: document.querySelector('#taskCard')?.outerHTML,
              action: document.querySelector('#action')?.textContent,
              notice: document.querySelector('#notice')?.textContent,
              dialog: document.querySelector('dialog[open]')?.id,
              count: document.querySelector('#secretCount')?.textContent
            })""")
            page.screenshot(path=str(out / 'quest-failure.jpg'), quality=95)
        raise
    finally:
        (out / 'quest-report.json').write_text(
            json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')


if __name__ == '__main__':
    options = parse_args()
    with sync_playwright() as pw:
        client = pw.chromium.launch(channel=options.channel, args=[
            '--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11'])
        try:
            run(client, options)
        finally:
            client.close()
