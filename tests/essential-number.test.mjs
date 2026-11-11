import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const M = require('../src/essential-number.js');
const S = require('../src/essential-number-stories.js');
const P = require('../src/essential-number-previews.js');
const T = require('../src/essential-number-terms.js');
const cards = M.ids.map(slug =>
  JSON.parse(
    fs.readFileSync(new URL('../content/cards/' + slug + '.json', import.meta.url), 'utf8')
  )
);
const integration = JSON.parse(
  fs.readFileSync(
    new URL('../content/planning/essential-number-integration.json', import.meta.url),
    'utf8'
  )
);
const near = (a, b, tolerance = 2e-12) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(b)),
    `${a} approximately ${b}`
  );
const attributes = tag =>
  Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
const role = (html, name) =>
  attributes(html.match(new RegExp('<[^>]+data-role="' + name + '"[^>]*>'))?.[0] || '');
const oracle = cases =>
  JSON.parse(
    execFileSync(
      'python',
      [
        '-X',
        'utf8',
        '-c',
        'import json,sys;sys.path.insert(0,"tools");from essential_number_reference import compute;print(json.dumps([compute(c["slug"],c["input"]) for c in json.load(sys.stdin)]))'
      ],
      { input: JSON.stringify(cases), encoding: 'utf8' }
    )
  );

test('all canonical numeric fixtures and broad count grids agree with independent arithmetic', () => {
  const cases = cards.flatMap(card =>
    card.interactive.expected_cases.map(c => ({ slug: card.slug, input: c.input }))
  );
  for (const x of [0, 1.5, 6, 12])
    for (const c of [0, 2.5, 12]) cases.push({ slug: 'constant', input: { x, c } });
  for (let count = 0; count <= 10; count++)
    for (let second = 0; second <= 6; second++)
      for (const operation of ['successor', 'add', 'multiply'])
        cases.push({ slug: 'natural-number', input: { count, second, operation } });
  for (let a = -8; a <= 8; a++)
    for (let b = -8; b <= 8; b++) cases.push({ slug: 'integer', input: { a, b } });
  for (const a of [-2, -0.5, 0, 0.5, 2])
    for (const b of [-3, 0, 3])
      for (const c of [-4, 0, 4])
        for (const x of [-3, -1.5, 0, 1.5, 3])
          cases.push({ slug: 'polynomial', input: { a, b, c, x } });
  cases.push({ slug: 'polynomial', input: { a: 1, b: 0, c: 0, x: 1e-200 } });
  cases.push({ slug: 'polynomial', input: { a: 0.6, b: 0, c: 0, x: 2e-162 } });
  const expected = oracle(cases);
  cases.forEach((c, i) => {
    const r = M.evaluate(c.slug, c.input),
      e = expected[i];
    assert.equal(r.status, e.status, c.slug);
    if (e.status !== 'valid') {
      assert.equal(r.output, null);
      return;
    }
    for (const [key, value] of Object.entries(e)) {
      if (key === 'status') continue;
      if (typeof value === 'number') near(r[key], value);
      else assert.equal(r[key], value, c.slug + ' ' + key);
    }
  });
});

test('each of twenty worked examples has a matching valid live preset', () => {
  const examples = cards.flatMap(card =>
    card.examples.map(example => ({ slug: card.slug, example }))
  );
  assert.equal(examples.length, 20);
  const expected = oracle(examples.map(({ slug, example }) => ({ slug, input: example.preset })));
  examples.forEach(({ slug, example }, i) => {
    assert.ok(
      example.steps.length >= 2 && example.interpretation && example.independent_check.expected
    );
    const actual = M.evaluate(slug, example.preset);
    assert.equal(actual.status, 'valid');
    near(actual.output, expected[i].output);
    near(Number.parseFloat(example.result.exact), actual.output);
  });
  const polynomial = cards.find(c => c.slug === 'polynomial');
  assert.match(
    polynomial.properties.map(p => p.derivation).join(' '),
    /x\^\{-1\}.*x\^\{1\/2\}.*2\^x/
  );
});

