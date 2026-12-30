/* A newcomer in the isolated smoke-test tab, before the first lesson opens. */
'use strict';
module.exports = async function reviewDiscovery(page, go, check) {
  const start = page.locator('[data-first-lesson]');
  const preview = page.locator('#demo-x');
  const story = page.locator('#story [data-story-param=servings]');
  await page.setViewportSize({ width: 320, height: 568 });
  await go('#notebook', '[data-notebook-empty]');
  check(
    'An empty notebook offers Ratio and Import, with exports tucked away',
    (await page.locator('[data-notebook-empty] a[href="#card/ratio-scale"]').isVisible()) &&
      (await page.locator('#restore').isVisible()) &&
      !(await page.locator('#backup').isVisible()) &&
      !(await page.locator('#note-count').isVisible())
  );
  await go('#explore', '[data-first-lesson]');
  const toggle = page.locator('[data-search-toggle]');
  const search = page.locator('[data-site-search] [data-search-input]');
  await toggle.press('Enter');
  check(
    'Compact search opens with keyboard focus',
    await search.evaluate(el => el === document.activeElement)
  );
  await search.press('Escape');
  check(
    'Empty search returns to its trigger',
    (await toggle.evaluate(el => el === document.activeElement)) && !(await search.isVisible())
  );
  check(
    'The first lesson fits the opening 320 by 568 screen',
    await start.evaluate(a => {
      const rect = a.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.bottom <= innerHeight &&
        rect.height >= 44 &&
        a.hash === '#card/ratio-scale' &&
        document.documentElement.scrollWidth <= innerWidth + 1
      );
    })
  );
  await preview.press('ArrowRight');
  await preview.press('ArrowRight');
  check(
    'Two extra bowls add 150 g to the original 300 g',
    (await page.locator('.recipe-bowls .extra.filled').count()) === 2 &&
      (await page.locator('[data-mass]').innerText()) === '450 g' &&
      (await preview.getAttribute('aria-valuetext')) === '6 portions, 450 grams of flour'
  );
  await start.press('Enter');
  await story.waitFor();
  check(
    'The first Story inherits the preview and shows the same amount',
    (await story.inputValue()) === '6' && (await page.locator('#story').innerText()).includes('450')
  );
  await story.press('End');
  await page.goBack();
  await start.waitFor();
  check(
    'Back retains the preview and identifies the returning lesson',
    (await preview.inputValue()) === '6' && (await start.innerText()).startsWith('Return')
  );
  await preview.press('Home');
  await start.press('Enter');
  await story.waitFor();
  check(
    'An earlier Story setting takes priority over a new preview',
    (await story.inputValue()) === '12'
  );
  await page.locator('.lesson-path a[href="#explore/paths"]').press('Enter');
  const summary = page.locator('[data-explore-paths] > summary');
  await summary.waitFor();
  check(
    'All learning paths focuses six first lessons with the later steps folded',
    (await summary.evaluate(
      s =>
        document.activeElement === s && s.parentElement.open && s.getBoundingClientRect().top < 80
    )) && (await page.locator('[data-explore-path-link]:visible').count()) === 6
  );
  await page.locator('.learning-path details summary').first().press('Enter');
  check(
    'Later lessons remain available by keyboard',
    await page.locator('[data-explore-path-link][href="#card/linear-model"]').isVisible()
  );
  await page.locator('[data-explore-query]').fill('math basics');
  await page.waitForSelector('[data-explore-card="set"]');
  const starts = await page
    .locator('[data-explore-card]')
    .evaluateAll(cards => cards.map(a => a.hash).sort());
  await go('#search/beginner', '[data-search-show=card]');
  await page.locator('[data-search-show=card]').click();
  await page.waitForSelector('[data-search-hit][href="#card/vector"]');
  const hits = await page
    .locator('#main [data-search-hit][href^="#card/"]')
    .evaluateAll(cards => cards.map(a => a.hash).sort());
  check(
    'Explore and global search offer the same six starting lessons',
    starts.length === 6 && JSON.stringify(starts) === JSON.stringify(hits)
  );
  await go('#subjects', '[data-subject-starter]');
  await page.locator('[data-subject-starter]').press('Enter');
  await story.waitFor();
  check(
    'The Subjects suggestion returns to the same Story settings',
    (await story.inputValue()) === '12'
  );
  await page.setViewportSize({ width: 1365, height: 900 });
};
