import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url),
  M = require('../src/neural-dynamics.js'),
  S = require('../src/neural-dynamics-stories.js'),
  P = require('../src/neural-dynamics-previews.js'),
  T = require('../src/neural-dynamics-terms.js');
const load = name => JSON.parse(fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const cards = M.ids.map(id => load('content/cards/' + id + '.json'));
const near = (a, b, tol = 2e-12) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)),
    `${a} approximately ${b}`
  );
const oracle = rows =>
  JSON.parse(
    execFileSync(
      'python',
      [
        '-X',
        'utf8',
        '-c',
        'import json,sys;sys.path.insert(0,"tools");from neural_dynamics_reference import compute;print(json.dumps([compute(r["id"],r["input"]) for r in json.load(sys.stdin)]))'
      ],
      { input: JSON.stringify(rows), encoding: 'utf8' }
    )
  );
test('canonical fixtures agree with an independent high-precision exponential reference', () => {
  const rows = cards.flatMap(c =>
      c.interactive.expected_cases.map(row => ({ id: c.slug, ...row }))
    ),
    expected = oracle(rows);
  assert.ok(rows.length >= 60);
  rows.forEach((row, i) => {
    const got = M.evaluate(row.id, row.input),
      want = expected[i];
    assert.equal(got.status, row.status, row.id + ' fixture');
    assert.equal(got.status, want.status, row.id + ' independent reference');
    if (got.valid) {
      near(got.output, row.output);
      for (const [k, v] of Object.entries(want)) {
        if (typeof v === 'number') near(got[k], v);
        else if (k !== 'status') assert.equal(got[k], v);
      }
    } else assert.equal(got.output, null);
  });
});
test('passive relaxation preserves initial value, sign, time-constant fraction and stationary rest', () => {
  for (const initial of [-80, -65, -40])
    for (const rest of [-80, -60, -50])
      for (const tau of [5, 17, 40]) {
        const p = { time: 0, tau, initial, rest },
          start = M.evaluate('passive-membrane', p),
          one = M.evaluate('passive-membrane', { ...p, time: tau });
        assert.equal(start.output, initial);
        near(one.residual, (initial - rest) / Math.E);
        assert.ok(one.output >= Math.min(initial, rest) && one.output <= Math.max(initial, rest));
        assert.equal(Math.sign(one.residual), Math.sign(initial - rest));
        const later = M.evaluate('passive-membrane', { ...p, time: Math.min(80, 2 * tau) });
        assert.ok(Math.abs(later.residual) <= Math.abs(one.residual));
      }
  const stationary = M.evaluate('passive-membrane', { time: 80, tau: 5, initial: -70, rest: -70 });
  assert.equal(stationary.output, -70);
  assert.equal(stationary.residual, 0);
});
test('two successive passive relaxation intervals compose to the same final voltage', () => {
  const p = { time: 12, tau: 17, initial: -42, rest: -76 },
    first = M.evaluate('passive-membrane', p),
    second = M.evaluate('passive-membrane', { ...p, time: 19, initial: first.output }),
    direct = M.evaluate('passive-membrane', { ...p, time: 31 });
  near(second.output, direct.output);
  near(second.residual, direct.residual);
});
test('synaptic current uses nonnegative conductance and the declared inward-positive convention', () => {
  for (const drive of [-40, -12, 0, 25, 80])
    for (const time of [0, 3, 30]) {
      const r = M.evaluate('synaptic-decay', {
        time,
        tau: 3,
        initialConductance: 5,
        drivingDifference: drive
      });
      assert.equal(r.valid, true);
      assert.ok(r.conductance >= 0 && r.conductance <= 5);
      near(r.output, r.conductance * drive);
      assert.equal(Math.sign(r.output), Math.sign(drive));
      assert.equal(
        r.currentDirection,
        drive > 0 ? 'inward' : drive < 0 ? 'outward' : 'zero current'
      );
    }
  const reversal = M.evaluate('synaptic-decay', {
    time: 30,
    tau: 12,
    initialConductance: 10,
    drivingDifference: 0
  });
  assert.ok(reversal.conductance > 0);
  assert.equal(reversal.output, 0);
  assert.equal(
    M.evaluate('synaptic-decay', { time: 0, tau: 1, initialConductance: 10, drivingDifference: 80 })
      .output,
    800
  );
  assert.equal(
    M.evaluate('synaptic-decay', {
      time: 0,
      tau: 1,
      initialConductance: 10,
      drivingDifference: -40
    }).output,
    -400
  );
});
test('numeric precision failures remain distinct from exact rest, no conductance and reversal', () => {
  const tiny = { time: 80, tau: 5, initial: -70 + 2 ** -46, rest: -70 };
  assert.equal(M.evaluate('passive-membrane', tiny).status, 'precision_failure');
  assert.equal(M.evaluate('passive-membrane', { ...tiny, initial: -70 }).status, 'valid');
  assert.equal(
    M.evaluate('passive-membrane', { time: Number.MIN_VALUE, tau: 10, initial: -50, rest: -70 })
      .status,
    'precision_failure'
  );
  assert.equal(
    M.evaluate('passive-membrane', { time: Number.MIN_VALUE, tau: 10, initial: -70, rest: -70 })
      .status,
    'valid'
  );
  const p = { time: 30, tau: 1, initialConductance: 1e-300, drivingDifference: 60 };
  assert.equal(M.evaluate('synaptic-decay', p).status, 'precision_failure');
  assert.equal(M.evaluate('synaptic-decay', { ...p, initialConductance: 0 }).output, 0);
  assert.equal(
    M.evaluate('synaptic-decay', { time: 30, tau: 1, initialConductance: 10, drivingDifference: 0 })
      .output,
    0
  );
  assert.equal(
    M.evaluate('synaptic-decay', {
      time: 1,
      tau: 1,
      initialConductance: 1,
      drivingDifference: Number.MIN_VALUE
    }).status,
    'precision_failure'
  );
});

