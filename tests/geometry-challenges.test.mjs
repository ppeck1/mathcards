import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Challenges = require('../src/geometry-challenges.js');
const Models = require('../src/models.js');
const Modules = require('../src/playground-modules.js');
const near = (actual, expected) =>
  assert.ok(
    Math.abs(actual - expected) <= 1e-10 * Math.max(1, Math.abs(expected)),
    `${actual} should equal ${expected}`
  );
const storyFor = (slug, id) => Challenges.forSlug(slug).find(story => story.id === id);
const result = (slug, id, endpoint = 'finish') =>
  Models.evaluate(slug, storyFor(slug, id)[endpoint]);

test('geometry challenges are inert immutable data in Node and classic browser scripts', () => {
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/geometry-challenges.js', import.meta.url), 'utf8'),
    context
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(context.AtlasGeometryChallenges.slugs)),
    Challenges.slugs
  );
  for (const slug of Challenges.slugs)
    assert.deepEqual(
      JSON.parse(JSON.stringify(context.AtlasGeometryChallenges.forSlug(slug))),
      Challenges.forSlug(slug)
    );
  assert.equal(Challenges.slugs.length, 6);
  assert.ok(Object.isFrozen(Challenges));
  for (const unknown of ['unknown', 'constructor', '__proto__', undefined, {}, 3]) {
    assert.deepEqual(Challenges.forSlug(unknown), []);
    assert.ok(Object.isFrozen(Challenges.forSlug(unknown)));
  }
});

test('twelve original questions carry complete legal presets and answer-specific feedback', () => {
  const allIds = new Set();
  for (const slug of Challenges.slugs) {
    const module = Modules.get(slug),
      stories = Challenges.forSlug(slug);
    assert.notEqual(
      module.presentationKind,
      'guided',
      'Challenges use existing quantitative models'
    );
    assert.equal(stories.length, 2);
    assert.ok(Object.isFrozen(stories));
    for (const story of stories) {
      assert.ok(!allIds.has(story.id));
      allIds.add(story.id);
      assert.ok(Object.isFrozen(story));
      assert.equal(story.prediction.length, 3);
      assert.equal(new Set(story.prediction.map(choice => choice.id)).size, 3);
      assert.equal(new Set(story.prediction.map(choice => choice.feedback)).size, 3);
      assert.equal(story.prediction.filter(choice => choice.id === story.answerId).length, 1);
      for (const text of [
        story.title,
        story.kicker,
        story.question,
        story.explanation,
        story.insight,
        story.connection.formula,
        story.connection.visual,
        story.connection.transfer.question,
        story.connection.transfer.answer,
        ...story.prediction.flatMap(choice => [choice.label, choice.feedback])
      ]) {
        assert.equal(typeof text, 'string');
        assert.ok(text.length > 0);
        assert.doesNotMatch(text, /<[^>]+>/, 'Runtime owns markup and escapes authored plain text');
      }
      assert.ok(story.prediction.every(choice => choice.feedback.length > 80));
      assert.ok(Object.isFrozen(story.connection));
      for (const endpoint of [story.start, story.finish]) {
        const before = structuredClone(endpoint);
        assert.deepEqual(Object.keys(endpoint).sort(), Object.keys(module.defaults()).sort());
        assert.equal(module.validateParams(endpoint).valid, true, slug + '/' + story.id);
        const evaluated = module.evaluate(endpoint);
        assert.equal(evaluated.valid, true);
        assert.ok(Number.isFinite(evaluated.output));
        assert.deepEqual(endpoint, before, 'Evaluation keeps the shared preset immutable');
        assert.ok(Object.isFrozen(endpoint));
      }
    }
  }
  assert.equal(allIds.size, 12);
});

test('continuous comparisons change only their named parameter and keep every frame legal', () => {
  let swept = 0,
    categorical = 0;
  for (const slug of Challenges.slugs) {
    const module = Modules.get(slug);
    for (const story of Challenges.forSlug(slug)) {
      if (!story.sweep) {
        categorical++;
        continue;
      }
      swept++;
      const { key, from, to, durationMs } = story.sweep;
      assert.equal(story.start[key], from);
      assert.equal(story.finish[key], to);
      assert.ok(module.sweeps.some(sweep => sweep.key === key));
      assert.ok(durationMs >= 3000 && durationMs <= 10000);
      const { [key]: startValue, ...startRest } = story.start;
      const { [key]: finishValue, ...finishRest } = story.finish;
      assert.deepEqual(startRest, finishRest);
      assert.equal(module.canInterpolate(story.start, story.finish), true);
      for (let index = 0; index <= 100; index++) {
        const frame = { ...story.start, [key]: from + ((to - from) * index) / 100 };
        const evaluated = module.evaluate(frame);
        assert.equal(evaluated.valid, true, `${slug}/${story.id} frame ${index}`);
        assert.ok(Number.isFinite(evaluated.output));
      }
    }
  }
  assert.equal(swept, 10);
  assert.equal(categorical, 2);
  assert.equal(storyFor('regular-polygon', 'pavilion-more-corners').sweep, null);
  assert.equal(storyFor('pythagorean-theorem', 'panel-diagonal-swap').sweep, null);
});

