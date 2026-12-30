import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Player = require('../src/life-story.js');
const Stories = require('../src/story-library.js');
const Everyday = require('../src/life-stories.js');
const Models = require('../src/models.js');
const Scenes = require('../src/story-scenes.js');

test('all quantitative stories separate a named answer from an open exploration', () => {
  for (const story of Stories.all()) {
    if (story.presentation?.guided) continue;
    const last = Player.parametersAt(story, 1),
      goal = Player.goalState(story, last);
    if (goal.kind === 'exploration') {
      assert.equal(story.goal.kind, 'exploration', story.slug);
      assert.equal(Player.goalState(story, story.parameters).reached, false, story.slug);
    } else {
      assert.equal(goal.reached, true, story.slug + ' should finish at its authored answer');
    }
    assert.ok((story.conclusionTemplate || story.conclusion)?.trim(), story.slug);
    for (const progress of [0, 0.5, 1]) {
      const parameters = Player.parametersAt(story, progress),
        values = Scenes.values(story.slug, parameters);
      if (!values.valid) {
        assert.equal(Player.goalState(story, parameters, values).kind, 'unavailable', story.slug);
        continue;
      }
      if (story.conclusionTemplate) {
        const text = Player.formatTemplate(story.conclusionTemplate, values);
        assert.doesNotMatch(text, /Unavailable|undefined|NaN|\{\{/, story.slug);
      }
    }
  }
});

test('the mixing target follows the entropy maximum across positive amounts and temperatures', () => {
  const story = Stories.forSlug('ideal-mixing-entropy');
  assert.equal(story.parameters.fraction, 0.25, 'keep the authored example');
  assert.equal(Player.goalState(story, story.parameters).reached, false);
  for (const temperature of [250, 300, 600])
    for (const moles of [0.05, 2, 4]) {
      const end = Player.parametersAt(story, 1, { ...story.parameters, temperature, moles });
      assert.deepEqual(end, { fraction: 0.5, temperature, moles });
      const maximum = Models.evaluate(story.slug, end).output;
      assert.ok(Math.abs(maximum - moles * 8.31446261815324 * Math.LN2) < 1e-12);
      for (const fraction of [0, 0.25, 0.49, 0.5, 0.51, 0.75, 1]) {
        const p = { ...end, fraction };
        assert.equal(Player.goalState(story, p).reached, fraction === 0.5);
        if (fraction !== 0.5) assert.ok(Models.evaluate(story.slug, p).output < maximum);
      }
    }
  for (const fraction of [0, 0.5, 1]) {
    const p = { ...story.parameters, moles: 0, fraction };
    assert.equal(Models.evaluate(story.slug, p).output, 0);
    assert.deepEqual(Player.goalState(story, p), { kind: 'unavailable', reached: false });
  }
});

test('loading a cart animates its mass at the chosen velocity, including rest and reversal', () => {
  const story = Stories.forSlug('linear-momentum');
  assert.equal(story.timeline.key, 'mass');
  assert.equal(Stories.linksFor(story.slug).variableKey, 'mass');
  assert.equal(story.variables[0].key, 'mass');
  assert.match(story.calculation[0].template, /\{\{mass\}\}/);
  for (const [vx, vy] of [
    [1, 1],
    [-2, 1.5],
    [0, 0]
  ]) {
    const initial = { mass: 3, vx, vy };
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const p = Player.parametersAt(story, t, initial);
      assert.deepEqual(p, { mass: 2 + 2 * t, vx, vy });
      const r = Models.evaluate(story.slug, p);
      assert.equal(r.px, p.mass * vx);
      assert.equal(r.py, p.mass * vy);
      assert.ok(Math.abs(r.output - p.mass * Math.hypot(vx, vy)) < 1e-12);
    }
    assert.deepEqual(initial, { mass: 3, vx, vy });
  }
});

test('sphere playback demonstrates doubling without turning an exploration into a hidden target', () => {
  const story = Stories.forSlug('sphere-measurement');
  assert.equal(story.timeline.from, 1);
  assert.equal(story.timeline.to, 2);
  assert.equal(story.variables[0].min, 0.25);
  assert.equal(story.variables[0].max, 5);
  for (const radius of [0.25, 1, 2, 5])
    assert.deepEqual(Player.goalState(story, { radius }), {
      kind: 'exploration',
      reached: false
    });
  const initial = Player.parametersAt(story, 0),
    end = Player.parametersAt(story, 1);
  assert.equal(
    Models.evaluate(story.slug, end).volume / Models.evaluate(story.slug, initial).volume,
    8
  );
  assert.equal(
    Models.evaluate(story.slug, end).surfaceArea / Models.evaluate(story.slug, initial).surfaceArea,
    4
  );
});

test('authored questions still require their named settings independently of reaching a playback endpoint', () => {
  for (const story of Everyday.all()) {
    assert.deepEqual(Player.goalState(story, story.parameters), { kind: 'target', reached: true });
    assert.deepEqual(Player.goalState(story, Player.parametersAt(story, 0)), {
      kind: 'target',
      reached: false
    });
  }
  const story = Everyday.forSlug('function-composition');
  assert.deepEqual(Player.goalState(story, { ...story.parameters, m: 3 }), {
    kind: 'target',
    reached: false
  });
  const demonstration = {
    parameters: { x: 2, fixed: 1 },
    timeline: { key: 'x', from: 0, to: 5 }
  };
  assert.deepEqual(Player.goalState(demonstration, { x: 2, fixed: 1 }), {
    kind: 'target',
    reached: true
  });
  assert.deepEqual(Player.goalState(demonstration, { x: 5, fixed: 1 }), {
    kind: 'target',
    reached: false
  });
  assert.deepEqual(
    Player.goalState({ ...demonstration, goal: { kind: 'exploration' } }, { x: 2, fixed: 1 }),
    {
      kind: 'exploration',
      reached: false
    }
  );
  const target = { ...demonstration, goal: { kind: 'target', parameters: { x: 3 } } };
  assert.deepEqual(Player.goalState(target, { x: 3, fixed: 7 }), { kind: 'target', reached: true });
  assert.deepEqual(Player.goalState(target, { x: 5, fixed: 1 }), {
    kind: 'target',
    reached: false
  });
});

test('guided reasoning completion is its explanation stage, not a model parameter target', () => {
  const story = { presentation: { guided: true } };
  assert.deepEqual(Player.goalState(story, { stage: 1 }), { kind: 'guided', reached: false });
  assert.deepEqual(Player.goalState(story, { stage: 3 }), { kind: 'guided', reached: true });
});

test('remembered story parameters restore as an independent valid state and reject unsupported values', () => {
  const story = Stories.forSlug('sphere-measurement'),
    remembered = { radius: 4.25 };
  const restored = Player.initialParameters(story, remembered);
  assert.deepEqual(restored, remembered);
  restored.radius = 2;
  assert.equal(remembered.radius, 4.25);
  for (const candidate of [
    null,
    [],
    {},
    { radius: NaN },
    { radius: '4' },
    { radius: 6 },
    { radius: 0.1 },
    { radius: 3, extra: 1 }
  ])
    assert.deepEqual(Player.initialParameters(story, candidate), { radius: 1 });
  const derivative = Everyday.forSlug('derivative');
  assert.deepEqual(
    Player.initialParameters(derivative, { ...derivative.parameters, preset: 'unregistered' }),
    Player.parametersAt(derivative, 0)
  );
});

test('replay checks the assumptions of a story in addition to the model domain', () => {
  const story = Stories.forSlug('function-composition');
  const saved = { ...story.parameters, x: 2 };
  assert.ok(Player.canReplayStory(story, saved));
  for (const change of [{ order: 'g_after_f' }, { n: 2 }, { m: 4 }, { x: -1 }, { x: 5 }]) {
    const other = { ...saved, ...change };
    assert.ok(Models.validateParams(story.slug, other).valid);
    assert.equal(Player.canReplayStory(story, other), false);
  }
  for (const bad of [null, [], { x: 2 }, { ...saved, extra: 0 }, { ...saved, x: NaN }])
    assert.equal(Player.canReplayStory(story, bad), false);
  assert.equal(Player.canReplayStory(null, saved), false);
});

test('all authored setups, valid timeline samples and selectable alternatives replay', () => {
  const modules = require('../src/playground-modules.js');
  for (const story of Stories.all()) {
    const replay = values => assert.ok(Player.canReplayStory(story, values, Stories), story.slug);
    replay(story.parameters);
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const frame = Player.parametersAt(story, t);
      if (Models.validateParams(story.slug, frame).valid) replay(frame);
    }
    for (const choice of Player.storyChoices(story, modules.get(story.slug).controls)) {
      for (const option of choice.options) {
        const values = { ...story.parameters, [choice.key]: option.value };
        if (Models.validateParams(story.slug, values).valid) replay(values);
      }
    }
  }
});

