import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Playground = require('../src/playground.js');
const Registry = require('../src/module-registry.js');
const Motion = require('../src/motion.js');
const Input = require('../src/scene-input.js');
const Readable = require('../src/readable-values.js');

// Use the same small host adapter as the static-module checks. Native event
// dispatch and actual DOM detachment are also replayed in isolated Chrome.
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
  constructor(name = 'div') {
    this.nodeType = 1;
    this.nodeName = this.tagName = name.toUpperCase();
    this.childNodes = [];
    this.attrs = {};
    this.dataset = {};
    this.style = {};
    this.listeners = new Map();
    this.selectors = new Map();
    this.matches = new Map();
    this.classList = { add() {}, remove() {} };
    this.isConnected = true;
  }
  get attributes() {
    return Object.entries(this.attrs).map(([name, value]) => ({ name, value }));
  }
  get firstChild() {
    return this.childNodes[0];
  }
  get textContent() {
    return this.childNodes.map(child => child.textContent).join('');
  }
  set textContent(value) {
    this.childNodes = [text(value)];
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
  append(child) {
    this.childNodes.push(child);
  }
  cloneNode() {
    const node = new Element(this.nodeName);
    node.attrs = { ...this.attrs };
    node.childNodes = this.childNodes.map(child => child.cloneNode(true));
    return node;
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
    const listeners = this.listeners.get(event) || new Set();
    listeners.add(handler);
    this.listeners.set(event, listeners);
  }
  removeEventListener(event, handler) {
    this.listeners.get(event)?.delete(handler);
  }
  focus() {}
  scrollIntoView() {}
}
function harness(withControl = false, moduleOptions = {}) {
  const registry = Registry.createRegistry();
  registry.register({
    id: 'static-test',
    version: '1',
    title: 'Unit square',
    defaults: () => (withControl ? { q: 2 } : {}),
    validateParams(parameters) {
      const valid = withControl
        ? Object.keys(parameters).length === 1 && Number.isFinite(parameters.q)
        : Object.keys(parameters).length === 0;
      return {
        valid,
        parameters: { ...parameters },
        errors: valid ? [] : [{ field: 'parameters', message: 'Invalid parameters.' }],
        warnings: []
      };
    },
    evaluate: parameters => ({ valid: true, output: withControl ? parameters.q ** 2 : 1 }),
    controls: withControl ? [{ key: 'q', label: 'Side', type: 'number', min: 0, max: 8 }] : [],
    sweeps: [],
    views: ['geometry', 'table'].map(id => ({
      id,
      label: id,
      render: parameters =>
        '<svg data-view="' +
        id +
        '"><title>Area ' +
        (withControl ? parameters.q ** 2 : 1) +
        '</title></svg>'
    })),
    defaultView: 'geometry',
    readout: (_parameters, result) => ({
      expression: 'Area = ' + result.output,
      stats: [{ label: 'AREA', value: result.output, note: 'square units' }],
      insight: 'The area is inspectable without an automatic sweep.'
    }),
    ...moduleOptions
  });
  function createPanel(slot = 'static-slot') {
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
    surface.querySelector('.story-content').selectors.set('.story-run', new Element('button'));
    const views = registry.get('static-test').views.map(view => {
      const button = new Element('button');
      button.dataset.view = view.id;
      return button;
    });
    surface.matches.set('[data-view]', views);
    if (withControl) {
      const control = new Element('input');
      control.type = 'number';
      control.dataset.param = 'q';
      control.value = '2';
      root.matches.set('[data-param]', [control]);
    }
    root.matches.set('button,input,select,details', [
      ...root.selectors.values(),
      ...surface.selectors.values(),
      ...views,
      ...root.querySelectorAll('[data-param]'),
      details
    ]);
    return { root, surface, numeric, views };
  }
  const panel = createPanel();
  const document = new Element();
  document.activeElement = null;
  document.body = new Element('body');
  document.createElement = name => new Element(name);
  const media = [],
    frames = [],
    cancelledFrames = new Set();
  const globals = {
    AtlasModules: registry,
    AtlasMotion: Motion,
    AtlasSceneInput: Input,
    AtlasReadableValues: Readable,
    AtlasFractalLens: undefined,
    document,
    matchMedia() {
      const query = new Element();
      query.matches = false;
      media.push(query);
      return query;
    },
    requestAnimationFrame(callback) {
      frames.push(callback);
      return frames.length;
    },
    cancelAnimationFrame(id) {
      cancelledFrames.add(id);
    }
  };
  const before = Object.fromEntries(
    Object.keys(globals).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)])
  );
  for (const [key, value] of Object.entries(globals)) globalThis[key] = value;
  const parameters = registry.get('static-test').defaults();
  return {
    registry,
    ...panel,
    createPanel,
    parameters,
    document,
    media,
    frames,
    cancelledFrames,
    restore() {
      for (const [key, descriptor] of Object.entries(before))
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
    }
  };
}

