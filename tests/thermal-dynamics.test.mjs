import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url),
  M = require('../src/thermal-dynamics.js'),
  S = require('../src/thermal-dynamics-stories.js'),
  P = require('../src/thermal-dynamics-previews.js'),
  T = require('../src/thermal-dynamics-terms.js');
const delta = JSON.parse(
  fs.readFileSync(
    new URL('../content/planning/thermal-dynamics-integration.json', import.meta.url),
    'utf8'
  )
);
const cards = M.ids.map(id =>
  JSON.parse(fs.readFileSync(new URL('../content/cards/' + id + '.json', import.meta.url), 'utf8'))
);
const near = (a, b) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= 2e-12 * Math.max(1, Math.abs(b)),
    `${a} differs from ${b}`
  );
const relativeNear = (a, b) =>
  assert.ok(
    Math.abs(a - b) <= 2e-12 * Math.max(Number.MIN_VALUE, Math.abs(b)),
    `${a} differs from ${b}`
  );
function graph(id, p, options = {}) {
  const c = vm.createContext({ AtlasPlotView: { render: s => s } });
  vm.runInContext(
    fs.readFileSync(new URL('../src/thermal-dynamics.js', import.meta.url), 'utf8'),
    c
  );
  return c.AtlasThermalDynamics.render(id, p, { view: 'graph', sceneControl: false, ...options });
}
const attrs = tag =>
  Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));

test('two thermal providers keep immutable metadata, fresh defaults and strict physical domains', () => {
  assert.deepEqual(M.ids, ['heat-conduction', 'heat-engine-efficiency']);
  assert.deepEqual(delta.slugs, M.ids);
  for (const id of M.ids) {
    const p = M.defaults(id),
      copy = M.defaults(id),
      fields = M.controls(id);
    assert.notEqual(p, copy);
    assert.deepEqual(p, copy);
    assert.ok(Object.isFrozen(M.ids));
    assert.equal(M.specs(id).axis, fields[0].key);
    for (const c of fields) {
      for (const v of [c.min, c.max])
        assert.equal(M.evaluate(id, { ...p, [c.key]: v }).valid, true);
      for (const v of [false, null, '1', Infinity, NaN, c.min - 1, c.max + 1])
        assert.equal(M.evaluate(id, { ...p, [c.key]: v }).status, 'invalid_parameters');
    }
    for (const input of [null, [], { ...p, unknown: 0 }])
      assert.equal(M.evaluate(id, input).status, 'invalid_parameters');
    const reading = M.specs(id).readout(p, M.evaluate(id, p));
    for (const stat of reading.stats)
      assert.ok(typeof stat.note === 'string' && stat.note.length > 20);
    assert.deepEqual(M.defaults(id), copy);
    assert.equal(M.evaluate(id, {}).valid, true);
  }
  for (const id of ['unknown', 'constructor', '__proto__', 'toString', null])
    assert.equal(M.has(id), false);
});

test('steady-wall rates satisfy Fourier conduction, resistance and the fixed temperature profile', () => {
  for (const conductivity of [0.1, 0.5, 1, 2])
    for (const area of [0.1, 0.5, 1])
      for (const thickness of [0.1, 0.2, 0.5, 1])
        for (const deltaT of [0, 1, 20, 40]) {
          const p = { conductivity, area, thickness, deltaT },
            r = M.evaluate('heat-conduction', p);
          assert.equal(r.valid, true);
          near(r.output, (conductivity * area * deltaT) / thickness);
          near(r.heatFlux, r.output / area);
          near(
            r.thermalResistance,
            deltaT === 0 ? thickness / (conductivity * area) : deltaT / r.output
          );
          near(r.faceSide * r.faceSide, area);
          assert.ok(r.output >= 0 && r.output <= 800);
          for (const u of [0, 0.25, 0.5, 0.75, 1])
            near(M.temperatureAt(p, u * thickness), 293 + deltaT * (1 - u));
          near(r.temperatureGradient, -deltaT / thickness);
          assert.equal(M.temperatureAt(p, -1), null);
          assert.equal(M.temperatureAt(p, thickness + 1), null);
        }
});

