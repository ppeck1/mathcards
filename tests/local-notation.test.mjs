import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Notation = require('../src/math-notation.js');
const reader = (id, extra = {}) => ({
  id,
  symbols: [],
  definition: 'Explicit synthetic notation reader for ' + id + '.',
  readAs: id,
  ...extra
});
const punctuation = [reader('grouping-parentheses'), reader('curly-braces')];
const complexity = reader('synthetic-complexity', {
  symbols: ['K_U'],
  callableHeads: ['K_U'],
  grammarCards: ['machine-a'],
  formulaCards: ['machine-a']
});
const formula = (slug, text, extra = {}) => ({
  slug,
  text,
  kind: 'formula',
  location: 'Synthetic finite formula',
  ...extra
});
const owner = (id, slug) => reader(id, { grammarCards: [slug], formulaCards: [slug] });
const recordsAt = (report, slug, token) =>
  report.records.filter(record => record.slug === slug && record.token === token);

test('an explicit scoped callable head is accepted and resolved in its declared card', () => {
  const report = Notation.audit({
    entries: [...punctuation, complexity],
    fields: [formula('machine-a', 'K_U(x)')]
  });
  assert.deepEqual(report.review, []);
  assert.equal(report.complete, true);
  assert.deepEqual(recordsAt(report, 'machine-a', 'K_U')[0].resolvedIds, ['synthetic-complexity']);
});

test('the same declared callable remains reviewable and unresolved in another card', () => {
  const report = Notation.audit({
    entries: [...punctuation, complexity],
    fields: [formula('machine-b', 'K_U(x)')]
  });
  assert.deepEqual(
    report.review.map(record => ({ slug: record.slug, token: record.token })),
    [{ slug: 'machine-b', token: 'K_U' }]
  );
  assert.ok(
    report.unresolved.some(record => record.slug === 'machine-b' && record.token === 'K_U')
  );
  assert.equal(report.complete, false);
});

test('an exact notation reader does not declare a callable without callableHeads', () => {
  const { callableHeads, ...nonCallableReader } = complexity;
  assert.deepEqual(callableHeads, ['K_U']);
  const report = Notation.audit({
    entries: [...punctuation, nonCallableReader],
    fields: [formula('machine-a', 'K_U(x)')]
  });
  assert.deepEqual(
    report.review.map(record => record.token),
    ['K_U']
  );
  assert.deepEqual(recordsAt(report, 'machine-a', 'K_U')[0].resolvedIds, ['synthetic-complexity']);
  assert.equal(
    report.complete,
    false,
    'Resolving a symbol must not silently approve function application.'
  );
});

test('undeclared calls stay in review alongside an explicitly declared call', () => {
  const report = Notation.audit({
    entries: [...punctuation, complexity],
    fields: [formula('machine-a', 'K_U(x), MysteryDecode(x), K_V(x)')]
  });
  assert.deepEqual(
    report.review.map(record => record.token),
    ['MysteryDecode', 'K_V']
  );
  assert.equal(report.complete, false);
});

test('reference examples use the owning entry card scopes for callable declarations', () => {
  const entries = [
    ...punctuation,
    complexity,
    owner('owner-a', 'machine-a'),
    owner('owner-b', 'machine-b')
  ];
  const fields = [
    formula('reference:owner-a', 'K_U(x)', { ownerEntryId: 'owner-a' }),
    formula('reference:owner-b', 'K_U(x)', { ownerEntryId: 'owner-b' }),
    formula('reference:missing-owner', 'K_U(x)', { ownerEntryId: 'missing-owner' })
  ];
  const report = Notation.audit({ entries, fields });
  assert.deepEqual(
    report.review.map(record => ({ slug: record.slug, token: record.token })),
    [
      { slug: 'reference:owner-b', token: 'K_U' },
      { slug: 'reference:missing-owner', token: 'K_U' }
    ]
  );
});

test('a declared callable never hides an unknown TeX command in its argument', () => {
  const report = Notation.audit({
    entries: [...punctuation, complexity],
    fields: [formula('machine-a', String.raw`K_U(\neverDeclared{x})`, { kind: 'tex' })]
  });
  assert.deepEqual(report.review, [], 'The declared head itself is valid.');
  assert.ok(report.unresolved.some(record => record.token === String.raw`\neverDeclared`));
  assert.equal(report.complete, false, 'Unknown argument notation must still fail the audit.');
});

const accent = reader('synthetic-estimate-accent', {
  symbols: [String.raw`\hat`],
  lookupAliases: [String.raw`\widehat`],
  grammarCards: ['estimate-a'],
  formulaCards: ['estimate-a']
});

test('a declared accent alias resolves only in its declared card, leaving unknown accents unresolved', () => {
  const report = Notation.audit({
    entries: [...punctuation, accent],
    fields: [
      formula('estimate-a', String.raw`\hat{x}+\widehat{x}`, { kind: 'tex' }),
      formula('estimate-b', String.raw`\widehat{x}`, { kind: 'tex' }),
      formula('estimate-a', String.raw`\undeclaredAccent{x}`, { kind: 'tex' })
    ]
  });
  assert.deepEqual(recordsAt(report, 'estimate-a', String.raw`\hat`)[0].resolvedIds, [
    'synthetic-estimate-accent'
  ]);
  assert.deepEqual(recordsAt(report, 'estimate-a', String.raw`\widehat`)[0].resolvedIds, [
    'synthetic-estimate-accent'
  ]);
  assert.ok(
    report.unresolved.some(
      record => record.slug === 'estimate-b' && record.token === String.raw`\widehat`
    )
  );
  assert.ok(report.unresolved.some(record => record.token === String.raw`\undeclaredAccent`));
});

test('a reference example cannot borrow an accent alias from an unrelated owner card', () => {
  const entries = [
    ...punctuation,
    accent,
    owner('estimate-owner', 'estimate-a'),
    owner('unrelated-owner', 'estimate-b')
  ];
  const report = Notation.audit({
    entries,
    fields: [
      formula('reference:estimate-owner', String.raw`\widehat{x}`, {
        ownerEntryId: 'estimate-owner',
        kind: 'tex'
      }),
      formula('reference:unrelated-owner', String.raw`\widehat{x}`, {
        ownerEntryId: 'unrelated-owner',
        kind: 'tex'
      })
    ]
  });
  assert.deepEqual(
    recordsAt(report, 'reference:estimate-owner', String.raw`\widehat`)[0].resolvedIds,
    ['synthetic-estimate-accent']
  );
  assert.ok(
    report.unresolved.some(
      record => record.slug === 'reference:unrelated-owner' && record.token === String.raw`\widehat`
    ),
    'Scoped reference aliases must follow the owner’s declared card context.'
  );
});

test('decorated set-operator calls retain their decoration instead of becoming probability calls', () => {
  for (const expression of [String.raw`\mathcal P(U)`, String.raw`\mathcal{P}(U)`]) {
    const tokens = Notation.extract(expression, { slug: 'set-theoretic-foundations' });
    assert.equal(tokens[0].token, expression);
    assert.ok(!tokens.some(token => token.entryIds.includes('probability')));
    assert.ok(tokens[0].entryIds.includes('local-power-set-operator'));
  }
});
