/* Interrupt only on-demand downloads in isolated tabs. */
'use strict';
module.exports = async function reviewLazyData(session, url, report, check, unexpected) {
  const assetURL = key => new URL(report.web.assets.find(a => a.on_demand === key).path, url).href;
  const visit = (page, hash) =>
    page.evaluate(value => {
      location.hash = value;
    }, hash);
  const indexURL = assetURL('index');
  await session(async page => {
    await page.goto(url + '#workbench');
    const b = page.locator('[data-work-active=work-1]');
    const x = page.locator('input[type=number][data-param=x]');
    const title = page.locator('[data-workspace-name]');
    const shared = page.locator('[data-work-shared-x]');
    const overlay = page.locator('[data-work-overlay]');
    const started = await page.evaluate(() => performance.timeOrigin);
    await b.click();
    await overlay.uncheck();
    await shared.check();
    await x.fill('4');
    await title.fill('Unfinished comparison');
    const picker = page.locator('.work-configuration');
    check(
      'Closed module pickers leave the initial playground light',
      !(await picker.locator('option').count())
    );
    await picker.locator('summary').press('Enter');
    await picker.locator('select').first().waitFor();
    check(
      'Keyboard access opens both complete module menus with the working selection',
      await picker.evaluate(host => {
        const choices = AtlasModules.choices();
        const selects = [...host.querySelectorAll('select')];
        return (
          selects.length === 2 &&
          choices.length === AtlasCatalog.cards.length &&
          selects.every(
            select =>
              select.value === 'function-composition' &&
              select.options.length === choices.length &&
              [...select.options].every(
                (item, index) =>
                  item.value === choices[index].id && item.textContent === choices[index].title
              )
          )
        );
      })
    );
    await picker.locator('summary').press('Enter');
    const pack = await page.evaluate(
      () => AtlasCatalog.cards.find(c => c.slug === 'stereo-vision').webPack
    );
    const target = assetURL(pack);
    let failed = 0;
    page.on('requestfailed', request => {
      if (request.url() === target && !failed) failed++;
      else unexpected(request);
    });
    await page.route(target, route => route.abort('failed'), { times: 1 });
    await visit(page, '#card/stereo-vision');
    const retry = page.locator('#main [role=alert] button');
    await retry.waitFor();
    check(
      'Interrupted lesson offers a local retry',
      failed === 1 && (await retry.innerText()) === 'Try again'
    );
    await retry.press('Enter');
    await page.locator('#story .guided-expression').first().waitFor();
    check(
      'Retry opens the requested guide in the same document',
      started === (await page.evaluate(() => performance.timeOrigin))
    );

    // Hold the index request until after a return to the edited comparison.
    let release;
    const held = new Promise(resolve => {
      release = resolve;
    });
    await page.route(indexURL, async route => {
      await held;
      await route.continue();
    });
    try {
      const waiting = page.waitForRequest(indexURL);
      await visit(page, '#index/absolute-value');
      await waiting;
      await visit(page, '#workbench');
      await b.waitFor();
    } finally {
      release();
    }
    await page.waitForFunction(() => !!globalThis.AtlasMathIndexData);
    check(
      'A late Index response leaves unsaved B, title, shared x and overlay alone',
      page.url() === url + '#workbench' &&
        (await b.getAttribute('aria-pressed')) === 'true' &&
        (await x.inputValue()) === '4' &&
        (await title.inputValue()) === 'Unfinished comparison' &&
        (await shared.isChecked()) &&
        !(await overlay.isChecked())
    );
    await page.locator('[data-work-active=work-0]').click();
    check('The edited pair is still linked', (await x.inputValue()) === '4');
  });

  await session(async page => {
    await page.goto(url + '#explore');
    page.on('requestfailed', unexpected);
    const search = page.locator('[data-site-search] [data-search-input]');
    if (!(await search.isVisible())) await page.locator('[data-search-toggle]').click();
    const query = page.locator('[data-explore-query]');
    let count = 0,
      release;
    const held = new Promise(resolve => {
      release = resolve;
    });
    await page.route(indexURL, async route => {
      count++;
      await held;
      await route.continue();
    });
    try {
      const waiting = page.waitForRequest(indexURL);
      await search.fill('delta');
      await waiting;
      await search.press('Escape');
      await query.fill('circle');
      await query.fill('stereo vision');
    } finally {
      release();
    }
    const result = page.locator('[data-explore-card=stereo-vision]');
    await result.waitFor();
    check(
      'Header and Explore share one download, respect Escape and use the latest query',
      count === 1 &&
        (await page.locator('[data-site-search] [data-search-results]').isHidden()) &&
        (await query.inputValue()) === 'stereo vision' &&
        page.url().endsWith('/search/stereo%20vision')
    );
    await result.click();
    await page.locator('[data-explore-return]').click();
    await result.waitFor();
    check(
      'Return restores the filtered lesson list',
      count === 1 && (await query.inputValue()) === 'stereo vision'
    );
  });

  await session(async page => {
    await page.goto(url + '#card/ratio-scale');
    let failed = 0;
    page.on('requestfailed', request => {
      if (request.url() === indexURL && !failed) failed++;
      else unexpected(request);
    });
    await page.route(indexURL, route => route.abort('failed'), { times: 1 });
    const header = page.locator('[data-site-search]');
    const input = header.locator('[data-search-input]');
    const slider = page.locator('#story [data-story-param=servings]');
    await slider.press('End');
    if (!(await input.isVisible())) await header.locator('[data-search-toggle]').press('Enter');
    await input.fill('delta');
    await header.locator('[role=alert] button').press('Enter');
    await header.locator('[data-search-hit]').first().waitFor();
    check(
      'Keyboard retry keeps the suggestions open, focus in search and the lesson edit intact',
      failed === 1 &&
        (await input.evaluate(node => node === document.activeElement)) &&
        (await input.inputValue()) === 'delta' &&
        (await slider.inputValue()) === '12'
    );
  });
};
