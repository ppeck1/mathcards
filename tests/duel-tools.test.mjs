import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  Tools = require('../src/duel-tools.js'),
  Registry = require('../src/scene-tools.js'),
  Model = require('../src/sponge-duel.js'),
  Readable = require('../src/readable-values.js');
class Text {
  constructor(value) {
    this.nodeType = 3;
    this.nodeValue = String(value);
    this.parentNode = null;
  }
  get textContent() {
    return this.nodeValue;
  }
}
class Element {
  constructor(tag, doc) {
    this.tagName = tag.toUpperCase();
    this.ownerDocument = doc;
    this.nodeType = 1;
    this.childNodes = [];
    this.attrs = {};
    this.listeners = new Map();
    this.className = '';
    this.hidden = false;
    this.disabled = false;
    this.parentNode = null;
    this.classList = {
      add: name => {
        this.className += ' ' + name;
      }
    };
  }
  get firstChild() {
    return this.childNodes[0];
  }
  get textContent() {
    return this.childNodes.map(c => c.textContent).join('');
  }
  set textContent(value) {
    this.replaceChildren(new Text(value));
  }
  append(...children) {
    for (const child of children) {
      child.parentNode = this;
      this.childNodes.push(child);
    }
  }
  replaceChildren(...children) {
    for (const child of this.childNodes) child.parentNode = null;
    this.childNodes = [];
    this.append(...children);
  }
  remove() {
    if (!this.parentNode) return;
    this.parentNode.childNodes = this.parentNode.childNodes.filter(c => c !== this);
    this.parentNode = null;
  }
  setAttribute(key, value) {
    this.attrs[key] = String(value);
  }
  getAttribute(key) {
    return this.attrs[key] ?? null;
  }
  addEventListener(event, handler) {
    const handlers = this.listeners.get(event) || [];
    handlers.push(handler);
    this.listeners.set(event, handlers);
  }
  removeEventListener(event, handler) {
    this.listeners.set(
      event,
      (this.listeners.get(event) || []).filter(h => h !== handler)
    );
  }
  dispatch(event) {
    for (const handler of this.listeners.get(event) || []) handler({ target: this });
  }
}
const document = {
  createElement(tag) {
    return new Element(tag, this);
  }
};
const find = (node, key, value = '') => {
  if (node.attrs?.[key] === value) return node;
  for (const child of node.childNodes || []) {
    const found = find(child, key, value);
    if (found) return found;
  }
  return null;
};
const countListeners = node =>
  [...(node.listeners?.values() || [])].reduce((n, a) => n + a.length, 0) +
  (node.childNodes || []).reduce((n, c) => n + countListeners(c), 0);
function fixture(initial = Model.defaults('sponge-duel')) {
  let now = 0,
    p = { ...initial },
    viewChanges = 0;
  const host = document.createElement('section'),
    changes = [],
    replays = [];
  const readable = { ...Readable, createPacer: () => Readable.createPacer({ now: () => now }) };
  const tools = Registry.mount(host, {
    slug: 'sponge-duel',
    readable,
    onParameters: next => {
      changes.push({ ...next });
      p = { ...next };
      return { valid: true };
    },
    onReplay: request => replays.push({ ...request }),
    onViewChange: () => {
      viewChanges++;
    }
  });
  tools.update(p, { settled: true });
  return {
    host,
    tools,
    changes,
    replays,
    parameters: () => ({ ...p }),
    viewChanges: () => viewChanges,
    button: key => find(host, 'data-duel-action', key),
    update(next, settings = { settled: true }) {
      p = { ...next };
      tools.update(p, settings);
    },
    advance(ms) {
      now += ms;
    }
  };
}