test('companion stories reopen with their own saved game settings', () => {
  for (const [slug, edits] of [
    ['mixed-strategies', { p: 0.19, q: 0.8, left: 3 }],
    ['repeated-games', { rounds: 1, discount: 0.4, mistakeAt: 24 }],
    ['sponge-duel', { rA: 10, rB: 3.5, start: 8, first: 'b', seed: 120, cursor: 1 }]
  ]) {
    const original = Stories.forSlug(slug);
    const before = JSON.stringify(original);
    const saved = Object.freeze({ ...Models.defaults(slug), ...edits });
    const resolved = Player.storyForSettings(original, saved, Stories);
    assert.ok(Player.canReplayStory(original, saved, Stories), slug);
    assert.deepEqual(resolved.parameters, saved);
    assert.notEqual(resolved.parameters, saved);
    assert.equal(JSON.stringify(original), before);
  }
});

test('Story resize tracks compact transitions and spatial projection widths', () => {
  const recipe = Stories.forSlug('ratio-scale');
  const spatial = Stories.forSlug('gradient');
  assert.equal(Player.sceneWidthChanged(recipe, 640, 610), false);
  assert.equal(Player.sceneWidthChanged(recipe, 320, 430), false);
  for (const story of [recipe, spatial]) {
    assert.equal(Player.sceneWidthChanged(story, 480, 479), true);
    assert.equal(Player.sceneWidthChanged(story, 479, 480), true);
    assert.equal(Player.sceneWidthChanged(story, 500, 499), false);
  }
  assert.equal(Player.sceneWidthChanged(spatial, 640, 610), true);
  assert.equal(Player.sceneWidthChanged(spatial, 320, 430), true);
});

