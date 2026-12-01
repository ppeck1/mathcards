import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url),
  M = require('../src/strategic-games.js'),
  S = require('../src/strategy-stories.js'),
  T = require('../src/strategy-terms.js'),
  P = require('../src/strategy-previews.js');
const read = name => JSON.parse(fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const metadata = read('content/planning/strategy-integration.json'),
  cases = read('content/planning/strategy-math-cases.json').cases,
  sources = read('content/planning/strategy-sources.json').sourceRecords;
const cards = metadata.slugs.map(slug => read('content/cards/' + slug + '.json'));
const near = (a, b) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(b)),
    `${a} ≈ ${b}`
  );

test('both strategy cards retain full independent fixtures, all declared input ports and curried canonical expressions', () => {
  assert.deepEqual(metadata.slugs, M.ids);
  for (const card of cards) {
    const slug = card.slug,
      fixtures = cases.filter(c => c.model === slug),
      keys = Object.keys(M.defaults(slug)).sort();
    assert.equal(card.publication_status, 'draft');
    assert.equal(card.interactive.mode, 'quantitative');
    assert.equal(fixtures.length, 24);
    assert.equal(card.interactive.expected_cases.length, fixtures.length);
    for (const [i, c] of card.interactive.expected_cases.entries()) {
      assert.deepEqual(Object.keys(c.input).sort(), keys);
      assert.deepEqual(c.input, fixtures[i].input);
      assert.equal(c.status, fixtures[i].status);
      const result = M.evaluate(slug, c.input);
      assert.equal(result.status, c.status);
      if (result.valid) near(result.output, c.output);
      else assert.equal(result.output, null);
    }
    const applies = card.grammar.ast.nodes.filter(n => n.kind === 'apply');
    assert.equal(applies.length, keys.length);
    for (const node of applies) {
      assert.equal(typeof node.function, 'string');
      assert.equal(typeof node.argument, 'string');
      assert.equal(node.arguments, undefined);
    }
    assert.deepEqual(
      Object.keys(metadata.bindings[slug]),
      card.grammar.symbols.map(s => s.token)
    );
    assert.deepEqual(
      new Set(metadata.ports[slug].filter(p => p.direction === 'input').map(p => p.key)),
      new Set(
        M.controls(slug)
          .filter(c => c.type !== 'select')
          .map(c => c.key)
      )
    );
    assert.equal(metadata.ports[slug].find(p => p.id === 'output:output').unit, 'payoffPoints');
    execFileSync(
      'python',
      [
        '-X',
        'utf8',
        '-c',
        `import json;from jsonschema import Draft202012Validator;c=json.load(open("content/cards/${slug}.json",encoding="utf-8"));s=json.load(open("schemas/card.schema.json",encoding="utf-8"));errors=list(Draft202012Validator(s).iter_errors(c));assert not errors,[(list(e.path),e.message) for e in errors]`
      ],
      { encoding: 'utf8' }
    );
  }
});

test('ten original worked stories agree with their independent presets and preserve the distinction between utility and probability', () => {
  for (const card of cards) {
    assert.equal(card.examples.length, 5);
    assert.equal(new Set(card.examples.map(e => e.title)).size, 5);
    for (const example of card.examples) {
      const result = M.evaluate(card.slug, example.preset);
      assert.equal(result.valid, true);
      near(result.output, Number(example.result.approximate));
      assert.ok(example.steps.length >= 2);
      assert.ok(example.conditions_to_check.length);
      assert.ok(example.interpretation.length > 60);
      assert.deepEqual(example.provenance.external_source_refs, []);
      assert.ok(
        cases.some(
          c => c.model === card.slug && JSON.stringify(c.input) === JSON.stringify(example.preset)
        )
      );
    }
  }
  const mixed = cards[0].examples.map(e => M.evaluate(cards[0].slug, e.preset));
  assert.equal(mixed[1].output, 0);
  assert.equal(mixed[2].output, 2);
  near(mixed[3].output, 0.75);
  near(mixed[3].regretA, 0);
  near(mixed[3].regretB, 0);
  near(mixed[4].worstCase, 0.5);
  const repeated = cards[1].examples.map(e => M.evaluate(cards[1].slug, e.preset));
  assert.deepEqual(
    repeated[0].history.slice(2, 6).map(r => [r.actionA, r.actionB]),
    [
      ['D', 'C'],
      ['C', 'D'],
      ['D', 'C'],
      ['C', 'D']
    ]
  );
  assert.deepEqual(
    repeated[3].history.slice(2, 6).map(r => [r.actionA, r.actionB]),
    [
      ['D', 'C'],
      ['C', 'D'],
      ['D', 'D'],
      ['D', 'D']
    ]
  );
  assert.equal(repeated[4].output, 5);
  assert.equal(repeated[4].discountedB, 0);
  assert.equal(repeated[4].lastWeight, 0);
});