test('area, thickness and conductivity have distinct physical effects', () => {
  const p = M.defaults('heat-conduction'),
    r = M.evaluate('heat-conduction', p);
  const area = M.evaluate('heat-conduction', { ...p, area: 1 });
  near(area.output, 2 * r.output);
  near(area.heatFlux, r.heatFlux);
  near(area.temperatureGradient, r.temperatureGradient);
  near(area.faceSide, Math.SQRT2 * r.faceSide);
  const thick = M.evaluate('heat-conduction', { ...p, thickness: 0.4 });
  near(thick.output, r.output / 2);
  near(thick.thermalResistance, 2 * r.thermalResistance);
  near(thick.temperatureGradient, r.temperatureGradient / 2);
  const material = M.evaluate('heat-conduction', { ...p, conductivity: 1 });
  near(material.output, r.output / 2);
  near(material.temperatureGradient, r.temperatureGradient);
  const zero = M.evaluate('heat-conduction', { ...p, deltaT: 0 });
  assert.equal(zero.output, 0);
  assert.equal(zero.hotTemperature, zero.coldTemperature);
});

test('conductivity changes the heat-rate cue without claiming a temperature-profile change', () => {
  const p = M.defaults('heat-conduction');
  for (const compact of [false, true]) {
    const a = M.render('heat-conduction', p, { compact });
    const b = M.render('heat-conduction', { ...p, conductivity: 1 }, { compact });
    const samples = html =>
      [...html.matchAll(/<polygon\b[^>]*data-temperature="[^"]*"[^>]*>/g)].map(m => m[0]);
    assert.deepEqual(
      samples(a),
      samples(b),
      'Fixed boundary temperatures and geometry retain the same temperature field.'
    );
    const rate = html =>
      Number([...html.matchAll(/data-role="heat-rate" data-rate="([^"]+)"/g)][0][1]);
    near(rate(a), 2 * rate(b));
    for (const [, keys, body] of a.matchAll(
      /<g\b[^>]*data-quantity="([^"]*)"[^>]*>([\s\S]*?)<\/g>/g
    ))
      if (body.includes('data-temperature='))
        assert.ok(
          !keys.split(' ').includes('conductivity'),
          'Conductivity is not a dependency of the maintained temperature field.'
        );
    assert.doesNotMatch(
      a,
      /data-quantity="[^"]*heatFlux/,
      'A total-rate bar does not claim to measure flux per unit area.'
    );
  }
});

test('cycle energies and reservoir production satisfy independent first- and second-law identities', () => {
  for (const hotTemperature of [400, 600, 800])
    for (const coldTemperature of [250, 300, 350])
      for (const heatInput of [100, 200, 400])
        for (const reversibleFraction of [0, 0.25, 0.6, 0.9999999999999999, 1]) {
          const p = { hotTemperature, coldTemperature, heatInput, reversibleFraction },
            r = M.evaluate('heat-engine-efficiency', p);
          assert.equal(r.valid, true);
          near(r.work + r.rejectedHeat, heatInput);
          near(r.efficiency, r.work / heatInput);
          near(r.carnotEfficiency, 1 - coldTemperature / hotTemperature);
          assert.ok(r.efficiency <= r.carnotEfficiency && r.efficiency >= 0);
          near(r.coldEntropyChange + r.hotEntropyChange, r.entropyProduction);
          assert.ok(r.entropyProduction >= 0);
          assert.equal(r.engineEntropyChange, 0);
          if (reversibleFraction === 1) {
            assert.equal(r.entropyProduction, 0);
            assert.ok(r.rejectedHeat > 0);
          } else assert.ok(r.entropyProduction > 0);
          assert.ok(r.output <= 275);
        }
});