test('a constant output stays independent of x while its parameter selects another rule', () => {
  for (const c of [0, 1.5, 6, 12])
    for (const x of [0, 2, 9, 12]) assert.equal(M.evaluate('constant', { x, c }).output, c);
  assert.equal(M.curveValue('constant', { x: 3, c: 9 }, 12), 9);
  assert.notEqual(
    M.evaluate('constant', { x: 4, c: 6 }).output,
    M.evaluate('constant', { x: 4, c: 9 }).output
  );
  for (const compact of [false, true]) {
    const options = { compact, baseline: { x: 2, c: 3 } },
      width = compact ? 288 : 688;
    const short = M.render('constant', { x: 2, c: 6 }, options),
      long = M.render('constant', { x: 9, c: 6 }, options);
    near(Number(role(short, 'constant-fee').width), width / 2, 2e-5);
    assert.equal(role(short, 'constant-fee').width, role(long, 'constant-fee').width);
    assert.notEqual(role(short, 'visit-length').x2, role(long, 'visit-length').x2);
    assert.equal(role(long, 'pinned-output')['data-value'], '3');
  }
});

test('whole inputs stay exact, zero is allowed, and no fractional counters or interpolated states appear', () => {
  for (let count = 0; count <= 10; count++)
    for (let second = 0; second <= 6; second++)
      for (const operation of ['successor', 'add', 'multiply']) {
        const p = { count, second, operation },
          r = M.evaluate('natural-number', p);
        assert.ok(Number.isSafeInteger(r.output) && r.output >= 0 && r.output <= 60);
        const html = M.render('natural-number', p, { compact: true });
        const dots = [...html.matchAll(/<circle[^>]+data-role="counter"[^>]*>/g)].map(([tag]) =>
          attributes(tag)
        );
        assert.equal(dots.length, 60);
        assert.equal(dots.filter(d => d['data-filled'] === 'true').length, r.output);
      }
  assert.equal(
    M.evaluate('natural-number', { count: 0, second: 6, operation: 'multiply' }).output,
    0
  );
  assert.equal(
    M.evaluate('natural-number', { count: 10, second: 6, operation: 'successor' }).output,
    11
  );
  for (const key of ['count', 'second'])
    assert.equal(
      M.evaluate('natural-number', { ...M.defaults('natural-number'), [key]: 0.5 }).status,
      'invalid_parameters'
    );
  assert.equal(M.curveValue('natural-number', M.defaults('natural-number'), 2.5), null);
  assert.equal(
    M.canInterpolate('natural-number', M.defaults('natural-number'), {
      count: 4,
      second: 2,
      operation: 'add'
    }),
    false
  );
  const pin = { count: 4, second: 3, operation: 'multiply' },
    html = M.render(
      'natural-number',
      { count: 2, second: 1, operation: 'add' },
      { compact: true, baseline: pin }
    );
  assert.equal([...html.matchAll(/data-role="pinned-counter"/g)].length, 12);
});

test('integer arrows measure signed displacement and retain nonnegative travelled distance', () => {
  for (let a = -8; a <= 8; a++)
    for (let b = -8; b <= 8; b++) {
      const r = M.evaluate('integer', { a, b });
      assert.ok(Number.isSafeInteger(r.output) && Math.abs(r.output) <= 16);
      assert.equal(r.distance - 2 * r.cancelledPairs, Math.abs(r.output));
      assert.ok(r.distance >= Math.abs(r.output));
    }
  for (const compact of [false, true]) {
    const p = { a: 6, b: -4 },
      html = M.render('integer', p, { compact, baseline: { a: -8, b: -8 } }),
      unit = (compact ? 288 : 688) / 32;
    const first = role(html, 'integer-first-move'),
      second = role(html, 'integer-second-move');
    near(Number(first.x2) - Number(first.x1), 6 * unit, 2e-5);
    near(Number(second.x2) - Number(second.x1), -4 * unit, 2e-5);
    assert.equal(role(html, 'integer-endpoint')['data-value'], '2');
    assert.equal(role(html, 'cancelled-overlap')['data-units'], '4');
    assert.equal(role(html, 'pinned-output')['data-value'], '-16');
  }
  assert.equal(M.evaluate('integer', { a: -0.5, b: 2 }).status, 'invalid_parameters');
  assert.equal(M.canInterpolate('integer', { a: 1, b: 2 }, { a: 2, b: 2 }), false);
});

