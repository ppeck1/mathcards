/* Exercise the packaged Story player. The host receives only normal UI events.
   The authoring records supply an independent expectation for the active step. */
'use strict';
module.exports = async function reviewLessons(page, url) {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto(url + '#explore', { waitUntil: 'domcontentloaded' });
  // A hash change keeps the previous test's edits (including zero moles).
  // Start the authored-answer pass with fresh in-memory lesson state.
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('#main[data-app-ready]').waitFor();
  return page.evaluate(async () => {
    const counts = {
      quantitative: 0,
      targets: 0,
      explorations: 0,
      guides: 0,
      examples: 0,
      stages: 0
    };
    const issues = [];
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
    const guides = new Map(AtlasLocalCompletionData.records.map(r => [r.id, r]));
    for (const { slug, title } of AtlasCatalog.cards) {
      const changed = new Promise(resolve =>
        addEventListener('hashchange', resolve, { once: true })
      );
      location.hash = 'card/' + slug;
      await changed;
      const deadline = performance.now() + 8000;
      while (document.querySelector('#main[data-route-pending]') && performance.now() < deadline)
        await frame();
      await frame();
      const host = document.querySelector('#story');
      const fail = (why, state = 'play') => issues.push({ slug, state, why });
      if (!host || document.querySelector('#card-title')?.textContent !== title) {
        fail('Wrong route');
        continue;
      }
      const get = selector => host.querySelector(selector);
      // Games mount the companion story on first expansion.
      if (host.matches('details:not([open])')) {
        const opened = new Promise(resolve =>
          host.addEventListener('toggle', resolve, { once: true })
        );
        get('summary').click();
        await opened;
        await frame();
      }
      if (!get('[data-play]')) {
        fail('Story player missing');
        continue;
      }
      const press = () => get('[data-play]').click();
      const goal = () => get('.life-answer').dataset.goalState;
      const isWide = () => document.documentElement.scrollWidth > innerWidth + 1;
      const record = guides.get(slug);
      if (record) {
        counts.guides++;
        const choice = get('[data-story-choice="example"]');
        const slider = get('[data-story-param="stage"]');
        for (const [i, e] of record.examples.entries()) {
          choice.value = 'case-' + (i + 1);
          choice.dispatchEvent(new Event('change', { bubbles: true }));
          counts.examples++;
          const expressions = [
            e.steps[0].expression,
            e.steps
              .slice(1)
              .map(s => s.expression)
              .join('\n'),
            e.result
          ];
          const reasons = [
            e.steps[0].reason,
            e.steps
              .slice(1)
              .map(s => s.reason)
              .join(' '),
            e.interpretation
          ];
          const check = stage => {
            const state = choice.value + ' stage ' + stage;
            const formula = get('.guided-expression');
            if (
              Number(slider.value) !== stage ||
              get('[data-step][aria-current="step"]')?.dataset.step !== String(stage - 1) ||
              get('[data-guide-stage][opacity="1"]')?.dataset.guideStage !== String(stage) ||
              formula?.dataset.guideExpression !== String(stage)
            )
              fail('Stage mismatch', state);
            if (
              !formula?.textContent.trim() ||
              get('.life-answer-note').textContent !== reasons[stage - 1] ||
              get('[data-case-given]').textContent !== e.inputs ||
              get('[data-case-title]').textContent !== e.title ||
              get('[data-case-question]').textContent !== (e.question || '') ||
              !get('.life-scene figcaption').textContent.endsWith(reasons[stage - 1])
            )
              fail('Wrong example or reasoning', state);
            const expected = document.createElement('span');
            if (stage === 3) expected.textContent = expressions[2];
            else expected.innerHTML = AtlasMathDisplay.formula(expressions[stage - 1]);
            if (formula?.textContent !== expected.textContent) fail('Wrong calculation', state);
            if (goal() !== (stage === 3 ? 'reached' : 'pending')) fail('Wrong status', state);
            if (isWide()) fail('Horizontal overflow', state);
            counts.stages++;
          };
          for (const stage of [1, 2]) {
            slider.value = String(stage);
            for (const type of ['input', 'change'])
              slider.dispatchEvent(new Event(type, { bubbles: true }));
            check(stage);
          }
          press();
          check(3);
        }
      } else {
        const story = AtlasStoryLibrary.forSlug(slug);
        const exploration = story.goal?.kind === 'exploration';
        const expected = AtlasLifeStory.parametersAt(story, 1);
        const before = [...host.querySelectorAll('[data-story-choice]')].map(choice => [
          choice,
          choice.value
        ]);
        press();
        await frame();
        counts.quantitative++;
        if (exploration) counts.explorations++;
        else counts.targets++;
        if (goal() !== (exploration ? 'exploration' : 'reached')) fail('Wrong completion status');
        const slider = get('[data-story-param="' + story.timeline.key + '"]');
        if (!slider || Math.abs(Number(slider.value) - expected[story.timeline.key]) > 1e-8)
          fail('Wrong final input');
        if (before.some(([choice, value]) => choice.value !== value))
          fail('Playback changed the selected example');
        const note = get('.life-answer-note');
        const conclusion = story.conclusionTemplate
          ? AtlasLifeStory.formatTemplate(
              story.conclusionTemplate,
              AtlasStoryScenes.values(slug, expected)
            )
          : story.conclusion;
        if (
          !note.getClientRects().length ||
          !note.textContent.trim() ||
          note.textContent !== conclusion ||
          /\{\{|NaN|Unavailable/.test(note.textContent)
        )
          fail('Missing or unresolved answer');
        if (isWide()) fail('Horizontal overflow');
      }
    }
    return { width: innerWidth, ...counts, issues };
  });
};
