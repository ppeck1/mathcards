import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const First = require('../src/first-lesson.js');
const models = require('../src/models.js');
const Paths = require('../src/learning-paths.js');
const Browser = require('../src/explore-browser.js');
const Search = require('../src/atlas-search.js');
const folder = new URL('../content/cards/', import.meta.url);
const cards = fs
  .readdirSync(folder)
  .filter(file => file.endsWith('.json'))
  .map(file => JSON.parse(fs.readFileSync(new URL(file, folder), 'utf8')));
const learningPaths = Paths.create({ cards });
const index = { search: () => [] };

test('Both searches recognize first-lesson requests without changing ordinary matches', () => {
  const search = Search.create({ cards, index, learningPaths });
  const regular = Search.create({ cards, index });
  const starts = learningPaths.paths.map(path => path.steps[0].slug);
  assert.equal(new Set(starts).size, 6);
  for (const q of [
    'First Lesson',
    ' beginner math ',
    'math basics',
    'where do I start?',
    'getting started'
  ]) {
    for (const kind of ['card', 'all'])
      assert.deepEqual(
        search
          .search(q, { kind })
          .filter(hit => hit.kind === 'card')
          .map(hit => hit.id),
        starts
      );
  }
  assert.equal(search.search('servings', { kind: 'card' })[0].id, 'ratio-scale');
  assert.deepEqual(search.search('beginner', { kind: 'term' }), []);
  for (const q of [
    'δ',
    'ratio',
    'set',
    'function',
    'start',
    'first derivative',
    'beginner algebra'
  ])
    assert.deepEqual(search.search(q), regular.search(q));
  assert.match(search.resultsMarkup('nothing-matches-987'), /href="#explore\/paths"/);
});

test('A link to the paths opens just the overview, and partial catalogs omit unavailable starts', () => {
  assert.deepEqual(Browser.stateFromPath(['paths']), {
    ...Browser.stateFromPath(),
    pathsOpen: true
  });
  assert.deepEqual(Browser.stateFromPath(['paths', 'x']), Browser.stateFromPath());
  const partial = Paths.create({ cards: cards.filter(card => card.slug !== 'ratio-scale') });
  assert.equal(partial.startingPoints('beginner').length, 5);
  assert.deepEqual(partial.startingPoints('servings'), []);
  assert.doesNotMatch(
    First.create({ models, learningPaths: partial }).markup(),
    /data-first-lesson/
  );
});

test('Each bowl is one portion in the actual lesson model and only a plain activation hands off a copy', () => {
  const first = First.create({ models, learningPaths });
  assert.match(first.markup(), /data-first-lesson href="#card\/ratio-scale"/);
  assert.match(first.markup(true), /Return to Ratio/);
  const events = new Map();
  const slider = {
    value: '4',
    setAttribute(key, value) {
      this[key] = value;
    },
    addEventListener: (k, f) => events.set(k, f),
    removeEventListener: k => events.delete(k)
  };
  const fields = {
    '#demo-x': slider,
    '[data-first-lesson]': slider,
    '[data-portions]': {},
    '[data-mass]': {},
    '#recipe-hint': {}
  };
  const bowls = Array.from({ length: 12 }, () => ({
    classList: {
      toggle(key, enabled) {
        this[key] = enabled;
      }
    }
  }));
  const host = { querySelector: s => fields[s], querySelectorAll: () => bowls };
  const launches = [];
  const preview = first.mount(host, (slug, p) => launches.push({ slug, p }));
  assert.equal(fields['[data-mass]'].textContent, '300 g');
  for (const portions of [1, 2, 4, 5, 12, 6]) {
    slider.value = String(portions);
    events.get('input')();
    assert.equal(bowls.filter(b => b.classList.filled).length, portions);
    assert.equal(fields['[data-mass]'].textContent, portions * 75 + ' g');
    assert.match(slider['aria-valuetext'], new RegExp(portions * 75 + ' grams of flour'));
  }
  assert.match(fields['#recipe-hint'].textContent, /150 g/);
  assert.match(first.markup(), /value="6"/);
  for (const event of [
    { button: 1 },
    { button: 0, ctrlKey: true },
    { button: 0, defaultPrevented: true }
  ])
    events.get('click')(event);
  assert.deepEqual(launches, []);
  events.get('click')({ button: 0 });
  const { slug, p } = launches[0];
  assert.equal(slug, 'ratio-scale');
  assert.deepEqual(p, models.defaults(slug));
  assert.equal(models.evaluate(slug, p).output, 450);
  p.servings = 12;
  assert.match(first.markup(), /value="6"/);
  preview.destroy();
  assert.equal(events.size, 0);
});