test('polynomial types, exact zero degree convention and fixed signed term scales agree', () => {
  for (const [p, degree, kind] of [
    [{ a: 1, b: -2, c: 1, x: 3 }, 2, 'quadratic'],
    [{ a: 0, b: 2, c: -1, x: 2 }, 1, 'linear'],
    [{ a: 0, b: 0, c: 3, x: -3 }, 0, 'constant'],
    [{ a: 0, b: 0, c: 0, x: 3 }, null, 'zero polynomial']
  ]) {
    const r = M.evaluate('polynomial', p);
    assert.equal(r.degree, degree);
    assert.equal(r.kind, kind);
    near(r.quadraticTerm + r.linearTerm + r.constantTerm, r.output);
    for (const compact of [false, true]) {
      const html = M.render('polynomial', p, { compact, baseline: { a: -1, b: 0, c: 2, x: -2 } }),
        unit = (compact ? 288 : 688) / 64;
      for (const [name, key] of [
        ['quadratic-term', 'quadraticTerm'],
        ['linear-term', 'linearTerm'],
        ['constant-term', 'constantTerm'],
        ['polynomial-sum', 'output']
      ]) {
        const rect = role(html, name);
        assert.equal(rect['data-minimum'], '-32');
        assert.equal(rect['data-maximum'], '32');
        near(Number(rect.width), Math.abs(r[key]) * unit, 2e-5);
      }
      assert.equal(role(html, 'pinned-output')['data-value'], '-2');
    }
  }
  const zero = M.evaluate('polynomial', { a: 0, b: 0, c: 0, x: 1 });
  assert.equal(zero.degreeLabel, 'not defined');
  assert.equal(
    M.evaluate('polynomial', { a: 1, b: 0, c: 0, x: 1e-200 }).status,
    'precision_failure'
  );
  assert.equal(
    M.evaluate('polynomial', { a: 0.6, b: 0, c: 0, x: 2e-162 }).status,
    'precision_failure'
  );
  assert.equal(
    M.canInterpolate('polynomial', M.defaults('polynomial'), { a: 0, b: 2, c: -1, x: -3 }),
    true
  );
});

test('Geometry and Graph are distinct real views with fixed axes, discrete points and owned pins', () => {
  for (const slug of M.ids)
    for (const compact of [false, true]) {
      const p = M.defaults(slug),
        before = structuredClone(p),
        baseline = structuredClone(p),
        stored = structuredClone(baseline);
      const o = { compact, id: 'left:' + slug, baseline, sceneControl: false };
      const geometry = M.render(slug, p, { ...o, view: 'geometry' }),
        graph = M.render(slug, p, { ...o, view: 'graph' });
      assert.notEqual(geometry, graph);
      assert.doesNotMatch(geometry + graph, /NaN|Infinity|undefined/);
      assert.match(graph, /data-series="selected-rule"/);
      assert.match(graph, /data-series="pinned-rule"/);
      if (slug === 'natural-number' || slug === 'integer') {
        assert.match(graph, /data-role="sample-point"/);
        assert.doesNotMatch(graph, /<path[^>]+data-series="selected-rule"/);
      } else assert.match(graph, /<path[^>]+data-series="selected-rule"/);
      assert.deepEqual(p, before);
      assert.deepEqual(baseline, stored);
      assert.equal(geometry, M.render(slug, p, { ...o, view: 'geometry' }));
      assert.notEqual(geometry, M.render(slug, p, { ...o, view: 'geometry', id: 'right:' + slug }));
    }
});