test('interpolation keeps ordinary decay smooth and settles across excluded numeric precision states', () => {
  const p = M.defaults('passive-membrane');
  assert.equal(M.canInterpolate('passive-membrane', { ...p, time: 0 }, { ...p, time: 80 }), true);
  const above = { time: 80, tau: 5, initial: -69.9, rest: -70 };
  const below = { ...above, initial: -70.1 };
  assert.equal(M.evaluate('passive-membrane', above).valid, true);
  assert.equal(M.evaluate('passive-membrane', below).valid, true);
  assert.equal(M.canInterpolate('passive-membrane', above, below), false);
  assert.equal(
    M.canInterpolate('passive-membrane', { ...above, initial: -70 }, { ...below, initial: -70 }),
    true
  );
  const q = M.defaults('synaptic-decay');
  assert.equal(M.canInterpolate('synaptic-decay', { ...q, time: 0 }, { ...q, time: 30 }), true);
  assert.equal(
    M.canInterpolate(
      'synaptic-decay',
      { ...q, drivingDifference: -40 },
      { ...q, drivingDifference: 80 }
    ),
    false
  );
  assert.equal(
    M.canInterpolate(
      'synaptic-decay',
      { ...q, drivingDifference: 0, time: 0 },
      { ...q, drivingDifference: 0, time: 30 }
    ),
    true
  );
});