function predictionHarness({ reduced = true, canRunExperiment, moduleOptions = {} } = {}) {
  const story = {
    id: 'grow-square',
    title: 'Grow a square',
    kicker: 'Side and area',
    question: 'Does area triple?',
    prediction: [
      { id: 'no', label: 'Area grows ninefold', feedback: 'Area has two side factors.' },
      { id: 'yes', label: 'Area triples', feedback: 'That follows side length, not its square.' }
    ],
    answerId: 'no',
    start: { q: 1 },
    finish: { q: 3 },
    sweep: { key: 'q', from: 1, to: 3, durationMs: 300 },
    view: 'geometry',
    explanation: 'Area grows from one to nine.',
    insight: 'Keep side and area separate.',
    connection: {
      formula: '3² = 9',
      focus: ['q', 'output'],
      visual: 'Follow the side into the square.',
      transfer: { question: 'Double the side?', answer: 'Four times the area.' }
    }
  };
  const h = harness(true, { experiments: [story], ...moduleOptions });
  h.media.length = 0;
  const semanticBefore = Object.getOwnPropertyDescriptor(globalThis, 'AtlasSemanticLinks');
  const highlights = [];
  globalThis.AtlasSemanticLinks = {
    paint(_stage, keys) {
      highlights.push([...keys]);
      return keys.length;
    }
  };
  const content = h.surface.querySelector('.story-content');
  for (const selector of [
    '[data-experiment-return]',
    '[data-challenge-scene]',
    '[data-transfer-reveal]',
    '.challenge-transfer'
  ])
    content.selectors.set(
      selector,
      new Element(selector.includes('transfer') ? 'details' : 'button')
    );
  const prediction = new Element('button');
  prediction.dataset.prediction = 'yes';
  content.matches.set('[data-prediction]', [prediction]);
  const host = Playground.mount(h.root, {
    slug: 'static-test',
    parameters: h.parameters,
    canRunExperiment
  });
  h.media[1].matches = reduced;
  return {
    ...h,
    host,
    story,
    content,
    prediction,
    highlights,
    restore() {
      host.destroy();
      h.restore();
      if (semanticBefore) Object.defineProperty(globalThis, 'AtlasSemanticLinks', semanticBefore);
      else delete globalThis.AtlasSemanticLinks;
    }
  };
}

test('prediction and feedback controls leave the experiment untouched, and Return restores parameters, view, camera and pin', () => {
  const h = predictionHarness();
  try {
    h.host.applyParameters({ q: 2.5 }, { immediate: true });
    h.host.restoreViewState({ view: 'table', camera: 0.42, baseline: { q: 2 }, inspector: null });
    h.host.selectQuantities(['original-mark']);
    const before = { parameters: h.host.getParameters(), view: h.host.getViewState() };
    h.prediction.onclick();
    assert.deepEqual(h.host.getParameters(), before.parameters);
    assert.deepEqual(h.host.getViewState(), before.view);
    h.content.querySelector('.story-run').onclick();
    assert.equal(h.host.getParameters().q, 3);
    assert.equal(
      h.host.getViewState().view,
      'table',
      'Trying a challenge preserves an explicitly chosen representation'
    );
    assert.equal(h.host.getExperimentState().phase, 'complete');
    assert.match(h.content.innerHTML, /That follows side length/);
    h.content.querySelector('[data-challenge-scene]').onclick();
    assert.deepEqual(h.highlights.at(-1), ['q', 'output']);
    assert.equal(
      h.host.getViewState().view,
      'geometry',
      'The named visual action explicitly adopts the authored representation'
    );
    assert.equal(
      h.host.getParameters().q,
      3,
      'Choosing the visual leaves the calculation untouched'
    );
    h.content.querySelector('[data-transfer-reveal]').onclick();
    assert.equal(h.host.getExperimentState().transferRevealed, true);
    assert.equal(h.host.getParameters().q, 3, 'Revealing reasoning never loads another example');
    assert.equal(
      h.host.getExperimentState().phase,
      'complete',
      'A view-only change keeps feedback valid'
    );
    h.content.querySelector('[data-experiment-return]').onclick();
    assert.deepEqual(h.host.getParameters(), before.parameters);
    assert.deepEqual(h.host.getViewState(), before.view);
    assert.deepEqual(h.highlights.at(-1), ['original-mark']);
    assert.equal(h.host.getExperimentState().backup, null);
  } finally {
    h.restore();
  }
});