test('reversible neighbors, equal work and vanishing numerical contributions retain different meanings', () => {
  const p = M.defaults('heat-engine-efficiency'),
    r = M.evaluate('heat-engine-efficiency', p),
    same = M.evaluate('heat-engine-efficiency', {
      ...p,
      hotTemperature: 500,
      reversibleFraction: 0.75
    });
  near(r.work, same.work);
  assert.notEqual(r.entropyProduction, same.entropyProduction);
  assert.notEqual(r.carnotEfficiency, same.carnotEfficiency);
  const edge = M.evaluate('heat-engine-efficiency', {
    ...p,
    reversibleFraction: 0.9999999999999999
  });
  assert.ok(edge.entropyProduction > 0);
  relativeNear(
    edge.entropyProduction,
    p.heatInput * (1 - 0.9999999999999999) * (1 / p.coldTemperature - 1 / p.hotTemperature)
  );
  assert.equal(
    M.evaluate('heat-engine-efficiency', { ...p, reversibleFraction: 1 }).entropyProduction,
    0
  );
  for (const reversibleFraction of [Number.MIN_VALUE, 1e-20]) {
    const result = M.evaluate('heat-engine-efficiency', { ...p, reversibleFraction });
    assert.equal(result.status, 'precision_failure');
    assert.equal(result.output, null);
  }
  const wall = M.defaults('heat-conduction');
  for (const deltaT of [Number.MIN_VALUE, 1e-20])
    assert.equal(M.evaluate('heat-conduction', { ...wall, deltaT }).status, 'precision_failure');
  assert.equal(M.evaluate('heat-conduction', { ...wall, deltaT: 1e-6 }).valid, true);
});

test('all thirty-one canonical cases agree with the independent rational thermal ledger', () => {
  const cases = cards.flatMap(c =>
    c.interactive.expected_cases.map(row => ({ id: c.slug, ...row }))
  );
  const oracle = JSON.parse(
    execFileSync(
      'python',
      [
        '-X',
        'utf8',
        '-c',
        'import json,sys;sys.path.insert(0,"tools");from thermal_dynamics_reference import compute;print(json.dumps([compute(c["id"],c["input"]) for c in json.load(sys.stdin)]))'
      ],
      { input: JSON.stringify(cases), encoding: 'utf8' }
    )
  );
  assert.equal(cases.length, 31);
  cases.forEach((c, i) => {
    const r = M.evaluate(c.id, c.input),
      want = oracle[i];
    assert.equal(r.status, c.status, c.id);
    assert.equal(want.status, c.status, c.id);
    if (r.valid) {
      near(r.output, c.output);
      for (const [key, value] of Object.entries(want))
        if (typeof value === 'number') near(r[key], value);
    } else assert.equal(r.output, null);
  });
});

test('stories follow the first variable into actual calculation quantities without private clocks', () => {
  for (const story of S.all()) {
    const link = S.linksFor(story.slug),
      r = M.evaluate(story.slug, story.parameters),
      values = { ...story.parameters, ...r };
    assert.equal(story.variables[0].key, story.timeline.key);
    assert.equal(link.variableKey, story.timeline.key);
    assert.equal(link.symbol, story.variables[0].symbol);
    assert.deepEqual(
      story.calculation.map(s => s.role),
      ['input', 'intermediate', 'output']
    );
    assert.deepEqual(
      story.steps.map(s => s.focus),
      link.steps.map(s => s.focus)
    );
    for (const template of [
      ...story.steps.flatMap(s => [s.body, s.formula]),
      ...story.calculation.map(s => s.template)
    ])
      for (const [, key] of template.matchAll(/\{\{(\w+)\}\}/g)) {
        assert.ok(Object.hasOwn(values, key), key);
        assert.ok(S.quantityFor(story.slug, key), key);
      }
    for (const key of ['constructor', '__proto__', 'toString'])
      assert.equal(S.quantityFor(story.slug, key), null);
  }
  for (const id of ['constructor', '__proto__', 'toString']) assert.equal(S.linksFor(id), null);
  for (const file of [
    'thermal-dynamics.js',
    'thermal-dynamics-stories.js',
    'thermal-dynamics-previews.js'
  ])
    assert.doesNotMatch(
      fs.readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'),
      /requestAnimationFrame|setInterval|setTimeout|localStorage|Math\.random/
    );
});

