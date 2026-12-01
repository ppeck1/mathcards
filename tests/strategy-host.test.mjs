import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  Host = require('../src/playground.js'),
  Registry = require('../src/module-registry.js'),
  Model = require('../src/strategic-games.js'),
  Motion = require('../src/motion.js'),
  Input = require('../src/scene-input.js'),
  Readable = require('../src/readable-values.js');

// The real host, registry, models, follower and shared replay run against the
// established lightweight DOM harness. Markup is source text, not browser layout.
function text(value) {
  return {
    nodeType: 3,
    nodeName: '#text',
    nodeValue: String(value),
    get textContent() {
      return this.nodeValue;
    },
    cloneNode() {
      return text(this.nodeValue);
    }
  };
}
class Element {
  constructor(name = 'div', doc = null) {
    this.nodeType = 1;
    this.nodeName = this.tagName = name.toUpperCase();
    this.ownerDocument = doc;
    this.childNodes = [];
    this.attrs = {};
    this.dataset = {};
    this.style = {};
    this.listeners = new Map();
    this.selectors = new Map();
    this.matches = new Map();
    this.classList = { add() {}, remove() {} };
    this.isConnected = true;
    this.parentNode = null;
  }
  get attributes() {
    return Object.entries(this.attrs).map(([name, value]) => ({ name, value }));
  }
  get firstChild() {
    return this.childNodes[0];
  }
  get textContent() {
    return this.childNodes.map(c => c.textContent).join('');
  }
  set textContent(value) {
    this.replaceChildren(text(value));
  }
  get innerHTML() {
    return this.textContent;
  }
  set innerHTML(value) {
    this.textContent = value;
  }
  hasAttribute(key) {
    return Object.hasOwn(this.attrs, key);
  }
  getAttribute(key) {
    return this.attrs[key] ?? null;
  }
  setAttribute(key, value) {
    this.attrs[key] = String(value);
  }
  removeAttribute(key) {
    delete this.attrs[key];
  }
  hasChildNodes() {
    return this.childNodes.length > 0;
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
    if (this.parentNode)
      this.parentNode.childNodes = this.parentNode.childNodes.filter(c => c !== this);
    this.parentNode = null;
  }
  cloneNode() {
    const n = new Element(this.nodeName, this.ownerDocument);
    n.attrs = { ...this.attrs };
    n.append(...this.childNodes.map(c => c.cloneNode(true)));
    return n;
  }
  contains() {
    return false;
  }
  after() {}
  querySelector(selector) {
    return this.selectors.get(selector) || null;
  }
  querySelectorAll(selector) {
    return this.matches.get(selector) || [];
  }
  addEventListener(event, handler) {
    const set = this.listeners.get(event) || new Set();
    set.add(handler);
    this.listeners.set(event, set);
  }
  removeEventListener(event, handler) {
    this.listeners.get(event)?.delete(handler);
  }
  dispatch(event) {
    for (const handler of this.listeners.get(event) || []) handler({ target: this });
  }
  focus() {}
  scrollIntoView() {}
}
const find = (root, key, value = '') => {
  if (root.attrs?.[key] === value) return root;
  for (const child of root.childNodes || []) {
    const match = find(child, key, value);
    if (match) return match;
  }
  return null;
};
function harness(parameters, { slug = 'repeated-games', reduced = false } = {}) {
  const registry = Registry.createRegistry(),
    paints = [],
    captured = [],
    frames = new Map(),
    media = [];
  let now = 1000,
    sequence = 0;
  const document = new Element();
  document.activeElement = null;
  document.createElement = name => new Element(name, document);
  for (const id of Model.ids) {
    const spec = Model.specs(id);
    registry.register({
      id,
      version: '1',
      title: spec.title,
      defaults: () => Model.defaults(id),
      validateParams: p => Model.validateParams(id, p),
      evaluate: p => Model.evaluate(id, p),
      controls: Model.controls(id).map(c => ({ ...c, type: c.type || 'number' })),
      sweeps: spec.sweeps,
      primarySweep: spec.axis,
      views: ['geometry', 'graph'].map(view => ({
        id: view,
        label: view,
        render: (p, o) => {
          paints.push({ slug: id, view, parameters: { ...p }, result: Model.evaluate(id, p) });
          return Model.render(id, p, { ...o, view });
        }
      })),
      defaultView: 'geometry',
      readout: spec.readout,
      canInterpolate: spec.canInterpolate,
      replay: spec.replay,
      // A contract probe captures the existing host replay callback. It is not
      // a production game controller and creates no second clock or state.
      inspector: (_host, options) => {
        captured.push({ slug: id, options });
        return {
          viewOptions: () => ({}),
          update() {},
          settle() {},
          getState: () => null,
          destroy() {}
        };
      }
    });
  }
  function panel(slot) {
    const root = new Element(),
      surface = new Element(),
      numeric = new Element(),
      details = new Element('details');
    root.dataset.slot = slot;
    numeric.parentElement = details;
    root.selectors.set('.lab-surface', surface);
    root.selectors.set('.output', numeric);
    root.selectors.set('[data-reset]', new Element('button'));
    root.selectors.set('[data-capture]', new Element('button'));
    for (const selector of [
      '.visual-stage',
      '.visual-toolbar',
      '.view-switch',
      '.motion-toggle',
      '.pin-toggle',
      '.timeline',
      '.timeline input',
      '.timeline-label',
      '.timeline-value',
      '.story-content',
      '.journey-status',
      '.sweep-label',
      '.speed-label',
      '.sweep-select',
      '.speed-select',
      '.camera-control',
      '.camera-control input',
      '.focus-toggle',
      '.experiment-deck',
      '.scale-chip',
      '.interaction-hint',
      '.live-readout',
      '.lab-insight',
      '.lab-status',
      '.model-data',
      '.model-data-content',
      '.model-data-status'
    ])
      surface.selectors.set(selector, new Element());
    const views = ['geometry', 'graph'].map(id => {
      const b = new Element('button');
      b.dataset.view = id;
      return b;
    });
    surface.matches.set('[data-view]', views);
    return { root, surface, views };
  }
  const globals = {
    AtlasModules: registry,
    AtlasMotion: Motion,
    AtlasSceneInput: Input,
    AtlasReadableValues: Readable,
    document,
    performance: { now: () => now },
    matchMedia(query) {
      const result = new Element();
      result.matches = reduced && query.includes('prefers-reduced-motion');
      media.push(result);
      return result;
    },
    requestAnimationFrame(callback) {
      const id = ++sequence;
      frames.set(id, callback);
      return id;
    },
    cancelAnimationFrame(id) {
      frames.delete(id);
    }
  };
  const previous = Object.fromEntries(
    Object.keys(globals).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)])
  );
  for (const [key, value] of Object.entries(globals))
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
  const p = { ...parameters },
    primary = panel('strategy-primary');
  return {
    ...primary,
    parameters: p,
    panel,
    captured,
    paints,
    frames,
    media,
    document,
    advance(dt = 100) {
      const pending = frames.entries().next().value;
      if (!pending) return false;
      frames.delete(pending[0]);
      now += dt;
      pending[1](now);
      return true;
    },
    restore() {
      for (const [key, value] of Object.entries(previous))
        if (value) Object.defineProperty(globalThis, key, value);
        else delete globalThis[key];
    }
  };
}

