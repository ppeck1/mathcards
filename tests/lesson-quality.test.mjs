import test from 'node:test';
import assert from 'node:assert/strict';
import Stories from '../src/story-library.js';
import Scenes from '../src/story-scenes.js';
import Player from '../src/life-story.js';
import Modules from '../src/playground-modules.js';
import Guide from '../src/local-completion.js';
import Data from '../src/local-completion-data.js';

const quantitative = Stories.all().filter(s => !s.presentation?.guided);
const answer = (story, p) =>
  Player.formatTemplate(story.conclusionTemplate || story.conclusion, Scenes.values(story.slug, p));

test('the Story offers each open exploration its independent choices, with no trial controls or duplicates', () => {
  for (const story of quantitative) {
    const choices = Player.storyChoices(story, Modules.get(story.slug).controls);
    assert.equal(new Set(choices.map(c => c.key)).size, choices.length);
    const html = Player.markup(story, story.parameters);
    if (story.title === story.question)
      assert.ok(!html.includes('class="life-question"'), story.slug);
    for (const { key, options } of choices) {
      assert.ok(html.includes('data-story-choice="' + key + '"'), story.slug);
      for (const option of options) {
        const base = { ...story.parameters, [key]: option.value };
        const end = Player.parametersAt(story, 1, base);
        assert.equal(end[key], option.value);
        const values = Scenes.values(story.slug, end);
        if (story.slug === 'path-cycle' && option.value === 'invalid') {
          assert.equal(Player.goalState(story, end, values).kind, 'unavailable');
          assert.match(values.errors[0].message, /not an edge/);
          continue;
        }
        assert.equal(values.valid, true, story.slug + ' ' + option.value);
        assert.doesNotMatch(answer(story, end), /Unavailable|undefined|NaN|\{\{/, story.slug);
      }
    }
  }
  const keys = id => Player.storyChoices(Stories.forSlug(id)).map(c => c.key);
  assert.deepEqual(keys('meet-join'), ['operation']);
  assert.deepEqual(keys('hysteresis'), ['history']);
  assert.deepEqual(keys('repeated-games'), ['strategyA', 'strategyB']);
  assert.deepEqual(keys('sponge-duel'), ['first']);
  assert.deepEqual(keys('function-composition'), []);
});

test('camera examples use one depth scale and withhold unsupported distances', () => {
  const id = 'stereo-vision';
  const st = Guide.forSlug(id);
  assert.doesNotMatch(st.context, /move the marker/i);
  for (const compact of [false, true]) {
    const widths = [];
    for (const [i, z] of [6, 3, 12, null, null].entries()) {
      const p = { stage: 3, example: 'case-' + (i + 1) };
      const r = Guide.evaluate(id, p);
      const drawing = Guide.render(id, p, { compact });
      assert.match(r.caseQuestion, /\?$/);
      const bar = html => Number(html.match(/data-depth-bar=""[^>]* width="([.\d]+)"/)[1]);
      widths.push(bar(drawing));
      assert.equal(bar(Guide.render(id, { ...p, stage: 1 }, { compact })), 0);
      if (z === null) assert.equal(bar(drawing), 0);
      else assert.equal(r.caseResult, 'Depth = ' + z + ' length units.');
    }
    assert.ok(widths[0] > 0);
    assert.equal(widths[0], widths[1] * 2);
    assert.equal(widths[2], widths[0] * 2);
  }
});

test('each worked path pairs its active expression and explanation with the chosen case, through playback', () => {
  for (const r of Data.records) {
    const s = Stories.forSlug(r.id);
    for (const [i, e] of r.examples.entries()) {
      const base = { stage: 1, example: 'case-' + (i + 1) };
      for (const t of [0, 0.5, 1]) {
        const p = Player.parametersAt(s, t, base);
        const result = Scenes.values(r.id, p);
        const html = Guide.render(r.id, p, { compact: true });
        assert.equal(p.stage, 1 + t * 2);
        assert.equal(p.example, base.example);
        assert.equal(result.caseGiven, e.inputs);
        assert.equal(result.caseTitle, e.title);
        assert.equal(result.caseResult, e.result);
        assert.equal(Player.formatTemplate(s.conclusionTemplate, result), e.interpretation);
        const row = s.steps[p.stage - 1];
        const expected =
          p.stage === 3
            ? e.result
            : p.stage === 1
              ? e.steps[0].expression
              : e.steps
                  .slice(1)
                  .map(x => x.expression)
                  .join('\n');
        assert.equal(Player.formatTemplate(row.formula, result), expected);
        assert.ok(html.includes('data-guide-stage="' + p.stage + '" opacity="1"'), r.id);
        assert.ok(html.includes('data-guide-expression="' + p.stage + '"'), r.id);
        assert.equal(Player.goalState(s, p, result).reached, t === 1);
      }
    }
  }
});

test('playback respects a smaller available group, including the empty selection', () => {
  for (const id of ['permutation-count', 'binomial-coefficient']) {
    const s = Stories.forSlug(id),
      k = s.timeline.key;
    for (const available of [0, 1, 2, 5, 8]) {
      const base = { ...s.parameters, available, [k]: 0 };
      for (const t of [0, 0.25, 0.5, 0.75, 1]) {
        const p = Player.parametersAt(s, t, base);
        assert.equal(p.available, available);
        assert.ok(p[k] <= available);
        assert.ok(Scenes.values(id, p).valid);
        if (t === 1) assert.equal(p[k], Math.min(available, s.timeline.to));
      }
    }
  }
});

test('the quantity asked about moves in the advertised direction while other inputs stay put', () => {
  const ends = id => {
    const s = Stories.forSlug(id);
    return [0, 1].map(t => Scenes.values(id, Player.parametersAt(s, t)));
  };
  const [binary, decimal] = ends('numeral-system');
  assert.equal(binary.base, 2);
  assert.equal(decimal.base, 10);
  assert.equal(binary.output, decimal.output);
  assert.notEqual(binary.representation, decimal.representation);
  const [red, violet] = ends('photon-energy');
  assert.ok(red.wavelength > violet.wavelength);
  assert.ok(Math.abs(violet.output / red.output - 2) < 1e-10);
  const fold = Stories.forSlug('fold-bifurcation');
  assert.ok(fold.timeline.from > fold.timeline.to);
  for (const s of quantitative) {
    const start = Player.parametersAt(s, 0),
      end = Player.parametersAt(s, 1);
    assert.notDeepEqual(start, end, s.slug);
    assert.ok(Scenes.values(s.slug, end).valid, s.slug);
    for (const key of Object.keys(start))
      if (key !== s.timeline.key) assert.equal(end[key], start[key], s.slug);
  }
});
