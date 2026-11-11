import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Guide = require('../src/local-completion.js');
const Modules = require('../src/playground-modules.js');
const Stories = require('../src/story-library.js');
const Scenes = require('../src/story-scenes.js');
const Life = require('../src/life-story.js');
const Terms = require('../src/math-terms.js');
const Symbols = require('../src/symbol-bindings.js');
const Previews = require('../src/card-previews.js');
const plan = JSON.parse(
  fs.readFileSync(
    new URL('../content/planning/local-completion-plan.json', import.meta.url),
    'utf8'
  )
);
const sources = [
  'math',
  'systems',
  'physical',
  'math-preparation',
  'systems-preparation',
  'physical-preparation'
].flatMap(
  name =>
    JSON.parse(
      fs.readFileSync(
        new URL(`../content/planning/local-${name}-completion.json`, import.meta.url),
        'utf8'
      )
    ).records
);
const prepared = vm.runInNewContext(
  fs.readFileSync(new URL('../src/math-index-data.js', import.meta.url), 'utf8') +
    ';AtlasMathIndexData'
);
const indexed = new Map(prepared.entries.map(entry => [entry.id, entry]));
const card = id =>
  JSON.parse(fs.readFileSync(new URL('../content/cards/' + id + '.json', import.meta.url), 'utf8'));

test('the frozen remaining roadmap has exactly 192 substantive guided drafts, without claiming completed reviews', () => {
  assert.equal(plan.ids.length, 192);
  assert.deepEqual(Guide.ids, plan.ids);
  assert.equal(new Set(sources.map(r => r.id)).size, 192);
  for (const id of plan.ids) {
    const c = card(id),
      r = sources.find(r => r.id === id);
    assert.equal(c.publication_status, 'draft', id);
    assert.equal(c.examples.length, 5, id);
    assert.equal(new Set(c.examples.map(e => e.title)).size, 5, id);
    for (const e of c.examples) {
      assert.ok(e.steps.length >= 2, id);
      assert.ok(e.inputs.description.length > 0 && e.interpretation.length > 0, id);
      assert.match(e.independent_check.method, /Pending independent/);
      assert.equal(e.preset, null, 'reading an example must not silently change the guide stage');
    }
    assert.equal(r.explanation.length, 3, id);
    assert.ok(r.diagram.nodes.length >= 3 && r.diagram.nodes.length <= 6, id);
    const nodes = new Set(r.diagram.nodes.map(n => n.id));
    for (const edge of r.diagram.edges)
      assert.ok(nodes.has(edge.from) && nodes.has(edge.to) && edge.label, id);
    assert.match(c.interactive.description, /not numerically vary/);
    assert.deepEqual(
      c.grammar.output_symbol_bindings,
      {},
      id + ' has no fabricated live math binding'
    );
    for (const s of c.grammar.symbols)
      assert.deepEqual(Symbols.keysFor(id, s.token), [], id + ' ' + s.token);
  }
});

test('all three stages run in the unchanged host with separate slots and categorical transitions', () => {
  for (const id of plan.ids) {
    const module = Modules.get(id),
      story = Stories.forSlug(id);
    assert.ok(module && story && Previews.has(id), id);
    assert.equal(
      module.ports.every(p => p.type === 'lesson-progress'),
      true,
      id
    );
    assert.equal(story.variables[0].discrete, true, id);
    assert.match(Life.markup(story, { stage: 1 }), /A GUIDED STORY/);
    const a = Modules.createInstance(id, { slot: 'guide-left-' + id }),
      b = Modules.createInstance(id, { slot: 'guide-right-' + id });
    try {
      for (const stage of [1, 2, 3]) {
        const input = { stage },
          before = JSON.stringify(input),
          result = Guide.evaluate(id, input);
        assert.equal(result.valid, true, id);
        assert.equal(result.outputKind, 'lesson-progress', id);
        assert.equal(result.output, stage, id);
        assert.equal(JSON.stringify(input), before, id + ' does not mutate parameters');
        for (const view of ['geometry', 'graph']) {
          const html = Guide.render(id, input, {
            id: 'isolated-' + id + '-' + view,
            view,
            compact: true
          });
          assert.match(html, /role="img"/);
          assert.doesNotMatch(html, /\b(?:NaN|undefined)\b|<script|<foreignObject|onload=/);
        }
        const frame = Life.parametersAt(story, (stage - 1) / 2);
        assert.equal(Scenes.values(id, frame).stage, stage, id);
      }
      assert.equal(module.canInterpolate({ stage: 1 }, { stage: 2 }), false, id);
      assert.notEqual(
        a.render('geometry', { id: 'a' }),
        a.render('graph', { id: 'a' }),
        id + ' views have different explanatory jobs'
      );
      assert.ok(b.render('geometry', { id: 'b' }).includes('FOLLOW THE REASONING'), id);
    } finally {
      a.destroy();
      b.destroy();
    }
    for (const stage of [0, 4, 1.5, true, null, NaN, Infinity, '2'])
      assert.equal(Guide.evaluate(id, { stage }).status, 'invalid_parameters', id);
    assert.equal(Guide.evaluate(id, { stage: 1, unexpected: 2 }).valid, false, id);
    assert.equal(Guide.quantityFor(id, 'constructor'), null, id);
  }
});

test('each authored term and mathematical symbol has a scoped searchable-index reader and an actual card link', () => {
  for (const r of sources) {
    for (const d of r.definitions) {
      const entry = Terms.entries.find(e => e.id === d.id);
      assert.ok(entry, r.id + ' ' + d.id);
      assert.ok(entry.grammarCards.includes(r.id));
      assert.ok(
        indexed.get(d.id)?.usedBy.some(use => use.slug === r.id),
        r.id + ' ' + d.id + ' has a real card link'
      );
    }
    r.symbols.forEach((symbol, i) => {
      const entry = indexed.get(`local-symbol-${r.id}-${i + 1}`);
      assert.ok(entry?.symbols.includes(symbol.token), r.id + ' ' + symbol.token);
      assert.ok(
        entry.usedBy.some(use => use.slug === r.id),
        r.id + ' symbol has a real card link'
      );
    });
    for (const compact of [false, true]) {
      const graph = Guide.render(r.id, { stage: 1 }, { view: 'graph', compact });
      assert.equal(
        [...graph.matchAll(/data-concept-connection=/g)].length,
        r.diagram.edges.length,
        r.id + ' keeps every directed edge'
      );
    }
  }
  for (const id of ['__proto__', 'constructor', 'toString']) {
    assert.equal(Guide.has(id), false);
    assert.equal(Guide.linksFor(id), null);
  }
});
