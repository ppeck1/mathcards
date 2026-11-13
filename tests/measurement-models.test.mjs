import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url),
  M = require('../src/measurement-models.js'),
  S = require('../src/measurement-models-stories.js'),
  P = require('../src/measurement-models-previews.js'),
  T = require('../src/measurement-models-terms.js');
const cards = M.ids.map(id =>
  JSON.parse(fs.readFileSync(new URL('../content/cards/' + id + '.json', import.meta.url), 'utf8'))
);
const near = (a, b) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= 2e-11 * Math.max(1, Math.abs(b)),
    `${a} ≈ ${b}`
  );
test('every full-key canonical fixture agrees with an independent exact-rational reference', () => {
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
        'import json,sys;sys.path.insert(0,"tools");from measurement_models_reference import compute;print(json.dumps([compute(c["id"],c["input"]) for c in json.load(sys.stdin)]))'
      ],
      { input: JSON.stringify(cases), encoding: 'utf8' }
    )
  );
  cases.forEach((c, i) => {
    const r = M.evaluate(c.id, c.input),
      want = oracle[i];
    assert.equal(r.status, c.status, c.id);
    assert.equal(r.status, want.status, c.id);
    if (r.valid) {
      near(r.output, c.output);
      for (const [key, value] of Object.entries(want)) {
        if (typeof value === 'number') near(r[key], value);
        else if (key !== 'status') assert.equal(r[key], value, c.id + ' ' + key);
      }
    } else assert.equal(r.output, null);
  });
});
test('the same physical square converts both side factors and rejects an area divided only by100', () => {
  const r = M.evaluate('dimensional-analysis', { sideCm: 150 });
  near(r.sideM, 1.5);
  near(r.areaCm2, 22500);
  near(r.output, 2.25);
  assert.equal(r.wrongArea / r.output, 100);
  const html = M.render('dimensional-analysis', { sideCm: 150 }, { compact: true });
  const square = html.match(/<rect[^>]+data-role="physical-square"[^>]*>/)[0],
    attr = k => Number(square.match(new RegExp(k + '="([^"]+)"'))[1]);
  near(attr('width') / attr('data-metre-scale'), r.sideM);
  near(attr('height') / attr('data-metre-scale'), r.sideM);
  near(attr('data-area-m2'), r.output);
  assert.equal(M.evaluate('dimensional-analysis', { sideCm: 0 }).output, 0);
  assert.equal(M.evaluate('dimensional-analysis', { sideCm: 1e-200 }).status, 'precision_failure');
});
test('signed discrepancy, physical separation and undefined relative error retain distinct meanings', () => {
  const r = M.evaluate('measurement-error', { reference: 2, reading: 1.85 });
  near(r.output, -0.15);
  near(r.absoluteError, 0.15);
  near(r.errorCm, -15);
  near(r.relativeError, -0.075);
  const reversed = M.evaluate('measurement-error', { reference: 1.85, reading: 2 });
  near(reversed.output, -r.output);
  near(reversed.absoluteError, r.absoluteError);
  const zero = M.evaluate('measurement-error', { reference: 0, reading: 0.4 });
  assert.equal(zero.valid, true);
  near(zero.output, 0.4);
  assert.equal(zero.relativeError, null);
  assert.match(zero.relativeStatus, /undefined/);
  const tiny = M.evaluate('measurement-error', { reference: 1e-320, reading: 5 });
  assert.equal(tiny.valid, true);
  assert.equal(tiny.relativeError, null);
  assert.match(tiny.relativeStatus, /representable/);
  assert.doesNotMatch(
    M.render('measurement-error', { reference: 0, reading: 0.4 }),
    /NaN|Infinity/
  );
});
test('positive Cartesian side intervals have attainable corner areas and an asymmetric nominal offset', () => {
  for (const card of cards.filter(c => c.slug === 'uncertainty-propagation'))
    for (const e of card.examples) {
      const p = e.preset,
        r = M.evaluate(card.slug, p),
        corners = [
          r.lowLength * r.lowWidth,
          r.lowLength * r.highWidth,
          r.highLength * r.lowWidth,
          r.highLength * r.highWidth
        ];
      near(r.minimumArea, Math.min(...corners));
      near(r.maximumArea, Math.max(...corners));
      near(r.output, r.maximumArea - r.minimumArea);
      near(r.midpoint, (r.minimumArea + r.maximumArea) / 2);
      near(r.midpoint - r.nominalArea, p.uL * p.uW);
      near(r.output, 2 * (p.length * p.uW + p.width * p.uL));
      assert.ok(r.lowLength > 0 && r.lowWidth > 0);
    }
  const r = M.evaluate('uncertainty-propagation', { length: 1, width: 1, uL: 0.5, uW: 0.5 });
  near(r.minimumArea, 0.25);
  near(r.maximumArea, 2.25);
  near(r.output, 2);
  near(r.midpoint, 1.25);
  near(r.nominalArea, 1);
  assert.equal(
    M.evaluate('uncertainty-propagation', { length: 2, width: 1.5, uL: 1e-20, uW: 0.1 }).status,
    'precision_failure'
  );
});
test('providers are clock-free, private and deterministic, with distinct fixed-scale views', () => {
  const context = vm.createContext({ AtlasPlotView: require('../src/plot-view.js') });
  vm.runInContext(
    fs.readFileSync(new URL('../src/measurement-models.js', import.meta.url), 'utf8'),
    context
  );
  assert.equal(context.document, undefined);
  assert.equal(context.setInterval, undefined);
  assert.ok(context.AtlasMeasurementModels);
  for (const id of M.ids) {
    const p = M.defaults(id),
      before = structuredClone(p);
    assert.equal(M.canInterpolate(id, p, p), true);
    assert.equal(M.canInterpolate(id, p, { ...p, unknown: 1 }), false);
    for (const compact of [false, true]) {
      const a = M.render(id, p, { compact, view: 'geometry', baseline: p, id: 'slot/' + id }),
        b = M.render(id, p, { compact, view: 'graph', baseline: p, id: 'slot/' + id });
      assert.notEqual(a, b);
      assert.equal(
        a,
        M.render(id, p, { compact, view: 'geometry', baseline: p, id: 'slot/' + id })
      );
      for (const tag of (a + b).matchAll(/<[^>]+>/g))
        for (const [, attribute] of tag[0].matchAll(
          /(?:x|y|x1|y1|x2|y2|cx|cy|width|height|r|d|transform|viewBox)="([^"]*)"/g
        ))
          assert.doesNotMatch(attribute, /NaN|Infinity|undefined/);
      assert.deepEqual(p, before);
    }
  }
  for (const bad of ['__proto__', 'constructor', 'unknown', null, {}])
    assert.equal(M.has(bad), false);
});
test('five original presets, readable previews and all quantitative symbols have real physical marks', () => {
  const integration = JSON.parse(
      fs.readFileSync(
        new URL('../content/planning/measurement-models-integration.json', import.meta.url),
        'utf8'
      )
    ),
    fragments = [];
  for (const card of cards) {
    const id = card.slug,
      p = M.defaults(id),
      r = M.evaluate(id, p),
      story = S.forSlug(id);
    assert.ok(Object.isFrozen(story));
    assert.deepEqual(story.parameters, p);
    assert.equal(story.timeline.key, M.specs(id).axis);
    assert.equal(card.examples.length, 5);
    assert.equal(new Set(card.examples.map(e => JSON.stringify(e.preset))).size, 5);
    const selections = [p, ...card.examples.map(e => e.preset)],
      markup = selections
        .flatMap(q =>
          [false, true].flatMap(compact =>
            ['geometry', 'graph'].map(view => {
              const html = M.render(id, q, {
                compact,
                view,
                baseline: p,
                id: id + '/' + fragments.length
              });
              fragments.push({ key: id + '/' + fragments.length, kind: 'view', markup: html });
              return html;
            })
          )
        )
        .join(''),
      keys = new Set(
        [...markup.matchAll(/data-quantity="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/))
      );
    for (const role of ['reference', 'input', 'intermediate', 'output'])
      assert.ok(markup.includes('data-story-part="' + role + '"'), id + ' ' + role);
    for (const { token } of card.grammar.symbols)
      for (const key of integration.bindings[id][token]) {
        assert.ok(Object.hasOwn(r, key) || Object.hasOwn(p, key), id + ' ' + key);
        assert.ok(S.quantityFor(id, key), id + ' ' + key + ' meaning');
        assert.ok(keys.has(key), id + ' ' + key + ' actualmark');
      }
    const art = P.draw(id, p, r);
    assert.ok(P.describe(id, p, r).length >= 70);
    assert.ok(P.describe(id, p, r).includes(String(r.output)));
    assert.match(art, /data-preview-quantity="output"/);
    for (const [, size] of art.matchAll(/font-size="([^"]+)"/g)) assert.ok(Number(size) >= 13);
    fragments.push({
      key: id + '/preview',
      kind: 'preview',
      markup: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 232">' + art + '</svg>'
    });
    for (const term of card.glossary) {
      const entry = T.entries.find(e => e.id === term.id);
      assert.ok(entry, id + ' ' + term.id);
      assert.deepEqual(entry.definitionCards, [id]);
      assert.ok(term.definition.length > 40 && term.example.length > 20);
    }
  }
  execFileSync(
    'python',
    [
      '-X',
      'utf8',
      '-c',
      'import json,sys;sys.path.insert(0,"tools");from check_scene_markup import audit_fragments;r=audit_fragments(json.load(sys.stdin));assert r["pass"],r["failures"]'
    ],
    { input: JSON.stringify(fragments), encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 }
  );
});
