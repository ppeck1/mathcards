import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import Life from '../src/life-story.js';
import Stories from '../src/story-library.js';
import Scenes from '../src/story-scenes.js';
const providerCases = createRequire(import.meta.url)('../tools/compact_story_cases.json');

// Keep the audit list independent of the renderer registry so a dropped lesson fails.
const onPaths = [
  'ratio-scale',
  'linear-model',
  'exponential-change',
  'real-logarithm',
  'function',
  'function-composition',
  'derivative',
  'pythagorean-theorem',
  'bayes-theorem',
  'vector',
  'linear-combination',
  'matrix-linear-map',
  'determinant',
  'set'
];
const others = [
  'basis',
  'chain-rule',
  'chaos-theory',
  'complex-multiplication',
  'computational-complexity',
  'exponentiation',
  'fractal-geometry',
  'graph-theory',
  'inner-product',
  'integral-accumulation',
  'limit',
  'matrix-product',
  'probability',
  'quadratic-optimization',
  'resonance',
  'signed-accumulation',
  'vector-rotation',
  'wave-interference'
];

function* states(story) {
  yield Life.initialParameters(story);
  yield Life.parametersAt(story, 1);
  for (const { key, min, max, discrete, step } of story.variables) {
    const mid = discrete ? min + Math.floor((max - min) / (2 * step)) * step : (min + max) / 2;
    for (const value of [min, mid, max]) {
      yield { ...story.parameters, [key]: value };
    }
  }
}

function checkMarks(html, attribute, expected, state) {
  const tags = html.matchAll(new RegExp(attribute + '="([^"]+)"', 'g'));
  const present = new Set([...tags].flatMap(match => match[1].split(/\s+/)));
  const missing = [...expected].filter(key => !present.has(key));
  assert.deepEqual(missing, [], `${state} missing ${attribute} ${missing.join(', ')}`);
}

const audited = [...onPaths, ...others, ...providerCases];
assert.equal(onPaths.length, 14);
assert.equal(new Set(audited).size, 53);

for (const slug of audited) {
  test(`Phone Story keeps readable labels and quantity links through resize · ${slug}`, () => {
    const story = Stories.forSlug(slug);
    const quantities = new Set(
      [...JSON.stringify(story).matchAll(/\{\{(\w+)\}\}/g)].map(match => match[1])
    );
    const common = {
      id: 'life-' + slug,
      storyFocus: story.steps[0].focus,
      controlBounds: Object.fromEntries(
        story.variables.map(({ key, min, max, step }) => [key, { min, max, step }])
      )
    };
    const phone = { ...common, ...Life.sceneOptions(story, 288) };
    const wide = { ...common, ...Life.sceneOptions(story, 760) };
    const provider = providerCases.includes(slug);
    const width = provider ? 360 : 320;
    for (const params of states(story)) {
      const state = slug + ' ' + JSON.stringify(params);
      const original = { ...params };
      const desktop = Scenes.render(slug, params, { ...common, sceneControl: wide.sceneControl });
      const html = Scenes.render(slug, params, phone);
      const diagram = html.match(/<svg\b[^>]*\bvisual-scene\b[\s\S]*?<\/svg>/)?.[0];
      assert.ok(
        diagram?.includes('viewBox="0 0 ' + width + ' '),
        state + ' needs its narrow layout'
      );
      if (!provider) assert.match(diagram, /\bphone-scene\b/);
      assert.doesNotMatch(diagram, /role="slider"/);
      assert.ok(!/NaN|Infinity|undefined|\{\{/.test(html), state + ' invalid content');
      const labels = [...diagram.matchAll(/<text\b([^>]*)>([^<]+)<\/text>/g)];
      assert.ok(
        labels.some(([, , value]) => value.trim()),
        state + ' missing labels'
      );
      for (const [, attrs, value] of labels) {
        const size = Number(attrs.match(/font-size="([\d.]+)"/)?.[1]);
        assert.ok((size * 288) / width >= 12, state + ' tiny label ' + value);
      }
      const roles = provider
        ? ['intermediate', 'output']
        : ['reference', 'input', 'intermediate', 'output'];
      checkMarks(html, 'data-story-part', roles, state);
      checkMarks(html, 'data-quantity', quantities, state);
      assert.ok(desktop.includes('viewBox="0 0 760 '), state + ' missing desktop layout');
      assert.ok(Scenes.render(slug, params, wide) === desktop, state + ' changed desktop markup');
      assert.deepEqual(params, original, state + ' changed inputs');
    }
  });
}

// Compare marks to one another so the checks allow a change of layout or scale.
function marks(slug, changes, role) {
  const story = Stories.forSlug(slug);
  const html = Scenes.render(
    slug,
    { ...story.parameters, ...changes },
    Life.sceneOptions(story, 288)
  );
  return [...html.matchAll(/<rect\b([^>]+)>/g)]
    .map(([, attrs]) =>
      Object.fromEntries(
        [...attrs.matchAll(/([\w-]+)="([^"]+)"/g)].map(([, key, value]) => [key, value])
      )
    )
    .filter(attrs => attrs['data-role'] === role);
}

test('A drag changes the jar mass and patio area on fixed scales', () => {
  const [original, batch] = marks('ratio-scale', { servings: 6 }, 'ingredient-mass');
  assert.equal(batch.height / original.height, 6 / 4);
  const [patch] = marks('function-composition', { x: 0 }, 'patio-square');
  const [patio] = marks('function-composition', { x: 2 }, 'patio-square');
  assert.equal(patio.width / patch.width, 5);
  assert.equal((patio.height * patio.width) / (patch.height * patch.width), 25);
});

test('The seven seedling bars conserve probability even at either end of the control', () => {
  const heights = chance =>
    marks('probability', { chance }, 'probability-bar').map(r => Number(r.height));
  const full = heights(0)[0];
  assert.ok(full > 0);
  assert.deepEqual(heights(1), [0, 0, 0, 0, 0, 0, full]);
  for (const p of [0, 0.27, 0.5, 0.96, 1]) {
    const bars = heights(p);
    assert.equal(bars.length, 7);
    assert.ok(Math.abs(bars.reduce((a, b) => a + b) / full - 1) < 0.00001);
    assert.ok(Math.abs(bars.reduce((a, b, k) => a + b * k, 0) / full - 6 * p) < 0.00002);
  }
});
