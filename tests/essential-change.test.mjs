import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const M = require('../src/essential-change.js'),
  S = require('../src/essential-change-stories.js'),
  P = require('../src/essential-change-previews.js'),
  T = require('../src/essential-change-terms.js');
const cards = M.ids.map(slug =>
  JSON.parse(
    fs.readFileSync(new URL('../content/cards/' + slug + '.json', import.meta.url), 'utf8')
  )
);
const integration = JSON.parse(
  fs.readFileSync(
    new URL('../content/planning/essential-change-integration.json', import.meta.url),
    'utf8'
  )
);
const near = (a, b, tolerance = 2e-12) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(b)),
    `${a} ≈ ${b}`
  );
const oracle = cases =>
  JSON.parse(
    execFileSync(
      'python',
      [
        '-X',
        'utf8',
        '-c',
        'import json,sys;sys.path.insert(0,"tools");from essential_change_reference import compute;print(json.dumps([compute(c["slug"],c["input"]) for c in json.load(sys.stdin)]))'
      ],
      { input: JSON.stringify(cases), encoding: 'utf8' }
    )
  );
const attrs = tag =>
  Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
const role = (html, name) =>
  attrs(html.match(new RegExp('<[^>]+data-role="' + name + '"[^>]*>'))?.[0] || '');