test('story formula quantities and numerical ports reach the same actual measured marks', () => {
  for (const slug of M.ids) {
    const p = M.defaults(slug),
      r = M.evaluate(slug, p),
      values = { ...p, ...r },
      story = S.forSlug(slug),
      html = M.render(slug, p, { compact: true });
    assert.deepEqual(story.parameters, p);
    assert.equal(S.find(story.id), story);
    assert.deepEqual(
      story.calculation.map(c => c.role),
      ['input', 'intermediate', 'output']
    );
    const marked = new Set(
      [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(([, keys]) => keys.split(/\s+/))
    );
    for (const keys of Object.values(integration.bindings[slug]))
      for (const key of keys) {
        assert.ok(Object.hasOwn(values, key), slug + ' value ' + key);
        assert.ok(S.quantityFor(slug, key), slug + ' reader ' + key);
        assert.ok(marked.has(key), slug + ' mark ' + key);
      }
    for (const c of story.calculation)
      for (const [, key] of c.template.matchAll(/\{\{(\w+)\}\}/g)) {
        assert.ok(
          Number.isFinite(values[key]) || typeof values[key] === 'string',
          slug + ' formula ' + key
        );
        assert.ok(S.quantityFor(slug, key));
      }
    const numeric = M.controls(slug)
      .filter(c => c.type !== 'select')
      .map(c => c.key)
      .sort();
    assert.deepEqual(
      integration.ports[slug]
        .filter(p => p.direction === 'input')
        .map(p => p.key)
        .sort(),
      numeric
    );
    for (const key of ['constructor', '__proto__', 'toString'])
      assert.equal(S.quantityFor(slug, key), null);
  }
});

test('strict validation, pure loading and metadata leave the shared host in control', () => {
  const context = vm.createContext({
    AtlasPlotView: require('../src/plot-view.js'),
    setTimeout: () => assert.fail('owned timer'),
    requestAnimationFrame: () => assert.fail('owned animation clock')
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/essential-number.js', import.meta.url), 'utf8'),
    context
  );
  assert.deepEqual(Array.from(context.AtlasEssentialNumber.ids), M.ids);
  for (const slug of M.ids) {
    const p = M.defaults(slug),
      before = structuredClone(p);
    for (const c of M.controls(slug)) {
      for (const value of c.type === 'select'
        ? ['missing', 0, true, null]
        : [true, '2', NaN, Infinity, null, c.min - 1, c.max + 1])
        assert.equal(M.evaluate(slug, { ...p, [c.key]: value }).status, 'invalid_parameters');
    }
    for (const bad of [null, [], { ...p, unexpected: 1 }])
      assert.equal(M.evaluate(slug, bad).status, 'invalid_parameters');
    assert.equal(M.evaluate(slug, {}).status, 'valid');
    M.render(slug, p);
    assert.deepEqual(p, before);
    const changed = M.controls(slug);
    changed[0].min = -999;
    assert.notEqual(M.controls(slug)[0].min, -999);
    const select = changed.find(c => c.type === 'select');
    if (select) {
      select.options[0].value = 'bad';
      assert.equal(M.defaults(slug).operation, 'add');
      assert.equal(M.controls(slug).find(c => c.type === 'select').options[0].value, 'successor');
    }
    assert.ok(M.specs(slug).readout(p, M.evaluate(slug, p)).stats.length);
  }
  for (const key of ['missing', 'constructor', '__proto__', 'toString']) {
    assert.equal(M.has(key), false);
    assert.equal(M.render(key, {}), '');
    assert.equal(M.evaluate(key, {}).status, 'invalid_parameters');
  }
  assert.ok(Object.isFrozen(T) && Object.isFrozen(T.entries));
  assert.equal(new Set(T.entries.map(e => e.id)).size, T.entries.length);
  assert.ok(
    T.entries.every(
      e => e.id.startsWith('essential-number-') && e.sourceKeys.every(k => T.sources[k])
    )
  );
});

test('compact preview artwork retains exact quantities and a separate readable caption band', () => {
  for (const slug of M.ids) {
    const inputs = [
      M.defaults(slug),
      ...cards.find(c => c.slug === slug).examples.map(e => e.preset)
    ];
    for (const p of inputs) {
      const r = M.evaluate(slug, p),
        preview = P.draw(slug, p, r);
      assert.ok(preview.includes('data-preview-quantity="output" data-value="' + r.output + '"'));
      assert.doesNotMatch(preview, /NaN|Infinity|undefined/);
      for (const [, tag] of preview.matchAll(/(<text\b[^>]*>)/g)) {
        const a = attributes(tag),
          size = Number(a['font-size']),
          y = Number(a.y);
        assert.ok(size >= 13);
        assert.ok(y === 216 || y + size * 0.25 <= 188, slug + ' artwork stays above caption');
      }
      assert.match(preview, /data-preview-layer="caption"/);
    }
  }
});