test('transient challenge restore changes presentation only, preserves the return snapshot and rejects invalid cached state', () => {
  const h = predictionHarness();
  try {
    h.host.applyParameters({ q: 2.5 }, { immediate: true });
    h.host.restoreViewState({ view: 'table', camera: 0.42, baseline: { q: 2 }, inspector: null });
    h.content.querySelector('.story-run').onclick();
    const state = h.host.getExperimentState();
    h.host.restoreViewState({ view: 'geometry', camera: 0.7, baseline: null, inspector: null });
    const current = h.host.getViewState();
    assert.equal(h.host.restoreExperimentState(state).valid, true);
    assert.deepEqual(h.host.getViewState(), current);
    assert.equal(h.host.getParameters().q, 3);
    const invalid = {
      ...state,
      backup: { ...state.backup, viewState: { ...state.backup.viewState, camera: 99 } }
    };
    assert.equal(h.host.restoreExperimentState(invalid).valid, false);
    assert.equal(h.host.getParameters().q, 3);
    h.content.querySelector('[data-experiment-return]').onclick();
    assert.equal(h.host.getParameters().q, 2.5);
    assert.equal(h.host.getViewState().view, 'table');
    assert.equal(h.host.getViewState().camera, 0.42);
    state.backup.parameters.q = 7;
    assert.equal(h.host.getParameters().q, 2.5, 'Returned parameters own their data');
  } finally {
    h.restore();
  }
});

test('a connection guard blocks Run and Return without replacing settings or the return snapshot', () => {
  let allowed = false;
  const actions = [];
  const h = predictionHarness({
    canRunExperiment: action => {
      actions.push(action);
      return { valid: allowed, reason: 'Turn off shared x first.' };
    }
  });
  try {
    h.content.querySelector('.story-run').onclick();
    assert.equal(h.host.getParameters().q, 2);
    assert.equal(h.host.getExperimentState().backup, null);
    assert.match(h.content.innerHTML, /Turn off shared x first/);
    allowed = true;
    h.content.querySelector('.story-run').onclick();
    assert.equal(h.host.getParameters().q, 3);
    allowed = false;
    h.content.querySelector('[data-experiment-return]').onclick();
    assert.equal(h.host.getParameters().q, 3);
    assert.equal(h.host.getExperimentState().backup.parameters.q, 2);
    allowed = true;
    h.content.querySelector('[data-experiment-return]').onclick();
    assert.equal(h.host.getParameters().q, 2);
    assert.deepEqual(actions, ['run', 'run', 'return', 'return']);
  } finally {
    h.restore();
  }
});

test('a challenge owns its declared animation path even when the free animator has no matching sweep', t => {
  let now = 0;
  t.mock.method(globalThis.performance, 'now', () => now);
  const h = predictionHarness({ reduced: false });
  try {
    h.content.querySelector('.story-run').onclick();
    assert.equal(h.host.getParameters().q, 1);
    assert.equal(h.host.getExperimentState().phase, 'running');
    let processed = 0;
    for (let step = 0; step < 4; step++) {
      now += 100;
      const until = h.frames.length;
      for (; processed < until; processed++)
        if (!h.cancelledFrames.has(processed + 1)) h.frames[processed](now);
    }
    assert.equal(h.host.getParameters().q, 3);
    assert.equal(h.host.getExperimentState().phase, 'complete');
  } finally {
    h.restore();
  }
});

test('an unfinished numeric edit cannot be replaced by Run, including after an earlier challenge', () => {
  const h = predictionHarness();
  try {
    assert.equal(h.host.openExperiments(), true);
    assert.equal(h.host.getParameters().q, 2);
    h.content.querySelector('.story-run').onclick();
    const input = h.root.querySelectorAll('[data-param]')[0];
    input.value = '';
    input.oninput();
    assert.equal(Number.isNaN(h.host.getParameters().q), true);
    h.content.querySelector('.story-run').onclick();
    assert.equal(Number.isNaN(h.host.getParameters().q), true);
    assert.equal(h.host.getExperimentState().backup.parameters.q, 2);
    assert.match(h.content.innerHTML, /your settings have been kept/);
    h.content.querySelector('[data-experiment-return]').onclick();
    assert.equal(h.host.getParameters().q, 2);
  } finally {
    h.restore();
  }
});