test('primary story inputs precede the scene once and secondary playback remains below it', () => {
  for (const slug of ['sphere-measurement', 'ratio-scale', 'regular-polygon']) {
    const story = Stories.forSlug(slug),
      html = Player.markup(story, story.parameters);
    const input = html.indexOf('class="life-inputs"'),
      scene = html.indexOf('class="life-stage-wrap"');
    assert.ok(input > 0 && input < scene, slug);
    assert.ok(scene < html.indexOf('class="life-controls"'), slug);
    assert.equal((html.match(/class="life-inputs"/g) || []).length, 1);
    assert.equal((html.match(/data-story-param=/g) || []).length, story.variables.length);
  }
});

test('the first slider refers to one authored question and comes before the worked steps', () => {
  for (const story of Stories.all()) {
    if (story.presentation?.guided) continue;
    const html = Player.markup(story, Player.initialParameters(story));
    const slider = html.match(/<input [^>]*data-story-param="[^"]+"[^>]*>/);
    const goal = slider[0].match(/aria-describedby="([^"]+)"/)[1];
    const prompt = html.slice(0, slider.index);
    assert.ok(prompt.includes('id="' + goal + '"'), story.slug);
    assert.equal(
      prompt.includes('class="life-question"'),
      story.title !== story.question,
      story.slug
    );
    assert.equal(html.split('id="' + goal + '"').length, 2, story.slug);
    const scene = html.indexOf('class="life-scene"');
    assert.ok(slider.index < scene && scene < html.indexOf('data-step='), story.slug);
  }
});

test('guided case controls precede the worked steps in reading and keyboard order', () => {
  for (const story of Stories.all().filter(story => story.presentation?.guided)) {
    const html = Player.markup(story, Player.initialParameters(story));
    const prompt = html.indexOf('data-case-question');
    const control = html.indexOf('data-story-param=');
    const work = html.indexOf('class="life-work"');
    assert.ok(prompt >= 0 && prompt < control && control < work, story.slug);
  }
});

test('the recipe gives its reference before the question and Chaos leads with generation', () => {
  const recipe = Stories.forSlug('ratio-scale');
  const html = Player.markup(recipe, Player.initialParameters(recipe));
  const prompt = html.slice(0, html.indexOf('data-story-param="servings"'));
  assert.ok(prompt.includes('4 portions use 300 g of flour.'));
  assert.ok(prompt.includes(recipe.question));
  assert.equal(html.split(recipe.question).length, 2);

  const chaos = Stories.forSlug('chaos-theory');
  const lesson = Player.markup(chaos, Player.initialParameters(chaos));
  const controls = lesson.slice(0, lesson.indexOf('class="life-scene"'));
  assert.deepEqual(
    [...controls.matchAll(/data-story-param="([^"]+)"/g)].map(match => match[1]),
    ['generation', 'seed', 'delta']
  );
  assert.equal(lesson.split(chaos.question).length, 2);
});

test('the full story introduction stays available in its disclosure without delaying the first scene', () => {
  const story = {
    ...Stories.forSlug('sphere-measurement'),
    summary: 'A complete summary & its mathematical meaning.'
  };
  const html = Player.markup(story, story.parameters),
    heading = html.slice(0, html.indexOf('class="life-layout"')),
    assumptions = html.match(/<details class="life-assumptions">.*?<\/details>/s)[0];
  assert.doesNotMatch(heading, /complete summary|life-summary/);
  assert.match(
    assumptions,
    /<summary>What this story assumes<\/summary><p class="life-summary">A complete summary &amp; its mathematical meaning\.<\/p><ul>/
  );
  assert.equal((html.match(/A complete summary/g) || []).length, 1);
});
