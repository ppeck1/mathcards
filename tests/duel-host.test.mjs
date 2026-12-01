import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url),
  Host = require('../src/playground.js'),
  Registry = require('../src/module-registry.js'),
  Model = require('../src/sponge-duel.js'),
  Tools = require('../src/duel-tools.js'),
  Motion = require('../src/motion.js'),
  Input = require('../src/scene-input.js'),
  Readable = require('../src/readable-values.js');

// Adapt the existing playground-static DOM harness: the real host, model,
// domain tools, followers and action callbacks run; HTML parsing and layout do
// not. Rendering remains a source string, so this does not qualify a browser.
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
function harness(parameters, { reduced = false } = {}) {
  const registry = Registry.createRegistry(),
    spec = Model.specs('sponge-duel'),
    captured = [],
    frames = new Map(),
    media = [];
  let now = 1000,
    sequence = 0;
  const document = new Element();
  document.activeElement = null;
  document.createElement = name => new Element(name, document);
  registry.register({
    id: 'sponge-duel',
    version: '1',
    title: spec.title,
    defaults: () => Model.defaults('sponge-duel'),
    validateParams: p => Model.validateParams('sponge-duel', p),
    evaluate: p => Model.evaluate('sponge-duel', p),
    controls: Model.controls('sponge-duel').map(c => ({ ...c, type: c.type || 'number' })),
    sweeps: spec.sweeps,
    primarySweep: spec.axis,
    views: ['geometry', 'graph'].map(id => ({
      id,
      label: id,
      render: (p, o) => Model.render('sponge-duel', p, { ...o, view: id })
    })),
    defaultView: 'geometry',
    readout: spec.readout,
    canInterpolate: spec.canInterpolate,
    replay: spec.replay,
    validateInspectorState: s => Tools.validateState('sponge-duel', s),
    inspector: (host, options) => {
      const tools = Tools.mount(host, { ...options, slug: 'sponge-duel' });
      captured.push({ host, options, tools });
      return tools;
    }
  });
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
    primary = panel('duel-primary');
  return {
    ...primary,
    parameters: p,
    panel,
    captured,
    frames,
    media,
    document,
    advance() {
      const pending = frames.entries().next().value;
      if (!pending) return false;
      frames.delete(pending[0]);
      now += 100;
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

test('the real host replays only the committed duel interval, preserves trial inputs and leaves a sibling alone', () => {
  let p = Model.defaults('sponge-duel');
  p = Model.action(p, 'step');
  p = Model.action(p, 'step');
  p = Model.action(p, 'throw');
  const original = { ...p },
    last = Model.evaluate('sponge-duel', p),
    h = harness(p),
    sibling = h.panel('duel-sibling'),
    siblingParameters = Model.defaults('sponge-duel');
  let host, other;
  try {
    host = Host.mount(h.root, { slug: 'sponge-duel', parameters: h.parameters });
    other = Host.mount(sibling.root, { slug: 'sponge-duel', parameters: siblingParameters });
    h.surface.querySelector('.pin-toggle').onclick();
    const baseline = host.getBaseline();
    const tools = h.captured[0],
      button = find(tools.host, 'data-duel-action', 'replay');
    assert.equal(button.disabled, false);
    button.dispatch('click');
    assert.equal(host.getParameters().cursor, 0);
    assert.equal(h.root.dataset.motion, 'playing');
    assert.equal(h.frames.size, 1, 'Only the shared replay clock is queued.');
    let count = 0;
    const revealed = [];
    while (h.frames.size && count++ < 120) {
      assert.equal(h.advance(), true);
      const q = host.getParameters(),
        r = Model.evaluate('sponge-duel', q);
      assert.equal(r.valid, true);
      assert.ok(Number.isInteger(q.cursor));
      assert.ok(q.cursor >= 0 && q.cursor <= last.recordedEnd);
      assert.equal(q.seed, original.seed);
      assert.equal(q.shot, original.shot);
      revealed.push(q.cursor);
      if (q.cursor < last.recordedEnd) {
        assert.equal(r.draw, null);
        assert.equal(r.winner, null);
      }
    }
    assert.ok(count < 120);
    assert.equal(h.frames.size, 0);
    assert.equal(host.getParameters().cursor, last.recordedEnd);
    assert.equal(h.root.dataset.motion, 'paused');
    assert.ok(revealed.includes(1) && revealed.includes(2));
    const replayed = Model.evaluate('sponge-duel', host.getParameters());
    assert.equal(replayed.draw, last.draw);
    assert.equal(replayed.winner, last.winner);
    assert.deepEqual(host.getBaseline(), baseline);
    assert.deepEqual(other.getParameters(), siblingParameters);
    assert.equal(sibling.root.dataset.motion, 'paused');
    const before = host.getParameters(),
      frames = h.frames.size;
    assert.equal(tools.options.onReplay({ key: 'seed', from: 1, to: 2, mode: 'once' }), false);
    assert.deepEqual(host.getParameters(), before);
    assert.equal(h.frames.size, frames);
  } finally {
    host?.destroy();
    other?.destroy();
    h.restore();
  }
});

test('replay pause/resume and a real Restart action cancel the host clock without creating a second round state', () => {
  let p = Model.defaults('sponge-duel');
  for (let i = 0; i < 4; i++) p = Model.action(p, 'step');
  p = Model.action(p, 'throw');
  const h = harness(p);
  let host;
  try {
    host = Host.mount(h.root, { slug: 'sponge-duel', parameters: h.parameters });
    const tool = h.captured[0],
      play = h.surface.querySelector('.motion-toggle');
    find(tool.host, 'data-duel-action', 'replay').dispatch('click');
    for (let i = 0; i < 25; i++) h.advance();
    host.pause();
    const paused = host.getParameters();
    assert.equal(h.frames.size, 0);
    assert.equal(h.root.dataset.motion, 'paused');
    play.onclick();
    assert.equal(h.frames.size, 1);
    assert.equal(h.root.dataset.motion, 'playing');
    h.advance();
    assert.ok(host.getParameters().cursor >= paused.cursor);
    find(tool.host, 'data-duel-action', 'restart').dispatch('click');
    assert.equal(h.frames.size, 0);
    assert.equal(h.root.dataset.motion, 'paused');
    assert.equal(host.getParameters().shot, 'none');
    assert.equal(host.getParameters().cursor, 0);
    assert.equal(host.getParameters().seed, p.seed);
    assert.deepEqual(tool.tools.getState(), host.getViewState().inspector);
    const stale = find(tool.host, 'data-duel-action', 'replay');
    host.destroy();
    host = null;
    stale.dispatch('click');
    assert.equal(h.frames.size, 0);
    assert.ok([...h.document.listeners.values()].every(set => set.size === 0));
    assert.ok(h.media.every(m => [...m.listeners.values()].every(set => set.size === 0)));
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('reduced-motion replay reveals its recorded endpoint immediately and presentation restore stays quiet', () => {
  const p = Model.action(Model.defaults('sponge-duel'), 'throw'),
    h = harness(p, { reduced: true });
  let host;
  try {
    host = Host.mount(h.root, { slug: 'sponge-duel', parameters: h.parameters });
    const tool = h.captured[0];
    find(tool.host, 'data-duel-action', 'show-odds').dispatch('click');
    const saved = host.getViewState();
    assert.equal(saved.inspector.showOdds, false);
    find(tool.host, 'data-duel-action', 'replay').dispatch('click');
    assert.equal(h.frames.size, 0);
    assert.equal(host.getParameters().cursor, Model.evaluate('sponge-duel', p).recordedEnd);
    assert.equal(
      Model.evaluate('sponge-duel', host.getParameters()).draw,
      Model.evaluate('sponge-duel', p).draw
    );
    const before = host.getParameters();
    assert.equal(host.restoreViewState(saved).valid, true);
    assert.deepEqual(host.getParameters(), before);
    assert.deepEqual(host.getViewState(), saved);
    assert.equal(h.frames.size, 0);
    assert.equal(h.root.dataset.motion, 'paused');
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('a companion story ends at the chosen lab setup without changing its authored source', () => {
  const Stories = require('../src/story-library.js'),
    Life = require('../src/life-story.js'),
    authored = Stories.forSlug('sponge-duel'),
    before = JSON.stringify(authored);
  for (const rA of [10, 1]) {
    const chosen = {
        ...Model.defaults('sponge-duel'),
        rA,
        rB: 3.5,
        start: 8,
        first: 'b',
        seed: 120,
        cursor: 1
      },
      input = { ...chosen },
      snapshot = Stories.forParameters('sponge-duel', chosen);
    assert.notEqual(snapshot, authored);
    assert.notEqual(snapshot.timeline, authored.timeline);
    assert.notEqual(snapshot.parameters, chosen);
    assert.deepEqual(snapshot.parameters, input);
    assert.equal(snapshot.timeline.to, rA);
    assert.notEqual(snapshot.timeline.from, snapshot.timeline.to);
    for (const progress of [0, 0.25, 0.5, 0.75, 1]) {
      const p = Life.parametersAt(snapshot, progress);
      assert.equal(Model.evaluate('sponge-duel', p).valid, true);
      for (const key of Object.keys(input)) if (key !== 'rA') assert.equal(p[key], input[key]);
    }
    assert.deepEqual(
      Life.parametersAt(snapshot, 1),
      input,
      'The final story frame must satisfy its exact chosen goal.'
    );
    assert.equal(JSON.stringify(authored), before);
    chosen.rA = 9;
    snapshot.timeline.to = 7;
    assert.equal(authored.timeline.to, 6);
    assert.equal(snapshot.parameters.rA, rA, 'The snapshot owns its flat parameter values.');
    assert.equal(JSON.stringify(authored), before);
  }
  assert.equal(Stories.forParameters('missing-duel', {}), null);
});