test('the optional guides keep only their teaching controls and every bound scalar reaches a real scene mark', () => {
  const Life = require('../src/life-story.js');
  for (const card of cards) {
    const slug = card.slug,
      p = M.defaults(slug),
      story = S.forSlug(slug),
      r = M.evaluate(slug, p),
      values = { ...p, ...r };
    assert.deepEqual(story.parameters, p);
    assert.equal(story.presentation.playgroundFirst, true);
    assert.deepEqual(story.choices, []);
    assert.deepEqual(
      story.variables.map(v => v.key),
      slug === 'mixed-strategies' ? ['p', 'q'] : ['rounds', 'discount']
    );
    assert.deepEqual(
      story.calculation.map(s => s.role),
      ['input', 'intermediate', 'output']
    );
    assert.equal(story.timeline.to, p[story.timeline.key]);
    const html = ['geometry', 'graph']
      .map(view => M.render(slug, p, { view, compact: true, id: 'strategy-content-' + view }))
      .join('');
    const marks = new Set(
      [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(([, keys]) => keys.split(/\s+/))
    );
    for (const keys of Object.values(metadata.bindings[slug]))
      for (const key of keys) {
        assert.ok(Object.hasOwn(values, key), key + ' value');
        assert.ok(S.quantityFor(slug, key), key + ' reader');
        assert.ok(marks.has(key), key + ' measured scene mark');
      }
    for (const c of cases.filter(c => c.model === slug && c.status === 'valid')) {
      const state = { ...c.input, ...M.evaluate(slug, c.input) };
      for (const stage of story.calculation)
        for (const [, key] of stage.template.matchAll(/\{\{(\w+)\}\}/g)) {
          assert.ok(Object.hasOwn(state, key));
          assert.ok(Number.isFinite(state[key]) || typeof state[key] === 'string');
          assert.ok(S.quantityFor(slug, key));
        }
    }
    for (const progress of [0, 0.1, 0.333, 0.6, 1]) {
      const state = Life.parametersAt(story, progress);
      assert.equal(M.validateParams(slug, state).valid, true);
      if (slug === 'repeated-games') assert.ok(Number.isSafeInteger(state.rounds));
    }
    assert.equal(S.find(story.id), story);
    for (const key of ['constructor', '__proto__', 'toString'])
      assert.equal(S.quantityFor(slug, key), null);
  }
  assert.equal(S.forSlug('missing'), null);
});

test('previews use evaluated scores on fixed point scales and reserve a separate caption band', () => {
  for (const card of cards)
    for (const e of card.examples) {
      const p = e.preset,
        r = M.evaluate(card.slug, p),
        html = P.draw(card.slug, p, r),
        maximum = card.slug === 'mixed-strategies' ? 4 : 80,
        role =
          card.slug === 'mixed-strategies' ? 'strategy-mixed-score' : 'strategy-repeated-score';
      assert.ok(html.includes('data-preview-quantity="output" data-value="' + r.output + '"'));
      const tag = html.match(new RegExp('<rect[^>]+data-role="' + role + '"[^>]*>'))[0],
        attributes = Object.fromEntries(
          [...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v])
        );
      assert.equal(Number(attributes['data-maximum']), maximum);
      assert.ok(Math.abs(Number(attributes.width) - (280 * r.output) / maximum) <= 5.01e-7);
      for (const tag of html.matchAll(/<text\b[^>]*>/g)) {
        const a = Object.fromEntries(
          [...tag[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v])
        );
        assert.ok(Number(a['font-size']) >= 13);
        assert.ok(Number(a.y) === 216 || Number(a.y) + Number(a['font-size']) * 0.25 <= 188);
      }
      assert.doesNotMatch(html, /NaN|Infinity|data-drag-param|role="slider"/);
    }
  assert.equal(P.draw('missing', {}, {}), '');
  assert.deepEqual(P.list(), metadata.slugs);
});

