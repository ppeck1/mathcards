import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  M = require('../src/measurement-geometry.js'),
  S = require('../src/measurement-geometry-stories.js'),
  P = require('../src/measurement-geometry-previews.js'),
  T = require('../src/measurement-geometry-terms.js');
const cards = M.ids.map(id =>
  JSON.parse(fs.readFileSync(new URL('../content/cards/' + id + '.json', import.meta.url), 'utf8'))
);
const near = (a, b) =>
  assert.ok(Math.abs(a - b) < 1e-10 * Math.max(1, Math.abs(b)), `${a} vs ${b}`);
test('all canonical complete-key fixtures agree with an independent Decimal and Taylor oracle', () => {
  const cases = cards.flatMap(c =>
    c.interactive.expected_cases.map(f => ({
      model: c.interactive.model_id,
      p: f.input,
      fixture: f
    }))
  );
  for (const id of M.ids)
    for (let i = 0; i < 45; i++) {
      const p = M.defaults(id);
      for (const [j, c] of M.controls(id).entries())
        if (c.type === 'select') p[c.key] = c.options[i % c.options.length].value;
        else p[c.key] = c.min + ((c.max - c.min) * ((i * 11 + j * 7) % 47)) / 46;
      cases.push({ model: id, p });
    }
  cases.push({ model: 'metric-space', p: { x: 0.1, y: 0.7, radius: 0.8, metric: 'manhattan' } });
  const python = spawnSync(
    'python',
    [
      '-c',
      'import sys,json;sys.path.insert(0,"tools");from measurement_geometry_reference import compute;print(json.dumps([compute(c["model"],c["p"]) for c in json.load(sys.stdin)]))'
    ],
    { input: JSON.stringify(cases), encoding: 'utf8' }
  );
  assert.equal(python.status, 0, python.stderr);
  const refs = JSON.parse(python.stdout);
  cases.forEach((c, i) => {
    const id = c.model.replace(/-visual-model$/, ''),
      r = M.evaluate(id, c.p),
      ref = refs[i];
    assert.equal(r.status, ref.status, JSON.stringify(c));
    if (r.valid) {
      near(r.output, ref.output);
      if ('inside' in ref) assert.equal(r.inside, ref.inside, JSON.stringify(c));
      if ('y' in ref) near(r.y, ref.y);
    }
    if (c.fixture) {
      assert.equal(r.status, c.fixture.status);
      if ('output' in c.fixture) near(r.output, c.fixture.output);
    }
  });
});
test('Euclidean endpoints retain signed changes, translation invariance, symmetry and zero distance', () => {
  const p = { px: -1, py: -1, qx: 2, qy: 3 },
    r = M.evaluate('euclidean-distance', p);
  assert.equal(r.output, 5);
  assert.equal(r.dx, 3);
  assert.equal(r.dy, 4);
  near(M.evaluate('euclidean-distance', { px: 2, py: 3, qx: -1, qy: -1 }).output, 5);
  near(M.evaluate('euclidean-distance', { px: 0, py: -2, qx: 3, qy: 2 }).output, 5);
  assert.equal(M.evaluate('euclidean-distance', { px: 2, py: 1, qx: 2, qy: 1 }).output, 0);
});
test('metric balls distinguish norm values, exact strict boundaries and categorical comparisons', () => {
  const p = { x: 1.5, y: 1, radius: 2 };
  const values = ['euclidean', 'manhattan', 'maximum'].map(metric =>
    M.evaluate('metric-space', { ...p, metric })
  );
  near(values[0].output, Math.sqrt(3.25));
  assert.equal(values[1].inside, false);
  assert.equal(values[2].inside, true);
  const boundary = M.evaluate('metric-space', { x: 0.1, y: 0.7, radius: 0.8, metric: 'manhattan' });
  assert.equal(boundary.inside, false);
  assert.equal(boundary.comparison, 0);
  for (const p of [
    { x: 0.3, y: 0.4, radius: 0.5, metric: 'euclidean' },
    { x: 0.1, y: 0.7, radius: 0.8, metric: 'manhattan' }
  ])
    assert.equal(
      M.evaluate('metric-space', p).comparison,
      0,
      'Exact decimal boundary: ' + JSON.stringify(p)
    );
  assert.equal(
    M.evaluate('metric-space', { x: 0.30000000000000004, y: 0.4, radius: 0.5, metric: 'euclidean' })
      .comparison,
    1
  );
  assert.equal(
    M.evaluate('metric-space', { x: 0.1, y: 0.7000000000000001, radius: 0.8, metric: 'manhattan' })
      .comparison,
    1
  );
  assert.equal(
    M.evaluate('metric-space', { x: 0.1, y: 0.6999999999999998, radius: 0.8, metric: 'manhattan' })
      .comparison,
    -1
  );
  assert.equal(
    M.canInterpolate('metric-space', { ...p, metric: 'manhattan' }, { ...p, metric: 'maximum' }),
    false
  );
  assert.equal(
    M.canInterpolate('metric-space', { ...p, metric: 'maximum' }, { ...p, metric: 'maximum' }),
    true
  );
});
test('polar output is horizontal position, with independent vertical coordinate and explicit origin ambiguity', () => {
  near(M.evaluate('polar-coordinate', { radius: 2, angle: Math.PI / 2 }).output, 0);
  near(M.evaluate('polar-coordinate', { radius: 2, angle: Math.PI / 2 }).y, 2);
  const a = M.evaluate('polar-coordinate', { radius: 2, angle: -Math.PI }),
    b = M.evaluate('polar-coordinate', { radius: 2, angle: Math.PI });
  near(a.output, b.output);
  near(a.y, b.y);
  assert.equal(M.evaluate('polar-coordinate', { radius: 0, angle: 1 }).angleDefined, false);
});
test('models preserve callers, reject invalid input without coercion and run with no browser globals', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      before = JSON.stringify(p);
    assert.equal(M.evaluate(id, p).valid, true);
    assert.equal(JSON.stringify(p), before);
    assert.equal(M.validateParams(id, { ...p, extra: 1 }).valid, false);
    assert.equal(M.validateParams(id, []).valid, false);
    assert.equal(M.validateParams(id, null).valid, false);
    for (const c of M.controls(id).filter(c => c.type !== 'select'))
      assert.equal(M.validateParams(id, { ...p, [c.key]: '2' }).valid, false);
  }
  const context = vm.createContext({});
  vm.runInContext(
    fs.readFileSync(new URL('../src/measurement-geometry.js', import.meta.url), 'utf8'),
    context
  );
  assert.equal(
    context.AtlasMeasurementGeometry.evaluate('polar-coordinate', { radius: 0, angle: 0 }).output,
    0
  );
  assert.doesNotMatch(
    fs.readFileSync(new URL('../src/measurement-geometry.js', import.meta.url), 'utf8'),
    /setInterval|setTimeout|requestAnimationFrame|fetch\(/
  );
});
test('Geometry, Graph and previews draw actual measured output on fixed scales with isolated pins', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      r = M.evaluate(id, p),
      geometry = M.render(id, p, { compact: true, id: 'a', baseline: p, view: 'geometry' }),
      graph = M.render(id, p, { compact: true, id: 'b', baseline: p, view: 'graph' });
    assert.match(geometry, /<svg\b/);
    assert.match(graph, /<svg\b/);
    assert.notEqual(geometry, graph);
    assert.match(geometry, /data-quantity="[^"]*output/);
    assert.match(graph, /data-quantity="[^"]*output/);
    assert.match(geometry, /data-role="pinned-/);
    const preview = P.draw(id, p, r);
    assert.ok(preview.includes('data-preview-quantity="output"'));
    assert.match(preview, /y="216"/);
    for (const [, size] of preview.matchAll(/font-size="([\d.]+)"/g)) assert.ok(Number(size) >= 13);
    assert.ok(P.describe(id, p, r).length > 70);
  }
});
test('stories bind all numerical variables and calculation values to real declared quantities', () => {
  for (const id of M.ids) {
    const story = S.forSlug(id),
      p = M.defaults(id),
      r = M.evaluate(id, p),
      html = M.render(id, p, { view: 'geometry' });
    assert.equal(story.timeline.key, M.specs(id).axis);
    assert.equal(S.linksFor(id).variableKey, story.timeline.key);
    for (const variable of story.variables) {
      assert.ok(variable.symbol);
      assert.ok(html.includes(variable.key));
    }
    for (const c of story.calculation)
      for (const [, key] of c.template.matchAll(/\{\{(\w+)\}\}/g)) {
        assert.ok(S.quantityFor(id, key), id + ' ' + key);
        assert.ok(key in { ...p, ...r }, key);
      }
  }
  for (const card of cards) {
    assert.equal(card.examples.length, 5);
    for (const g of card.glossary) {
      assert.ok(T.entries.some(e => e.id === g.id));
      assert.ok(g.definition && g.example);
    }
  }
});
