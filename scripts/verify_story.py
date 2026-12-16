"""Exercise the four-chapter story in a live or standalone Sky City build."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright


def parse_args():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--url', default='http://localhost:5173/',
                     help='URL, file:/// URL, or path to dist/sky-city.html')
    cli.add_argument('--channel', default='msedge')
    cli.add_argument('--output', type=Path, default=Path('.qa/story'))
    args = cli.parse_args()
    if urlparse(args.url).scheme not in ('http', 'https', 'file'):
        args.url = Path(args.url).resolve().as_uri()
    return args


def run(browser, args):
    out = args.output
    out.mkdir(parents=True, exist_ok=True)
    errors, visited = [], []

    def open_title(width, height, touch=False):
        p = browser.new_page(viewport=dict(width=width, height=height), has_touch=touch,
                             offline=urlparse(args.url).scheme == 'file')
        p.set_default_timeout(20000)
        p.on('pageerror', lambda error: errors.append(str(error)))
        p.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
        response = p.goto(args.url, wait_until='networkidle', timeout=60000)
        if response is not None and not response.ok:
            raise RuntimeError(f'HTTP {response.status} loading {args.url}')
        p.locator('canvas').first.wait_for(state='visible')
        p.locator('body[data-page="title"] #storyStart').wait_for(state='visible')
        p.evaluate('() => document.fonts.ready.then(() => true)')
        return p

    def shot(name):
        # Capture a rendered beat, not the previous scene under its fade.
        page.wait_for_function("""() => document.getAnimations().every(animation =>
            animation.effect.getComputedTiming().endTime === Infinity ||
            animation.playState !== 'running')""")
        delays = {'story1-1': 2100, 'story1-2': 2000, 'story1-3': 1750,
                  'story2-2': 2450, 'story2-3': 3200, 'story3-3': 3350,
                  'story4-3': 2100, 'story4-4': 1400, 'story-mobile-start': 2100}
        page.wait_for_timeout(delays.get(name, 1150))
        page.screenshot(path=str(out / f'{name}.jpg'), quality=95)
        print(name, flush=True)
        if errors:
            raise RuntimeError('\n'.join(errors))

    def current(previous=None):
        # Wait for the action to finish, including a transition that changes
        # the caption and chapter indicator at different instants.
        state = page.wait_for_function("""old => {
          if (document.body.dataset.page === 'title') return {done:true};
          const story = document.querySelector('#story');
          const next = document.querySelector('#storyNext');
          if (!story?.clientWidth || !next?.clientWidth || next.disabled) return false;
          const chapter = Number(story.dataset.chapter), beat = Number(story.dataset.beat);
          if (!Number.isInteger(chapter) || !Number.isInteger(beat)) return false;
          if (old && chapter === old[0] && beat === old[1]) return false;
          const active = document.querySelectorAll('#chapters [aria-current="step"]');
          if (active.length !== 1 || active[0].id !== 'chapter' + chapter) return false;
          return {chapter, beat};
        }""", arg=list(previous) if previous else None).json_value()
        if state.get('done'):
            return None
        return state['chapter'], state['beat']

    def inspect_caption():
        for selector in ('#storyTitle', '#storyText', '#storyAction', '#storyExit', '#storyNext'):
            element = page.locator(selector)
            element.wait_for(state='visible')
            if selector in ('#storyTitle', '#storyText', '#storyAction'):
                assert element.inner_text().strip(), f'Empty caption element {selector}'
            box = element.bounding_box()
            viewport = page.viewport_size
            assert box and box['x'] >= -1 and box['y'] >= -1 and (
                box['x'] + box['width'] <= viewport['width'] + 1 and
                box['y'] + box['height'] <= viewport['height'] + 1
            ), f'{selector} outside {viewport}: {box}'

    page = open_title(1280, 720)
    try:
        page.click('#recap')
        page.mouse.move(1, 1)
        step = current()
        assert step == (0, 0), step
        for n in range(18):
            chapter, beat = step
            assert 0 <= chapter < 4 and beat >= 0, step
            visited.append(step)
            shot(f'story{chapter+1}-{beat+1}')
            inspect_caption()
            if n % 2 == 0:
                page.keyboard.press('e')
            else:
                page.click('#storyNext')
                page.mouse.move(1, 1)
            step = current(step)
            if step is None:
                assert chapter == 3, 'Story ended before the fourth chapter'
                break
            assert step in ((chapter, beat+1), (chapter+1, 0)), (visited, step)
        else:
            raise AssertionError(f'Story did not end after {len(visited)} actions')
        page.locator('body[data-page="title"] #storyStart').wait_for(state='visible')
        shot('story-title')
        page.click('#recap')
        assert current() == (0, 0)
        for target in (3, 1, 2, 0):
            page.click(f'#chapter{target}')
            page.locator(f'#story[data-chapter="{target}"][data-beat="0"]').wait_for()
            assert current() == (target, 0)
        page.click('#storyExit')
        page.locator('body[data-page="title"] #storyStart').wait_for()
        page.close()

        page = open_title(390, 844, touch=True)
        shot('story-mobile-title')
        page.tap('#recap')
        assert current() == (0, 0)
        shot('story-mobile-start')
        inspect_caption()
        page.tap('#storyNext')
        assert current((0, 0)) == visited[1]
        page.tap('#chapter2')
        page.locator('#story[data-chapter="2"][data-beat="0"]').wait_for()
        assert current() == (2, 0)
        page.tap('#storyNext')
        assert current((2, 0)) == (2, 1)
        shot('story-mobile-guardian')
        inspect_caption()
        page.tap('#storyExit')
        page.locator('body[data-page="title"] #storyStart').wait_for()
        assert not errors, errors
        print(f'Passed: {len(visited)} beats, 4 chapters, replay, jumps, exit, touch controls.')
    except Exception:
        if not page.is_closed():
            page.screenshot(path=str(out / 'story-failure.jpg'), quality=95)
        raise
    finally:
        (out / 'story-report.json').write_text(
            json.dumps(dict(browser=browser.version, steps=visited, errors=errors),
                       indent=2, ensure_ascii=False), encoding='utf-8')


if __name__ == '__main__':
    options = parse_args()
    with sync_playwright() as pw:
        client = pw.chromium.launch(channel=options.channel, args=[
            '--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11'])
        try:
            run(client, options)
        finally:
            client.close()
