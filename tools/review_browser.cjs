#!/usr/bin/env node
/* Optional local browser review. No browser or application starts on import. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const os = require('node:os');
const ROOT = path.resolve(__dirname, '..');
const BUDGET_MS = 1500;
const STARTUP_ROUTES = ['#explore', '#card/ratio-scale', '#workbench'];

function localURL(value) {
  const url = new URL(value);
  if (
    url.protocol !== 'http:' ||
    url.hostname !== '127.0.0.1' ||
    url.username ||
    url.password ||
    !['/', '/index.html'].includes(url.pathname) ||
    url.search ||
    url.hash
  )
    throw new TypeError('Use the loopback preview root, such as http://127.0.0.1:58617/.');
  url.pathname = '/';
  return url.href;
}
function parseArgs(args, environment = process.env) {
  const options = {
    url: 'http://127.0.0.1:58617/',
    playwright: environment.MATHCARDS_PLAYWRIGHT_MODULE || null,
    browserPath: environment.MATHCARDS_BROWSER_PATH || null,
    accessibility: null,
    delivery: false,
    startup: false,
    stories: false,
    lessons: false,
    help: false
  };
  const names = new Map([
    ['--url', 'url'],
    ['--playwright', 'playwright'],
    ['--accessibility', 'accessibility'],
    ['--browser-path', 'browserPath']
  ]);
  for (let index = 0; index < args.length; index++) {
    const flag = args[index];
    if (flag === '--startup') options.startup = true;
    else if (flag === '--delivery') options.delivery = true;
    else if (flag === '--stories') options.stories = true;
    else if (flag === '--lessons') options.lessons = true;
    else if (flag === '--help') options.help = true;
    else if (names.has(flag)) {
      const value = args[++index];
      if (!value || value.startsWith('--')) throw new TypeError('Missing value for ' + flag + '.');
      options[names.get(flag)] = value;
    } else throw new TypeError('Unknown option: ' + flag);
  }
  options.url = localURL(options.url);
  if (
    options.delivery &&
    (options.startup || options.stories || options.lessons || options.accessibility)
  )
    throw new TypeError('Run the constrained delivery review separately from other checks.');
  if (options.accessibility !== null) {
    if (!['chromium', 'firefox', 'webkit'].includes(options.accessibility))
      throw new TypeError('Choose chromium, firefox or webkit for the accessibility review.');
    if (options.startup || options.stories || options.lessons)
      throw new TypeError('Run the accessibility review separately from the Chromium sweeps.');
  }
  return options;
}
function validateIdentity(identity, expectedHash) {
  if (identity?.app !== 'mathcards' || identity.loopbackOnly !== true)
    throw new Error('The listener is not the bounded Mathcards preview.');
  if (!/^[a-f0-9]{64}$/.test(expectedHash) || identity.sha256 !== expectedHash)
    throw new Error('The preview differs from dist/web. Build and restart the web preview.');
}
function startupSummary(attempts) {
  const failed = attempts.filter(
    item => item.error || !Number.isFinite(item.framesMs) || item.framesMs >= BUDGET_MS
  );
  const times = attempts.map(item => item.framesMs).filter(Number.isFinite);
  return {
    attempts: attempts.length,
    passed: attempts.length === 9 && failed.length === 0,
    failed: failed.map(item => ({
      route: item.route,
      trial: item.trial,
      framesMs: item.framesMs,
      error: item.error
    })),
    minimumMs: times.length ? Math.min(...times) : null,
    maximumMs: times.length ? Math.max(...times) : null
  };
}
function driverFor(modulePath) {
  try {
    return require(modulePath || 'playwright');
  } catch {
    throw new Error(
      'Provide an existing Playwright installation with --playwright or MATHCARDS_PLAYWRIGHT_MODULE.'
    );
  }
}
function launchOptions(options) {
  return {
    headless: true,
    ...(options.browserPath ? { executablePath: options.browserPath } : {}),
    args: ['--disable-background-networking', '--no-first-run']
  };
}
async function isolate(context, report, origin) {
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === origin || ['data:', 'blob:', 'about:'].includes(url.protocol))
      return route.continue();
    report.outsideRequests.push(url.origin);
    return route.abort();
  });
  await context.routeWebSocket('**/*', socket => {
    report.outsideRequests.push('WebSocket');
    socket.close();
  });
  await context.addInitScript(() => {
    window.__mathcardsReview = {};
    const observer = new MutationObserver(() => {
      if (!document.querySelector('#main[data-app-ready]')) return;
      observer.disconnect();
      const selector = {
        '#explore': '[data-first-lesson]',
        '#card/ratio-scale': '#story [data-story-param=servings]',
        '#workbench': '#workspace-playground .visual-stage svg'
      }[location.hash];
      window.__mathcardsReview.contentAtReady = !!selector && !!document.querySelector(selector);
      requestAnimationFrame(() => {
        window.__mathcardsReview.firstFrameMs = performance.now();
        requestAnimationFrame(() => {
          window.__mathcardsReview.framesMs = performance.now();
        });
      });
    });
    observer.observe(document, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-app-ready']
    });
  });
}
// Host load includes Chrome. It provides context and never gates a run
// or changes the navigation-to-frame measurement.
function cpuSnapshot() {
  try {
    const rows = os.cpus();
    let idle = 0,
      total = 0;
    for (const { times } of rows) {
      idle += times.idle;
      total += times.idle + times.user + times.sys + times.nice + times.irq;
    }
    return { count: rows.length, idle, total };
  } catch {
    return null;
  }
}
function hostBusyPercent(start, end) {
  if (!start?.count || start.count !== end?.count) return null;
  const elapsed = end.total - start.total;
  const idle = end.idle - start.idle;
  if (!(elapsed > 0 && idle >= 0 && idle <= elapsed)) return null;
  return Math.round(1000 * (1 - idle / elapsed)) / 10;
}
async function coldStarts(driver, options, report) {
  for (const route of STARTUP_ROUTES)
    for (let trial = 1; trial <= 3; trial++) {
      const attempt = { route, trial };
      report.startup.push(attempt);
      const cpu = cpuSnapshot();
      let browser;
      try {
        browser = await driver.chromium.launch(launchOptions(options));
        const context = await browser.newContext({
          viewport: { width: 1365, height: 900 },
          serviceWorkers: 'block'
        });
        await isolate(context, report, new URL(options.url).origin);
        const page = await context.newPage();
        page.on('pageerror', error => report.runtimeErrors.push(String(error)));
        await page.goto(options.url + route, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction(() => window.__mathcardsReview.framesMs > 0, null, {
          timeout: 15000
        });
        Object.assign(
          attempt,
          await page.evaluate(() => {
            const navigation = performance.getEntriesByType('navigation')[0];
            const assets = performance
              .getEntriesByType('resource')
              .filter(entry => entry.name.includes('/assets/'));
            const last = assets.sort((a, b) => b.responseEnd - a.responseEnd)[0];
            return {
              contentAtReady: window.__mathcardsReview.contentAtReady,
              documentMs: navigation.responseEnd,
              totalBytes:
                navigation.encodedBodySize + assets.reduce((n, e) => n + e.encodedBodySize, 0),
              framesMs: window.__mathcardsReview.framesMs,
              firstFrameMs: window.__mathcardsReview.firstFrameMs,
              lastAssetMs: last?.responseEnd,
              lastAsset: last && {
                name: last.name.split('/').pop(),
                requestedMs: last.requestStart,
                firstByteMs: last.responseStart,
                serverMs: last.serverTiming.find(t => t.name === 'preview')?.duration
              },
              readyMs: performance.getEntriesByName('mathcards-ready')[0]?.startTime
            };
          })
        );
        if (!attempt.contentAtReady || !Number.isFinite(attempt.readyMs))
          attempt.error = 'The requested page was incomplete at readiness.';
      } catch (error) {
        attempt.error = String(error.message || error);
      } finally {
        attempt.hostBusyPercent = hostBusyPercent(cpu, cpuSnapshot());
        await browser?.close();
      }
    }
  report.startupSummary = startupSummary(report.startup);
}
async function smoke(driver, options, report) {
  const browser = await driver.chromium.launch(launchOptions(options));
  report.browserVersion = browser.version();
  const check = (name, value) => {
    report.checks.push({ name, passed: !!value });
    if (!value) throw new Error(name);
  };
  try {
    const context = await browser.newContext({
      viewport: { width: 1365, height: 900 },
      reducedMotion: 'reduce',
      serviceWorkers: 'block'
    });
    await isolate(context, report, new URL(options.url).origin);
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    page.on('pageerror', error => report.runtimeErrors.push(String(error)));
    page.on('requestfailed', request =>
      report.failedRequests.push({ url: request.url(), error: request.failure()?.errorText })
    );
    const go = async (hash, selector) => {
      await page.goto(options.url + hash, { waitUntil: 'domcontentloaded' });
      await page.locator(selector).first().waitFor();
    };
    await require('./review_discovery.cjs')(page, go, check);
    await go('#explore', '[data-explore-browser]');
    check(
      'Six suggested paths are available',
      (await page.locator('.learning-path').count()) === 6
    );
    check(
      'Hero reading is not a second live channel',
      (await page.locator('#demo-value').getAttribute('aria-live')) === 'off'
    );
    await page.locator('[data-explore-paths] > summary').focus();
    await page.keyboard.press('Enter');
    await page.locator('[data-explore-path-link]').first().focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(
      () => document.getElementById('card-title')?.textContent === 'Ratio & scale'
    );
    check('Native path activation enters the lesson', page.url().endsWith('#card/ratio-scale'));
    await go('#card/sphere-measurement', '#story [data-story-param=radius]');
    const radius = page.locator('#story [data-story-param=radius]');
    await radius.focus();
    await page.keyboard.press('End');
    check('Native Story input responds', (await radius.inputValue()) === '5');
    await page.locator('.card-options > summary').click();
    await page.locator('#capture-top').click();
    await page.locator('#note-text').fill('Synthetic repository browser review');
    await page.locator('#capture-form button[type=submit]').click();
    await page.waitForFunction(() => !document.getElementById('capture-dialog').open);
    await go('#notebook', '[data-notebook-view]');
    check(
      'Saving creates one synthetic observation',
      (await page.locator('[data-notebook-note]').count()) === 1
    );
    await page.locator('[data-reopen]').click();
    await page.locator('#story [data-story-param=radius]').waitFor();
    check(
      'Reopen restores the visible Story value',
      (await page.locator('#story [data-story-param=radius]').inputValue()) === '5'
    );
    await page.locator('[data-lesson-section=connections]').click();
    await page.locator('#observe').check();
    await page.locator('#reveal-connections').focus();
    await page.keyboard.press('Space');
    check(
      'Revealing relationships retains focus in the revealed section',
      await page.evaluate(() => document.activeElement?.id === 'connections')
    );
    await go('#card/sphere-measurement/section/unavailable-browser-review', '#card-title');
    await page.waitForFunction(
      () =>
        document.getElementById('toast')?.textContent === 'That section or example is unavailable.'
    );
    check(
      'A fallback explanation survives its programmatic focus handoff',
      await page.locator('#toast').isVisible()
    );
    await page.keyboard.press('Tab');
    check(
      'The next native keyboard intent dismisses passive feedback',
      !(await page.locator('#toast').isVisible())
    );
    await page.setViewportSize({ width: 1280, height: 900 });
    await go('#card/function-composition', '#story [data-play]');
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    check(
      'The header fits with a doubled root font',
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)
    );
    const storyPlay = page.locator('#story [data-play]');
    await storyPlay.focus();
    await storyPlay.scrollIntoViewIfNeeded();
    check(
      'A tall story panel keeps its focused playback control visible',
      await storyPlay.evaluate(node => {
        const r = node.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= innerHeight;
      })
    );
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '';
    });
    await go('#workbench', '#workspace-playground .visual-stage');
    check(
      'Workbench uses one visual host',
      (await page.locator('#workspace-playground .lab').count()) === 1
    );
    check(
      'Timeline reading keeps its live channel off',
      (await page.locator('.timeline-value').getAttribute('aria-live')) === 'off'
    );
    await page.locator('.focus-toggle').click();
    check(
      'Expanded playground is a modal dialog',
      (await page.locator('.lab[role=dialog][aria-modal=true]').count()) === 1
    );
    await page.keyboard.press('Escape');
    check(
      'Escape restores the Focus control',
      await page.locator('.focus-toggle').evaluate(node => document.activeElement === node)
    );
    await go('#index', '.math-index');
    check(
      'Index keeps its result page bounded',
      (await page.locator('[data-index-entry]').count()) === 60
    );
    check(
      'Closed symbol catalog has no glyph controls',
      (await page.locator('[data-index-symbol]').count()) === 0
    );
    await page.locator('[data-index-search]').fill('delta');
    check(
      'Definition search returns entries',
      (await page.locator('[data-index-entry]').count()) > 0
    );
    await page.setViewportSize({ width: 390, height: 900 });
    await go('#index/absolute-value', '[data-index-results]');
    const results = page.locator('[data-index-results]');
    const list = page.locator('[data-index-list]');
    check(
      'Direct phone definitions lead with the entry, with filters available on demand',
      !(await list.isVisible()) &&
        !(await page.locator('[data-index-options]').isVisible()) &&
        (await page.locator('[data-index-detail]').evaluate(el => el.getBoundingClientRect().top)) <
          500
    );
    await results.press('Enter');
    await page.locator('[data-index-search]').fill('a');
    const choice = list.locator('[data-index-entry]').nth(15);
    await choice.focus();
    const position = await list.evaluate(el => el.scrollTop);
    await choice.press('Enter');
    check(
      'A phone result focuses its definition',
      (await page.locator('[data-index-detail]').evaluate(el => el === document.activeElement)) &&
        !(await list.isVisible())
    );
    await results.press('Enter');
    check(
      'Results restores the phone query, scroll position and focused entry',
      (await page.locator('[data-index-search]').inputValue()) === 'a' &&
        position > 0 &&
        (await list.evaluate(el => el.scrollTop)) === position &&
        (await choice.evaluate(el => el === document.activeElement))
    );
    await go('#index/' + 'unavailable'.repeat(30), '[data-index-unavailable]');
    check(
      'An unavailable definition link never displays an unrelated definition',
      (await page.locator('.index-definition').count()) === 0
    );
    check(
      'A long unavailable-link explanation fits the phone viewport',
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)
    );
    await page.locator('[data-index-search]').fill('delta');
    check(
      'An explicit search recovers an unavailable definition link',
      (await page.locator('[data-index-unavailable]').count()) === 0 &&
        (await page.locator('.index-definition').count()) === 1
    );
    await go('#search/area', '.search-page');
    const firstLesson = page.locator('main [data-search-hit][href^="#card/"]').first();
    check(
      'A title word that doubles as notation follows the Explore learning order',
      (await firstLesson.getAttribute('href')) === '#card/triangle-measurement'
    );
    await go('#search/ratio', '[data-search-show=card]');
    check(
      'A broad search surfaces its introductory lesson alongside definitions',
      (await firstLesson.getAttribute('href')) === '#card/ratio-scale' &&
        (await page.locator('main [data-search-hit][href^="#index/"]').count()) > 0
    );
    await page.locator('[data-search-show=card]').click();
    await page.locator('[data-search-page="2"]').focus();
    await page.keyboard.press('Enter');
    const secondPage = await firstLesson.getAttribute('href');
    await page.keyboard.press('Enter');
    await page.locator('#card-title').waitFor();
    await page.goBack();
    check(
      'Returning from the keyboard-selected result restores the lesson page',
      (await firstLesson.getAttribute('href')) === secondPage &&
        (await page.locator('[data-search-kind=card]').getAttribute('aria-pressed')) === 'true'
    );
    await go('#card/ideal-mixing-entropy', '#story [data-play]');
    await page.locator('#story [data-play]').click();
    check(
      'The entropy example plays to an equal mixture and recognizes the maximum',
      (await page.locator('#story [data-story-param=fraction]').inputValue()) === '0.5' &&
        (await page.locator('#story .life-answer').getAttribute('data-goal-state')) === 'reached'
    );
    await page.locator('#story [data-story-param=moles]').focus();
    await page.keyboard.press('Home');
    check(
      'The empty preparation explains why there is no unique maximum',
      (await page.locator('#story .life-answer').getAttribute('data-goal-state')) ===
        'unavailable' &&
        (await page.locator('#story .life-answer-note').textContent()).includes('zero moles')
    );
    for (const [hash, selector] of [
      ['#subjects', '.subject-browser'],
      ['#atlas', '.atlas-explorer'],
      ['#search/entropy', '.search-page']
    ]) {
      await go(hash, selector);
      check(hash + ' opens', (await page.locator(selector).count()) > 0);
    }
    for (const [hash, selector] of [
      ['#card/triangle-measurement', '#story [data-play]'],
      ['#workbench', '.visual-stage'],
      ['#index', '.math-index'],
      ['#search/entropy', '.search-page']
    ]) {
      await page.setViewportSize({ width: 320, height: 900 });
      await go(hash, selector);
      check(
        hash + ' has no page overflow at 320 CSS pixels',
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)
      );
    }
    await require('./review_continuity.cjs')(page, go, check);
    await require('./review_backup.cjs')(page, go, check);
    if (options.stories) {
      report.storyLabels = await require('./review_story_labels.cjs')(page, options.url);
      for (const result of report.storyLabels) {
        check(
          'Story labels fit at ' + result.width + ' CSS pixels',
          result.lessons.length >= 53 && !result.small10 && !result.issues.length
        );
      }
    }
    if (options.lessons) {
      await require('./review_lesson_details.cjs')(browser, options.url, report, isolate, check);
      report.lessons = await require('./review_lesson_alignment.cjs')(page, options.url);
      const { quantitative, guides, examples, stages, issues } = report.lessons;
      check(
        'Every question reaches a visible answer or a guided result',
        quantitative + guides === report.offline.cards &&
          examples === 5 * guides &&
          stages === 3 * examples &&
          !issues.length
      );
    }
    check('No unexpected runtime errors', report.runtimeErrors.length === 0);
    check('No failed local requests', report.failedRequests.length === 0);
    check('No outside requests', report.outsideRequests.length === 0);
  } finally {
    await browser.close();
  }
}
async function main(args = process.argv.slice(2)) {
  const options = parseArgs(args);
  if (options.help) {
    console.log(
      'Local Mathcards browser review\n\nnode tools/review_browser.cjs [--url http://127.0.0.1:58617/] [--playwright PATH] [--browser-path PATH] [--delivery] [--startup] [--stories] [--lessons] [--accessibility chromium|firefox|webkit]\n\nUses fresh isolated profiles and synthetic notes. Run --delivery separately for simulated bandwidth, retry and offline download checks. Run --accessibility separately to check keyboard focus, touch emulation and enlarged text in one engine. --startup adds all nine cold launches against the unchanged 1500ms native-frame budget. --stories checks compact diagrams at four phone widths and every opening Story at 320 and 390 px. --lessons plays every Story and checks all five cases of each guided lesson. An existing Playwright installation is required. Every run writes a separate JSON receipt under qa-browser-review/.'
    );
    return;
  }
  const report = {
    date: new Date().toISOString(),
    url: options.url,
    scope: options.accessibility
      ? 'Isolated local browser with touch emulation and synthetic data. Physical devices, speech and Safari require separate review.'
      : 'Local isolated Chromium and synthetic notes. No user profile, actual speech, physical phone or Safari review.',
    checks: [],
    startup: [],
    runtimeErrors: [],
    failedRequests: [],
    outsideRequests: []
  };
  const folder = path.join(ROOT, 'qa-browser-review');
  const destination = path.join(folder, report.date.replace(/[:.]/g, '-') + '.json');
  try {
    report.offline = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'dist/build-manifest.json'), 'utf8')
    );
    report.web = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'dist/web/build-manifest.json'), 'utf8')
    );
    const digest = crypto
      .createHash('sha256')
      .update(fs.readFileSync(path.join(ROOT, 'dist/web/index.html')))
      .digest('hex');
    if (digest !== report.web.index_sha256)
      throw new Error('The local web artifact does not match its manifest.');
    const response = await fetch(new URL('__mathcards_preview__', options.url), {
      signal: AbortSignal.timeout(5000),
      redirect: 'error'
    });
    if (!response.ok) throw new Error('The local preview identity request failed.');
    validateIdentity(await response.json(), digest);
    const driver = driverFor(options.playwright);
    if (options.startup) await coldStarts(driver, options, report);
    if (options.delivery) {
      const browser = await driver.chromium.launch(launchOptions(options));
      try {
        report.browserVersion = browser.version();
        await require('./review_delivery.cjs')(browser, options.url, report, isolate);
      } finally {
        await browser.close();
      }
    } else if (options.accessibility) {
      const browser = await driver[options.accessibility].launch({
        headless: true,
        ...(options.browserPath ? { executablePath: options.browserPath } : {})
      });
      try {
        report.engine = options.accessibility;
        report.browserVersion = browser.version();
        const context = await browser.newContext({
          viewport: { width: 320, height: 740 },
          hasTouch: true,
          isMobile: options.accessibility !== 'firefox',
          reducedMotion: 'reduce',
          serviceWorkers: 'block'
        });
        await isolate(context, report, new URL(options.url).origin);
        await require('./review_accessibility.cjs')(await context.newPage(), options.url, report);
      } finally {
        await browser.close();
      }
    } else await smoke(driver, options, report);
    report.passed =
      (!options.startup || report.startupSummary.passed) &&
      !report.runtimeErrors.length &&
      !report.failedRequests.length &&
      !report.outsideRequests.length;
  } catch (error) {
    report.passed = false;
    report.error = String(error.stack || error);
  } finally {
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(destination, JSON.stringify(report, null, 2) + '\n');
    console.log(
      JSON.stringify(
        {
          passed: report.passed,
          checks: report.checks.length,
          startup: report.startupSummary || null,
          receipt: destination,
          error: report.error || null
        },
        null,
        2
      )
    );
    if (!report.passed) process.exitCode = 1;
  }
}
if (require.main === module)
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
else
  module.exports = Object.freeze({
    localURL,
    parseArgs,
    validateIdentity,
    startupSummary,
    hostBusyPercent,
    BUDGET_MS
  });
