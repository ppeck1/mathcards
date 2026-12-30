import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Notation = require('../src/math-notation.js');
const source = fs.readFileSync(new URL('../src/math-index.js', import.meta.url), 'utf8');
const term = (id, symbols = [], overrides = {}) => ({
  id,
  title: id,
  category: 'language',
  symbols,
  tokens: symbols,
  aliases: [],
  sourceKeys: [],
  readAs: id,
  definition: 'A fixture reader.',
  example: symbols[0] || id,
  wordMatches: [],
  ...overrides
});
const plain = value => JSON.parse(JSON.stringify(value));

test('normalization is shared only within a compile and preserves separate local Greek readers', () => {
  const calls = new Map();
  const terms = {
    entries: [
      term('variable', ['x'], {
        grammarCards: ['first', 'second'],
        formulaCards: ['first', 'second']
      }),
      term('delta-small', ['δ'], { grammarCards: ['first'], formulaCards: ['first'] }),
      term('delta-capital', ['Δ'], { grammarCards: ['second'], formulaCards: ['second'] })
    ],
    sources: {}
  };
  const context = vm.createContext({
    AtlasMathTerms: terms,
    AtlasMathNotation: {
      normalize(token) {
        calls.set(token, (calls.get(token) || 0) + 1);
        return Notation.normalize(token);
      },
      fieldsFor(card) {
        return Array.from({ length: 20 }, () => ({
          text: card.slug === 'first' ? 'x δ' : 'x Δ',
          kind: 'tex',
          location: 'Formula'
        }));
      },
      extract(text) {
        return text
          .split(' ')
          .map(token => ({
            token,
            kind: 'identifier',
            entryIds: [token === 'x' ? 'variable' : token === 'δ' ? 'delta-small' : 'delta-capital']
          }));
      }
    }
  });
  vm.runInContext(source, context);
  const cards = ['first', 'second'].map(slug => ({
    slug,
    title: slug,
    grammar: {
      symbols: ['x', slug === 'first' ? 'δ' : 'Δ'].map(token => ({
        token,
        meaning: token + ' local meaning.'
      }))
    }
  }));
  const before = JSON.stringify({ cards, terms });
  const first = context.AtlasMathIndex.compile({ cards });
  assert.deepEqual(
    [...calls],
    [
      ['x', 1],
      ['δ', 1],
      ['Δ', 1]
    ]
  );
  assert.deepEqual(
    plain(first.entries.find(entry => entry.id === 'delta-small').usedBy.map(use => use.slug)),
    ['first']
  );
  assert.deepEqual(
    plain(first.entries.find(entry => entry.id === 'delta-capital').usedBy.map(use => use.slug)),
    ['second']
  );
  const second = context.AtlasMathIndex.compile({ cards });
  assert.deepEqual(
    [...calls],
    [
      ['x', 2],
      ['δ', 2],
      ['Δ', 2]
    ],
    'A new compile owns a new cache'
  );
  assert.deepEqual(plain(first), plain(second));
  assert.equal(JSON.stringify({ cards, terms }), before);
});

test('lazy phrase compilation keeps Unicode word boundaries and punctuation folding unchanged', () => {
  const context = vm.createContext({
    AtlasMathTerms: {
      entries: [term('variable'), term('mean', [], { title: 'Mean', wordMatches: ['mean'] })],
      sources: {}
    }
  });
  vm.runInContext(source, context);
  const cases = [
    ['plain', 'An arithmetic mean.', true],
    ['embedded', 'A meaningful observation.', false],
    ['greek-bound', 'αmeanβ', false],
    ['underscore', 'mean_2', false],
    ['superscript-number', 'mean²', false],
    ['punctuation', 'x-mean.y', true],
    ['folded-apostrophe', 'MEAN’S', false],
    ['folded-dash', 'mean—median', true],
    ['accented-bound', 'émean', false],
    ['astral-bound', '𐐀mean', false],
    ['combining-bound', 'mean\u034f', true],
    ['symbols', '∑ mean ∂', true]
  ];
  const cards = cases.map(([slug, purpose]) => ({ slug, title: 'Fixture', purpose }));
  const compiled = context.AtlasMathIndex.compile({ cards });
  assert.deepEqual(
    plain(compiled.entries.find(entry => entry.id === 'mean').usedBy.map(use => use.slug)),
    cases.filter(([, , matches]) => matches).map(([slug]) => slug)
  );
  assert.throws(() => context.AtlasMathIndex.compile({ cards: {} }), /must be arrays/);
});
