import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url),
  M = require('../src/statistical-physics.js'),
  S = require('../src/statistical-physics-stories.js'),
  P = require('../src/statistical-physics-previews.js'),
  T = require('../src/statistical-physics-terms.js');
const read = name => fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8'),
  load = name => JSON.parse(read(name));
const cards = M.ids.map(id => load('content/cards/' + id + '.json')),
  metadata = load('content/planning/statistical-physics-integration.json');
const near = (a, b, tol = 8e-13) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= tol * Math.abs(b) + 4 * Number.MIN_VALUE,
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
        'import json,sys;sys.path.insert(0,"tools");from statistical_physics_reference import compute;print(json.dumps([compute(r["id"],r["input"]) for r in json.load(sys.stdin)]))'
      ],
      { input: JSON.stringify(rows), encoding: 'utf8' }
    )
  );
test('all canonical cases match independent high-precision microstate or expansion references', () => {
  const rows = cards.flatMap(card =>
      card.interactive.expected_cases.map(row => ({ id: card.slug, ...row }))
    ),
    expected = oracle(rows);
  assert.ok(rows.length >= 60);
  rows.forEach((row, i) => {
    const result = M.evaluate(row.id, row.input),
      want = expected[i];
    assert.equal(result.status, row.status, row.id + ' canonical');
    assert.equal(result.status, want.status, row.id + ' oracle');
    if (result.valid) {
      near(result.output, row.output);
      for (const [key, value] of Object.entries(want))
        if (typeof value === 'number') near(result[key], value);
    } else assert.equal(result.output, null);
  });
});
test('upper-group probability is the sum over distinct upper microstates, not one state', () => {
  for (const degeneracy of [1, 2, 3, 4])
    for (const gap of [0, 100, 800, 2000])
      for (const temperature of [200, 500, 1000]) {
        const r = M.evaluate('boltzmann-populations', { temperature, gap, degeneracy });
        assert.equal(r.valid, true);
        near(r.lowerProbability + r.output, 1);
        near(r.output, degeneracy * r.perUpperProbability);
        near(r.meanEnergyOverKb, gap * r.output);
        assert.ok(r.output <= degeneracy / (1 + degeneracy));
        assert.ok(r.meanEnergyOverKb >= 0 && r.meanEnergyOverKb <= gap);
        const microstates = [r.lowerProbability, ...Array(degeneracy).fill(r.perUpperProbability)];
        near(
          microstates.reduce((a, b) => a + b, 0),
          1
        );
        if (gap === 0) {
          near(r.output, degeneracy / (1 + degeneracy));
          assert.equal(r.meanEnergyOverKb, 0);
          near(r.perUpperProbability, r.lowerProbability);
        }
      }
  assert.equal(
    M.evaluate('boltzmann-populations', { temperature: 700, gap: 0, degeneracy: 4 }).output,
    0.8
  );
});
test('warming a fixed positive gap increases group population while gap height stays fixed', () => {
  const p = { temperature: 200, gap: 900, degeneracy: 3 };
  let previous = -1;
  for (const temperature of [200, 350, 500, 750, 1000]) {
    const r = M.evaluate('boltzmann-populations', { ...p, temperature });
    assert.ok(r.output > previous);
    previous = r.output;
  }
  const stateTags = html =>
    [...html.matchAll(/<g data-quantity="gap degeneracy"[^>]*>([\s\S]*?)<\/g>/g)].map(m => m[1]);
  assert.deepEqual(
    stateTags(M.render('boltzmann-populations', p, { compact: true })),
    stateTags(M.render('boltzmann-populations', { ...p, temperature: 1000 }, { compact: true }))
  );
  assert.equal(
    M.evaluate('boltzmann-populations', { ...p, degeneracy: 1.5 }).status,
    'invalid_parameters'
  );
  assert.equal(
    M.evaluate('boltzmann-populations', { ...p, degeneracy: 2 + 2 * Number.EPSILON }).status,
    'invalid_parameters'
  );
});
test('ideal mixing has symmetric nonnegative entropy, conserved amounts and the stated physical maximum', () => {
  const R = 8.31446261815324;
  for (const fraction of [0, 0.01, 0.2, 0.5, 0.8, 0.99, 1])
    for (const moles of [0, 0.1, 1, 4]) {
      const p = { fraction, moles, temperature: 300 },
        r = M.evaluate('ideal-mixing-entropy', p),
        swapped = M.evaluate('ideal-mixing-entropy', { ...p, fraction: 1 - fraction });
      assert.equal(r.valid, true);
      assert.ok(r.output >= 0 && r.freeEnergy <= 0);
      near(r.amountA + r.amountB, moles);
      near(r.output, swapped.output, 2e-12);
      assert.ok(r.output <= moles * R * Math.LN2 + 1e-14);
      near(r.freeEnergy, -p.temperature * r.output);
      if (moles === 0 || fraction === 0 || fraction === 1) {
        assert.equal(r.output, 0);
        assert.equal(r.freeEnergy, 0);
      }
    }
  near(
    M.evaluate('ideal-mixing-entropy', { fraction: 0.5, moles: 4, temperature: 600 }).output,
    4 * R * Math.LN2
  );
});
test('temperature changes mixing Gibbs energy but leaves entropy, amounts and their geometry unchanged', () => {
  const p = { fraction: 0.3, moles: 2.5, temperature: 250 },
    q = { ...p, temperature: 600 },
    a = M.evaluate('ideal-mixing-entropy', p),
    b = M.evaluate('ideal-mixing-entropy', q);
  assert.equal(a.output, b.output);
  assert.equal(a.compositionFactor, b.compositionFactor);
  assert.equal(a.amountA, b.amountA);
  assert.equal(a.amountB, b.amountB);
  near(b.freeEnergy / a.freeEnergy, 600 / 250);
  const tags = (html, role) => html.match(new RegExp('<[^>]+data-role="' + role + '"[^>]*>'))[0];
  const first = M.render('ideal-mixing-entropy', p, { compact: true }),
    last = M.render('ideal-mixing-entropy', q, { compact: true });
  for (const role of [
    'before-amount-a',
    'before-amount-b',
    'after-amount-a',
    'after-amount-b',
    'total-amount',
    'mixing-entropy'
  ])
    assert.equal(tags(first, role), tags(last, role), role);
  assert.notEqual(tags(first, 'mixing-free-energy'), tags(last, 'mixing-free-energy'));
  const temperatureMarks = [...last.matchAll(/data-quantity="([^"]+)"/g)]
    .map(m => m[1])
    .filter(keys => keys.split(' ').includes('temperature'));
  assert.deepEqual(temperatureMarks, ['temperature', 'freeEnergy temperature']);
});
test('pure, empty and near-pure mixtures use the continuous zero-log extension without evaluating ln0', () => {
  for (const fraction of [0, 1, 0.35]) {
    const r = M.evaluate('ideal-mixing-entropy', { fraction, moles: 0, temperature: 500 });
    assert.equal(r.valid, true);
    assert.equal(r.output, 0);
    assert.equal(r.amountA, 0);
    assert.equal(r.amountB, 0);
    assert.match(
      M.render('ideal-mixing-entropy', { fraction, moles: 0, temperature: 500 }, { compact: true }),
      /Empty model/
    );
  }
  const nearPure = M.evaluate('ideal-mixing-entropy', {
    fraction: 1 - 2 ** -53,
    moles: 4,
    temperature: 600
  });
  assert.equal(nearPure.valid, true);
  assert.ok(nearPure.output > 0);
  assert.ok(nearPure.freeEnergy < 0);
  const tiny = M.evaluate('ideal-mixing-entropy', { fraction: 1e-300, moles: 2, temperature: 300 });
  assert.equal(tiny.valid, true);
  assert.ok(tiny.output > 0);
  assert.ok(Number.isFinite(tiny.compositionFactor));
});
test('unresolved positive quantities fail explicitly while exact zero states stay meaningful', () => {
  const normal = 2 ** -1022;
  assert.equal(
    M.evaluate('boltzmann-populations', { temperature: 500, gap: Number.MIN_VALUE, degeneracy: 2 })
      .status,
    'precision_failure'
  );
  assert.equal(
    M.evaluate('boltzmann-populations', { temperature: 500, gap: 0, degeneracy: 2 }).valid,
    true
  );
  assert.equal(
    M.evaluate('ideal-mixing-entropy', { fraction: 0.5, moles: normal, temperature: 300 }).status,
    'precision_failure'
  );
  assert.equal(
    M.evaluate('ideal-mixing-entropy', { fraction: 0.5, moles: 0, temperature: 300 }).valid,
    true
  );
  assert.equal(
    M.evaluate('ideal-mixing-entropy', { fraction: Number.MIN_VALUE, moles: 2, temperature: 300 })
      .status,
    'precision_failure'
  );
  for (const id of M.ids) {
    const p =
      id === 'boltzmann-populations'
        ? { temperature: 500, gap: Number.MIN_VALUE, degeneracy: 2 }
        : { fraction: 0.5, moles: normal, temperature: 300 };
    const markup = M.render(id, p, { compact: true, baseline: M.defaults(id) });
    assert.match(markup, /Numerical precision unavailable/);
    assert.doesNotMatch(
      markup,
      /data-role="(?:upper-state-probability|mixing-entropy)"|NaN|Infinity/
    );
  }
});
test('interpolation honors whole degeneracy and excluded precision intervals while ordinary positive traces remain smooth', () => {
  const bp = { temperature: 500, gap: 0, degeneracy: 2 },
    bend = { ...bp, gap: 2 ** -1021 };
  assert.equal(M.evaluate('boltzmann-populations', bend).valid, true);
  assert.equal(
    M.evaluate('boltzmann-populations', { ...bp, gap: 2 ** -1022 }).status,
    'precision_failure'
  );
  assert.equal(M.canInterpolate('boltzmann-populations', bp, bend), false);
  assert.equal(
    M.canInterpolate(
      'boltzmann-populations',
      { ...bp, gap: 600 },
      { ...bp, gap: 700, temperature: 800 }
    ),
    true
  );
  assert.equal(M.canInterpolate('boltzmann-populations', bp, { ...bp, degeneracy: 3 }), false);
  assert.equal(M.canInterpolate('boltzmann-populations', bp, { ...bp, temperature: 800 }), true);
  const mp = { fraction: 0.5, moles: 0, temperature: 300 },
    mend = { ...mp, moles: 2 ** -1021 };
  assert.equal(M.evaluate('ideal-mixing-entropy', mend).valid, true);
  assert.equal(
    M.evaluate('ideal-mixing-entropy', { ...mp, moles: 2 ** -1022 }).status,
    'precision_failure'
  );
  assert.equal(M.canInterpolate('ideal-mixing-entropy', mp, mend), false);
  assert.equal(
    M.canInterpolate(
      'ideal-mixing-entropy',
      { ...mp, moles: 1 },
      { ...mp, moles: 2, fraction: 0.7, temperature: 600 }
    ),
    true
  );
  assert.equal(
    M.canInterpolate('ideal-mixing-entropy', mp, { ...mp, fraction: 0.8, temperature: 500 }),
    true
  );
});
test('model inputs are strict, caller data stays independent and unknown lookups remain protected', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      before = JSON.stringify(p),
      c = M.controls(id)[0];
    for (const value of [true, null, '2', NaN, Infinity])
      assert.equal(M.evaluate(id, { ...p, [c.key]: value }).status, 'invalid_parameters');
    assert.equal(M.evaluate(id, { ...p, unknown: 1 }).status, 'invalid_parameters');
    assert.equal(M.evaluate(id, p).valid, true);
    assert.equal(JSON.stringify(p), before);
    assert.notEqual(M.defaults(id), p);
    assert.deepEqual(M.specs(id).views, ['geometry', 'graph']);
    assert.equal(M.canInterpolate(id, p, p), true);
  }
  for (const id of ['constructor', '__proto__', 'missing']) {
    assert.equal(M.has(id), false);
    assert.equal(M.render(id, {}), '');
    assert.equal(S.forSlug(id), null);
    assert.equal(S.quantityFor(id, 'output'), null);
  }
  assert.equal(S.quantityFor('ideal-mixing-entropy', 'constructor'), null);
});
test('all story placeholders, grammar bindings and numeric ports refer to real quantities', () => {
  for (const card of cards) {
    const id = card.slug,
      story = S.forSlug(id),
      link = S.linksFor(id),
      values = { ...story.parameters, ...M.evaluate(id, story.parameters) },
      scene = M.render(id, story.parameters, { compact: true });
    assert.equal(story.variables[0].key, story.timeline.key);
    assert.equal(link.variableKey, story.timeline.key);
    assert.equal(link.symbol, story.variables[0].symbol);
    assert.deepEqual(story.parameters, M.defaults(id));
    for (const stage of story.calculation)
      for (const [, key] of stage.template.matchAll(/\{\{(\w+)\}\}/g)) {
        assert.ok(Object.hasOwn(values, key), key);
        assert.ok(S.quantityFor(id, key), key + ' reader');
      }
    assert.deepEqual(
      Object.keys(metadata.bindings[id]).sort(),
      card.grammar.symbols.map(s => s.token).sort()
    );
    for (const keys of Object.values(metadata.bindings[id]))
      for (const key of keys) {
        assert.ok(S.quantityFor(id, key), key + ' meaning');
        assert.ok(
          [...scene.matchAll(/data-quantity="([^"]+)"/g)].some(m => m[1].split(' ').includes(key)),
          key + ' actual mark'
        );
      }
    assert.deepEqual(
      new Set(metadata.ports[id].filter(p => p.direction === 'input').map(p => p.key)),
      new Set(M.controls(id).map(c => c.key))
    );
    for (const port of metadata.ports[id]) {
      assert.ok(Number.isFinite(values[port.key]));
      assert.match(port.unit, /^[A-Za-z0-9]+(?:[/.][A-Za-z0-9]+)*$/);
    }
  }
  const ports = metadata.ports['boltzmann-populations'];
  assert.notEqual(
    ports.find(p => p.key === 'temperature').type,
    ports.find(p => p.key === 'meanEnergyOverKb').type,
    'Kelvin energy is not a temperature despite the shared SI unit.'
  );
});
test('both views preserve actual independent pins and graphical scales', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      baseline =
        id === 'boltzmann-populations'
          ? { ...p, temperature: 900, degeneracy: 4 }
          : { ...p, fraction: 0.5, moles: 4, temperature: 600 },
      before = M.evaluate(id, baseline);
    const geometry = M.render(id, p, { compact: true, baseline }),
      graph = M.render(id, p, { compact: true, view: 'graph', baseline });
    assert.notEqual(geometry, graph);
    assert.match(graph, /pinned-statistical-physics/);
    assert.match(
      geometry,
      new RegExp(
        'data-role="' +
          (id === 'boltzmann-populations' ? 'pinned-upper-group' : 'pinned-entropy') +
          '" data-value="' +
          before.output +
          '"'
      )
    );
    assert.doesNotMatch(geometry, /NaN|Infinity|<input|<animate/);
    const axis = M.controls(id).find(c => c.key === M.specs(id).axis);
    for (const x of [axis.min, axis.max])
      near(M.curveValue(id, p, x), M.evaluate(id, { ...p, [axis.key]: x }).output);
  }
});
test('origin records keep exact offline provenance and every new reader has real source and card evidence', () => {
  const sources = load('content/planning/statistical-physics-sources.json').sources;
  for (const card of cards) {
    const source = sources.find(s => s.id === 'source:statistical-physics:' + card.slug);
    assert.equal(source.kind, 'original-offline');
    assert.equal(source.verification, 'unverified-offline');
    assert.equal(source.url, '');
    assert.equal(source.locator, 'content/cards/' + card.slug + '.json');
    assert.equal(card.examples.length, 5);
    for (const e of card.examples) {
      assert.ok(e.assumptions.length);
      assert.ok(e.conditions_to_check.length);
      assert.equal(M.evaluate(card.slug, e.preset).valid, true);
    }
    assert.ok(card.source_refs.every(id => sources.some(s => s.id === id)));
  }
  assert.equal(new Set(T.entries.map(e => e.id)).size, T.entries.length);
  for (const e of T.entries) {
    assert.ok(e.id.startsWith('statistical-physics-'));
    assert.ok(e.sourceKeys.every(k => Object.hasOwn(T.sources, k)));
    assert.ok(e.sourceKeys.some(k => T.sources[k].url.startsWith('https://')));
  }
  const base = require('../src/math-terms.js'),
    Notation = require('../src/math-notation.js'),
    entries = [...new Map([...base.entries, ...T.entries].map(e => [e.id, e])).values()],
    context = {
      AtlasMathTerms: { entries, sources: { ...base.sources, ...T.sources } },
      AtlasMathNotation: Notation
    };
  vm.runInNewContext(read('src/math-index.js'), context);
  const input = { cards, stories: S.all() },
    prepared = context.AtlasMathIndex.compile(input);
  for (const index of [
    context.AtlasMathIndex.create(input),
    context.AtlasMathIndex.hydrate(prepared)
  ])
    for (const entry of T.entries) {
      assert.ok(index.get(entry.id).usedBy.length, entry.id + ' actual card use');
      assert.ok(index.get(entry.id).usedBy.every(use => M.has(use.slug)));
    }
});
test('owned mathematical fields, story units and runtime labels have authored notation readers', () => {
  const base = require('../src/math-terms.js'),
    Notation = require('../src/math-notation.js'),
    entries = [...new Map([...base.entries, ...T.entries].map(e => [e.id, e])).values()],
    fields = [];
  for (const id of M.ids) {
    const p = M.defaults(id),
      cases = [p, ...M.controls(id).flatMap(c => [c.min, c.max].map(v => ({ ...p, [c.key]: v })))];
    for (const q of cases)
      for (const view of ['geometry', 'graph'])
        for (const m of M.render(id, q, { compact: true, view }).matchAll(
          /<text\b[^>]*>([\s\S]*?)<\/text>/g
        ))
          fields.push({
            slug: id,
            text: m[1].replace(/&amp;/g, '&'),
            kind: 'formula',
            location: 'Runtime ' + view
          });
  }
  for (const entry of T.entries) {
    fields.push({
      slug: 'reference:' + entry.id,
      reference: true,
      text: entry.example,
      kind: 'formula',
      location: 'Authored reference example'
    });
    for (const token of entry.symbols)
      fields.push({
        slug: 'reference:' + entry.id,
        reference: true,
        text: token,
        kind: entry.category === 'units' ? 'unit' : 'formula',
        location: 'Authored reference symbol'
      });
  }
  const report = Notation.audit({ cards, stories: S.all(), entries, fields });
  assert.equal(
    report.complete,
    true,
    JSON.stringify({ unresolved: report.unresolved, review: report.review })
  );
});
test('both cards pass the full Draft202012 schema and format checker', () => {
  const result = execFileSync(
    'python',
    [
      '-X',
      'utf8',
      '-c',
      'import json;from pathlib import Path;from jsonschema import Draft202012Validator,FormatChecker;s=json.loads(Path("schemas/card.schema.json").read_text(encoding="utf-8"));v=Draft202012Validator(s,format_checker=FormatChecker());[v.validate(json.loads(Path("content/cards",slug+".json").read_text(encoding="utf-8"))) for slug in ["boltzmann-populations","ideal-mixing-entropy"]];print("valid")'
    ],
    { encoding: 'utf8' }
  );
  assert.equal(result.trim(), 'valid');
});
test('preview values, art-band labels and literal UTF-8 remain readable and quantitative', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      r = M.evaluate(id, p),
      svg = P.draw(id, p, r);
    assert.match(svg, new RegExp('data-preview-quantity="output" data-value="' + r.output + '"'));
    const art = svg.split('<g data-preview-layer="caption">')[0];
    for (const m of art.matchAll(/<text\b([^>]*)>/g)) {
      const y = Number(m[1].match(/\by="([^"]+)"/)[1]),
        size = Number(m[1].match(/font-size="([^"]+)"/)[1]);
      assert.ok(y + size / 4 <= 188);
    }
    assert.doesNotMatch(svg, /NaN|Infinity|<animate/);
  }
  for (const name of [
    'src/statistical-physics.js',
    'src/statistical-physics-stories.js',
    'src/statistical-physics-previews.js',
    'src/statistical-physics-terms.js'
  ])
    assert.doesNotMatch(read(name), /[\u00c2\u00c3\u00ce\u00cf\u00e2\ufffd]/, name);
});
