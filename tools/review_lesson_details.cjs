/* Check the text a reader sees after expanding the numbers, independent of
   the model and graph checks. Fresh pages also exercise the first motion change. */
'use strict';

module.exports = async function reviewLessonDetails(browser, url, report, isolate, check) {
  const context = await browser.newContext({
    viewport: { width: 1365, height: 900 },
    serviceWorkers: 'block',
    reducedMotion: 'no-preference'
  });
  try {
    await isolate(context, report, new URL(url).origin);
    const visit = async route => {
      const page = await context.newPage();
      page.setDefaultTimeout(15000);
      page.on('pageerror', error => report.runtimeErrors.push(String(error)));
      page.on('requestfailed', request =>
        report.failedRequests.push({ url: request.url(), error: request.failure()?.errorText })
      );
      await page.goto(url + '#' + route);
      return page;
    };

    for (const slug of ['ratio-scale', 'sphere-measurement']) {
      const page = await visit('card/' + slug);
      const play = page.locator('#story [data-play]').first();
      const input = page.locator('#story [data-story-param]').first();
      const start = await input.inputValue();
      await play.press('Enter');
      await page.waitForFunction(
        value => document.querySelector('#story [data-story-param]').value !== value,
        start
      );
      check(
        slug + ' is playing before the motion change',
        (await play.getAttribute('aria-pressed')) === 'true'
      );
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page
        .locator('#story [data-play][aria-pressed="false"]')
        .first()
        .waitFor({ timeout: 3000 });
      const paused = await input.inputValue();
      await page.waitForTimeout(320);
      check(
        slug + ' pauses on the first reduced-motion request',
        (await input.inputValue()) === paused
      );
      await page.close();
    }

    const page = await visit('workbench');
    async function details(scope) {
      const panel = page.locator(scope + ' .numeric-detail');
      await panel.waitFor();
      if (!(await panel.evaluate(el => el.open))) await panel.locator('summary').first().click();
      const output = panel.locator('.output');
      await output.waitFor();
      return (await output.innerText()).replace(/\s+/g, ' ');
    }
    for (const [id, formula, intermediate] of [
      ['0', 'f(g(3)) = 49', 'g(3) 7'],
      ['1', 'g(f(3)) = 19', 'f(3) 9']
    ]) {
      await page.locator('[data-work-active=work-' + id + ']').click();
      const text = await details('#workspace-playground');
      check(
        'Workbench details show ' + formula,
        text.includes(formula) && text.includes(intermediate)
      );
    }
    for (const [slug, expected] of [
      ['function-composition', ['f(g(3)) = 49', 'Composite output 49']],
      ['real-logarithm', ['Exponent y 3', 'Reconstruct x · bʸ 8']],
      ['derivative', ['finite quotient 12.61', 'Analytic derivative at a 12']],
      ['ratio-scale', ['Per portion 75 g']],
      ['linear-model', ['Added water 20 L']],
      ['exponential-change', ['Ideal image height 409.6 px']]
    ]) {
      await page.goto(url + '#card/' + slug + '/section/lab');
      await page
        .locator('#lab .lab[data-slug="' + slug + '"]')
        .first()
        .waitFor();
      const text = await details('#lab');
      check(
        slug + ' has the right quantities and units',
        !text.includes('Undefined') && expected.every(part => text.includes(part))
      );
    }
  } finally {
    await context.close();
  }
};