test('physical geometry and fixed-rate scales retain measured quantities and independent pins', () => {
  for (const compact of [false, true]) {
    const p = M.defaults('heat-conduction'),
      r = M.evaluate('heat-conduction', p),
      width = compact ? 300 : 280;
    const html = M.render('heat-conduction', p, {
      compact,
      id: 'a:b',
      baseline: { ...p, thickness: 0.4 }
    });
    assert.match(html, new RegExp('viewBox="0 0 ' + (compact ? '360 520' : '760 450') + '"'));
    const tag = [...html.matchAll(/<rect\b[^>]+>/g)]
      .map(m => attrs(m[0]))
      .find(t => t['data-role'] === 'heat-rate');
    near(Number(tag.width), (width * r.output) / 800);
    near(Number(tag['data-rate']), r.output);
    const temperatures = [...html.matchAll(/data-temperature="([^"]+)"/g)].map(m => Number(m[1]));
    assert.ok(temperatures.length >= 12);
    assert.ok(temperatures.every(v => v >= 293 && v <= 333));
    assert.match(html, /Violet retains the pinned wall/);
    assert.notEqual(html, M.render('heat-conduction', p, { compact, id: 'a_b' }));
    for (const key of [
      'deltaT',
      'conductivity',
      'area',
      'thickness',
      'output',
      'hotTemperature',
      'coldTemperature'
    ])
      assert.match(html, new RegExp('data-quantity="[^"]*\\b' + key + '\\b'));
  }
});

test('engine geometry separates kelvin temperatures from same-scale joule energies and entropy', () => {
  const p = M.defaults('heat-engine-efficiency'),
    r = M.evaluate('heat-engine-efficiency', p);
  for (const compact of [false, true]) {
    const html = M.render('heat-engine-efficiency', p, {
        compact,
        baseline: { ...p, reversibleFraction: 1 }
      }),
      width = compact ? 300 : 295;
    const energy = [...html.matchAll(/<rect\b[^>]+data-energy="[^"]+"[^>]*>/g)].map(m =>
      attrs(m[0])
    );
    assert.equal(energy.length, 3);
    for (const tag of energy) near(Number(tag.width), (width * Number(tag['data-energy'])) / 400);
    near(Number(energy[1].width) + Number(energy[2].width), Number(energy[0].width));
    assert.match(html, /0–800 K/);
    assert.match(html, /0–400 J/);
    assert.match(html, /0–1.1 J\/K/);
    const entropy = [...html.matchAll(/<rect\b[^>]+data-entropy="[^"]+"[^>]*>/g)].map(m =>
      attrs(m[0])
    );
    assert.equal(entropy.length, 1);
    near(Number(entropy[0]['data-entropy']), r.entropyProduction);
    assert.doesNotMatch(html, /data-quantity="[^"]*engineEntropyChange/);
  }
});

test('Graph is a declared parameter comparison and each pinned family retains its other inputs', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      axis = M.specs(id).axis,
      baseline = {
        ...p,
        [id === 'heat-conduction' ? 'conductivity' : 'hotTemperature']:
          id === 'heat-conduction' ? 1 : 800
      },
      spec = graph(id, p, { baseline });
    assert.equal(spec.x.key, axis);
    assert.equal(spec.series.length, 2);
    assert.equal(spec.current[0].draggable, false);
    const end = spec.series[0].points.at(-1);
    near(end.y, M.evaluate(id, { ...p, [axis]: spec.x.max }).output);
    const oldEnd = spec.series[1].points.at(-1);
    near(oldEnd.y, M.evaluate(id, { ...baseline, [axis]: spec.x.max }).output);
    assert.notEqual(end.y, oldEnd.y);
    assert.match(spec.y.label, id === 'heat-conduction' ? /W/ : /J/);
  }
});

