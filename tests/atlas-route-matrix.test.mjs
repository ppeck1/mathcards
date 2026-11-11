import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const Matrix = require('../tools/build_atlas_route_matrix.cjs');
const Regions = require('../src/atlas-regions.js');
const Routes = require('../src/atlas-concept-routes.js');
const catalog = Matrix.loadCatalog();
const checkpoint = Matrix.loadCheckpoint();
const gapSection = markdown =>
  markdown
    .split('## Dedicated introductions still missing\n')[1]
    .split('## Remaining qualification')[0];

test('current route matrix stdout stays byte-identical to its generated document', () => {
  const script = new URL('../tools/build_atlas_route_matrix.cjs', import.meta.url);
  const document = fs.readFileSync(new URL('../docs/ATLAS_ROUTE_MATRIX.md', import.meta.url));
  const stdout = execFileSync(process.execPath, [fileURLToPath(script)], {
    maxBuffer: 1024 * 1024
  });
  assert.deepEqual(stdout, document);
  assert.equal(Matrix.build(catalog, checkpoint), document.toString('utf8'));
  assert.ok(!stdout.includes(13), 'Generated Markdown uses canonical LF line endings.');
});

test('a dedicated canonical card supersedes its former route and unavailable old destinations', () => {
  const route = Routes.records.find(record => record.slug === 'phase-space');
  const otherDestinations = new Set(
    Routes.records.filter(record => record !== route).flatMap(record => record.cards)
  );
  const obsoleteDestination = route.cards.find(slug => !otherDestinations.has(slug));
  assert.ok(obsoleteDestination, 'The fixture withholds an old destination unique to this route.');
  const promoted = {
    id: 'math:concept:phase-space',
    slug: 'phase-space',
    title: 'Dedicated phase-space specimen',
    meaning: 'The complete state is an ordered pair in the declared toy system.',
    branches: ['dynamical-systems'],
    publication_status: 'draft'
  };
  const future = {
    ...catalog,
    cards: [...catalog.cards.filter(card => card.slug !== obsoleteDestination), promoted]
  };
  const markdown = Matrix.build(future, checkpoint);
  const row = markdown.split('\n').find(line => line.startsWith('| ' + promoted.title + ' |'));
  assert.ok(row);
  assert.match(row, /\| Dedicated card \|/);
  assert.ok(row.includes('(../START_HERE.html#card/phase-space)'));
  assert.ok(row.includes('(../content/cards/phase-space.json)'));
  assert.ok(row.includes(promoted.meaning));
  for (const slug of route.cards)
    assert.ok(
      !row.includes('#card/' + slug + ')'),
      'The old route no longer supplies ' + slug + '.'
    );
  assert.ok(!gapSection(markdown).includes('(`phase-space`)'));
  assert.ok(markdown.includes('| Legacy concepts with related preparation only | 9 |'));
  assert.ok(markdown.includes('| Reviewed legacy concepts promoted to dedicated cards | 1 |'));
});

test('an unrelated planned regional reference does not enlarge or invalidate the reviewed route scope', () => {
  // Withhold an existing, unrelated map reference to model a future planned
  // concept without changing production definitions, records, or files.
  const slug = 'photon-energy';
  assert.ok(catalog.cards.some(card => card.slug === slug));
  assert.ok(!Routes.records.some(record => record.slug === slug || record.cards.includes(slug)));
  const future = {
    ...catalog,
    cards: catalog.cards.filter(card => card.slug !== slug),
    coverage: catalog.coverage.map(row =>
      row.id === 'math:concept:' + slug ? { ...row, status: 'planned' } : row
    )
  };
  const before = Regions.create(catalog);
  const after = Regions.create(future);
  assert.equal(after.getConcept('math:concept:' + slug).status, 'planned');
  assert.equal(after.plannedCount, before.plannedCount + 1);
  const markdown = Matrix.build(future, checkpoint);
  assert.ok(markdown.includes('| Direct canonical lesson cards | 339 |'));
  assert.ok(markdown.includes('| Legacy concepts with bounded introductions | 41 |'));
  assert.ok(markdown.includes('| Legacy concepts with related preparation only | 10 |'));
  assert.ok(markdown.includes('| Reviewed legacy regional references | 51 |'));
  assert.ok(!gapSection(markdown).includes('(`photon-energy`)'));
});