test('new formulas, reader examples and runtime boundary labels have genuine scoped notation readers', () => {
  const N = require('../src/math-notation.js');
  const context = vm.createContext({ AtlasExpansionTerms: { entries: [], sources: {} } });
  vm.runInContext(
    fs.readFileSync(new URL('../src/math-terms.js', import.meta.url), 'utf8'),
    context
  );
  const entries = [
    ...context.AtlasMathTerms.entries,
    ...require('../src/atlas-route-terms.js').entries,
    ...T.entries
  ];
  const fields = [];
  const decode = value =>
    value
      .replace(/<[^>]*>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  for (const slug of M.ids) {
    const defaults = M.defaults(slug),
      cases = [defaults];
    for (const control of M.controls(slug))
      for (const value of control.type === 'select'
        ? control.options.map(o => o.value)
        : [control.min, control.max])
        cases.push({ ...defaults, [control.key]: value });
    for (const p of cases) {
      for (const view of ['geometry', 'graph'])
        for (const [, text] of M.render(slug, p, { view, compact: true }).matchAll(
          /<text\b[^>]*>([\s\S]*?)<\/text>/g
        ))
          fields.push({ slug, text: decode(text), kind: 'formula', location: 'Runtime ' + view });
      for (const [, text] of P.draw(slug, p, M.evaluate(slug, p)).matchAll(
        /<text\b[^>]*>([\s\S]*?)<\/text>/g
      ))
        fields.push({ slug, text: decode(text), kind: 'formula', location: 'Measured preview' });
    }
  }
  for (const entry of T.entries) {
    fields.push({
      slug: 'reference:' + entry.id,
      ownerEntryId: entry.id,
      reference: true,
      text: entry.example,
      kind: 'formula',
      location: 'Reader example'
    });
    for (const token of entry.symbols)
      fields.push({
        slug: 'reference:' + entry.id,
        ownerEntryId: entry.id,
        reference: true,
        text: token,
        kind: 'formula',
        location: 'Reader symbol'
      });
    for (const id of entry.relatedIds)
      assert.ok(
        entries.some(e => e.id === id),
        entry.id + ' links ' + id
      );
  }
  const audit = N.audit({ cards, entries, stories: S.all(), fields });
  assert.deepEqual(
    audit.unresolved.map(r => [r.slug, r.token, r.text]),
    []
  );
  assert.deepEqual(audit.review, []);
  assert.ok(audit.counts.occurrences > 1000);
  for (const card of cards)
    assert.deepEqual(
      Object.keys(integration.bindings[card.slug]).sort(),
      card.grammar.symbols.map(s => s.token).sort()
    );
});

test('three canonical lessons and all original fixtures agree with independent complex, rational and Decimal references', () => {
  const cases = cards.flatMap(card =>
    card.interactive.expected_cases.map(c => ({ slug: card.slug, input: c.input, declared: c }))
  );
  for (const tilt of [-0.5, -0.37, -0.125, -1e-12, 0, 1e-12, 0.125, 0.37, 0.5])
    for (const probeX of [-2, -1.2, -0.5, 0, 0.5, 1.2, 2])
      cases.push({ slug: 'local-global-optimum', input: { tilt, probeX } });
  for (const sheet of [-2, -1, 0, 1, 2])
    for (const angle of [
      -2 * Math.PI,
      -Math.PI - 1e-8,
      -Math.PI,
      -Math.PI + 1e-8,
      0,
      Math.PI - 1e-8,
      Math.PI,
      Math.PI + 1e-8,
      2 * Math.PI
    ])
      cases.push({ slug: 'complex-logarithm', input: { radius: 0.25, angle, sheet } });
  for (const family of ['line', 'jump'])
    for (const pointValue of [-1, -0.5, 0, 0.5, 1])
      for (const delta of [0.0625, 0.5, 1.5])
        for (const epsilon of [0.5, 1, 1.5, 2])
          cases.push({ slug: 'continuity', input: { family, pointValue, delta, epsilon } });
  const expected = oracle(cases);
  cases.forEach((c, i) => {
    const r = M.evaluate(c.slug, c.input),
      e = expected[i];
    assert.equal(r.status, e.status, c.slug);
    if (c.declared) {
      assert.equal(r.status, c.declared.status);
      if (r.valid) near(r.output, c.declared.output);
    }
    if (e.status === 'valid')
      for (const [key, value] of Object.entries(e)) {
        if (typeof value === 'number') near(r[key], value);
        else assert.equal(r[key], value, c.slug + ' ' + key);
      }
  });
  assert.equal(
    execFileSync(
      'python',
      [
        '-X',
        'utf8',
        '-c',
        'import sys;sys.path.insert(0,"tools");from essential_change_reference import compute;assert compute("unrelated",{}) is NotImplemented;print("pass")'
      ],
      { encoding: 'utf8' }
    ).trim(),
    'pass'
  );
});

test('complex logarithms retain radius, sheet and winding distinctions with an explicit principal cut', () => {
  const pi = Math.PI;
  for (const radius of [0.25, 1, 2, 3])
    for (const angle of [-2 * pi, -pi, -pi + 0.01, -0.5, 0, pi, pi + 0.01, 2 * pi])
      for (const sheet of [-2, 0, 2]) {
        const r = M.evaluate('complex-logarithm', { radius, angle, sheet });
        near(Math.exp(r.realPart), radius);
        near(Math.exp(r.realPart) * Math.cos(r.imaginary), r.zReal);
        near(Math.exp(r.realPart) * Math.sin(r.imaginary), r.zImag);
        assert.ok(r.principalAngle > -pi && r.principalAngle <= pi);
        near(r.imaginary - r.principalAngle, 2 * pi * sheet);
      }
  for (const angle of [-pi, pi]) {
    const r = M.evaluate('complex-logarithm', { radius: 1, angle, sheet: 0 });
    assert.equal(r.principalAngle, pi);
    assert.equal(r.onCut, true);
    assert.equal(r.holomorphicDomain, false);
  }
  const start = M.evaluate('complex-logarithm', { radius: 1, angle: 0, sheet: 0 }),
    turn = M.evaluate('complex-logarithm', { radius: 1, angle: 2 * pi, sheet: 0 });
  assert.equal(start.output, turn.output);
  assert.equal(start.zReal, turn.zReal);
  assert.equal(start.zImag, turn.zImag);
  assert.equal(turn.liftedImaginary - start.liftedImaginary, 2 * pi);
  assert.equal(turn.winding, 1);
  const p = { radius: 1, angle: pi - 0.01, sheet: 0 };
  assert.equal(M.canInterpolate('complex-logarithm', p, { ...p, angle: pi }), true);
  assert.equal(M.canInterpolate('complex-logarithm', p, { ...p, angle: pi + 0.01 }), false);
  assert.equal(
    M.canInterpolate('complex-logarithm', { ...p, angle: pi }, { ...p, angle: pi + 0.01 }),
    false
  );
  assert.equal(M.canInterpolate('complex-logarithm', p, { ...p, sheet: 1 }), false);
});

test('an unattained line supremum passes equality while an attained jump bound fails, independently of continuity', () => {
  const line = { family: 'line', pointValue: 0, delta: 0.5, epsilon: 0.5 };
  const a = M.evaluate('continuity', line);
  assert.equal(a.bound, 0.5);
  assert.equal(a.boundAttained, false);
  assert.equal(a.windowPass, true);
  assert.equal(a.continuous, true);
  const mismatch = M.evaluate('continuity', { ...line, pointValue: 0.25, delta: 0.25 });
  assert.equal(mismatch.bound, 0.5);
  assert.equal(mismatch.windowPass, true);
  assert.equal(mismatch.continuous, false);
  const wide = M.evaluate('continuity', { ...line, delta: 1 });
  assert.equal(wide.windowPass, false);
  assert.equal(wide.continuous, true);
  const jump = { ...line, family: 'jump', epsilon: 1 };
  const b = M.evaluate('continuity', jump);
  assert.equal(b.bound, 1);
  assert.equal(b.boundAttained, true);
  assert.equal(b.windowPass, false);
  assert.equal(b.continuous, false);
  assert.equal(M.evaluate('continuity', { ...jump, epsilon: 1.125 }).windowPass, true);
  assert.equal(M.evaluate('continuity', { ...jump, epsilon: 1.125 }).continuous, false);
  const binaryCases = [
    { family: 'line', pointValue: 0.1, delta: 0.7, epsilon: 0.7999999999999999 },
    { family: 'line', pointValue: 0.1, delta: 0.2, epsilon: 0.30000000000000004 },
    { family: 'jump', pointValue: 0.1, delta: 0.5, epsilon: 1.1 }
  ];
  const exact = oracle(binaryCases.map(input => ({ slug: 'continuity', input })));
  binaryCases.forEach((p, i) =>
    assert.equal(M.evaluate('continuity', p).windowPass, exact[i].windowPass)
  );
  assert.equal(
    M.evaluate('continuity', binaryCases[0]).windowPass,
    false,
    'a rounded equality cannot erase the positive exact binary residual'
  );
  assert.equal(M.canInterpolate('continuity', line, { ...line, family: 'jump' }), false);
});

test('all stationary roots, both endpoints and the central maximum enter the correct quartic comparison', () => {
  for (let i = 0; i <= 100; i++) {
    const tilt = -0.5 + i / 100,
      p = { tilt, probeX: 1.3 },
      r = M.evaluate('local-global-optimum', p);
    assert.equal(r.candidates.length, 5);
    assert.equal(r.candidates[0].x, -2);
    assert.equal(r.candidates[4].x, 2);
    assert.ok(
      r.stationaryRoots[0] < -0.8 &&
        Math.abs(r.stationaryRoots[1]) < 0.2 &&
        r.stationaryRoots[2] > 0.8
    );
    r.stationaryRoots.forEach((x, j) => {
      near(4 * x * x * x - 4 * x + tilt, 0, 3e-14);
      assert.equal(12 * x * x - 4 > 0, j !== 1);
    });
    near(r.globalValue, Math.min(...r.candidates.map(c => c.value)));
    near(r.gap, r.output - r.globalValue);
    if (tilt !== 0) assert.equal(Math.sign(r.globalX), -Math.sign(tilt));
  }
  const symmetric = M.evaluate('local-global-optimum', { tilt: 0, probeX: 0 });
  assert.deepEqual(symmetric.globalXs, [-1, 1]);
  assert.equal(symmetric.globalCount, 2);
  assert.equal(symmetric.derivative, 0);
  assert.equal(symmetric.output, 1);
  assert.equal(symmetric.gap, 1);
  const r = M.evaluate('local-global-optimum', { tilt: 0.5, probeX: 1 }),
    local = M.evaluate('local-global-optimum', { tilt: 0.5, probeX: r.rightMinimumX });
  assert.ok(local.gap > 0.9);
  near(local.derivative, 0);
  const tiny = M.evaluate('local-global-optimum', { tilt: 1e-30, probeX: -1 });
  assert.equal(tiny.globalValue, -1e-30);
  assert.equal(tiny.globalX, -1);
});

test('geometry marks use actual values on fixed scales and preserve independent pinned parameters', () => {
  for (const compact of [false, true]) {
    const p = { radius: 2, angle: Math.PI / 2, sheet: -1 },
      baseline = { radius: 0.25, angle: -Math.PI, sheet: 2 },
      saved = structuredClone(baseline),
      r = M.evaluate('complex-logarithm', p),
      html = M.render('complex-logarithm', p, { compact, baseline, id: 'log:left' }),
      z = role(html, 'z-point'),
      v = role(html, 'log-point');
    const ax = compact ? 180 : 190,
      bx = compact ? 180 : 570,
      by = compact ? 535 : 200;
    near(Number(z.cx), ax + r.zReal * 42, 1e-6);
    near(Number(z.cy), 200 - r.zImag * 42, 1e-6);
    near(Number(v.cx), bx + r.realPart * 80, 1e-6);
    near(Number(v.cy), by - r.output * 8, 1e-6);
    assert.deepEqual(baseline, saved);
    assert.ok(role(html, 'pinned-log').cx);
    for (const family of ['line', 'jump']) {
      const input = { family, pointValue: 0.5, delta: 0.75, epsilon: 1.25 },
        out = M.evaluate('continuity', input),
        scene = M.render('continuity', input, {
          compact,
          baseline: { ...input, pointValue: -0.5 }
        }),
        window = role(scene, 'delta-window'),
        band = role(scene, 'epsilon-band'),
        bracket = role(scene, 'bound-bracket');
      near(Number(window.width), 2 * input.delta * Number(window['data-x-scale']), 1e-6);
      near(Number(band.height), 2 * input.epsilon * Number(band['data-y-scale']), 1e-6);
      near(
        Math.abs(Number(bracket.y2) - Number(bracket.y1)),
        out.bound * Number(bracket['data-y-scale']),
        1e-6
      );
      assert.ok(role(scene, 'pinned-center').y1);
    }
    const qp = { tilt: 0.5, probeX: 2 },
      qr = M.evaluate('local-global-optimum', qp),
      scene = M.render('local-global-optimum', qp, { compact, baseline: { tilt: 0, probeX: 1 } }),
      probe = role(scene, 'probe-point'),
      gap = role(scene, 'global-gap');
    near(Number(probe.cy), 326 - ((qr.output + 1) * 260) / 12, 1e-6);
    near(Math.abs(Number(gap.y2) - Number(gap.y1)), (qr.gap * 260) / 12, 1e-6);
    assert.equal((scene.match(/data-role="candidate"/g) || []).length, 5);
    assert.ok(role(scene, 'pinned-probe').cx);
  }
});

test('graph separates cut segments, distinguishes winding and score slope, and never joins a principal jump', () => {
  const captured = [];
  const context = vm.createContext({
    AtlasPlotView: {
      render: spec => {
        captured.push(spec);
        return '<g></g></svg>';
      }
    }
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/essential-change.js', import.meta.url), 'utf8'),
    context
  );
  const V = context.AtlasEssentialChange;
  const html = V.render(
      'complex-logarithm',
      { radius: 1, angle: Math.PI, sheet: 1 },
      { view: 'graph' }
    ),
    spec = captured.at(-1);
  assert.equal(spec.series.length, 4);
  assert.equal(spec.y.min, -6 * Math.PI);
  assert.equal(spec.y.max, 6 * Math.PI);
  for (const segment of spec.series.slice(0, 3))
    for (let i = 1; i < segment.points.length; i++)
      near(
        segment.points[i].y - segment.points[i - 1].y,
        segment.points[i].x - segment.points[i - 1].x
      );
  assert.equal(spec.current[0].y, 3 * Math.PI);
  assert.equal((html.match(/data-role="cut-open"/g) || []).length, 2);
  assert.equal((html.match(/data-role="cut-closed"/g) || []).length, 2);
  assert.equal(spec.series[3].dashed, true);
  for (const sheet of [-2, 2]) {
    V.render('complex-logarithm', { radius: 1, angle: 0, sheet }, { view: 'graph' });
    const edge = captured.at(-1);
    for (const series of edge.series)
      for (const point of series.points)
        assert.ok(
          point.y >= edge.y.min && point.y <= edge.y.max,
          'all selected and lifted angles fit one fixed graph range'
        );
  }
  assert.match(spec.notes.join(' '), /not a single-valued logarithm/);
  V.render('continuity', M.defaults('continuity'), { view: 'graph' });
  assert.equal(captured.at(-1).x.key, 'delta');
  assert.equal(captured.at(-1).y.max, 2.6);
  const p = { tilt: 0.5, probeX: 0 };
  V.render('local-global-optimum', p, { view: 'graph' });
  const q = captured.at(-1);
  assert.equal(q.y.label, 'Derivative V′(x)');
  assert.equal(q.current.at(-1).y, 0.5);
  assert.equal(q.current.filter(x => x.y === 0).length, 3);
  assert.equal(q.y.min, -25);
  assert.equal(q.y.max, 25);
});

test('story quantities and scoped symbols connect to true model values and geometry marks', () => {
  for (const slug of M.ids) {
    const p = M.defaults(slug),
      r = M.evaluate(slug, p),
      values = { ...p, ...r },
      story = S.forSlug(slug),
      html = M.render(slug, p, { compact: true }),
      marks = new Set(
        [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(([, keys]) => keys.split(/\s+/))
      );
    assert.deepEqual(story.parameters, p);
    assert.deepEqual(
      story.calculation.map(x => x.role),
      ['input', 'intermediate', 'output']
    );
    assert.equal(story.timeline.to, p[story.timeline.key]);
    assert.equal(S.find(story.id), story);
    assert.equal(S.linksFor(slug).variableKey, story.timeline.key);
    for (const keys of Object.values(integration.bindings[slug]))
      for (const key of keys) {
        assert.ok(Object.hasOwn(values, key), slug + ' model ' + key);
        assert.ok(S.quantityFor(slug, key), slug + ' reader ' + key);
        assert.ok(marks.has(key), slug + ' scene ' + key);
      }
    for (const step of story.calculation)
      for (const [, key] of step.template.matchAll(/\{\{(\w+)\}\}/g)) {
        assert.ok(
          Number.isFinite(values[key]) || typeof values[key] === 'string',
          slug + ' template ' + key
        );
        assert.ok(S.quantityFor(slug, key));
      }
    for (const port of integration.ports[slug]) {
      assert.ok(Object.hasOwn(values, port.key));
      assert.ok(Number.isFinite(values[port.key]));
      assert.ok(port.type && port.unit);
    }
    for (const key of ['constructor', '__proto__', 'toString'])
      assert.equal(S.quantityFor(slug, key), null);
  }
  assert.equal(S.forSlug('missing'), null);
  assert.equal(S.find('missing'), null);
});

test('strict inputs, deterministic namespacing and host-owned clocks preserve the reusable provider contract', () => {
  const context = vm.createContext({
    AtlasPlotView: require('../src/plot-view.js'),
    setTimeout: () => assert.fail('local timer'),
    requestAnimationFrame: () => assert.fail('local clock')
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/essential-change.js', import.meta.url), 'utf8'),
    context
  );
  assert.ok(context.AtlasEssentialChange);
  for (const slug of M.ids) {
    const p = M.defaults(slug),
      before = structuredClone(p),
      control = M.controls(slug).find(x => x.type !== 'select');
    for (const bad of [
      null,
      [],
      { ...p, extra: 1 },
      ...['2', true, null, NaN, Infinity, control.min - 0.01, control.max + 0.01].map(value => ({
        ...p,
        [control.key]: value
      }))
    ]) {
      assert.equal(M.evaluate(slug, bad).status, 'invalid_parameters');
      assert.equal(M.evaluate(slug, bad).output, null);
    }
    assert.equal(M.evaluate(slug, {}).valid, true);
    assert.equal(M.canInterpolate(slug, p, p), true);
    assert.equal(M.canInterpolate(slug, p, { ...p, [control.key]: control.max + 1 }), false);
    const saved = M.controls(slug).find(x => x.key === control.key).min;
    M.controls(slug).find(x => x.key === control.key).min = -100;
    assert.equal(M.controls(slug).find(x => x.key === control.key).min, saved);
    for (const view of ['geometry', 'graph'])
      for (const compact of [false, true]) {
        const html = M.render(slug, p, { view, compact, id: 'slot:left', baseline: p });
        assert.equal(html, M.render(slug, p, { view, compact, id: 'slot:left', baseline: p }));
        assert.notEqual(html, M.render(slug, p, { view, compact, id: 'slot:right', baseline: p }));
        assert.doesNotMatch(html, /NaN|Infinity|undefined/);
      }
    assert.deepEqual(p, before);
    const reading = M.specs(slug).readout(p, M.evaluate(slug, p));
    assert.ok(reading.insight.length > 30 && reading.stats.length >= 3);
  }
  for (const key of ['constructor', '__proto__', 'toString', 'missing'])
    assert.equal(M.has(key), false);
  assert.equal(M.evaluate('missing', {}).valid, false);
  assert.equal(M.render('missing', {}), '');
});

test('five genuinely distinct examples, strict TeX, offline provenance and readable measured previews are complete', () => {
  const Temml = require('../tools/vendor/temml/temml.cjs');
  for (const card of cards) {
    assert.equal(card.examples.length, 5);
    assert.equal(new Set(card.examples.map(e => e.title)).size, 5);
    for (const example of card.examples) {
      assert.ok(example.steps.length >= 2);
      assert.ok(example.interpretation.length > 45);
      assert.deepEqual(example.preset, example.inputs);
      near(M.evaluate(card.slug, example.preset).output, Number(example.result.approximate));
    }
    for (const tex of [
      card.definition.formal_latex,
      ...card.examples.flatMap(e => e.steps.map(s => s.expression)),
      S.forSlug(card.slug).steps[0].formula
    ])
      assert.ok(
        Temml.renderToString(tex, {
          displayMode: true,
          strict: true,
          throwOnError: true,
          trust: false,
          xml: true
        }).startsWith('<math')
      );
    const p = M.defaults(card.slug),
      r = M.evaluate(card.slug, p),
      preview = P.draw(card.slug, p, r);
    assert.ok(preview.includes('data-preview-quantity="' + 'output' + '"'));
    assert.match(preview, /data-preview-layer="caption"/);
    for (const match of preview.matchAll(/<text\b[^>]*>/g)) {
      const a = attrs(match[0]),
        size = Number(a['font-size']),
        y = Number(a.y);
      assert.ok(size >= 13);
      assert.ok(y === 216 || y + size * 0.25 <= 188);
    }
    for (const compact of [false, true])
      for (const [, size] of M.render(card.slug, p, { compact }).matchAll(/font-size="([^"]+)"/g))
        assert.ok(Number(size) >= 13);
  }
  const ids = T.entries.map(e => e.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.every(id => id.startsWith('essential-change-')));
  for (const e of T.entries) {
    assert.ok(e.sourceKeys.every(k => T.sources[k]));
    assert.ok(e.definition.length > 60);
    assert.ok(e.grammarCards.every(slug => e.formulaCards.includes(slug)));
  }
  for (const source of Object.values(T.sources)) {
    assert.equal(source.url, '');
    assert.equal(source.kind, 'original-offline');
    assert.equal(source.verification, 'unverified-offline');
  }
  const sources = JSON.parse(
    fs.readFileSync(
      new URL('../content/planning/essential-change-sources.json', import.meta.url),
      'utf8'
    )
  ).sourceRecords;
  for (const card of cards)
    for (const ref of card.source_refs)
      assert.ok(
        sources.some(s => s.id === ref && s.url === '' && s.verification === 'unverified-offline')
      );
});