test('a registry boolean inspector validator supports prediction backup and Return', () => {
  const h = predictionHarness({ moduleOptions: { validateInspectorState: () => true } });
  try {
    h.content.querySelector('.story-run').onclick();
    assert.equal(h.host.getParameters().q, 3);
    h.content.querySelector('[data-experiment-return]').onclick();
    assert.equal(h.host.getParameters().q, 2);
    assert.equal(h.host.getExperimentState().backup, null);
  } finally {
    h.restore();
  }
});

test('destroy releases native controls and retained callbacks cannot rewrite the removed module or reopen focus', () => {
  const h = harness(true);
  let host,
    changes = 0,
    captures = 0;
  try {
    host = Playground.mount(h.root, {
      slug: 'static-test',
      parameters: h.parameters,
      onChange: () => changes++,
      onCapture: () => captures++
    });
    const input = h.root.querySelectorAll('[data-param]')[0],
      camera = h.surface.querySelector('.camera-control input');
    const pin = h.surface.querySelector('.pin-toggle'),
      focus = h.surface.querySelector('.focus-toggle');
    input.value = '3.25';
    input.oninput();
    pin.onclick();
    const callbacks = {
      input: input.oninput,
      reset: h.root.querySelector('[data-reset]').onclick,
      view: h.views[1].onclick,
      pin: pin.onclick,
      camera: camera.oninput,
      capture: h.root.querySelector('[data-capture]').onclick,
      focus: focus.onclick
    };
    focus.onclick();
    assert.equal(h.document.body.style.overflow, 'hidden');
    host.destroy();
    const before = host.getViewState(),
      count = changes;
    assert.notEqual(
      h.document.body.style.overflow,
      'hidden',
      'Destroy exits focus before blocking old callbacks'
    );
    for (const control of h.root.querySelectorAll('button,input,select,details')) {
      for (const event of ['click', 'input', 'change', 'keydown', 'keyup', 'pointerdown', 'toggle'])
        assert.equal(control['on' + event], null);
    }
    assert.equal(h.numeric.parentElement.ontoggle, null);
    input.value = '9';
    callbacks.input();
    callbacks.reset();
    callbacks.view();
    callbacks.pin();
    callbacks.camera({ target: { value: '.95' } });
    callbacks.capture();
    callbacks.focus();
    host.refresh();
    assert.deepEqual(host.getParameters(), { q: 3.25 });
    assert.deepEqual(
      host.getViewState(),
      before,
      'Detached callbacks preserve the saved pin, camera and view'
    );
    assert.equal(changes, count);
    assert.equal(captures, 0);
    assert.notEqual(h.document.body.style.overflow, 'hidden');
    assert.equal(host.applyParameters({ q: 5 }).valid, false);
    assert.equal(host.restoreViewState(before).valid, false);
    host.destroy();
    host = null;
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('old guided replay and inspector callbacks stay inert after a host with pending animation is removed', () => {
  let inspection,
    disposedInspectors = 0;
  const h = harness(true, {
    sweeps: [{ key: 'q', label: 'Side', min: 0, max: 8 }],
    replay: { key: 'q', from: 3, to: 5, mode: 'once' },
    experiments: [
      {
        id: 'grow',
        title: 'Grow the square',
        kicker: 'Area',
        question: 'What changes?',
        prediction: [],
        answerId: 'larger',
        explanation: 'The square grew.',
        insight: 'Side and area differ.',
        start: { q: 2 },
        finish: { q: 4 },
        view: 'geometry',
        sweep: { key: 'q', from: 2, to: 4, durationMs: 300 }
      }
    ],
    inspector(_element, options) {
      inspection = options;
      return {
        viewOptions: () => ({}),
        update() {},
        settle() {},
        destroy() {
          disposedInspectors++;
        }
      };
    }
  });
  let host;
  try {
    host = Playground.mount(h.root, { slug: 'static-test', parameters: h.parameters });
    const oldReplay = h.surface.querySelector('.story-content').querySelector('.story-run').onclick;
    assert.equal(inspection.onReplay(), true);
    assert.equal(host.getParameters().q, 3);
    assert.ok(h.frames.length > 0);
    host.destroy();
    const before = host.getViewState(),
      frameCount = h.frames.length;
    oldReplay();
    inspection.onParameters({ q: 7 });
    inspection.onViewChange();
    assert.equal(inspection.onReplay(), false);
    for (const callback of [...h.frames]) callback(performance.now() + 200);
    assert.deepEqual(host.getParameters(), { q: 3 });
    assert.deepEqual(host.getViewState(), before);
    assert.equal(h.frames.length, frameCount, 'Canceled callbacks cannot start another animation');
    host.destroy();
    host = null;
    assert.equal(disposedInspectors, 1);
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('incomplete edits can clear a comparison and recover the exact typed value without pinning NaN', () => {
  const h = harness(true);
  let host;
  try {
    host = Playground.mount(h.root, { slug: 'static-test', parameters: h.parameters });
    const input = h.root.querySelectorAll('[data-param]')[0],
      pin = h.surface.querySelector('.pin-toggle');
    pin.onclick();
    assert.deepEqual(host.getBaseline(), { q: 2 });
    input.value = '';
    input.oninput();
    assert.equal(Number.isNaN(host.getParameters().q), true);
    pin.onclick();
    assert.equal(
      host.getBaseline(),
      null,
      'An existing comparison remains removable during a draft'
    );
    pin.onclick();
    assert.equal(host.getBaseline(), null, 'An incomplete edit is never a comparison baseline');
    assert.match(h.surface.querySelector('.lab-status').textContent, /supported inputs/);
    input.value = '3.125';
    input.oninput();
    pin.onclick();
    assert.deepEqual(host.getParameters(), { q: 3.125 });
    assert.deepEqual(host.getBaseline(), { q: 3.125 });
    h.root.querySelector('[data-reset]').onclick();
    assert.deepEqual(host.getParameters(), { q: 2 });
    assert.equal(host.getBaseline(), null);
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('public pause settles a module-owned inspector while manual input leaves its smooth view follower alone', () => {
  let settled = 0;
  const h = harness(true, {
    inspector() {
      return {
        viewOptions: () => ({}),
        update() {},
        settle() {
          settled++;
        },
        destroy() {}
      };
    }
  });
  let host;
  try {
    host = Playground.mount(h.root, { slug: 'static-test', parameters: h.parameters });
    const input = h.root.querySelectorAll('[data-param]')[0];
    input.value = '3.125';
    input.oninput();
    assert.equal(
      settled,
      0,
      'Continuous input does not repeatedly settle a separate viewing animation'
    );
    const before = host.getViewState();
    host.pause();
    assert.equal(settled, 1);
    assert.deepEqual(host.getParameters(), { q: 3.125 });
    assert.deepEqual(host.getViewState(), before);
  } finally {
    host?.destroy();
    h.restore();
  }
});

test('destroy cancels a pending captured pointer frame without flushing it into an inactive module', () => {
  const listeners = new Map(),
    frames = [],
    canceled = [],
    released = [];
  let captured = null,
    changes = 0,
    ends = 0;
  const handle = {
    dataset: { dragParam: 'q', dragMin: '0', dragMax: '8', dragX0: '0', dragX1: '400' },
    closest: () => handle,
    focus() {}
  };
  const svg = {
    getScreenCTM: () => ({ inverse: () => ({}) }),
    createSVGPoint: () => ({
      matrixTransform() {
        return { x: this.x };
      }
    })
  };
  const stage = {
    dataset: {},
    querySelector: () => svg,
    contains: candidate => candidate === handle,
    addEventListener: (name, callback) => listeners.set(name, callback),
    removeEventListener: name => listeners.delete(name),
    setPointerCapture: id => {
      captured = id;
    },
    hasPointerCapture: id => captured === id,
    releasePointerCapture: id => {
      released.push(id);
      captured = null;
    }
  };
  const bound = Input.bind(stage, {
    getValue: () => 2,
    onChange: () => changes++,
    onEnd: () => ends++,
    requestFrame: callback => {
      frames.push(callback);
      return frames.length;
    },
    cancelFrame: id => canceled.push(id)
  });
  const event = {
    pointerId: 11,
    button: 0,
    target: handle,
    clientX: 300,
    clientY: 0,
    preventDefault() {}
  };
  listeners.get('pointerdown')(event);
  listeners.get('pointermove')({ ...event, clientX: 350 });
  assert.equal(captured, 11);
  assert.equal(frames.length, 1);
  assert.equal(changes, 0);
  bound.destroy();
  bound.destroy();
  frames[0]();
  assert.deepEqual(canceled, [1]);
  assert.deepEqual(released, [11]);
  assert.equal(changes, 0);
  assert.equal(ends, 0);
  assert.equal(listeners.size, 0);
  assert.equal(stage.dataset.dragging, undefined);
});