test('the real host replays an integer observed prefix while its pin and another module stay independent', () => {
  const input = Model.defaults('repeated-games'),
    h = harness(input),
    sibling = h.panel('strategy-sibling');
  const otherInput = Model.defaults('mixed-strategies'),
    full = Model.evaluate('repeated-games', input);
  let host, other;
  try {
    host = Host.mount(h.root, { slug: 'repeated-games', parameters: h.parameters });
    other = Host.mount(sibling.root, { slug: 'mixed-strategies', parameters: { ...otherInput } });
    h.surface.querySelector('.pin-toggle').onclick();
    const baseline = JSON.stringify(host.getBaseline());
    const replay = h.captured.find(c => c.slug === 'repeated-games').options.onReplay;
    assert.equal(replay({ key: 'rounds', from: 1, to: input.rounds, mode: 'once' }), true);
    assert.equal(host.getParameters().rounds, 1);
    assert.equal(h.frames.size, 1);
    const revealed = new Set();
    let count = 0;
    while (h.frames.size && count++ < 120) {
      h.advance();
      const p = host.getParameters(),
        r = Model.evaluate('repeated-games', p);
      assert.ok(Number.isInteger(p.rounds));
      assert.ok(p.rounds >= 1 && p.rounds <= input.rounds);
      assert.equal(r.history.length, p.rounds);
      assert.deepEqual(r.history, full.history.slice(0, p.rounds));
      assert.equal(r.output, r.history.at(-1).totalA);
      revealed.add(p.rounds);
    }
    assert.ok(count < 120);
    assert.equal(host.getParameters().rounds, input.rounds);
    assert.equal(h.root.dataset.motion, 'paused');
    assert.equal(h.frames.size, 0);
    assert.ok(revealed.has(1) && revealed.has(4) && revealed.has(8));
    assert.equal(JSON.stringify(host.getBaseline()), baseline);
    assert.deepEqual(other.getParameters(), otherInput);
    assert.equal(sibling.root.dataset.motion, 'paused');
    const before = host.getParameters();
    assert.equal(replay({ key: 'discount', from: 0, to: 0.9, mode: 'once' }), false);
    assert.equal(replay({ key: 'rounds', from: 1, to: 7.5, mode: 'once' }), false);
    assert.deepEqual(host.getParameters(), before);
    assert.equal(h.frames.size, 0);
  } finally {
    host?.destroy();
    other?.destroy();
    h.restore();
  }
});

