import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { deferred, reference, mountOnIntent } = createRequire(import.meta.url)(
  '../src/runtime-resources.js'
);

test('optional resources do no construction or private storage work until used', () => {
  let reads = 0;
  const resource = deferred(() => {
    reads++;
    return {
      count: 4,
      list() {
        return this.count;
      }
    };
  });
  assert.equal(reads, 0);
  assert.equal(resource.isInitialized(), false);
  assert.equal(resource.peek(), null);
  assert.equal(resource.list(), 4);
  assert.equal(resource.count, 4);
  assert.equal(resource.isInitialized(), true);
  assert.equal(reads, 1);
});

test('a failed factory can retry without caching an incomplete resource', () => {
  let attempt = 0;
  const resource = deferred(() => {
    if (++attempt === 1) throw new Error('Unavailable');
    return { ready: true };
  });
  assert.throws(() => resource.ready, /Unavailable/);
  assert.equal(resource.isInitialized(), false);
  assert.equal(resource.ready, true);
});

test('search can inspect a lazy reference API without hydrating the complete index', () => {
  let hydrations = 0;
  const index = reference(() => {
    hydrations++;
    return { entries: [{ id: 'radius' }], search: q => [q], forCard: () => [] };
  });
  assert.equal(typeof index.search, 'function');
  assert.equal(hydrations, 0);
  assert.deepEqual(index.search('radius'), ['radius']);
  assert.equal(hydrations, 1);
  assert.equal(index.entries[0].id, 'radius');
  assert.equal(hydrations, 1);
});

test('a closed library mounts on the first interaction and cannot remount after teardown', () => {
  const host = new EventTarget();
  let mounts = 0,
    destroys = 0;
  const lazy = mountOnIntent(host, () => {
    mounts++;
    return {
      destroy() {
        destroys++;
      }
    };
  });
  assert.equal(mounts, 0);
  host.dispatchEvent(new Event('focusin'));
  host.dispatchEvent(new Event('click'));
  assert.equal(mounts, 1);
  lazy.destroy();
  host.dispatchEvent(new Event('click'));
  lazy.activate();
  assert.equal(mounts, 1);
  assert.equal(destroys, 1);
});
