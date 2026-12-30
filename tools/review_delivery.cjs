/* Separate loopback-only diagnostics. These runs never count toward the native startup budget. */
'use strict';
const crypto = require('node:crypto');

module.exports = async function reviewDelivery(browser, url, report, isolate) {
  const origin = new URL(url).origin;
  const profile = { downloadMbps: 10, uploadMbps: 2, latencyMs: 80 };
  const measurements = [];
  report.delivery = { profile, measurements, interrupted: [] };
  function check(name, passed) {
    report.checks.push({ name, passed: !!passed });
    if (!passed) throw new Error(name);
  }

  async function session(test) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      serviceWorkers: 'block',
      reducedMotion: 'reduce'
    });
    try {
      await isolate(context, report, origin);
      const page = await context.newPage();
      page.setDefaultTimeout(45000);
      page.on('pageerror', error => report.runtimeErrors.push(String(error)));
      await test(page);
    } finally {
      await context.close();
    }
  }
  const unexpected = request =>
    report.failedRequests.push({ url: request.url(), error: request.failure()?.errorText });
  // Phase 7 transferred 4,608,233 encoded asset bytes before the first lesson.
  // Count the entry document as well so moving data inline cannot hide a regression.
  const initialBudget = 3_100_000;
  const assetRoot = new URL('assets/', url).href;
  const eager = report.web.assets.filter(asset => !asset.on_demand);
  const routes = [
    ['#explore', '[data-first-lesson]'],
    ['#card/ratio-scale', '#story [data-story-param=servings]'],
    ['#workbench', '#workspace-playground .visual-stage svg'],
    ['#card/stereo-vision', '#story .guided-expression', 250_000],
    ['#index/absolute-value', '.index-definition', 1_100_000]
  ];
  for (const [route, selector, extraBytes = 0] of routes)
    await session(async page => {
      page.on('requestfailed', unexpected);
      const requested = [];
      page.on('request', request => {
        if (request.url().startsWith(assetRoot)) requested.push(request.url());
      });
      const client = await page.context().newCDPSession(page);
      await client.send('Network.enable');
      await client.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: profile.latencyMs,
        downloadThroughput: profile.downloadMbps * 125000,
        uploadThroughput: profile.uploadMbps * 125000
      });
      await page.addInitScript(selector => {
        window.__deliveryReview = {};
        const observer = new MutationObserver(() => {
          if (document.querySelector('#main[data-app-ready]')) {
            window.__deliveryReview.contentAtReady = !!document.querySelector(selector);
            observer.disconnect();
            return;
          }
          const bar = document.querySelector('#main progress');
          if (
            !window.__deliveryReview.progressMs &&
            bar &&
            bar.getBoundingClientRect().width &&
            bar.getAttribute('aria-label')
          ) {
            window.__deliveryReview.progressMs = performance.now();
          }
        });
        observer.observe(document, {
          childList: true,
          subtree: true,
          attributeFilter: ['data-app-ready']
        });
      }, selector);
      await page.goto(url + route, { waitUntil: 'domcontentloaded' });
      await page.locator(selector).first().waitFor();
      await page.waitForFunction(() => window.__mathcardsReview.framesMs > 0);
      const values = await page.evaluate(() => {
        const resources = performance
          .getEntriesByType('resource')
          .filter(e => e.name.includes('/assets/'));
        return {
          assets: resources.length,
          encodedBytes: resources.reduce((sum, e) => sum + e.encodedBodySize, 0),
          htmlBytes: performance.getEntriesByType('navigation')[0].encodedBodySize,
          contentAtReady: window.__deliveryReview.contentAtReady,
          progressMs: Math.round(window.__deliveryReview.progressMs) || null,
          readyMs: Math.round(performance.getEntriesByName('mathcards-ready')[0].startTime),
          framesMs: Math.round(window.__mathcardsReview.framesMs)
        };
      });
      const totalBytes = values.encodedBytes + values.htmlBytes;
      const budgetBytes = initialBudget + extraBytes;
      measurements.push({ route, ...values, totalBytes, budgetBytes });
      check(
        route + ' mounted the requested content before reporting readiness',
        values.contentAtReady
      );
      const expected = [...eager];
      if (extraBytes) {
        const pack = route.startsWith('#index/')
          ? 'index'
          : await page.evaluate(
              slug => window.AtlasCatalog.cards.find(card => card.slug === slug).webPack,
              route.split('/')[1]
            );
        const extra = report.web.assets.find(asset => asset.on_demand === pack);
        check(route + ' declares its requested data', pack && extra);
        expected.push(extra);
      }
      check(
        route + ' requested only its required assets',
        requested.length === expected.length &&
          expected.every(asset => requested.includes(new URL(asset.path, url).href))
      );
      check(
        route + ' stayed within its compressed transfer budget',
        values.htmlBytes > 0 && totalBytes <= budgetBytes
      );
      check(
        route + ' fetched the declared assets at a constrained rate',
        values.assets === expected.length &&
          values.encodedBytes > 0 &&
          values.framesMs >= (0.85 * totalBytes) / (profile.downloadMbps * 125)
      );
      check(
        route + ' showed loading progress before readiness and cleared it',
        values.progressMs > 0 &&
          values.progressMs < values.readyMs &&
          !(await page.locator('#main progress').count())
      );
      check(
        route + ' opened at the candidate version',
        (await page.locator('[data-application-version]').innerText()) ===
          report.web.application_version
      );
    });

  // Fail one declared asset in a disposable tab. Nothing on disk is modified.
  for (const source of ['app.js', 'styles.css'])
    await session(async page => {
      const asset = report.web.assets.find(item => item.sources.includes(source));
      const target = new URL(asset.path, url).href;
      let omitted = 0;
      page.on('requestfailed', request => {
        if (request.url() === target && !omitted) omitted++;
        else unexpected(request);
      });
      await page.route(target, route => route.abort('failed'), { times: 1 });
      await page.goto(url + '#card/ratio-scale', { waitUntil: 'domcontentloaded' });
      const retry = page.getByRole('button', { name: 'Try again', exact: true });
      await retry.waitFor();
      await page.setViewportSize({ width: 320, height: 568 });
      check(
        source + ' recovery fits at 320 px and has touch-sized actions',
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth + 1 &&
            ['#main button', '.offline-download'].every(selector => {
              const rect = document.querySelector(selector).getBoundingClientRect();
              return (
                rect.height >= 44 && rect.width >= 44 && rect.top >= 0 && rect.bottom <= innerHeight
              );
            })
        )
      );
      check(
        source + ' interruption produced an explicit recovery action',
        omitted === 1 &&
          (await page
            .locator('#main[data-app-error]:not([data-app-ready]) [role=alert]')
            .isVisible())
      );
      if (source === 'app.js') {
        const [download] = await Promise.all([
          page.waitForEvent('download'),
          page.locator('.offline-download').click()
        ]);
        try {
          const hash = crypto.createHash('sha256');
          for await (const chunk of await download.createReadStream()) hash.update(chunk);
          check(
            'The recovery download matches the verified standalone file',
            hash.digest('hex') === report.offline.index_sha256
          );
        } finally {
          await download.delete();
        }
      }
      await retry.press('Enter');
      await page.locator('#main[data-app-ready] #story [data-story-param=servings]').waitFor();
      check(
        source + ' retry restored the lesson at its original address',
        page.url() === url + '#card/ratio-scale' &&
          !(await page.locator('#main[data-app-error]').count())
      );
      report.delivery.interrupted.push(source);
    });
  await require('./review_lazy_data.cjs')(session, url, report, check, unexpected);
  check(
    'No unexpected failed requests, external requests or runtime errors',
    !report.failedRequests.length && !report.outsideRequests.length && !report.runtimeErrors.length
  );
};