test('strict SVG, responsive text and invalid states have no duplicate attributes or stale quantity marks', () => {
  const html = [];
  for (const id of M.ids) {
    const p = M.defaults(id);
    for (const compact of [false, true])
      for (const view of ['geometry', 'graph'])
        html.push(M.render(id, p, { compact, view, baseline: p, id: 'xml:a' }));
    const bad = M.render(id, { ...p, [M.controls(id)[0].key]: -1 }, { compact: true });
    assert.doesNotMatch(bad, /data-quantity=|data-energy=|data-rate=/);
    html.push(bad);
  }
  const previews = M.ids.flatMap(id => {
    const p = M.defaults(id);
    return [
      p,
      { ...p, [M.specs(id).axis]: M.controls(id)[0].min },
      { ...p, [M.specs(id).axis]: M.controls(id)[0].max }
    ].map(
      q => '<svg xmlns="http://www.w3.org/2000/svg">' + P.draw(id, q, M.evaluate(id, q)) + '</svg>'
    );
  });
  const count = execFileSync(
    'python',
    [
      '-X',
      'utf8',
      '-c',
      'import json,re,sys,xml.etree.ElementTree as E;docs=json.load(sys.stdin);[E.fromstring(re.search(r"<svg\\b.*?</svg>",s,re.S).group()) for s in docs];print(len(docs))'
    ],
    { input: JSON.stringify([...html, ...previews]), encoding: 'utf8' }
  );
  assert.equal(Number(count.trim()), 16);
  for (const svg of [...html, ...previews]) {
    assert.doesNotMatch(svg, /NaN|Infinity|<animate|<script/);
    for (const [, font] of svg.matchAll(/font-size="([\d.]+)"/g)) assert.ok(Number(font) >= 13);
  }
});

test('every core definition has actual glossary ownership, every symbol a binding, and verified background sources', () => {
  const entries = new Map(T.entries.map(e => [e.id, e]));
  assert.equal(entries.size, T.entries.length);
  for (const c of cards) {
    assert.equal(c.examples.length, 5);
    assert.equal(
      c.representations.filter(v => v.kind === 'geometry' || v.kind === 'graph').length,
      2
    );
    assert.ok(c.glossary.length >= 3);
    for (const g of c.glossary) {
      const e = entries.get(g.id);
      assert.ok(e, g.id);
      assert.equal(g.definition, e.definition);
      assert.equal(g.example, e.example);
      assert.deepEqual(g.symbols, e.symbols);
    }
    for (const s of c.grammar.symbols) assert.ok(Object.hasOwn(delta.bindings[c.slug], s.token));
  }
  for (const e of T.entries) {
    assert.ok(Array.isArray(e.aliases));
    for (const k of e.sourceKeys) assert.ok(T.sources[k], k);
    assert.ok(e.sourceKeys.some(k => /^https:\/\//.test(T.sources[k].url)));
  }
  for (const id of M.ids) {
    const p = M.defaults(id),
      r = M.evaluate(id, p);
    assert.ok(P.describe(id, p, r).length > 70);
    assert.match(P.draw(id, p, r), /data-preview-layer="caption"/);
  }
});

test('new authored thermal files preserve UTF-8 mathematical text without mojibake', () => {
  const files = [
    'src/thermal-dynamics.js',
    'src/thermal-dynamics-stories.js',
    'src/thermal-dynamics-previews.js',
    'src/thermal-dynamics-terms.js',
    'content/cards/heat-conduction.json',
    'content/cards/heat-engine-efficiency.json'
  ];
  for (const name of files) {
    const source = fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /[\u00c2\u00e2\u00ce]/, name);
  }
});

test('wall preview artwork leaves the shared caption band clear while labels stay readable', () => {
  const p = M.defaults('heat-conduction');
  const svg = P.draw('heat-conduction', p, M.evaluate('heat-conduction', p));
  const artwork = svg.split('<g data-preview-layer="caption">')[0];
  for (const tag of artwork.matchAll(/<text\b[^>]*>/g)) {
    const a = attrs(tag[0]),
      baseline = Number(a.y),
      size = Number(a['font-size']);
    assert.ok(size >= 13, 'Artwork labels keep their readable type size.');
    assert.ok(
      baseline + size * 0.25 <= 188,
      'Actual glyph descent stays inside the common artwork band.'
    );
  }
});