test('domain tools load offline without a document, random source, timer or global round store', () => {
  const trap = () => {
    throw new Error('Domain tools must not create clocks or random outcomes.');
  };
  const isolated = vm.createContext({
    AtlasSpongeDuel: Model,
    Math: Object.assign(Object.create(Math), { random: trap }),
    requestAnimationFrame: trap,
    setTimeout: trap,
    setInterval: trap
  });
  for (const file of ['duel-tools.js', 'scene-tools.js'])
    vm.runInContext(fs.readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'), isolated);
  assert.equal(isolated.document, undefined);
  assert.equal(isolated.AtlasSceneTools.supported('sponge-duel'), true);
  assert.equal(isolated.AtlasSceneTools.supported('game-theory'), false);
  assert.equal(Object.hasOwn(isolated, 'localStorage'), false);
  for (const slug of ['constructor', '__proto__', 'unknown', null, {}]) {
    assert.equal(Registry.supported(slug), false);
    assert.equal(Registry.mount({ hidden: false }, { slug }), null);
    assert.equal(Registry.validateState(slug, null).valid, true);
    assert.equal(Registry.validateState(slug, { kind: 'duel-tools' }).valid, false);
  }
});

test('Step and Throw commit the pure model result, alternate roles and lock a recorded round', () => {
  const f = fixture();
  assert.match(f.host.textContent, /Play both sides; Best move asks the model/);
  assert.match(f.host.textContent, /Player A chooses/);
  const next = Model.action(f.parameters(), 'step');
  f.button('step').dispatch('click');
  assert.deepEqual(f.changes.at(-1), next);
  assert.match(f.host.textContent, /Player B chooses/);
  assert.equal(f.parameters().cursor, 1);
  const recorded = Model.action(f.parameters(), 'throw');
  f.button('throw').dispatch('click');
  assert.deepEqual(f.changes.at(-1), recorded);
  assert.equal(f.parameters().shot, 'd11');
  assert.ok(Model.evaluate('sponge-duel', recorded).terminal);
  for (const action of ['step', 'throw', 'best']) {
    assert.equal(f.button(action).disabled, true);
    const before = f.changes.length;
    f.button(action).dispatch('click');
    assert.equal(f.changes.length, before);
  }
  const outcome = find(f.host, 'data-duel-outcome');
  assert.equal(outcome.textContent, Model.evaluate('sponge-duel', recorded).outcomeText);
  f.update({ ...recorded, cursor: 0 });
  assert.equal(
    f.button('throw').disabled,
    true,
    'Seeking backward cannot erase a committed throw.'
  );
  assert.doesNotMatch(outcome.textContent, /wins this seeded trial|retains a sponge/);
  f.tools.destroy();
});

test('Best move asks the model, contact forces Throw, and restarting keeps the explicit seed', () => {
  const f = fixture();
  const expected = Model.action(f.parameters(), 'best');
  f.button('best').dispatch('click');
  assert.deepEqual(f.changes.at(-1), expected);
  const contact = { ...Model.defaults('sponge-duel'), start: 0, cursor: 0 };
  f.update(contact);
  assert.equal(f.button('step').disabled, true);
  assert.equal(f.button('throw').disabled, false);
  assert.match(find(f.host, 'data-duel-why').textContent, /contact.*require.*throw/i);
  const seed = f.parameters().seed;
  f.button('throw').dispatch('click');
  f.button('restart').dispatch('click');
  assert.equal(f.parameters().seed, seed);
  assert.equal(f.parameters().cursor, 0);
  assert.equal(f.parameters().shot, 'none');
  assert.equal(Model.evaluate('sponge-duel', f.parameters()).terminal, false);
  f.button('new-trial').dispatch('click');
  assert.notEqual(f.parameters().seed, seed);
  assert.equal(f.parameters().shot, 'none');
  f.tools.destroy();
});

test('Replay requests only the recorded host interval and never resamples or writes parameters', () => {
  let p = Model.defaults('sponge-duel');
  p = Model.action(p, 'step');
  p = Model.action(p, 'step');
  p = Model.action(p, 'throw');
  const f = fixture(p),
    result = Model.evaluate('sponge-duel', p),
    outcome = result.outcomeText,
    draw = result.draw;
  f.button('replay').dispatch('click');
  assert.deepEqual(f.replays, [{ key: 'cursor', from: 0, to: result.recordedEnd, mode: 'once' }]);
  assert.deepEqual(f.changes, []);
  for (let cursor = 0; cursor <= result.recordedEnd; cursor++) {
    f.update({ ...p, cursor });
    assert.equal(f.parameters().seed, p.seed);
    assert.equal(f.parameters().shot, p.shot);
    const r = Model.evaluate('sponge-duel', f.parameters());
    assert.equal(find(f.host, 'data-duel-log-index', '0')?.textContent, r.roundLog[0]?.text);
    if (cursor < result.recordedEnd) assert.equal(r.draw, null);
  }
  assert.equal(Model.evaluate('sponge-duel', f.parameters()).draw, draw);
  assert.equal(find(f.host, 'data-duel-outcome').textContent, outcome);
  assert.deepEqual(f.changes, []);
  f.tools.destroy();
});

test('presentation toggles restore quietly and cannot contain round inputs, accessors or unknown fields', () => {
  const f = fixture(),
    before = f.parameters(),
    state = { kind: 'duel-tools', version: 1, showOdds: false, showLog: false };
  f.button('show-odds').dispatch('click');
  f.button('show-log').dispatch('click');
  assert.deepEqual(f.tools.getState(), state);
  assert.deepEqual(f.tools.viewOptions(), { duel: { showOdds: false, showLog: false } });
  assert.equal(f.button('show-odds').textContent, 'Show odds in arena');
  assert.deepEqual(f.parameters(), before);
  assert.deepEqual(f.changes, []);
  assert.equal(f.viewChanges(), 2);
  const changes = f.viewChanges();
  assert.equal(f.tools.restoreState({ ...state, showOdds: true }).valid, true);
  assert.equal(f.viewChanges(), changes);
  assert.deepEqual(f.parameters(), before);
  assert.deepEqual(f.changes, []);
  for (const value of [
    { ...state, seed: 7 },
    { ...state, shot: 'd4' },
    { ...state, version: 2 },
    { ...state, showLog: 1 },
    [],
    undefined
  ])
    assert.equal(Tools.validateState('sponge-duel', value).valid, false);
  let reads = 0;
  const accessor = Object.defineProperty({ ...state }, 'showOdds', {
    enumerable: true,
    get() {
      reads++;
      return false;
    }
  });
  assert.equal(Tools.validateState('sponge-duel', accessor).valid, false);
  assert.equal(reads, 0);
  const hidden = Object.defineProperty({ ...state }, 'hidden', { value: 1 });
  assert.equal(Tools.validateState('sponge-duel', hidden).valid, false);
  assert.equal(f.tools.restoreState(null).valid, true);
  assert.deepEqual(f.tools.getState(), {
    kind: 'duel-tools',
    version: 1,
    showOdds: true,
    showLog: true
  });
  f.tools.destroy();
});

test('turn log and status retain text nodes and independent slots clean up every action listener', () => {
  const a = fixture(),
    b = fixture(),
    status = find(a.host, 'role', 'status'),
    node = status.firstChild;
  assert.ok(countListeners(a.host) > 0);
  a.tools.update(a.parameters(), { settled: true });
  assert.equal(status.firstChild, node);
  a.button('step').dispatch('click');
  const row = find(a.host, 'data-duel-log-index', '0'),
    text = row.firstChild;
  a.tools.update(a.parameters(), { settled: true });
  assert.equal(row.firstChild, text);
  assert.equal(b.parameters().cursor, 0);
  assert.equal(b.changes.length, 0);
  const stale = a.button('throw');
  a.tools.destroy();
  assert.equal(a.host.hidden, true);
  assert.equal(countListeners(a.host), 0);
  const count = a.changes.length;
  stale.dispatch('click');
  assert.equal(a.changes.length, count);
  a.tools.update(Model.defaults('sponge-duel'));
  assert.equal(a.host.childNodes.length, 0);
  assert.equal(a.tools.restoreState(null).valid, false);
  b.button('step').dispatch('click');
  assert.equal(b.parameters().cursor, 1);
  b.tools.destroy();
});

test('invalid external settings disable actions rather than reusing a stale valid round', () => {
  const f = fixture();
  f.tools.update({ ...f.parameters(), seed: 0 }, { settled: true });
  for (const action of ['step', 'throw', 'best', 'restart', 'new-trial', 'replay'])
    assert.equal(f.button(action).disabled, true);
  const n = f.changes.length;
  f.button('throw').dispatch('click');
  assert.equal(f.changes.length, n);
  assert.match(f.host.textContent, /Choose valid duel settings/);
  f.tools.destroy();
  const card = JSON.parse(
    fs.readFileSync(new URL('../content/cards/game-theory.json', import.meta.url), 'utf8')
  );
  assert.equal(card.interactive.mode, 'guided');
  assert.equal(
    Registry.supported(card.slug),
    false,
    'The frozen game-theory guide is not replaced by the sandbox.'
  );
});

test('the shared module adapter prefers explicit domain tools, keeps inspector fallback and passes replay metadata', () => {
  const definitions = new Map(),
    calls = [],
    domainResult = {},
    legacyResult = {};
  const registry = {
    register: d => {
      definitions.set(d.id, d);
      return d;
    },
    get: id => definitions.get(id),
    has: id => definitions.has(id),
    list: () => [...definitions.values()],
    unregister: id => definitions.delete(id)
  };
  const original = require('../src/model-registry.js'),
    continuation = require('../src/continuation-metadata.js'),
    replay = { key: 'cursor', from: 0, to: 13, mode: 'once' };
  const context = vm.createContext({
    AtlasModuleRegistry: { createRegistry: () => registry },
    AtlasModels: require('../src/models.js'),
    AtlasModelRegistry: {
      ...original,
      controls: id => (id === 'sponge-duel' ? Model.controls(id) : original.controls(id)),
      specs: id => (id === 'sponge-duel' ? { ...Model.specs(id), replay } : original.specs(id))
    },
    AtlasVisuals: require('../src/visuals.js'),
    AtlasSpatial: require('../src/spatial.js'),
    AtlasExperiments: require('../src/experiments.js'),
    AtlasStoryLibrary: require('../src/story-library.js'),
    AtlasSceneInspector: {
      supported: id => ['sponge-duel', 'chaos-theory', 'fractal-geometry'].includes(id),
      mount: (host, options) => {
        calls.push(['legacy-mount', options.slug, host]);
        return legacyResult;
      },
      validateState: (id, state) => {
        calls.push(['legacy-validate', id, state]);
        return { valid: true, state };
      }
    },
    AtlasSceneTools: {
      supported: id => id === 'sponge-duel',
      mount: (host, options) => {
        calls.push(['domain-mount', options.slug, host]);
        return domainResult;
      },
      validateState: (id, state) => {
        calls.push(['domain-validate', id, state]);
        return { valid: true, state };
      }
    },
    AtlasSymbolBindings: require('../src/symbol-bindings.js'),
    AtlasModuleGraphs: require('../src/module-graphs.js'),
    AtlasModulePorts: require('../src/module-ports.js'),
    AtlasContinuationMetadata: {
      ...continuation,
      ids: [...continuation.ids.filter(id => id !== 'sponge-duel'), 'sponge-duel']
    }
  });
  vm.runInContext(
    fs.readFileSync(new URL('../src/playground-modules.js', import.meta.url), 'utf8'),
    context
  );
  const duel = context.AtlasModules.get('sponge-duel'),
    chaos = context.AtlasModules.get('chaos-theory'),
    host = {};
  assert.equal(duel.inspector(host, {}), domainResult);
  assert.equal(chaos.inspector(host, {}), legacyResult);
  const state = { kind: 'duel-tools', version: 1, showOdds: true, showLog: true };
  assert.equal(duel.validateInspectorState(state).state, state);
  assert.equal(chaos.validateInspectorState(null).valid, true);
  assert.deepEqual(JSON.parse(JSON.stringify(duel.replay)), replay);
  assert.deepEqual(JSON.parse(JSON.stringify(chaos.replay)), {
    key: 'generation',
    from: 0,
    to: 36,
    mode: 'once'
  });
  assert.deepEqual(
    calls.map(c => c.slice(0, 2)),
    [
      ['domain-mount', 'sponge-duel'],
      ['legacy-mount', 'chaos-theory'],
      ['domain-validate', 'sponge-duel'],
      ['legacy-validate', 'chaos-theory']
    ]
  );
  assert.equal(context.AtlasModules.list().filter(m => m.id === 'sponge-duel').length, 1);
});
