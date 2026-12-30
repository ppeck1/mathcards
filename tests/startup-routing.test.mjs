import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../src/story-library.js', import.meta.url), 'utf8');
test('guided definitions are created once on demand and stay frozen across lookup routes', () => {
  const data = vm.createContext({});
  const run = name =>
    vm.runInContext(fs.readFileSync(new URL('../src/' + name, import.meta.url), 'utf8'), data);
  run('local-completion-data.js');
  const [record, other] = data.AtlasLocalCompletionData.records;
  let reads = 0;
  const watched = Object.freeze({
    ...record,
    get examples() {
      reads++;
      return record.examples;
    }
  });
  data.AtlasLocalCompletionData = { records: [watched, other] };
  run('local-completion.js');
  const provider = data.AtlasLocalCompletion;
  assert.equal(provider.forSlug('ratio-scale'), null);
  assert.equal(provider.find('wrong:' + record.id), null);
  assert.ok(provider.forSlug(other.id));
  assert.equal(reads, 0);
  const story = provider.forSlug(record.id);
  assert.ok(Object.isFrozen(story.choices[0].options));
  assert.equal(provider.find(story.id), story);
  const list = provider.all();
  assert.equal(list.shift(), story);
  assert.equal(provider.all().length, 2);
  assert.equal(reads, 1);
});

function fixture() {
  const calls = [];
  function provider(name, matching) {
    const record = Object.freeze({ provider: name });
    const read = (method, value) => {
      calls.push(name + ':' + method);
      return matching.includes(value) ? record : null;
    };
    return {
      record,
      all: () => [record],
      forSlug: value => read('story', value),
      linksFor: value => read('links', value),
      quantityFor: (value, key) =>
        read('quantity', value === 'shared' && key === 'value' ? value : null),
      find: value => read('find', value)
    };
  }
  const first = provider('first', ['shared']),
    second = provider('second', ['shared']),
    last = provider('last', ['late']);
  const context = vm.createContext({
    AtlasLifeStories: first,
    AtlasDiscoveryStories: second,
    AtlasFrontierStories: last
  });
  vm.runInContext(source, context);
  return { api: context.AtlasStoryLibrary, calls, first, second, last };
}

test('story and quantity routing stops after the first matching installed provider', () => {
  const { api, calls, first } = fixture();
  for (const [method, args, label] of [
    ['forSlug', ['shared'], 'story'],
    ['linksFor', ['shared'], 'links'],
    ['quantityFor', ['shared', 'value'], 'quantity'],
    ['find', ['shared'], 'find']
  ]) {
    calls.length = 0;
    assert.equal(api[method](...args), first.record);
    assert.deepEqual(
      calls,
      ['first:' + label],
      method + ' does not query irrelevant later families'
    );
  }
});

test('late matches, missing keys and full enumeration keep their existing semantics', () => {
  const { api, calls, first, second, last } = fixture();
  assert.equal(api.forSlug('late'), last.record);
  assert.deepEqual(calls, ['first:story', 'second:story', 'last:story']);
  calls.length = 0;
  for (const value of ['missing', '__proto__', 'constructor', 'toString']) {
    assert.equal(api.forSlug(value), null);
    assert.equal(api.linksFor(value), null);
    assert.equal(api.quantityFor(value, 'value'), null);
    assert.equal(api.find(value), null);
  }
  assert.equal(calls.length, 4 * 4 * 3);
  assert.deepEqual(Array.from(api.all()), [first.record, second.record, last.record]);
  assert.ok(Object.isFrozen(api));
});

const modelSource = fs.readFileSync(new URL('../src/model-registry.js', import.meta.url), 'utf8');
const modelMethods = [
  'defaults',
  'controls',
  'specs',
  'validateParams',
  'evaluate',
  'curveValue',
  'render'
];
function modelFixture() {
  const calls = [];
  function provider(name, slugs) {
    const matches = new Set(slugs);
    const model = {
      matches,
      has(slug) {
        calls.push({ provider: name, method: 'has', slug });
        return matches.has(slug);
      }
    };
    for (const method of modelMethods)
      model[method] = function (...args) {
        const result = { provider: name, method, receiver: this, args };
        calls.push(result);
        return result;
      };
    return model;
  }
  const legacy = provider('legacy', ['shared', 'original']),
    everyday = provider('everyday', ['everyday']),
    discovery = provider('discovery', ['shared', 'discovery']),
    frontier = provider('frontier', ['late']);
  const context = vm.createContext({
    AtlasLegacyModels: legacy,
    AtlasEveryday: everyday,
    AtlasDiscovery: discovery,
    AtlasFrontier: frontier
  });
  vm.runInContext(modelSource, context);
  return { api: context.AtlasModelRegistry, calls, legacy, everyday, discovery, frontier };
}

