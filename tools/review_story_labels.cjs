/* Optional rendered check for the compact Story collection, in an isolated
   local browser. Measure transformed type, including nested SVG viewports. */
'use strict';
module.exports = async function reviewStoryLabels(page, url) {
  await page.goto(url + '#explore', { waitUntil: 'domcontentloaded' });
  await page.locator('#main[data-app-ready]').waitFor();
  const phoneScenes = ['everyday', 'linear', 'discovery', 'change'].flatMap(family =>
    Object.keys(require('../src/story-phone-' + family + '.js'))
  );
  // These providers already own narrow layouts, so exercise them through their
  // regular Story route alongside the dedicated phone drawings.
  const slugs = [...phoneScenes, ...require('./compact_story_cases.json')];
  const results = [];
  // Measure the full collection before exercise states can carry into later visits.
  for (const width of [390, 320, 375, 430]) {
    await page.setViewportSize({ width, height: 844 });
    results.push(
      await page.evaluate(
        async ({ width, slugs }) => {
          const issues = [],
            lessons = [];
          const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
          const cards = AtlasCatalog.cards.filter(
            c => width === 390 || width === 320 || slugs.includes(c.slug)
          );
          let small8 = 0,
            small10 = 0;
          for (const { slug, title } of cards) {
            const changed = new Promise(resolve =>
              addEventListener('hashchange', resolve, { once: true })
            );
            location.hash = 'card/' + slug;
            await changed;
            const deadline = performance.now() + 8000;
            while (
              document.querySelector('#main[data-route-pending]') &&
              performance.now() < deadline
            )
              await frame();
            await frame();
            await frame();
            const host = document.querySelector('#story');
            const flagged = slugs.includes(slug);
            const row = { slug, states: 0, labels: 0, min: Infinity };
            const issue = (state, reason) => issues.push({ slug, state, reason });
            if (!host || document.getElementById('card-title')?.textContent !== title) {
              issue('opening', 'Story route failed');
              continue;
            }
            function measure(state) {
              if (document.documentElement.scrollWidth > innerWidth + 1)
                issue(state, 'Page overflow');
              for (const value of host.querySelectorAll('.life-inputs .life-variable > span')) {
                const slider = value.nextElementSibling;
                if (!slider?.matches('input[type=range]') || !slider.getClientRects().length)
                  continue;
                // The focus outline extends 3 px beyond a 4 px offset.
                const gap =
                  slider.getBoundingClientRect().top - value.getBoundingClientRect().bottom;
                if (gap < 7) issue(state, 'Slider focus covers ' + slider.dataset.storyParam);
              }
              const diagram = host.querySelector('.life-scene svg.visual-scene');
              if (flagged && (!diagram || diagram.viewBox.baseVal.width > 360))
                issue(state, 'Missing compact scene');
              // The book charts place their scale between bars. Text-to-text
              // checks alone miss a scale label crossing a growing bar.
              const boxes = [
                ...host.querySelectorAll('.life-scene rect[data-role="probability-mass"]')
              ].map(bar => ({
                rect: bar.getBoundingClientRect(),
                label: 'probability bar ' + bar.dataset.outcome
              }));
              const marks = boxes.length;
              for (const el of host.querySelectorAll('.life-scene svg text')) {
                const rect = el.getBoundingClientRect(),
                  style = getComputedStyle(el),
                  matrix = el.getScreenCTM();
                if (
                  !matrix ||
                  !rect.height ||
                  !el.textContent.trim() ||
                  style.visibility === 'hidden' ||
                  style.opacity === '0'
                )
                  continue;
                const font = parseFloat(style.fontSize) * Math.hypot(matrix.c, matrix.d);
                if (state === 'opening') {
                  if (font < 8) small8++;
                  if (font < 10) small10++;
                }
                if (!flagged) continue;
                row.min = Math.min(row.min, font);
                const label = el.textContent;
                const box = el.ownerSVGElement.getBoundingClientRect();
                if (
                  rect.left < box.left - 0.5 ||
                  rect.right > box.right + 0.5 ||
                  rect.top < box.top - 0.5 ||
                  rect.bottom > box.bottom + 0.5
                )
                  issue(state, 'Outside diagram: ' + label);
                for (const prev of boxes) {
                  const dx =
                    Math.min(rect.right, prev.rect.right) - Math.max(rect.left, prev.rect.left);
                  const dy =
                    Math.min(rect.bottom, prev.rect.bottom) - Math.max(rect.top, prev.rect.top);
                  if (dx > 1 && dy > 1) issue(state, 'Overlap: ' + prev.label + ' / ' + label);
                }
                boxes.push({ rect, label });
              }
              if (flagged && boxes.length === marks) issue(state, 'Missing labels');
              if (
                flagged &&
                host.querySelector('.life-scene .story-cue text') &&
                [...host.querySelectorAll('.life-scene .story-cue')].some(
                  group =>
                    group.querySelector('text') && Number(getComputedStyle(group).opacity) < 0.95
                )
              )
                issue(state, 'Inactive group fades its labels');
              row.states++;
              row.labels += boxes.length - marks;
            }
            measure('opening');
            if (!flagged) continue;
            row.openingMin = Number(row.min.toFixed(2));
            const band = host.querySelector('.life-readout');
            if (band && band.getBoundingClientRect().height > 4)
              issue('opening', 'Duplicate reading band');
            if (host.querySelector('.life-scene [role="slider"]'))
              issue('opening', 'Duplicate slider');
            const controls = [...host.querySelectorAll('[data-story-param]')];
            if (!controls.length) issue('opening', 'No variables');
            const move = (input, value) => {
              input.value = String(value);
              for (const type of ['input', 'change'])
                input.dispatchEvent(new Event(type, { bubbles: true }));
            };
            for (const input of controls) {
              const key = input.dataset.storyParam,
                start = input.value;
              for (const value of [
                +input.min,
                +input.min + (input.max - input.min) * 0.371,
                (+input.max + +input.min) / 2,
                +input.max
              ]) {
                move(input, value);
                measure(key + '=' + input.value);
              }
              move(input, start);
            }
            host.querySelector('[data-play]').click();
            await frame();
            measure('play');
            const action = key =>
              host.querySelector('[data-inspector-action="' + key + '"]').click();
            if (slug === 'fractal-geometry') {
              action('reset-view');
              action('zoom-in');
              action('zoom-in');
              if (
                host.querySelector(
                  '[data-inspector-action="compare-repeats"][aria-pressed="false"]'
                )
              )
                action('compare-repeats');
              await frame();
              if (
                !host.querySelector('[data-role="fractal-lens"][data-zoom="9"]') ||
                !host.querySelector('[data-role="fractal-comparison"]:not([hidden])')
              )
                issue('zoom', 'Comparison unavailable');
              measure('zoom');
              action('compare-repeats');
              action('reset-view');
            }
            if (slug === 'chaos-theory') {
              action('next-generation');
              await frame();
              if (!host.querySelector('[data-role="chaos-step-a"]')) issue('trace', 'Step missing');
              measure('trace');
            }
            // Fractional SVG viewport heights can shift a 12 px glyph by <0.001 px.
            if (row.min < 12 - 0.001) issue('all', 'Small type: ' + row.min);
            row.min = Number(row.min.toFixed(2));
            lessons.push(row);
          }
          return { width, opened: cards.length, small8, small10, lessons, issues };
        },
        { width, slugs }
      )
    );
  }
  return results;
};
