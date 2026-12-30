/* Runs in the isolated, loopback-only context from review_browser.cjs.
   Touch events, text scaling and accessible roles do not certify device or speech behavior. */
'use strict';

module.exports = async function reviewAccessibility(page, url, report) {
  page.setDefaultTimeout(15000);
  page.on('pageerror', error => report.runtimeErrors.push(String(error)));
  page.on('requestfailed', request =>
    report.failedRequests.push({ url: request.url(), error: request.failure()?.errorText })
  );
  const check = (name, value) => {
    report.checks.push({ name, passed: !!value });
    if (!value) throw new Error(name);
  };
  const $ = selector => page.locator(selector).first();
  const frame = () =>
    page.evaluate(
      () =>
        new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    );
  const go = async (hash, selector) => {
    await page.goto(url + hash, { waitUntil: 'domcontentloaded' });
    await $(selector).waitFor();
    await frame();
  };
  const focusVisible = async selector => {
    await frame();
    return $(selector).evaluate(node => {
      const r = node.getBoundingClientRect();
      return (
        node === document.activeElement &&
        r.top >= -1 &&
        r.bottom <= innerHeight + 1 &&
        r.left >= -1 &&
        r.right <= innerWidth + 1
      );
    });
  };
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
  const portrait = { width: 320, height: 740 },
    landscape = { width: 740, height: 320 };
  await go('#explore', '[data-explore-browser]');
  await $('.skip').press('Enter');
  check(
    'Skip to content reaches the single main landmark without changing the route',
    (await page.getByRole('main').count()) === 1 &&
      (await page.evaluate(
        () => document.activeElement.id === 'main' && location.hash === '#explore'
      ))
  );
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
  check('Explore fits 320 CSS pixels with doubled root text', await fits());
  const preview = page.getByRole('slider', { name: 'Portions', exact: true });
  await preview.press('ArrowRight');
  await preview.press('ArrowRight');
  check(
    'The preview slider names both quantities',
    (await preview.getAttribute('aria-valuetext')) === '6 portions, 450 grams of flour'
  );
  await $('[data-choose-path]').tap();
  await $('[data-explore-paths][open]').waitFor();
  check(
    'A tap opens six choices, with the path heading in view',
    (await fits()) &&
      (await focusVisible('[data-explore-paths] > summary')) &&
      (await page.locator('.learning-path > a:visible').count()) === 6
  );
  await $('[data-explore-paths] > summary').press('Enter');
  check(
    'The path chooser collapses by keyboard',
    await $('[data-explore-paths]').evaluate(n => !n.open)
  );
  await $('[data-explore-paths] > summary').press('Enter');
  await $('[data-explore-path-link]').press('Enter');
  const servings = $('[data-story-param=servings]');
  await servings.waitFor();
  check('The learning path reveals the focused Ratio heading', await focusVisible('#card-title'));
  check(
    'Ratio exposes a named slider with units',
    (await page.getByRole('slider', { name: /portion/i }).count()) > 0 &&
      /portions/.test(await servings.getAttribute('aria-valuetext'))
  );
  await servings.press('End');
  check(
    'The Story value responds to a keyboard endpoint',
    (await servings.inputValue()) === (await servings.getAttribute('max'))
  );
  if (report.engine === 'chromium') {
    const client = await page.context().newCDPSession(page);
    try {
      const { nodes } = await client.send('Accessibility.getFullAXTree');
      const quantity = nodes.find(
        n => !n.ignored && n.role.value === 'slider' && /Portions to make/i.test(n.name?.value)
      );
      // Chromium also reports a bare number for a minimal native range with
      // aria-valuetext. Keep that evidence separate from the DOM and speech.
      report.servings = {
        label: quantity?.name?.value,
        number: quantity?.value?.value,
        valueText: quantity?.properties.find(p => p.name === 'valuetext')?.value.value,
        authoredText: await servings.getAttribute('aria-valuetext')
      };
      check(
        'The native slider exposes its number, unit label and authored endpoint',
        report.servings.label === 'Portions to make' &&
          report.servings.number === 12 &&
          report.servings.authoredText === '12 portions' &&
          ['12', '12 portions'].includes(report.servings.valueText)
      );
    } finally {
      await client.detach();
    }
  }
  await page.setViewportSize(landscape);
  await $('#story [data-keep]').press('Enter');
  await $('#note-text').waitFor();
  check(
    'The capture dialog has a name and reveals its observation field',
    (await page.getByRole('dialog', { name: 'Keep this experiment' }).isVisible()) &&
      (await focusVisible('#note-text')) &&
      (await $('#note-text').evaluate(field => {
        const box = field.getBoundingClientRect();
        const dialog = field.closest('dialog').getBoundingClientRect();
        return box.top >= dialog.top - 1 && box.bottom <= dialog.bottom + 1;
      }))
  );
  await $('.connection-fields summary').tap();
  await $('#connection-target').selectOption({ label: 'Stereo vision' });
  check(
    'Connection fields fit the short landscape dialog',
    await $('#capture-dialog').evaluate(
      n => n.scrollWidth <= n.clientWidth + 1 && n.getBoundingClientRect().height <= innerHeight
    )
  );
  await $('#note-text').fill('Local access review');
  await $('#capture-form button[type=submit]').tap();
  await $('#capture-dialog').waitFor({ state: 'hidden' });
  check(
    'The mounted save status has one accessible copy',
    (await $('#notice-status[role=status][aria-live=polite]').textContent()).startsWith(
      'Experiment saved.'
    ) && (await $('#toast').getAttribute('aria-hidden')) === 'true'
  );
  await go('#notebook', '[data-notebook-connection]');
  await $('[data-notebook-connection]').tap();
  await $('#story [data-story-choice]').waitFor();
  check(
    'A Notebook connection reveals the focused lesson title',
    await focusVisible('#card-title')
  );
  const search = $('[data-site-search] [data-search-input]');
  if (!(await search.isVisible())) await $('[data-search-toggle]').press('Enter');
  await search.fill('ratio');
  await search.press('ArrowDown');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await $('main [data-search-input]').waitFor();
  check(
    'Full search reveals its input after a keyboard handoff',
    await focusVisible('main [data-search-input]')
  );
  await page.setViewportSize(portrait);
  for (const slug of ['function-composition', 'real-logarithm', 'pseudocomplements']) {
    await go('#card/' + slug, '#story');
    check(slug + ' fits with doubled text', await fits());
  }
  await go('#workbench', '[data-work-active]');
  const a = $('[data-work-active=work-0]'),
    b = $('[data-work-active=work-1]'),
    shared = $('[data-work-shared-x]'),
    x = $('input[type=number][data-param=x]');
  check(
    'Workbench controls fit with doubled text',
    (await fits()) && (await $('.view-switch').evaluate(n => n.scrollWidth <= n.clientWidth + 1))
  );
  await b.tap();
  await x.fill('5');
  await shared.tap();
  await x.fill('2');
  await $('.pin-toggle').tap();
  await page.setViewportSize(landscape);
  await frame();
  check(
    'Rotation retains the selected B, its pin and shared input',
    (await b.getAttribute('aria-pressed')) === 'true' &&
      (await shared.isChecked()) &&
      (await x.inputValue()) === '2' &&
      (await $('.pin-toggle').getAttribute('aria-pressed')) === 'true'
  );
  await $('.focus-toggle').press('Enter');
  check(
    'Expanded playground exposes a named dialog',
    await page.getByRole('dialog', { name: /Expanded visual/i }).isVisible()
  );
  await page.keyboard.press('Tab');
  check(
    'Tab stays in the expanded playground',
    await page.evaluate(() => !!document.activeElement.closest('.studio-focused'))
  );
  const firstView = '.studio-focused .view-switch button';
  await $(firstView).press('Shift+Tab');
  check(
    'Reverse Tab reveals the final disclosure in the short expanded playground',
    await focusVisible('.studio-focused .numeric-detail > summary')
  );
  await page.keyboard.press('Tab');
  check('Forward Tab reveals the first view again', await focusVisible(firstView));
  await page.keyboard.press('Escape');
  check('Escape restores the visible Focus control', await focusVisible('.focus-toggle'));
  await go('#card/function-composition/section/lab', '#lab .lab');
  await $('.card-options summary').tap();
  await $('#compare-card').tap();
  await $('.work-history summary').tap();
  await $('[data-resume-comparison]').press('Enter');
  check(
    'Resume focuses a heading naming the selected module',
    (await focusVisible('[data-work-current]')) &&
      (await page.getByRole('heading', { name: /Inspecting B/ }).isVisible())
  );
  check(
    'One playground resumes with B pinned and x still shared',
    (await page.locator('#workspace-playground .lab').count()) === 1 &&
      (await shared.isChecked()) &&
      (await x.inputValue()) === '2' &&
      (await $('.pin-toggle').getAttribute('aria-pressed')) === 'true'
  );
  const handle = $('[data-drag-param=x]');
  await handle.press('ArrowRight');
  await frame();
  const adjusted = Number(await x.inputValue());
  check(
    'The resumed B graph exposes its edited shared value and retains keyboard focus',
    adjusted > 2 &&
      (await handle.evaluate(n => n === document.activeElement)) &&
      Math.abs(Number(await handle.getAttribute('aria-valuenow')) - adjusted) < 0.0001 &&
      (await shared.isChecked()) &&
      (await $('.pin-toggle').getAttribute('aria-pressed')) === 'true'
  );
  await shared.tap();
  const independentB = await x.inputValue();
  await a.tap();
  check(
    'Both original x values survive the detour',
    independentB === '5' && (await x.inputValue()) === '3'
  );
  check(
    'This run kept the enlarged text setting',
    await page.evaluate(() => document.documentElement.style.fontSize === '200%')
  );
  // Keep the same live comparison through tablet widths and an Index detour.
  await page.setViewportSize({ width: 768, height: 1024 });
  await frame();
  check(
    'Tablet portrait keeps one shared playground at doubled text',
    (await fits()) && (await page.locator('#workspace-playground .lab').count()) === 1
  );
  await go('#index/absolute-value', '[data-index-detail]');
  check(
    'Tablet Index opens the requested definition',
    (await fits()) &&
      (await page.getByRole('heading', { name: 'Absolute value', exact: true }).isVisible())
  );
  await page.setViewportSize({ width: 1024, height: 768 });
  await frame();
  check(
    'Tablet landscape fits the Index and retains the definition',
    (await fits()) && (await $('[data-index-detail]').isVisible())
  );
  await go('#workbench', '[data-work-active]');
  check(
    'Tablet navigation keeps the independent input and selected A',
    (await fits()) &&
      (await a.getAttribute('aria-pressed')) === 'true' &&
      (await x.inputValue()) === '3' &&
      !(await shared.isChecked())
  );
  if (report.engine === 'chromium') await checkGraphInput(page, check);
  check(
    'No outside requests or runtime errors',
    !report.outsideRequests.length && !report.runtimeErrors.length && !report.failedRequests.length
  );
};

