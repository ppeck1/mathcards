import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url),
  M = require('../src/order-structures.js'),
  S = require('../src/order-structures-stories.js'),
  P = require('../src/order-structures-previews.js'),
  T = require('../src/order-structures-terms.js');
const delta = JSON.parse(
  fs.readFileSync(
    new URL('../content/planning/order-structures-integration.json', import.meta.url),
    'utf8'
  )
);
const cards = M.ids.map(id =>
  JSON.parse(fs.readFileSync(new URL('../content/cards/' + id + '.json', import.meta.url), 'utf8'))
);
const fields = ['aTwos', 'aThrees', 'bTwos', 'bThrees'];
const legal = [];
for (let aTwos = 0; aTwos < 4; aTwos++)
  for (let aThrees = 0; aThrees < 3; aThrees++)
    for (let bTwos = 0; bTwos < 4; bTwos++)
      for (let bThrees = 0; bThrees < 3; bThrees++) legal.push({ aTwos, aThrees, bTwos, bThrees });
const attrs = s =>
  Object.fromEntries([...s.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
function graph(id, p, options = {}) {
  const c = vm.createContext({ AtlasPlotView: { render: spec => spec } });
  vm.runInContext(
    fs.readFileSync(new URL('../src/order-structures.js', import.meta.url), 'utf8'),
    c
  );
  return c.AtlasOrderStructures.render(id, p, { view: 'graph', ...options });
}

test('two order models keep fresh state, strict whole-exponent domains and frozen topology', () => {
  assert.deepEqual(M.ids, ['divisibility-lattice', 'lattice-projection']);
  assert.deepEqual(delta.slugs, M.ids);
  assert.ok(Object.isFrozen(M.ids));
  for (const id of M.ids) {
    const p = M.defaults(id),
      other = M.defaults(id);
    assert.notEqual(p, other);
    assert.deepEqual(p, other);
    p.aTwos = 0;
    assert.equal(M.defaults(id).aTwos, 2);
    const controls = M.controls(id);
    controls[0].max = 999;
    assert.equal(M.controls(id)[0].max, 3);
    assert.equal(M.specs(id).axis, fields[0]);
    assert.deepEqual(M.specs(id).views, ['geometry', 'graph']);
    for (const c of M.controls(id)) {
      assert.equal(c.discrete, true);
      assert.equal(c.step, 1);
      for (const x of [c.min, c.max])
        assert.equal(M.evaluate(id, { ...other, [c.key]: x }).valid, true);
      for (const x of [
        false,
        null,
        '1',
        1.5,
        Infinity,
        NaN,
        c.min - 1,
        c.max + 1,
        Number.MIN_VALUE
      ])
        assert.equal(M.evaluate(id, { ...other, [c.key]: x }).status, 'invalid_parameters');
    }
    for (const input of [null, [], new Date(), { unknown: 1 }, Object.create({ aTwos: 2 })])
      assert.equal(M.evaluate(id, input).status, 'invalid_parameters');
    assert.equal(M.evaluate(id, {}).valid, true);
    assert.equal(M.evaluate(id, { aTwos: -0 }).parameters.aTwos, 0);
    for (const stat of M.specs(id).readout(other, M.evaluate(id, other)).stats)
      assert.ok(stat.note.length > 20);
  }
  for (const id of ['__proto__', 'constructor', 'toString', 'unknown', null])
    assert.equal(M.has(id), false);
  const topology = M.topology();
  assert.ok(
    Object.isFrozen(topology) &&
      Object.isFrozen(topology.nodes) &&
      Object.isFrozen(topology.nodes[0])
  );
  let reads = 0;
  const accessor = {};
  Object.defineProperty(accessor, 'aTwos', {
    get() {
      reads++;
      return 2;
    },
    enumerable: true
  });
  assert.equal(M.evaluate(M.ids[0], accessor).valid, false);
  assert.equal(reads, 0);
  assert.equal(M.evaluate(M.ids[0], Object.defineProperty({}, 'aTwos', { value: 2 })).valid, false);
});

test('the complete carrier and every covering edge express divisibility and prime-factor rank', () => {
  const { nodes, edges } = M.topology();
  assert.deepEqual(
    nodes.map(n => n.value),
    [1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72]
  );
  assert.equal(edges.length, 17);
  for (const n of nodes) {
    assert.equal(n.value, 2 ** n.twos * 3 ** n.threes);
    assert.equal(n.rank, n.twos + n.threes);
  }
  for (const edge of edges) {
    assert.ok([2, 3].includes(edge.factor));
    assert.equal(edge.to, edge.from * edge.factor);
    assert.equal(
      nodes.find(n => n.value === edge.to).rank,
      nodes.find(n => n.value === edge.from).rank + 1
    );
    assert.equal(
      nodes.some(
        n =>
          n.value !== edge.from &&
          n.value !== edge.to &&
          n.value % edge.from === 0 &&
          edge.to % n.value === 0
      ),
      false,
      'No omitted intermediate divisor lies on a covering edge.'
    );
  }
  assert.equal(nodes[0].value, 1);
  assert.equal(nodes.at(-1).value, 72);
});

test('all 144 pairs per card agree exactly with independent Python divisor enumeration', () => {
  assert.equal(legal.length, 144);
  const requests = M.ids.flatMap(model => legal.map(parameters => ({ model, parameters })));
  const expected = JSON.parse(
    execFileSync(
      'python',
      [
        new URL('../tools/order_structures_reference.py', import.meta.url).pathname.replace(
          /^\/([A-Za-z]:)/,
          '$1'
        )
      ],
      { input: JSON.stringify(requests), encoding: 'utf8', maxBuffer: 2 ** 20 }
    )
  );
  assert.equal(expected.length, 288);
  requests.forEach(({ model, parameters }, i) => {
    const r = M.evaluate(model, parameters);
    assert.equal(r.valid, true);
    assert.equal(r.status, 'valid');
    for (const [key, value] of Object.entries(expected[i]))
      assert.deepEqual(r[key], value, model + ' ' + key + ' ' + JSON.stringify(parameters));
    assert.ok(Number.isSafeInteger(r.output) && r.output > 0);
    assert.equal(r.a % r.meet, 0);
    assert.equal(r.b % r.meet, 0);
    assert.equal(r.join % r.a, 0);
    assert.equal(r.join % r.b, 0);
    for (const lower of r.commonDivisors) assert.equal(r.meet % lower, 0);
    for (const upper of r.commonMultiples) assert.equal(upper % r.join, 0);
    assert.equal(r.meet * r.join, r.a * r.b);
    assert.equal(r.projectedMeet, r.meetAfterProjection);
    assert.equal(r.projectedJoin, r.joinAfterProjection);
  });
});

test('projection fibers lose threes while preserving both operations and the correct endpoints', () => {
  const id = 'lattice-projection',
    p = M.defaults(id),
    r = M.evaluate(id, p);
  assert.equal(r.meet, 6);
  assert.equal(r.output, 2);
  assert.equal(r.join, 36);
  assert.equal(r.projectedJoin, 4);
  const imageValues = new Set();
  for (const twos of [0, 1, 2, 3]) {
    const sourceValues = [];
    for (const threes of [0, 1, 2]) {
      const x = M.evaluate(id, { ...p, aTwos: twos, aThrees: threes });
      sourceValues.push(x.a);
      imageValues.add(x.projectedA);
      assert.equal(x.projectedA, 2 ** twos);
      assert.equal(x.output, M.evaluate(id, { ...p, aTwos: twos, aThrees: 0 }).output);
    }
    assert.equal(new Set(sourceValues).size, 3);
    assert.deepEqual(M.evaluate(id, { ...p, aTwos: twos }).fiberA, sourceValues);
  }
  assert.deepEqual([...imageValues], [1, 2, 4, 8]);
  const endpoints = M.evaluate(id, { aTwos: 0, aThrees: 0, bTwos: 3, bThrees: 2 });
  assert.equal(endpoints.a, 1);
  assert.equal(endpoints.projectedA, 1);
  assert.equal(endpoints.b, 72);
  assert.equal(endpoints.projectedB, 8);
  assert.notEqual(endpoints.projectedB, endpoints.b, 'Target top is 8, not ambient source top72.');
  const coprime = M.evaluate('divisibility-lattice', {
    aTwos: 0,
    aThrees: 2,
    bTwos: 3,
    bThrees: 0
  });
  assert.equal(Math.min(coprime.a, coprime.b), 8);
  assert.equal(coprime.output, 1, 'Meet is not the ordinary numerical minimum.');
});

test('canonical fixtures and all ten original examples use complete presets and exact results', () => {
  for (const card of cards) {
    assert.equal(card.examples.length, 5);
    assert.equal(card.interactive.expected_cases.length, 152);
    for (const fixture of card.interactive.expected_cases) {
      assert.deepEqual(
        Object.keys(fixture.input).toSorted(),
        fields.toSorted(),
        'Every canonical fixture preserves the complete control shape, including invalid values.'
      );
      const r = M.evaluate(card.slug, fixture.input);
      assert.equal(r.status, fixture.status);
      if (fixture.status === 'valid') assert.equal(r.output, fixture.output);
    }
    for (const example of card.examples) {
      assert.deepEqual(Object.keys(example.preset).sort(), fields.toSorted());
      assert.deepEqual(example.inputs, example.preset);
      const r = M.evaluate(card.slug, example.preset);
      assert.equal(r.valid, true);
      assert.equal(example.result.exact, String(r.output));
      assert.equal(example.independent_check.expected, String(r.output));
      assert.equal(example.steps.length, 3);
      assert.equal(example.provenance.kind, 'original worked derivation');
    }
    assert.deepEqual(
      card.grammar.symbols.map(s => s.token).toSorted(),
      Object.keys(delta.bindings[card.slug]).toSorted()
    );
    for (const field of fields)
      assert.ok(
        delta.ports[card.slug].some(
          p => p.direction === 'input' && p.key === field && p.unit === '1'
        )
      );
    const r = M.evaluate(card.slug, M.defaults(card.slug));
    for (const [key, value] of Object.entries(r))
      if (typeof value === 'number')
        assert.ok(
          delta.ports[card.slug].some(p => p.direction === 'output' && p.key === key),
          key
        );
  }
});

test('connected stories expose every actual template quantity and whole exponent frames', () => {
  const Player = require('../src/life-story.js');
  for (const story of S.all()) {
    const link = S.linksFor(story.slug),
      card = cards.find(c => c.slug === story.slug),
      values = { ...story.parameters, ...M.evaluate(story.slug, story.parameters) };
    assert.equal(story.timeline.key, story.variables[0].key);
    assert.equal(link.variableKey, story.timeline.key);
    assert.equal(link.symbol, story.variables[0].symbol);
    assert.equal(story.calculation.length, 3);
    assert.ok(story.assumptions.length);
    assert.ok(story.conclusion);
    assert.deepEqual(story.sourceRefs, card.source_refs);
    assert.deepEqual(
      story.steps.map(s => s.focus),
      link.steps.map(s => s.focus)
    );
    for (const template of [
      ...story.steps.flatMap(s => [s.body, s.formula]),
      ...story.calculation.flatMap(s => [s.description, s.template])
    ])
      for (const [, key] of template.matchAll(/\{\{(\w+)\}\}/g)) {
        assert.ok(Object.hasOwn(values, key), key);
        assert.ok(S.quantityFor(story.slug, key), key);
      }
    for (let i = 0; i <= 100; i++) {
      const p = Player.parametersAt(story, i / 100);
      assert.equal(M.evaluate(story.slug, p).valid, true);
      assert.ok(Number.isInteger(p[story.timeline.key]));
    }
    for (const name of ['constructor', '__proto__', 'toString'])
      assert.equal(S.quantityFor(story.slug, name), null);
  }
  for (const file of [
    'order-structures.js',
    'order-structures-stories.js',
    'order-structures-previews.js'
  ])
    assert.doesNotMatch(
      fs.readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'),
      /requestAnimationFrame|setInterval|setTimeout|localStorage|Math\.random/
    );
});

test('geometry retains all nodes, correct stage anchors, separate coincidence rings and genuine compact type', () => {
  for (const id of M.ids)
    for (const compact of [false, true]) {
      const p = { aTwos: 3, aThrees: 2, bTwos: 3, bThrees: 2 },
        r = M.evaluate(id, p),
        html = M.render(id, p, { compact, baseline: M.defaults(id), id: 'a:b' });
      assert.equal([...html.matchAll(/data-lattice-node="/g)].length, 12);
      assert.equal([...html.matchAll(/data-lattice-edge="/g)].length, 17);
      assert.match(html, new RegExp('viewBox="0 0 ' + (compact ? '360' : '760') + ' '));
      for (const role of ['reference', 'input', 'intermediate', 'output'])
        assert.match(html, new RegExp('data-story-part="' + role + '"'));
      for (const key of [...fields, 'output', 'meet', 'join'])
        assert.match(html, new RegExp('data-quantity="[^"]*\\b' + key + '\\b'));
      assert.equal(r.meet, 72);
      assert.equal(r.join, 72);
      assert.match(html, /r="20"/);
      assert.match(html, /r="24"/);
      assert.match(html, /r="28"/);
      assert.match(html, /r="32"/);
      if (compact)
        for (const tag of html.matchAll(/<text\b[^>]*>/g))
          assert.ok(Number(attrs(tag[0])['font-size']) >= 15);
      assert.notEqual(
        html,
        M.render(id, p, { compact, id: 'a_b' }),
        'Scoped title/description identities remain distinct.'
      );
    }
});

test('desktop divisor input and result labels reserve separate readable rows at every endpoint', () => {
  for (const p of [
    M.defaults('divisibility-lattice'),
    { aTwos: 0, aThrees: 0, bTwos: 0, bThrees: 0 },
    { aTwos: 3, aThrees: 2, bTwos: 3, bThrees: 2 }
  ]) {
    const html = M.render('divisibility-lattice', p, { compact: false });
    const labels = [...html.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)]
      .filter(([, , content]) => /^(?:a = |b = |Meet · gcd = |Join · lcm = )/.test(content))
      .map(([, attributes]) => attrs(attributes));
    assert.equal(labels.length, 4);
    for (let i = 1; i < labels.length; i++) {
      const previousBottom = Number(labels[i - 1].y) + Number(labels[i - 1]['font-size']) / 4;
      const currentTop = Number(labels[i].y) - Number(labels[i]['font-size']);
      assert.ok(
        currentTop > previousBottom + 8,
        'Input and result rows have actual glyph clearance.'
      );
    }
  }
});

test('changing only a power of3 moves source marks but keeps every projected image fixed', () => {
  const id = 'lattice-projection',
    p = M.defaults(id),
    next = { ...p, aThrees: 0 },
    a = M.evaluate(id, p),
    b = M.evaluate(id, next);
  assert.notEqual(a.a, b.a);
  assert.equal(a.projectedA, b.projectedA);
  assert.equal(a.output, b.output);
  const before = M.render(id, p, { compact: true }),
    after = M.render(id, next, { compact: true });
  assert.notEqual(before, after);
  for (const [html, result] of [
    [before, a],
    [after, b]
  ]) {
    const images = [...html.matchAll(/data-projection-image="(\d+)"/g)].map(m => Number(m[1]));
    assert.deepEqual(images, [1, 2, 4, 8]);
    assert.match(
      html,
      new RegExp(
        'data-projection-from="' + result.a + '" data-projection-to="' + result.projectedA + '"'
      )
    );
  }
  assert.match(before, /three source values/);
  assert.match(before, /not numerical distance/);
});

test('graphs use four exact dots on fixed integer-result scales and separate pinned families', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      pin = { aTwos: 3, aThrees: 0, bTwos: 2, bThrees: 1 },
      spec = graph(id, p, { baseline: pin, sceneControl: false });
    assert.equal(spec.x.key, 'aTwos');
    assert.equal(spec.x.step, 1);
    assert.equal(spec.x.discrete, true);
    assert.equal(spec.y.min, 0);
    assert.equal(spec.y.max, id === 'divisibility-lattice' ? 72 : 8);
    assert.equal(spec.series.length, 2);
    assert.equal(spec.current.length, 2);
    assert.equal(spec.current[0].draggable, false);
    for (const [i, params] of [p, pin].entries()) {
      assert.equal(spec.series[i].dots, true);
      assert.deepEqual(
        Array.from(spec.series[i].points, pt => pt.x),
        [0, 1, 2, 3]
      );
      for (const pt of spec.series[i].points)
        assert.equal(pt.y, M.evaluate(id, { ...params, aTwos: pt.x }).output);
    }
    assert.equal(spec.current[1].y, M.evaluate(id, pin).output);
    assert.equal(M.curveValue(id, p, 0.5), null);
    assert.equal(M.specs(id).canInterpolate(p, p), true);
    assert.equal(M.specs(id).canInterpolate(p, { ...p, aThrees: 0 }), false);
    const markup = M.render(id, p, { view: 'graph' });
    assert.equal([...markup.matchAll(/data-role="sample-point"/g)].length, 4);
    assert.notEqual(markup, M.render(id, p));
  }
});

test('invalid inputs draw no current quantities and previews keep a readable bounded band', () => {
  for (const id of M.ids) {
    const p = M.defaults(id),
      r = M.evaluate(id, p),
      preview = P.draw(id, p, r);
    assert.ok(P.describe(id, p, r).length > 120);
    assert.equal([...preview.matchAll(/data-preview-divisor="/g)].length, 12);
    assert.equal([...preview.matchAll(/data-preview-layer="caption"/g)].length, 1);
    const art = preview.replace(/<g data-preview-layer="caption">[\s\S]*?<\/g>/, '');
    for (const tag of art.matchAll(/<text\b[^>]*>/g)) {
      const a = attrs(tag[0]),
        size = Number(a['font-size']);
      assert.ok(size >= 13);
      assert.ok(Number(a.y) + size / 4 <= 188);
    }
    for (const view of ['geometry', 'graph']) {
      const html = M.render(id, { aTwos: 0.5 }, { view });
      assert.match(html, /Choose whole exponents/);
      assert.doesNotMatch(html, /data-quantity=/);
    }
    assert.equal(P.draw(id, { aTwos: 0.5 }, M.evaluate(id, { aTwos: 0.5 })), '');
  }
});

test('strict XML parses both full views at desktop/compact sizes, pins and coincident endpoints', () => {
  const documents = [];
  for (const id of M.ids)
    for (const compact of [false, true])
      for (const view of ['geometry', 'graph'])
        for (const p of [
          M.defaults(id),
          { aTwos: 0, aThrees: 0, bTwos: 0, bThrees: 0 },
          { aTwos: 3, aThrees: 2, bTwos: 3, bThrees: 2 }
        ])
          documents.push(
            M.render(id, p, { compact, view, baseline: M.defaults(id), id: id + view + compact })
          );
  for (const id of M.ids)
    for (const p of [M.defaults(id), { aTwos: 3, aThrees: 2, bTwos: 3, bThrees: 2 }])
      documents.push(
        '<svg xmlns="http://www.w3.org/2000/svg">' + P.draw(id, p, M.evaluate(id, p)) + '</svg>'
      );
  const parsed = execFileSync(
    'python',
    [
      '-c',
      'import sys,json,xml.etree.ElementTree as E; docs=json.load(sys.stdin); [E.fromstring(s) for s in docs]; print(len(docs))'
    ],
    { input: JSON.stringify(documents), encoding: 'utf8', maxBuffer: 2 ** 20 }
  );
  assert.equal(Number(parsed.trim()), 28);
});

test('every retained scoped reader has an actual use in one of these two authored cards', () => {
  const Index = require('../src/math-index.js'),
    Base = require('../src/math-terms.js');
  const entries = [...new Map([...Base.entries, ...T.entries].map(e => [e.id, e])).values()];
  const index = Index.create({ cards, stories: S.all(), entries });
  for (const term of T.entries) {
    const prepared = index.get(term.id);
    assert.ok(prepared, term.id);
    assert.ok(
      prepared.usedBy.some(use => term.definitionCards.includes(use.slug)),
      term.id + ' has a relevant actual use'
    );
  }
  for (const slug of M.ids)
    assert.deepEqual(
      delta.notation_reader_keys[slug],
      T.entries.filter(e => e.definitionCards.includes(slug)).map(e => e.id)
    );
  for (const source of Object.values(T.sources))
    if (source.url) assert.match(source.url, /^https:\/\//);
    else {
      assert.equal(source.kind, 'original-offline');
      assert.equal(source.verification, 'unverified-offline');
      assert.ok(fs.existsSync(new URL('../' + source.locator, import.meta.url)));
    }
});