test('formula-to-scene cues name actual quantity marks in the chosen geometry layer', () => {
  for (const slug of Challenges.slugs) {
    const module = Modules.get(slug);
    for (const story of Challenges.forSlug(slug)) {
      const view = module.views.find(view => view.id === story.view);
      assert.ok(view);
      for (const [index, endpoint] of [story.start, story.finish].entries()) {
        const html = view.render(endpoint, { id: `${story.id}-${index}`, reference: story.start });
        const quantities = new Set(
          [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(match => match[1].split(/\s+/))
        );
        for (const key of story.connection.focus)
          assert.ok(quantities.has(key), `${slug}/${story.id} has a real ${key} mark`);
      }
    }
  }
});

test('sphere and polygon answers distinguish length, surface, volume and whole-sided comparisons', () => {
  near(
    result('sphere-measurement', 'tank-radius-capacity').volume /
      result('sphere-measurement', 'tank-radius-capacity', 'start').volume,
    8
  );
  near(
    result('sphere-measurement', 'tank-coating-half-radius').surfaceArea /
      result('sphere-measurement', 'tank-coating-half-radius', 'start').surfaceArea,
    0.25
  );
  const hexStart = result('regular-polygon', 'pavilion-radius-double', 'start'),
    hexEnd = result('regular-polygon', 'pavilion-radius-double');
  near(hexStart.area, (3 * Math.sqrt(3)) / 2);
  near(hexEnd.area / hexStart.area, 4);
  near(result('regular-polygon', 'pavilion-more-corners', 'start').area, 8);
  near(result('regular-polygon', 'pavilion-more-corners').area, 6 * Math.sqrt(3));
});

test('right-triangle and similarity answers use squared perpendicular lengths', () => {
  near(result('pythagorean-theorem', 'crate-diagonal-wider', 'start').output, 5);
  near(result('pythagorean-theorem', 'crate-diagonal-wider').output, Math.sqrt(52));
  for (const endpoint of ['start', 'finish'])
    near(result('pythagorean-theorem', 'panel-diagonal-swap', endpoint).output, 5);
  near(result('similar-triangles', 'shade-panel-double').area, 24);
  near(result('similar-triangles', 'shade-template-half').area, 1.5);
});

test('garden and matrix paths expose interior changes hidden by endpoint equality', () => {
  near(result('quadratic-optimization', 'garden-square-fence', 'start').area, 16);
  near(result('quadratic-optimization', 'garden-square-fence').area, 25);
  near(result('quadratic-optimization', 'garden-past-the-peak', 'start').area, 21);
  near(result('quadratic-optimization', 'garden-past-the-peak').area, 21);
  near(Models.evaluate('quadratic-optimization', { width: 5, perimeter: 20 }).area, 25);
  for (const endpoint of ['start', 'finish'])
    near(result('matrix-linear-map', 'grid-shear-area', endpoint).area, 1);
  near(result('matrix-linear-map', 'grid-shear-area').mappedX, 2);
  near(result('matrix-linear-map', 'stamp-reflection-area').determinant, -1);
  near(result('matrix-linear-map', 'stamp-reflection-area').area, 1);
  const collapsed = Models.evaluate('matrix-linear-map', {
    ...storyFor('matrix-linear-map', 'stamp-reflection-area').start,
    d: 0
  });
  assert.equal(collapsed.valid, true);
  near(collapsed.area, 0);
  assert.equal(collapsed.inverseExists, false);
});

test('new-case answers agree with independent follow-on measurements', () => {
  near(
    Models.evaluate('sphere-measurement', { radius: 3 }).volume /
      Models.evaluate('sphere-measurement', { radius: 1 }).volume,
    27
  );
  near(
    Models.evaluate('sphere-measurement', { radius: 3 }).surfaceArea /
      Models.evaluate('sphere-measurement', { radius: 2 }).surfaceArea,
    2.25
  );
  near(
    Models.evaluate('regular-polygon', { radius: 3, sides: 6 }).area /
      Models.evaluate('regular-polygon', { radius: 1, sides: 6 }).area,
    9
  );
  const twelve = Models.evaluate('regular-polygon', { radius: 2, sides: 12 });
  near(twelve.area, 12);
  assert.ok(twelve.area < 4 * Math.PI);
  near(Models.evaluate('pythagorean-theorem', { a: 6, b: 6 }).output, 6 * Math.sqrt(2));
  for (const parameters of [
    { a: 2, b: 5 },
    { a: 5, b: 2 }
  ])
    near(Models.evaluate('pythagorean-theorem', parameters).output, Math.sqrt(29));
  near(Models.evaluate('similar-triangles', { scale: 1.5 }).area, 13.5);
  near(Models.evaluate('similar-triangles', { scale: 0.25 }).area, 0.375);
  near(Models.evaluate('quadratic-optimization', { width: 6, perimeter: 24 }).area, 36);
  for (const width of [4, 6])
    near(Models.evaluate('quadratic-optimization', { width, perimeter: 20 }).area, 24);
  const shear = Models.evaluate('matrix-linear-map', {
    ...storyFor('matrix-linear-map', 'grid-shear-area').start,
    b: 2
  });
  near(shear.area, 1);
  near(shear.mappedX, 3);
  const flip = Models.evaluate('matrix-linear-map', {
    ...storyFor('matrix-linear-map', 'stamp-reflection-area').start,
    d: -0.5
  });
  near(flip.area, 0.5);
  assert.equal(flip.orientation, -1);
});