// Chromium's native accessibility tree and touch cancellation are exposed
// through its debugging protocol. Never infer spoken output from these nodes.
async function checkGraphInput(page, check) {
  const client = await page.context().newCDPSession(page);
  await page.evaluate(() => document.documentElement.style.removeProperty('font-size'));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  const handle = page.locator('[data-drag-param=x]').first();
  const x = page.locator('input[type=number][data-param=x]');
  await handle.scrollIntoViewIfNeeded();
  const box = await handle.boundingBox();
  const touch = (type, dx = 0) =>
    client.send('Input.dispatchTouchEvent', {
      type,
      touchPoints:
        type === 'touchCancel'
          ? []
          : [{ id: 1, x: box.x + box.width / 2 + dx, y: box.y + box.height / 2 }]
    });
  const start = await x.inputValue();
  await touch('touchStart');
  await touch('touchMove', 38);
  // The handle follows the finger while the numeric editor settles on release.
  await page.waitForFunction(
    before => document.querySelector('[data-drag-param=x]').getBoundingClientRect().x > before + 10,
    box.x
  );
  await touch('touchCancel');
  await page.waitForFunction(
    before => document.querySelector('input[type=number][data-param=x]').value !== before,
    start
  );
  const cancelled = await x.inputValue();
  await page.mouse.move(box.x - 65, box.y);
  check(
    'Cancelling a graph drag releases the handle and ignores hover',
    (await x.inputValue()) === cancelled && !(await page.locator('[data-dragging]').count())
  );
  await handle.press('ArrowRight');
  check(
    'Graph arrow keys update the same input and keep handle focus',
    (await x.inputValue()) !== cancelled &&
      (await handle.evaluate(n => n === document.activeElement))
  );
  check(
    'Forced colors retain an underline for the selected module and view',
    await page.evaluate(() =>
      ['[data-work-active][aria-pressed=true]', '[data-view][aria-pressed=true]'].every(s =>
        getComputedStyle(document.querySelector(s)).textDecorationLine.includes('underline')
      )
    )
  );
  const tree = (await client.send('Accessibility.getFullAXTree')).nodes.filter(n => !n.ignored);
  const controls = tree.filter(n =>
    ['button', 'checkbox', 'combobox', 'slider', 'spinbutton', 'textbox'].includes(n.role.value)
  );
  check(
    'Exposed Workbench controls have names',
    controls.length > 0 && controls.every(n => n.name?.value)
  );
  const slider = controls.find(
    n => n.role.value === 'slider' && /Input x on the composed curve/.test(n.name.value)
  );
  check(
    'The accessible graph value matches the edited number',
    slider && Math.abs(slider.value.value - Number(await x.inputValue())) < 0.0001
  );
  await client.detach();
  await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'no-preference' });
  await page.locator('.motion-toggle').tap();
  await page.locator('.lab[data-motion=playing]').waitFor();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.lab[data-motion=paused]').waitFor();
  const paused = await x.inputValue();
  await page.waitForTimeout(280);
  check(
    'Changing the motion preference stops playback and leaves the value stable',
    (await x.inputValue()) === paused &&
      (await page.locator('.lab-status').textContent()) === 'Animation paused for reduced motion.'
  );
}
