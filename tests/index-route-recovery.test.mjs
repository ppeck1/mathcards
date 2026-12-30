import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const start = source.indexOf('function indexPage('),
  end = source.indexOf('\nfunction searchPage(', start);
assert.ok(start >= 0 && end > start);
function fixture(path) {
  const mounts = [],
    writes = [];
  const context = vm.createContext({
    main: {},
    clearStudios() {},
    indexController: null,
    mathIndex: {
      mount(host, options) {
        mounts.push(options);
        return {};
      }
    },
    history: {
      replaceState(...args) {
        writes.push(args);
      }
    }
  });
  vm.runInContext(source.slice(start, end), context);
  context.indexPage(path);
  return { options: mounts[0], writes };
}
test('malformed definition IDs retain a separately valid query and cannot become a default definition', () => {
  const f = fixture(['%E0%A4%A', 'search', 'delta']);
  assert.equal(f.options.entryId, undefined);
  assert.equal(f.options.unavailableId, '%E0%A4%A');
  assert.equal(f.options.query, 'delta');
  assert.equal(f.writes.length, 0);
});
test('malformed query links are explicitly unavailable while known and ordinary search routes retain behavior', () => {
  for (const parts of [
    ['search', '%E0%A4%A'],
    ['addition', 'search', '%']
  ]) {
    const f = fixture(parts);
    assert.equal(f.options.unavailableId, parts.join('/'));
    assert.equal(f.writes.length, 0);
  }
  assert.equal(fixture([]).options.entryId, 'addition');
  assert.equal(fixture([]).options.browse, true);
  assert.equal(fixture(['addition']).options.entryId, 'addition');
  assert.equal(fixture(['addition']).options.browse, false);
  assert.equal(fixture(['search', 'delta']).options.query, 'delta');
  assert.equal(fixture(['search', 'delta']).options.unavailableId, undefined);
  const f = fixture(['missing-fixture', 'search', 'delta']);
  assert.equal(f.options.entryId, 'missing-fixture');
  f.options.onNavigate({ entryId: 'delta', query: 'δ' });
  assert.equal(f.writes[0][2], '#index/delta/search/%CE%B4');
});