test('near-zero time paths cannot conceal a positive elapsed-ratio underflow between valid endpoints', () => {
  for (const id of M.ids) {
    const p = { ...M.defaults(id), time: 0, tau: 5 };
    const end = { ...p, time: 4 * Number.MIN_VALUE };
    assert.equal(M.evaluate(id, p).valid, true);
    assert.equal(M.evaluate(id, end).valid, true);
    assert.equal(M.evaluate(id, { ...p, time: Number.MIN_VALUE }).status, 'precision_failure');
    assert.equal(M.canInterpolate(id, p, end), false);
    assert.equal(M.canInterpolate(id, end, p), false);
    const stationary = id === 'passive-membrane' ? { initial: p.rest } : { initialConductance: 0 };
    assert.equal(M.canInterpolate(id, { ...p, ...stationary }, { ...end, ...stationary }), true);
  }
});
test('model APIs reject accidental coercion and preserve caller-owned inputs', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      before = JSON.stringify(p),
      keys = M.controls(id).map(c => c.key);
    assert.equal(M.evaluate(id, p).valid, true);
    assert.equal(JSON.stringify(p), before);
    assert.notEqual(M.defaults(id), p);
    assert.equal(M.canInterpolate(id, p, p), true);
    for (const bad of [true, null, '4', NaN, Infinity])
      assert.equal(M.evaluate(id, { ...p, [keys[0]]: bad }).status, 'invalid_parameters');
    assert.equal(M.evaluate(id, { ...p, extra: 1 }).status, 'invalid_parameters');
    assert.equal(M.curveValue(id, p, -1), null);
    assert.deepEqual(M.specs(id).views, ['geometry', 'graph']);
  }
  for (const id of ['constructor', '__proto__', 'unknown']) {
    assert.equal(M.has(id), false);
    assert.equal(M.render(id, {}), '');
    assert.equal(S.forSlug(id), null);
    assert.equal(S.quantityFor(id, 'output'), null);
  }
  assert.equal(S.quantityFor('passive-membrane', 'constructor'), null);
});
test('story time, formula substitutions and physical quantities share actual model outputs', () => {
  for (const card of cards) {
    const story = S.forSlug(card.slug),
      link = S.linksFor(card.slug),
      values = { ...story.parameters, ...M.evaluate(card.slug, story.parameters) };
    assert.equal(story.variables[0].key, 'time');
    assert.equal(story.timeline.key, 'time');
    assert.equal(link.variableKey, 'time');
    assert.equal(story.variables[0].symbol, link.symbol);
    assert.equal(link.symbol, 't');
    assert.deepEqual(story.parameters, M.defaults(card.slug));
    assert.equal(card.examples.length, 5);
    assert.equal(new Set(card.examples.map(e => e.title)).size, 5);
    for (const stage of story.calculation)
      for (const [, key] of stage.template.matchAll(/\{\{(\w+)\}\}/g)) {
        assert.ok(Object.hasOwn(values, key), key);
        assert.ok(S.quantityFor(card.slug, key), key + ' reader');
      }
    for (const e of card.examples) {
      assert.equal(M.evaluate(card.slug, e.preset).valid, true, e.title);
      assert.ok(e.assumptions.length && e.assumptions.every(text => text.trim().length > 20));
      assert.ok(
        e.conditions_to_check.length && e.conditions_to_check.every(text => text.trim().length > 20)
      );
    }
  }
});
test('geometry encodes physical quantities on fixed scales and pins actual previous outputs', () => {
  const passive = { time: 10, tau: 10, initial: -50, rest: -70 },
    pinned = { time: 3, tau: 20, initial: -75, rest: -60 };
  const html = M.render('passive-membrane', passive, { compact: true, baseline: pinned });
  const r = M.evaluate('passive-membrane', passive),
    old = M.evaluate('passive-membrane', pinned);
  assert.match(html, /data-role="signed-residual"/);
  assert.match(html, new RegExp('data-role="membrane-voltage" data-value="' + r.output + '"'));
  assert.match(html, new RegExp('data-role="pinned-voltage" data-value="' + old.output + '"'));
  assert.match(html, /data-millivolt-scale="6\.75"/);
  const p = { time: 2, tau: 2, initialConductance: 4, drivingDifference: -40 },
    q = { time: 1, tau: 3, initialConductance: 3, drivingDifference: 60 },
    scene = M.render('synaptic-decay', p, { compact: true, baseline: q }),
    current = M.evaluate('synaptic-decay', p),
    previous = M.evaluate('synaptic-decay', q);
  assert.match(
    scene,
    new RegExp('data-role="remaining-conductance" data-value="' + current.conductance + '"')
  );
  assert.match(scene, new RegExp('data-role="signed-current" data-value="' + current.output + '"'));
  assert.match(
    scene,
    new RegExp('data-role="pinned-current" data-value="' + previous.output + '"')
  );
  assert.match(scene, /data-picoampere-scale="0\.225"/);
  assert.doesNotMatch(scene, /<input|<animate|NaN|Infinity/);
});
test('graph samples the time rule and its independently pinned family on fixed axes', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      q = { ...p, tau: M.controls(id).find(c => c.key === 'tau').max },
      geometry = M.render(id, p, { compact: true }),
      graph = M.render(id, p, { compact: true, view: 'graph', baseline: q });
    assert.notEqual(geometry, graph);
    assert.match(graph, /pinned-decay/);
    assert.match(graph, /data-quantity="output"/);
    for (const t of [0, 1, 10])
      near(M.curveValue(id, p, t), M.evaluate(id, { ...p, time: t }).output);
    assert.doesNotMatch(graph, /NaN|Infinity/);
  }
});
test('every grammar token has a scoped reader, physical binding and quantity description', () => {
  const delta = load('content/planning/neural-dynamics-integration.json');
  assert.deepEqual(delta.slugs, M.ids);
  assert.equal(new Set(T.entries.map(e => e.id)).size, T.entries.length);
  assert.ok(Object.keys(T.sources).every(k => k.startsWith('neural_dynamics_')));
  for (const card of cards) {
    assert.deepEqual(
      Object.keys(delta.bindings[card.slug]).sort(),
      card.grammar.symbols.map(s => s.token).sort()
    );
    const scene = M.render(card.slug, M.defaults(card.slug), { compact: true });
    for (const { token } of card.grammar.symbols) {
      assert.ok(
        T.entries.some(e => e.grammarCards.includes(card.slug) && e.symbols.includes(token)),
        token
      );
      for (const key of delta.bindings[card.slug][token]) {
        assert.ok(S.quantityFor(card.slug, key), token + ' quantity');
        assert.ok(
          [...scene.matchAll(/data-quantity="([^"]*)"/g)].some(m => m[1].split(' ').includes(key)),
          token + ' mark'
        );
      }
    }
    assert.deepEqual(
      new Set(delta.ports[card.slug].filter(p => p.direction === 'input').map(p => p.key)),
      new Set(M.controls(card.slug).map(c => c.key))
    );
  }
  for (const entry of T.entries) {
    assert.ok(entry.sourceKeys.every(k => Object.hasOwn(T.sources, k)));
    assert.ok(
      entry.sourceKeys.some(k => T.sources[k].url.startsWith('https://neuronaldynamics.epfl.ch/'))
    );
  }
});
test('actual reference compile and hydration retain every authored definition and exact glossary link', () => {
  const base = require('../src/math-terms.js'),
    notation = require('../src/math-notation.js');
  const entries = [...new Map([...base.entries, ...T.entries].map(e => [e.id, e])).values()],
    sources = { ...base.sources, ...T.sources };
  const context = { AtlasMathTerms: { entries, sources }, AtlasMathNotation: notation };
  vm.runInNewContext(
    fs.readFileSync(new URL('../src/math-index.js', import.meta.url), 'utf8'),
    context
  );
  const Index = context.AtlasMathIndex,
    input = { cards, stories: S.all() },
    prepared = Index.compile(input);
  for (const index of [Index.create(input), Index.hydrate(prepared)])
    for (const entry of T.entries) {
      const actual = index.get(entry.id);
      assert.ok(actual, entry.id);
      assert.ok(actual.usedBy.length, entry.id + ' genuine card use');
      assert.ok(actual.usedBy.every(use => M.has(use.slug)));
    }
  for (const card of cards)
    for (const definition of card.glossary)
      assert.ok(
        Index.hydrate(prepared)
          .get(definition.id)
          .usedBy.some(
            use =>
              use.slug === card.slug && use.contexts.some(context => context.via === 'definition')
          )
      );
});
test('thumbnail artwork reports actual outputs, stays in its artwork band and preserves UTF-8', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      r = M.evaluate(id, p),
      svg = P.draw(id, p, r);
    assert.match(svg, new RegExp('data-preview-quantity="output" data-value="' + r.output + '"'));
    assert.match(svg, /data-preview-layer="caption"/);
    const art = svg.split('<g data-preview-layer="caption">')[0];
    for (const m of art.matchAll(/<text\b([^>]*)>/g)) {
      const y = Number(m[1].match(/\by="([^"]+)"/)[1]),
        size = Number(m[1].match(/font-size="([^"]+)"/)[1]);
      assert.ok(y + size / 4 <= 188, id + ' artwork baseline');
    }
    assert.doesNotMatch(svg, /NaN|Infinity|<animate/);
  }
  for (const name of [
    'src/neural-dynamics.js',
    'src/neural-dynamics-stories.js',
    'src/neural-dynamics-previews.js',
    'src/neural-dynamics-terms.js',
    'content/cards/passive-membrane.json',
    'content/cards/synaptic-decay.json'
  ]) {
    const text = fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8');
    assert.doesNotMatch(
      text,
      /[\u00c2\u00c3\u00ce\u00cf\u00e2\ufffd]/,
      name + ' malformed UTF-8 decoding'
    );
  }
});
