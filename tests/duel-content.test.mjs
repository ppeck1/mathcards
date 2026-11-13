import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const M = require('../src/sponge-duel.js'),
  S = require('../src/duel-stories.js'),
  T = require('../src/duel-terms.js'),
  P = require('../src/duel-previews.js');
const read = name => JSON.parse(fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const card = read('content/cards/sponge-duel.json'),
  metadata = read('content/planning/duel-integration.json'),
  sources = read('content/planning/duel-sources.json').sourceRecords,
  cases = read('content/planning/duel-math-cases.json').cases;
const near = (a, b) =>
  assert.ok(
    Number.isFinite(a) && Math.abs(a - b) <= 1e-12 * Math.max(1, Math.abs(b)),
    `${a} approximately ${b}`
  );
const attrs = tag =>
  Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
test('the companion keeps all independent full-key fixtures and a curried canonical input contract', () => {
  assert.equal(card.slug, 'sponge-duel');
  assert.deepEqual(metadata.slugs, ['sponge-duel']);
  assert.equal(card.publication_status, 'draft');
  assert.notEqual(card.interactive.mode, 'guided');
  assert.equal(card.interactive.expected_cases.length, cases.length);
  assert.ok(cases.length >= 30);
  const keys = M.controls(card.slug)
    .map(c => c.key)
    .sort();
  for (const [i, c] of card.interactive.expected_cases.entries()) {
    assert.deepEqual(Object.keys(c.input).sort(), keys);
    assert.deepEqual(c.input, cases[i].input);
    assert.equal(c.status, cases[i].status);
    const r = M.evaluate(card.slug, c.input);
    assert.equal(r.status, c.status);
    if (c.status === 'valid') {
      near(r.output, c.output);
      assert.equal(r.aWinFraction, cases[i].aWinFraction);
      assert.equal(r.bestAction, cases[i].bestAction);
      assert.equal(r.bothOptimal, cases[i].bothOptimal);
    } else assert.equal(r.output, null);
  }
  const applications = card.grammar.ast.nodes.filter(n => n.kind === 'apply');
  assert.equal(applications.length, keys.length);
  for (const n of applications) {
    assert.equal(typeof n.function, 'string');
    assert.equal(typeof n.argument, 'string');
    assert.equal(n.arguments, undefined);
  }
  assert.deepEqual(
    Object.keys(metadata.bindings[card.slug]).sort(),
    card.grammar.symbols.map(s => s.token).sort()
  );
  const ports = metadata.ports[card.slug],
    numeric = M.controls(card.slug).filter(c => c.type !== 'select');
  assert.deepEqual(
    new Set(ports.filter(p => p.direction === 'input').map(p => p.key)),
    new Set(numeric.map(c => c.key))
  );
  assert.equal(ports.find(p => p.id === 'input:seed').type, 'replay-seed');
  assert.equal(ports.find(p => p.id === 'input:seed').unit, '1');
  assert.equal(ports.find(p => p.id === 'output:output').type, 'optimal-win-probability');
  execFileSync(
    'python',
    [
      '-X',
      'utf8',
      '-c',
      'import json;from jsonschema import Draft202012Validator;c=json.load(open("content/cards/sponge-duel.json",encoding="utf-8"));s=json.load(open("schemas/card.schema.json",encoding="utf-8"));errors=list(Draft202012Validator(s).iter_errors(c));assert not errors,[(list(e.path),e.validator) for e in errors]'
    ],
    { encoding: 'utf8' }
  );
});
test('five original worked cases distinguish continuation, immediate throwing, exact ties, perspective and trial outcome', () => {
  assert.equal(card.examples.length, 5);
  assert.equal(new Set(card.examples.map(e => e.title)).size, 5);
  for (const e of card.examples) {
    assert.ok(e.steps.length >= 2 && e.conditions_to_check.length);
    const r = M.evaluate(card.slug, e.preset);
    assert.equal(r.valid, true);
    assert.equal(e.result.exact, r.aWinFraction);
    near(Number(e.result.approximate), r.output);
    assert.ok(cases.some(c => JSON.stringify(c.input) === JSON.stringify(e.preset)));
    assert.ok(e.interpretation.length > 60);
    assert.ok(e.provenance.external_source_refs.length === 0);
  }
  const results = card.examples.map(e => M.evaluate(card.slug, e.preset));
  assert.equal(results[0].bestAction, 'step');
  assert.equal(results[1].bestAction, 'throw');
  assert.equal(results[2].bothOptimal, true);
  assert.equal(results[2].throwFraction, results[2].stepFraction);
  assert.equal(results[3].turn, 'b');
  assert.equal(results[3].output, 0);
  assert.equal(results[3].stepValue, null);
  const miss = results[4],
    hit = M.evaluate(card.slug, { ...card.examples[4].preset, seed: 1 });
  assert.equal(miss.hit, false);
  assert.equal(miss.winner, 'b');
  assert.equal(hit.hit, true);
  assert.equal(hit.winner, 'a');
  assert.equal(miss.output, hit.output);
  assert.equal(miss.aWinFraction, '5/9');
  assert.ok(miss.log.some(r => r.action === 'cleanup'));
  assert.equal(miss.log.filter(r => r.action === 'throw').length, 1);
  const hidden = M.evaluate(card.slug, { ...card.examples[4].preset, cursor: 0 });
  assert.equal(hidden.terminal, false);
  for (const k of ['winner', 'hit', 'draw']) assert.equal(hidden[k], null);
});
test('every bound mathematical quantity has an honest reader and a measured scene mark', () => {
  const story = S.forSlug(card.slug),
    p = M.defaults(card.slug),
    r = M.evaluate(card.slug, p),
    values = { ...p, ...r };
  assert.deepEqual(story.parameters, p);
  assert.equal(story.presentation.playgroundFirst, true);
  assert.deepEqual(
    story.variables.map(v => v.key),
    ['rA', 'rB']
  );
  assert.deepEqual(story.choices, [], 'The guide leaves replay and round setup to Duel Lab.');
  assert.equal(story.timeline.key, 'rA');
  assert.equal(story.timeline.to, p.rA);
  assert.deepEqual(
    story.calculation.map(s => s.role),
    ['input', 'intermediate', 'output']
  );
  const html = ['geometry', 'graph']
    .map(view => M.render(card.slug, p, { id: 'duel-content-' + view, view, compact: true }))
    .join('');
  const marks = new Set(
    [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(([, keys]) => keys.split(/\s+/))
  );
  for (const keys of Object.values(metadata.bindings[card.slug]))
    for (const key of keys) {
      assert.ok(Object.hasOwn(values, key), key + ' value');
      assert.ok(S.quantityFor(card.slug, key), key + ' reader');
      assert.ok(marks.has(key), key + ' actual scene mark');
    }
  for (const e of card.examples) {
    const state = { ...e.preset, ...M.evaluate(card.slug, e.preset) };
    for (const stage of story.calculation)
      for (const [, key] of stage.template.matchAll(/\{\{(\w+)\}\}/g)) {
        assert.ok(Object.hasOwn(state, key));
        assert.ok(
          Number.isFinite(state[key]) || typeof state[key] === 'string' || state[key] === null
        );
        assert.ok(S.quantityFor(card.slug, key));
      }
  }
  for (const key of ['constructor', '__proto__', 'toString'])
    assert.equal(S.quantityFor(card.slug, key), null);
  assert.equal(S.forSlug('missing'), null);
  assert.equal(S.find(story.id), story);
});
test('the shared preview uses complementary actual probabilities and reserves a readable caption band', () => {
  for (const e of card.examples) {
    const p = e.preset,
      r = M.evaluate(card.slug, p),
      html = P.draw(card.slug, p, r);
    near(r.output + r.bWin, 1);
    assert.match(html, /data-preview-quantity="output"/);
    for (const [role, value] of [
      ['duel-a-chance', r.output],
      ['duel-b-chance', r.bWin]
    ]) {
      const a = attrs(html.match(new RegExp('<rect[^>]+data-role="' + role + '"[^>]*>'))[0]);
      assert.ok(
        Math.abs(Number(a.width) - 272 * value) <= 5.01e-7,
        'Six-decimal SVG widths preserve the evaluated chance.'
      );
    }
    for (const tag of html.matchAll(/<text\b[^>]*>/g)) {
      const a = attrs(tag[0]);
      assert.ok(Number(a['font-size']) >= 13);
      assert.ok(Number(a.y) === 216 || Number(a.y) + Number(a['font-size']) * 0.25 <= 188);
    }
    assert.doesNotMatch(html, /NaN|Infinity|data-drag-param|role="slider"/);
  }
  assert.equal(P.draw('missing', {}, {}), '');
  assert.deepEqual(P.list(), ['sponge-duel']);
});

test('the actual calculation renderer keeps the unavailable contact step distinct from zero', () => {
  const Readable = require('../src/readable-values.js');
  const Life = require('../src/life-story.js');
  const p = { ...M.defaults(card.slug), start: 0, first: 'b' };
  const values = { ...p, ...M.evaluate(card.slug, p) };
  assert.equal(values.stepValue, null);
  class Node {
    constructor(text = null) {
      this.nodeType = text === null ? 1 : 3;
      this.nodeValue = text;
      this.childNodes = [];
      this.dataset = {};
      this.attributes = {};
    }
    append(...nodes) {
      this.childNodes.push(...nodes);
    }
    setAttribute(key, value) {
      this.attributes[key] = String(value);
    }
    getAttribute(key) {
      return this.attributes[key] ?? null;
    }
    get firstChild() {
      return this.childNodes[0];
    }
    get textContent() {
      return this.nodeType === 3
        ? this.nodeValue
        : this.childNodes.map(n => n.textContent).join('');
    }
    set textContent(value) {
      this.childNodes = [new Node(String(value))];
    }
  }
  const host = new Node();
  const context = vm.createContext({
    document: { createElement: () => new Node(), createTextNode: value => new Node(value) }
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/calculation-flow.js', import.meta.url), 'utf8'),
    context
  );
  const story = S.forSlug(card.slug);
  const player = context.AtlasCalculationFlow.mount(host, {
    story,
    readable: Readable,
    onPhase: () => {},
    quantityFor: key => S.quantityFor(card.slug, key)
  });
  player.update(values, { settled: true });
  const walk = node => [node, ...node.childNodes.flatMap(walk)];
  const step = walk(host).find(node => node.dataset?.flowKey === 'stepValue');
  assert.equal(step.textContent, Readable.format(null, { settled: true }));
  assert.match(step.textContent, /Undefined|Unavailable/);
  assert.notEqual(step.textContent, '0');
  assert.ok(story.calculation[1].description.includes('At contact'));
  const formula = Life.formatTemplate(story.calculation[1].template, values, { math: true });
  assert.match(formula, /S ≈ (?:Undefined|Unavailable)/);
  assert.doesNotMatch(formula, /S ≈ 0(?:\D|$)/);
  player.destroy();
});
test('all new scoped reader definitions have matching explicit glossary ownership and honest sources', () => {
  assert.equal(new Set(T.entries.map(e => e.id)).size, T.entries.length);
  assert.ok(T.entries.every(e => e.id.startsWith('duel-')));
  assert.deepEqual(new Set(card.glossary.map(g => g.id)), new Set(T.entries.map(e => e.id)));
  for (const e of T.entries) {
    const g = card.glossary.find(g => g.id === e.id);
    assert.equal(g.definition, e.definition);
    assert.equal(g.example, e.example);
    assert.ok(e.sourceKeys.every(k => T.sources[k]));
    assert.deepEqual(e.definitionCards, [card.slug]);
    assert.deepEqual(e.grammarCards, [card.slug]);
  }
  for (const id of ['duel-board-step', 'duel-turn-unit'])
    assert.equal(T.entries.find(e => e.id === id).category, 'units');
  for (const ref of card.source_refs) assert.ok(sources.some(s => s.id === ref));
  const video = sources.find(s => s.id === 'source:duel:user-video');
  assert.match(video.verification, /not watched/);
  assert.ok(!card.source_refs.includes(video.id));
  assert.match(card.source_policy, /original/);
  assert.deepEqual(card.history.claims, []);
  assert.ok(card.prerequisites.helpful.includes('math:concept:game-theory'));
  const context = vm.createContext({
    AtlasSpongeDuel: M,
    setTimeout: () => assert.fail('story clock'),
    requestAnimationFrame: () => assert.fail('story clock')
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/duel-stories.js', import.meta.url), 'utf8'),
    context
  );
  assert.ok(context.AtlasDuelStories);
});
test('native TeX and finite notation audits cover formulas, examples, story math and local readers', () => {
  const Temml = require('../tools/vendor/temml/temml.cjs'),
    N = require('../src/math-notation.js');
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
  const fields = [];
  for (const e of T.entries) {
    fields.push({
      slug: 'reference:' + e.id,
      ownerEntryId: e.id,
      reference: true,
      text: e.example,
      kind: 'formula',
      location: 'Duel reader example'
    });
    for (const symbol of e.symbols)
      fields.push({
        slug: 'reference:' + e.id,
        ownerEntryId: e.id,
        reference: true,
        text: symbol,
        kind: e.category === 'units' ? 'unit' : 'formula',
        location: 'Duel reader symbol'
      });
  }
  const audit = N.audit({
    cards: [card],
    stories: S.all(),
    entries: base.AtlasMathTerms.entries,
    fields
  });
  assert.deepEqual(
    audit.unresolved.map(r => ({ token: r.token, text: r.text, slug: r.slug })),
    []
  );
  assert.deepEqual(audit.review, []);
});