test('repeated playback pauses, resumes and destroys its single clock without changing response rules', () => {
  const input = Model.defaults('repeated-games'),
    h = harness(input);
  let host;
  try {
    host = Host.mount(h.root, { slug: 'repeated-games', parameters: h.parameters });
    h.captured[0].options.onReplay({ key: 'rounds', from: 1, to: 8, mode: 'once' });
    for (let i = 0; i < 20; i++) h.advance();
    host.pause();
    const paused = host.getParameters();
    assert.equal(h.frames.size, 0);
    h.surface.querySelector('.motion-toggle').onclick();
    assert.equal(h.frames.size, 1);
    h.advance();
    assert.ok(host.getParameters().rounds >= paused.rounds);
    assert.equal(host.getParameters().strategyA, input.strategyA);
    assert.equal(host.getParameters().strategyB, input.strategyB);
    assert.equal(host.getParameters().mistakeAt, input.mistakeAt);
    assert.equal(host.applyParameters({ rounds: 1 }, { immediate: true }).valid, true);
    assert.equal(h.frames.size, 0);
    assert.equal(h.root.dataset.motion, 'paused');
    h.captured[0].options.onReplay({ key: 'rounds', from: 1, to: 8, mode: 'once' });
    assert.equal(h.frames.size, 1);
    host.destroy();
    assert.equal(h.frames.size, 0);
    assert.equal(host.applyParameters({ rounds: 2 }).valid, false);
    assert.ok([...h.document.listeners.values()].every(set => set.size === 0));
    assert.ok(h.media.every(m => [...m.listeners.values()].every(set => set.size === 0)));
    host = null;
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('reduced motion settles a repeated prefix immediately and view restoration remains quiet', () => {
  const input = Model.defaults('repeated-games'),
    h = harness(input, { reduced: true });
  let host;
  try {
    host = Host.mount(h.root, { slug: 'repeated-games', parameters: h.parameters });
    h.surface.querySelector('.pin-toggle').onclick();
    const saved = host.getViewState();
    assert.equal(
      h.captured[0].options.onReplay({ key: 'rounds', from: 1, to: 12, mode: 'once' }),
      true
    );
    assert.equal(host.getParameters().rounds, 12);
    assert.equal(h.frames.size, 0);
    assert.equal(Model.evaluate('repeated-games', host.getParameters()).history.length, 12);
    assert.equal(host.applyParameters({ discount: 0.2 }).valid, true);
    assert.equal(h.frames.size, 0);
    const before = host.getParameters();
    assert.equal(host.restoreViewState(saved).valid, true);
    assert.deepEqual(host.getParameters(), before);
    assert.deepEqual(host.getViewState(), saved);
    assert.equal(h.frames.size, 0);
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('the real continuous follower keeps mixed cell areas and expected points consistent at every displayed frame', () => {
  const input = Model.defaults('mixed-strategies'),
    h = harness(input, { slug: 'mixed-strategies' });
  let host;
  try {
    host = Host.mount(h.root, { slug: 'mixed-strategies', parameters: h.parameters });
    h.surface.querySelector('.pin-toggle').onclick();
    const baseline = JSON.stringify(host.getBaseline()),
      start = h.paints.length;
    assert.equal(host.applyParameters({ p: 0.15, q: 0.85, left: 3 }).valid, true);
    assert.equal(h.frames.size, 1);
    assert.deepEqual(host.getParameters(), { ...input, p: 0.15, q: 0.85, left: 3 });
    let count = 0;
    while (h.frames.size && count++ < 30) h.advance(16);
    assert.equal(h.frames.size, 0);
    const frames = h.paints.slice(start).filter(f => f.slug === 'mixed-strategies');
    assert.ok(frames.length > 3);
    assert.ok(frames.some(f => f.parameters.p > 0.15 && f.parameters.p < input.p));
    for (const frame of frames) {
      const p = frame.parameters,
        r = frame.result;
      assert.equal(r.valid, true);
      assert.ok([r.output, r.wLL, r.wLR, r.wRL, r.wRR].every(Number.isFinite));
      assert.ok(Math.abs(r.wLL + r.wLR + r.wRL + r.wRR - 1) < 1e-12);
      assert.equal(r.output, p.p * (1 - p.q) * p.left + (1 - p.p) * p.q * p.right);
    }
    assert.deepEqual(frames.at(-1).parameters, host.getParameters());
    assert.equal(JSON.stringify(host.getBaseline()), baseline);
    const before = host.getParameters();
    assert.equal(host.applyParameters({ p: 1.1 }).valid, false);
    assert.deepEqual(host.getParameters(), before);
    host.applyParameters({ p: 0.9, q: 0.1 });
    assert.equal(h.frames.size, 1);
    host.pause();
    assert.equal(h.frames.size, 0);
    assert.deepEqual(h.paints.at(-1).parameters, host.getParameters());
    host.destroy();
    host = null;
    assert.equal(h.frames.size, 0);
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('companion guides reach nondefault mixtures and an integer boundary without changing their authored story', () => {
  const Stories = require('../src/story-library.js'),
    Life = require('../src/life-story.js');
  for (const [slug, change] of [
    ['mixed-strategies', { p: 0.19, q: 0.8, left: 3 }],
    ['repeated-games', { rounds: 1, discount: 0.4, mistakeAt: 24 }]
  ]) {
    const authored = Stories.forSlug(slug),
      before = JSON.stringify(authored),
      chosen = { ...Model.defaults(slug), ...change };
    assert.ok(authored, slug + ' is installed in the shared story provider');
    const snapshot = Stories.forParameters(slug, chosen),
      key = authored.timeline.key;
    assert.notEqual(snapshot, authored);
    assert.notEqual(snapshot.timeline, authored.timeline);
    assert.deepEqual(snapshot.parameters, chosen);
    assert.equal(snapshot.timeline.to, chosen[key]);
    for (const fraction of [0, 0.13, 0.5, 0.81, 1]) {
      const p = Life.parametersAt(snapshot, fraction);
      assert.equal(Model.evaluate(slug, p).valid, true);
      if (slug === 'repeated-games') assert.ok(Number.isInteger(p.rounds));
      for (const field of Object.keys(chosen))
        if (field !== key) assert.equal(p[field], chosen[field]);
    }
    assert.deepEqual(Life.parametersAt(snapshot, 1), chosen);
    assert.equal(JSON.stringify(authored), before);
  }
});