test('all new readers have exact glossary ownership and explicit existing offline provenance', () => {
  assert.equal(T.entries.length, 47);
  assert.equal(new Set(T.entries.map(e => e.id)).size, T.entries.length);
  for (const card of cards) {
    const owned = T.entries.filter(e => e.definitionCards.includes(card.slug));
    assert.deepEqual(new Set(card.glossary.map(g => g.id)), new Set(owned.map(e => e.id)));
    for (const e of owned) {
      const glossary = card.glossary.find(g => g.id === e.id);
      assert.equal(glossary.definition, e.definition);
      assert.equal(glossary.example, e.example);
      assert.deepEqual(glossary.symbols, e.symbols);
      assert.ok(e.sourceKeys.every(k => T.sources[k]));
    }
    for (const ref of card.source_refs) assert.ok(sources.some(s => s.id === ref));
    assert.deepEqual(card.history.claims, []);
  }
  for (const source of Object.values(T.sources)) {
    assert.equal(source.kind, 'original-offline');
    assert.equal(source.verification, 'unverified-offline');
    assert.equal(source.url, '');
    assert.ok(fs.existsSync(new URL('../' + source.locator, import.meta.url)));
  }
  const context = vm.createContext({
    AtlasStrategicGames: M,
    setTimeout: () => assert.fail('story clock'),
    requestAnimationFrame: () => assert.fail('story clock')
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/strategy-stories.js', import.meta.url), 'utf8'),
    context
  );
  assert.equal(context.AtlasStrategyStories.all().length, 2);
});

test('strict native formulas and scoped reference notation cover both complete lessons', () => {
  const Temml = require('../tools/vendor/temml/temml.cjs'),
    N = require('../src/math-notation.js');
  for (const card of cards)
    for (const tex of [
      card.definition.formal_latex,
      ...card.examples.flatMap(e => e.steps.map(s => s.expression)),
      S.forSlug(card.slug).steps[0].formula
    ])
      assert.ok(
        Temml.renderToString(tex, {
          strict: true,
          throwOnError: true,
          trust: false,
          xml: true
        }).startsWith('<math')
      );
  const base = vm.createContext({
    AtlasExpansionTerms: { entries: T.entries, sources: T.sources }
  });
  vm.runInContext(fs.readFileSync(new URL('../src/math-terms.js', import.meta.url), 'utf8'), base);
  const fields = T.entries.flatMap(e => [
    {
      slug: 'reference:' + e.id,
      ownerEntryId: e.id,
      reference: true,
      text: e.example,
      kind: 'formula',
      location: 'Strategy reader example'
    },
    ...e.symbols.map(symbol => ({
      slug: 'reference:' + e.id,
      ownerEntryId: e.id,
      reference: true,
      text: symbol,
      kind: e.category === 'units' ? 'unit' : 'formula',
      location: 'Strategy reader symbol'
    }))
  ]);
  const audit = N.audit({ cards, stories: S.all(), entries: base.AtlasMathTerms.entries, fields });
  assert.deepEqual(
    audit.unresolved.map(r => ({ token: r.token, text: r.text, slug: r.slug })),
    []
  );
  assert.deepEqual(audit.review, []);
});
