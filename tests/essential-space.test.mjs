import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url),
  M = require('../src/essential-space.js'),
  S = require('../src/essential-space-stories.js'),
  P = require('../src/essential-space-previews.js'),
  T = require('../src/essential-space-terms.js');
const cards = M.ids.map(id =>
  JSON.parse(fs.readFileSync(new URL('../content/cards/' + id + '.json', import.meta.url), 'utf8'))
);
const near = (a, b) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= 2e-11 * Math.max(1, Math.abs(b)),
    `${a} ≈ ${b}`
  );
const reference = cases =>
  JSON.parse(
    execFileSync(
      'python',
      [
        '-X',
        'utf8',
        '-c',
        'import json,sys;sys.path.insert(0,"tools");from essential_space_reference import compute;print(json.dumps([compute(c["id"],c["input"]) for c in json.load(sys.stdin)]))'
      ],
      { input: JSON.stringify(cases), encoding: 'utf8' }
    )
  );
test('all canonical numeric cases agree with independent rational, adjacency and high-precision references', () => {
  const cases = cards.flatMap(c =>
      c.interactive.expected_cases.map(x => ({
        id: c.slug,
        input: x.input,
        status: x.status,
        output: x.output
      }))
    ),
    oracle = reference(cases);
  cases.forEach((c, i) => {
    const r = M.evaluate(c.id, c.input),
      want = oracle[i];
    assert.equal(r.status, c.status, c.id);
    assert.equal(r.status, want.status, c.id);
    if (r.valid) {
      near(r.output, c.output);
      for (const [key, value] of Object.entries(want))
        if (typeof value === 'number') near(r[key], value);
        else if (typeof value === 'boolean') assert.equal(r[key], value);
    } else assert.equal(r.output, null);
  });
});
test('vector spaces include whole functions; the probe is real and the control box is not the space', () => {
  const plane = M.evaluate('vector-space', { model: 'plane', a: 1, b: -1, sample: 0 });
  assert.equal(plane.output, 0);
  assert.equal(plane.y, 2);
  assert.notDeepEqual([plane.x, plane.y], [0, 0]);
  const p = M.evaluate('vector-space', { model: 'polynomial', a: 1, b: -1, sample: 0.5 });
  assert.equal(p.constant, 0);
  assert.equal(p.linear, 2);
  assert.equal(p.output, 1);
  const probe = M.evaluate('vector-space', { model: 'plane', a: 1, b: -1, sample: 0.5 });
  assert.equal(probe.output, 1, 'The same probe changes the plane reading too.');
  const negative = M.evaluate('vector-space', { model: 'plane', a: -1, b: 0, sample: 1 });
  assert.deepEqual([negative.x, negative.y], [-1, -1]);
  assert.equal(negative.output, -2);
  assert.equal(M.evaluate('vector-space', { model: 'plane', a: 4, b: 0, sample: 0 }).valid, false);
  assert.match(cards[0].meaning, /bounded control box|bounded control/i);
  const a = M.evaluate('vector-space', { model: 'polynomial', a: 1, b: 0.5, sample: 0.25 }),
    b = M.evaluate('vector-space', { model: 'polynomial', a: -0.5, b: 0.25, sample: 0.25 }),
    sum = M.evaluate('vector-space', { model: 'polynomial', a: 0.5, b: 0.75, sample: 0.25 });
  near(sum.output, a.output + b.output);
});
test('walk prefixes count actual visits and distinguish repeated closed walks from simple cycles', () => {
  const path = M.evaluate('path-cycle', { walk: 'path', prefix: 4 }),
    cycle = M.evaluate('path-cycle', { walk: 'cycle', prefix: 4 }),
    repeat = M.evaluate('path-cycle', { walk: 'repeating', prefix: 4 }),
    closed = M.evaluate('path-cycle', { walk: 'closed', prefix: 4 });
  assert.equal(path.output, 5);
  assert.equal(path.simplePath, true);
  assert.equal(cycle.output, 4);
  assert.equal(cycle.simpleCycle, true);
  assert.equal(repeat.output, 3);
  assert.equal(repeat.repeatedEdges, 2);
  assert.equal(closed.closed, true);
  assert.equal(closed.simpleCycle, false);
  assert.equal(closed.output, 3);
  for (const walk of ['path', 'cycle', 'repeating', 'closed'])
    assert.equal(M.evaluate('path-cycle', { walk, prefix: 0 }).output, 1);
  for (const prefix of [0, 4]) {
    const r = M.evaluate('path-cycle', { walk: 'invalid', prefix });
    assert.equal(r.valid, false);
    assert.equal(r.output, null);
    assert.match(r.errors[0].message, /A–C/);
  }
  const svg = M.render('path-cycle', { walk: 'repeating', prefix: 4 }, { compact: true }),
    paths = [...svg.matchAll(/<path[^>]+data-role="walk-traversal"[^>]*>/g)].map(m => m[0]),
    ab = paths.filter(p => p.includes('data-edge="A-B"'));
  assert.equal(paths.length, 4);
  assert.equal(ab.length, 3);
  assert.equal(
    new Set(ab.map(p => p.match(/ d="([^"]+)"/)[1])).size,
    3,
    'Repeated traversals have distinct lanes, not one overdrawn stroke.'
  );
  const graph = M.render('path-cycle', { walk: 'path', prefix: 4 }, { view: 'graph' });
  assert.match(graph, /data-role="sample-point"/);
  assert.doesNotMatch(
    graph,
    /<path[^>]+data-series="current-rule"/,
    'Integer prefix samples are not interpolated.'
  );
});
test('a phase state needs velocity and retains a physical rail distinct from its state ellipse', () => {
  const a = M.evaluate('phase-space', { time: Math.PI / 2, amplitude: 1, frequency: 1 }),
    b = M.evaluate('phase-space', { time: (3 * Math.PI) / 2, amplitude: 1, frequency: 1 });
  near(a.position, b.position);
  near(a.velocity, -1);
  near(b.velocity, 1);
  assert.ok(a.futurePosition < 0 && b.futurePosition > 0);
  near(a.oppositeFuture, b.futurePosition);
  for (const amplitude of [0.25, 1, 2])
    for (const frequency of [0.5, 1, 2])
      for (const time of [0, 0.01, 1, 8]) {
        const r = M.evaluate('phase-space', { amplitude, frequency, time });
        near(r.ellipseInvariant, 1);
        near(r.acceleration, -frequency * frequency * r.position);
        assert.ok(Math.abs(r.position) <= 2 && Math.abs(r.velocity) <= 4);
      }
  const html = M.render('phase-space', { time: 1, amplitude: 2, frequency: 2 }, { compact: true });
  assert.match(html, /data-role="rail-cart"/);
  assert.match(html, /data-role="phase-state"/);
  assert.match(html, /data-role="opposite-state"/);
  assert.match(html, /v \(m\/s\)/);
  assert.match(html, /x \(m\)/);
  assert.match(html, /not a physical orbit/);
});
test('providers are clock-free, private, deterministic, and preserve numeric or discrete interpolation rules', () => {
  const context = vm.createContext({
    AtlasPlotView: require('../src/plot-view.js'),
    requestAnimationFrame: () => assert.fail('provider clock'),
    setTimeout: () => assert.fail('provider timer')
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/essential-space.js', import.meta.url), 'utf8'),
    context
  );
  assert.ok(context.AtlasEssentialSpace);
  for (const bad of ['constructor', 'toString', '__proto__', 'unknown'])
    assert.equal(M.has(bad), false);
  for (const id of M.ids) {
    const p = M.defaults(id),
      before = structuredClone(p),
      baseline = structuredClone(p);
    for (const compact of [false, true])
      for (const view of ['geometry', 'graph']) {
        const o = { compact, view, id: 'slot/' + id, baseline },
          html = M.render(id, p, o);
        assert.equal(html, M.render(id, p, o));
        assert.doesNotMatch(html, /NaN|Infinity|undefined/);
        assert.match(html, /<svg\b/);
        assert.deepEqual(p, before);
        assert.deepEqual(baseline, before);
      }
    assert.notEqual(M.render(id, p, { view: 'geometry' }), M.render(id, p, { view: 'graph' }));
  }
  assert.equal(
    M.canInterpolate('path-cycle', { walk: 'path', prefix: 1 }, { walk: 'path', prefix: 2 }),
    false
  );
  assert.equal(
    M.canInterpolate('vector-space', M.defaults('vector-space'), {
      ...M.defaults('vector-space'),
      model: 'polynomial'
    }),
    false
  );
  assert.equal(
    M.canInterpolate('phase-space', M.defaults('phase-space'), {
      ...M.defaults('phase-space'),
      time: 2
    }),
    true
  );
});
test('stories, previews and scoped readers refer to actual model quantities and strict SVG proofs', () => {
  const integration = JSON.parse(
      fs.readFileSync(
        new URL('../content/planning/essential-space-integration.json', import.meta.url),
        'utf8'
      )
    ),
    fragments = [];
  for (const card of cards) {
    const id = card.slug,
      p = M.defaults(id),
      r = M.evaluate(id, p),
      story = S.forSlug(id),
      link = S.linksFor(id);
    assert.ok(Object.isFrozen(story) && Object.isFrozen(link));
    assert.deepEqual(story.parameters, p);
    assert.equal(story.variables[0].key, story.timeline.key);
    assert.equal(card.examples.length, 5);
    assert.equal(new Set(card.examples.map(e => JSON.stringify(e.preset))).size, 5);
    const selections = [
      p,
      ...M.controls(id)
        .filter(c => c.type === 'select')
        .flatMap(c => c.options.map(o => ({ ...p, [c.key]: o.value })))
    ];
    let all = '';
    for (const q of selections)
      if (M.evaluate(id, q).valid)
        for (const compact of [false, true])
          for (const view of ['geometry', 'graph']) {
            const markup = M.render(id, q, {
              compact,
              view,
              id: 'proof-' + id + '-' + view + '-' + compact,
              baseline: p
            });
            all += markup;
            fragments.push({ key: id + '/' + fragments.length, kind: 'view', markup });
          }
    for (const role of ['reference', 'input', 'intermediate', 'output'])
      assert.match(all, new RegExp('data-story-part="' + role + '"'), id + ' ' + role);
    const marks = new Set(
      [...all.matchAll(/data-quantity="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/))
    );
    for (const symbol of card.grammar.symbols)
      for (const key of integration.bindings[id][symbol.token]) {
        assert.ok(Object.hasOwn(r, key) || Object.hasOwn(p, key), id + ' ' + key);
        assert.ok(S.quantityFor(id, key), id + ' meaning ' + key);
        assert.ok(marks.has(key), id + ' actual mark ' + key);
      }
    const art = P.draw(id, p, r);
    assert.match(art, /data-preview-quantity="output"/);
    const preview =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 232">' + art + '</svg>';
    fragments.push({ key: id + '/preview', kind: 'preview', markup: preview });
    for (const match of art.matchAll(/font-size="([^"]+)"/g)) assert.ok(Number(match[1]) >= 13);
    for (const entry of T.entries.filter(e => e.grammarCards.includes(id)))
      assert.ok(entry.id.startsWith('essential-space-'));
  }
  const parser =
    'import json,sys;sys.path.insert(0,"tools");from check_scene_markup import audit_fragments;r=audit_fragments(json.load(sys.stdin));assert r["pass"],r["failures"]';
  execFileSync('python', ['-X', 'utf8', '-c', parser], {
    input: JSON.stringify(fragments),
    encoding: 'utf8',
    maxBuffer: 4 * 1024 * 1024
  });
});