test('model routing caches the first successful owner across all provider methods', () => {
  const { api, calls, legacy } = modelFixture();
  assert.equal(api.has('shared'), true);
  assert.deepEqual(calls, [{ provider: 'legacy', method: 'has', slug: 'shared' }]);
  calls.length = 0;
  const parameters = { amount: 7 },
    options = { view: 'graph' };
  for (const method of modelMethods) {
    const result = api[method]('shared', parameters, options);
    assert.equal(result.provider, 'legacy', 'the earliest matching family keeps precedence');
    assert.equal(result.receiver, legacy, 'provider methods retain their receiver');
    assert.deepEqual(result.args, ['shared', parameters, options]);
    assert.equal(result.args[1], parameters, 'arguments are forwarded without substitution');
  }
  assert.equal(api.has('shared'), true);
  assert.deepEqual(
    calls.map(call => call.method),
    modelMethods,
    'has and method dispatch reuse the owner rather than repeating family scans'
  );
  assert.notEqual(
    api.defaults('shared'),
    api.defaults('shared'),
    'results themselves are not cached'
  );
  assert.ok(Object.isFrozen(api));
});

test('late model owners are cached per slug and unknown names are retried', () => {
  const { api, calls, discovery, frontier } = modelFixture();
  assert.equal(api.evaluate('late').receiver, frontier);
  assert.deepEqual(
    calls.filter(call => call.method === 'has').map(call => call.provider),
    ['legacy', 'everyday', 'discovery', 'frontier']
  );
  calls.length = 0;
  assert.equal(api.controls('late').receiver, frontier);
  assert.equal(api.has('late'), true);
  assert.deepEqual(
    calls.map(call => call.method),
    ['controls']
  );

  calls.length = 0;
  assert.equal(api.has('future'), false);
  assert.throws(() => api.evaluate('future'), /Unknown model: future/);
  assert.equal(calls.length, 8, 'both misses consult every installed family');
  discovery.matches.add('future');
  calls.length = 0;
  assert.equal(api.evaluate('future').receiver, discovery);
  assert.deepEqual(
    calls.filter(call => call.method === 'has').map(call => call.provider),
    ['legacy', 'everyday', 'discovery']
  );
  calls.length = 0;
  assert.equal(api.specs('future').receiver, discovery);
  assert.deepEqual(
    calls.map(call => call.method),
    ['specs']
  );
});

test('model cache has no inherited-key hits and retains direct classification semantics', () => {
  const { api, calls, discovery } = modelFixture();
  for (const slug of ['__proto__', 'constructor', 'prototype', 'toString', 'hasOwnProperty']) {
    assert.equal(api.has(slug), false);
    assert.throws(() => api.defaults(slug), new RegExp('Unknown model: ' + slug));
  }
  assert.equal(calls.length, 5 * 2 * 4);
  discovery.matches.add('__proto__');
  assert.equal(
    api.evaluate('__proto__').receiver,
    discovery,
    'even this former miss uses an actual owner'
  );

  assert.equal(api.has('shared'), true);
  assert.equal(api.isLegacy('shared'), true);
  assert.equal(api.isDiscovery('shared'), true, 'classification need not equal the winning owner');
  assert.equal(api.isLegacy('original'), true);
  assert.equal(api.isDiscovery('original'), false);
  assert.equal(api.has('everyday'), true);
  assert.equal(api.isDiscovery('everyday'), false, 'the existing everyday exclusion is preserved');
  assert.equal(api.isDiscovery('late'), true);
  assert.equal(api.isLegacy('late'), false);
  assert.equal(api.isLegacy('missing'), false);
  assert.equal(api.isDiscovery('missing'), false);
});
