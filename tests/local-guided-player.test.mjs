import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Guide = require('../src/local-completion.js');
const GuideData = require('../src/local-completion-data.js');
const Models = require('../src/models.js');
const Scenes = require('../src/story-scenes.js');
const Links = require('../src/story-links.js');
const Journey = require('../src/story-journey.js');
const Motion = require('../src/motion.js');
const Readable = require('../src/readable-values.js');
const Temml = require('../tools/vendor/temml/temml.cjs');
const source = name => fs.readFileSync(new URL('../src/' + name, import.meta.url), 'utf8');
const sources = {
  display: source('math-display.js'),
  calculation: source('calculation-flow.js'),
  player: source('life-story.js')
};
const roles = ['input', 'intermediate', 'output'];
const escape = value =>
  String(value).replace(
    /[&<>"']/g,
    char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
  );

// This adapter mounts the actual player, calculation controller, formula
// display, discrete follower and authored story. It tests controller behavior;
// HTML parsing, layout and browser accessibility remain separate review work.
function text(value) {
  return {
    nodeType: 3,
    nodeName: '#text',
    nodeValue: String(value),
    get textContent() {
      return this.nodeValue;
    }
  };
}
class Element {
  constructor(name = 'div') {
    this.nodeType = 1;
    this.nodeName = this.tagName = name.toUpperCase();
    this.childNodes = [];
    this.dataset = {};
    this.attrs = {};
    this.selectors = new Map();
    this.groups = new Map();
    this.listeners = new Map();
    this.style = {};
    this.className = '';
    this.clientWidth = 360;
    this.classList = {
      contains: value => this.className.split(/\s+/).includes(value),
      toggle: (value, force) => {
        const values = new Set(this.className.split(/\s+/).filter(Boolean));
        const add = force ?? !values.has(value);
        if (add) values.add(value);
        else values.delete(value);
        this.className = [...values].join(' ');
        return add;
      },
      add: value => this.classList.toggle(value, true),
      remove: value => this.classList.toggle(value, false)
    };
  }
  get firstChild() {
    return this.childNodes[0];
  }
  get textContent() {
    return this.childNodes.map(node => node.textContent).join('');
  }
  set textContent(value) {
    this.childNodes = [text(value)];
  }
  set innerHTML(value) {
    this.textContent = value;
    const rows = [...String(value).matchAll(/data-story-index="(\d+)"/g)];
    if (rows.length)
      this.groups.set(
        '.life-reader-step',
        rows.map(match => {
          const row = new Element();
          row.dataset.storyIndex = match[1];
          return row;
        })
      );
  }
  get innerHTML() {
    return this.textContent;
  }
  append(...nodes) {
    this.childNodes.push(...nodes);
  }
  replaceChildren(...nodes) {
    this.childNodes = nodes;
  }
  insertBefore(node) {
    this.append(node);
  }
  before() {}
  after() {}
  scrollIntoView() {}
  closest() {
    if (!this.listItem) this.listItem = new Element('li');
    return this.listItem;
  }
  contains() {
    return false;
  }
  setAttribute(key, value) {
    this.attrs[key] = String(value);
  }
  getAttribute(key) {
    return this.attrs[key] ?? null;
  }
  querySelector(key) {
    if (!this.selectors.has(key)) {
      const node = new Element();
      if (key.startsWith('[data-formula=') || key === '.life-reader-formula')
        node.className = 'life-formula';
      this.selectors.set(key, node);
    }
    return this.selectors.get(key);
  }
  querySelectorAll(key) {
    return this.groups.get(key) || [];
  }
  addEventListener(key, callback) {
    this.listeners.set(key, callback);
  }
  removeEventListener(key) {
    this.listeners.delete(key);
  }
}

function harness(id = 'chemical-potential', { reducedMotion = false } = {}) {
  const story = Guide.forSlug(id);
  assert.ok(story?.presentation.guided, id + ' must be an authored guided story');
  const host = new Element();
  const slider = new Element('input');
  const choice = new Element('select');
  const record = GuideData.records.find(item => item.id === id);
  const cases = new Map(record.examples.map((example, index) => ['case-' + (index + 1), example]));
  const created = [];
  const frames = new Map();
  const seen = [];
  const mediaListeners = new Set();
  let now = 1000;
  let nextFrame = 0;
  let peakFrames = 0;
  const media = {
    matches: reducedMotion,
    addEventListener(_event, callback) {
      mediaListeners.add(callback);
    },
    removeEventListener(_event, callback) {
      mediaListeners.delete(callback);
    }
  };
  slider.dataset.storyParam = 'stage';
  slider.value = '1';
  host.selectors.set('[data-story-param="stage"]', slider);
  host.groups.set('[data-story-param]', [slider]);
  choice.dataset.storyChoice = 'example';
  choice.value = 'case-1';
  host.selectors.set('[data-story-choice="example"]', choice);
  host.groups.set('[data-story-choice]', [choice]);
  host.groups.set('input[type=range]', [slider]);
  host.groups.set(
    'button[data-step]',
    story.steps.map((_, index) => host.querySelector('[data-step="' + index + '"]'))
  );
  const request = callback => {
    frames.set(++nextFrame, callback);
    peakFrames = Math.max(peakFrames, frames.size);
    return nextFrame;
  };
  const cancel = frame => frames.delete(frame);
  const byExpression = Object.fromEntries(
    record.examples
      .flatMap(example => [...example.steps.map(step => step.expression), example.result])
      .filter(expression => expression.includes('\\'))
      .map(expression => [
        expression,
        Temml.renderToString(expression, {
          displayMode: true,
          strict: true,
          throwOnError: true,
          trust: false,
          xml: true,
          annotate: true
        })
      ])
  );
  const context = vm.createContext({
    performance: { now: () => now },
    document: {
      hidden: false,
      createElement(name) {
        const node = new Element(name);
        created.push(node);
        return node;
      },
      createTextNode: text,
      addEventListener() {},
      removeEventListener() {}
    },
    matchMedia: query => (query.includes('prefers-reduced-motion') ? media : { matches: true }),
    requestAnimationFrame: request,
    cancelAnimationFrame: cancel,
    AtlasModels: Models,
    AtlasModules: { get: () => ({ canInterpolate: () => false }) },
    AtlasFormulaData: { byExpression },
    AtlasStoryScenes: {
      ...Scenes,
      render(slug, parameters, options) {
        assert.equal(Models.validateParams(slug, parameters).valid, true);
        assert.ok([1, 2, 3].includes(parameters.stage), 'render only an integer stage');
        assert.ok(cases.has(parameters.example), 'render only an authored categorical case');
        seen.push({
          stage: parameters.stage,
          example: parameters.example,
          focus: options.storyFocus
        });
        return Scenes.render(slug, parameters, options);
      }
    },
    AtlasMotion: {
      ...Motion,
      createFollower: options =>
        Motion.createFollower({
          ...options,
          requestFrame: request,
          cancelFrame: cancel,
          now: () => now
        })
    },
    AtlasReadableValues: {
      ...Readable,
      createPacer: () => Readable.createPacer({ now: () => now })
    },
    AtlasPlayground: { renderInto: (node, html) => (node.innerHTML = html) },
    AtlasStoryLinks: Links,
    AtlasStoryJourney: Journey,
    AtlasSemanticLinks: { paint() {} },
    AtlasSceneInput: { bind: () => ({ destroy() {} }) },
    AtlasSceneInspector: {
      mount: () => ({ update() {}, settle() {}, destroy() {}, viewOptions: () => ({}) })
    }
  });
  vm.runInContext(sources.display, context);
  vm.runInContext(sources.calculation, context);
  vm.runInContext(sources.player, context);
  const player = context.AtlasLifeStory.mount(host, { story });
  const trace = created.find(node => node.className === 'calculation-trace');
  const flowButtons = created.filter(node => node.className === 'calculation-stage');
  assert.equal(flowButtons.length, 3);
  assert.ok(trace);
  const advanceFrame = elapsed => {
    now += elapsed;
    // A callback can cancel another callback waiting in this same frame.
    const pending = [...frames.keys()];
    for (const id of pending) {
      const callback = frames.get(id);
      if (!callback) continue;
      frames.delete(id);
      callback(now);
    }
  };
  return {
    host,
    slider,
    choice,
    cases,
    story,
    player,
    trace,
    flowButtons,
    frames,
    seen,
    byExpression,
    get peakFrames() {
      return peakFrames;
    },
    advanceFrame,
    advance(duration) {
      for (let elapsed = 0; elapsed < duration; elapsed += 100)
        advanceFrame(Math.min(100, duration - elapsed));
    },
    changeStage(value) {
      slider.value = String(value);
      slider.oninput();
      slider.onchange();
    },
    changeExample(value) {
      choice.value = value;
      choice.onchange();
    },
    setReducedMotion(value) {
      media.matches = value;
      for (const callback of mediaListeners) callback();
    },
    destroy() {
      player.destroy();
      assert.equal(frames.size, 0, 'destroy removes every player and trace callback');
      assert.equal(mediaListeners.size, 0, 'destroy removes the motion listener');
    }
  };
}

function aligned(h, stage, example = 'case-1') {
  const index = stage - 1;
  const authored = h.cases.get(example);
  assert.ok(authored);
  const expressions = [
    authored.steps[0].expression,
    authored.steps
      .slice(1)
      .map(step => step.expression)
      .join('\n'),
    authored.result
  ];
  const reasons = [
    authored.steps[0].reason,
    authored.steps
      .slice(1)
      .map(step => step.reason)
      .join(' '),
    authored.interpretation
  ];
  assert.equal(h.player.getParameters().stage, stage);
  assert.equal(h.player.getParameters().example, example);
  assert.equal(h.choice.value, example, 'the visible case selector follows the selected example');
  assert.equal(Number(h.slider.value), stage, 'the visible slider follows the selected stage');
  assert.equal(h.host.dataset.storyFocus, roles[index]);
  assert.deepEqual(h.seen.at(-1), { stage, example, focus: roles[index] });
  assert.deepEqual(
    h.flowButtons.map(button => button.getAttribute('aria-pressed')),
    roles.map((_, position) => String(position === index)),
    'the formula strip emphasizes exactly the matching reasoning stage'
  );
  for (const [position, expression] of expressions.entries()) {
    const prepared = h.byExpression[expression] ?? escape(expression);
    assert.equal(
      h.host.querySelector('[data-formula="' + position + '"]').innerHTML,
      prepared,
      'the authored step formula retains its prepared native MathML'
    );
    assert.equal(h.flowButtons[position].childNodes[1].innerHTML, prepared);
    assert.equal(
      h.host.querySelector('[data-body="' + position + '"]').textContent,
      reasons[position]
    );
  }
  assert.equal(h.host.querySelector('[data-case-title]').textContent, authored.title);
  assert.equal(h.host.querySelector('[data-case-given]').textContent, authored.inputs);
  assert.equal(
    h.host.querySelector('.life-answer').querySelector('.life-answer-note').textContent,
    reasons[index]
  );
  assert.match(
    h.host.querySelector('.life-scene').innerHTML,
    new RegExp('data-guide-stage="' + stage + '" opacity="1"'),
    'the actual worked-path renderer emphasizes that same stage'
  );
  assert.ok(
    h.host.querySelector('.life-scene').innerHTML.includes(escape(reasons[index])),
    'the scene caption explains the actual selected case and stage'
  );
}

test('mounted guided sliders and formula buttons keep all three authored stages aligned', () => {
  for (const id of ['chemical-potential', 'debye-functions', 'hopfield-networks']) {
    const h = harness(id);
    try {
      aligned(h, 1);
      for (const stage of [2, 3, 1]) {
        h.changeStage(stage);
        aligned(h, stage);
        assert.equal(h.frames.size, 0, 'categorical changes do not start a follower tween');
      }
      for (const stage of [3, 2, 1]) {
        h.flowButtons[stage - 1].onclick();
        aligned(h, stage);
        assert.equal(h.frames.size, 0);
      }
    } finally {
      h.destroy();
    }
  }
});

test('manual stage input cancels an advancing real calculation trace', () => {
  const h = harness();
  try {
    h.trace.onclick();
    assert.equal(h.frames.size, 1);
    h.advanceFrame(4100);
    aligned(h, 2);
    assert.equal(h.frames.size, 1, 'the trace still has its final stage pending');
    h.changeStage(1);
    aligned(h, 1);
    assert.equal(h.frames.size, 0, 'manual selection cancels the trace timer');
    h.advance(12000);
    aligned(h, 1);
    assert.equal(h.host.querySelector('[data-play]').getAttribute('aria-pressed'), 'false');
  } finally {
    h.destroy();
  }
});

test('Follow stages replaces Trace with one clock and preserves discrete full-story playback', () => {
  const h = harness();
  try {
    h.trace.onclick();
    h.advanceFrame(1000);
    const play = h.host.querySelector('[data-play]');
    play.onclick();
    assert.equal(h.frames.size, 1, 'one story callback replaces the trace callback');
    h.advanceFrame(0);
    h.advance(7000);
    aligned(h, 2);
    assert.equal(
      play.getAttribute('aria-pressed'),
      'true',
      'the obsolete trace cannot pause the story'
    );
    h.advance(18000);
    aligned(h, 3);
    assert.equal(play.getAttribute('aria-pressed'), 'false');
    assert.equal(h.frames.size, 0);
    assert.equal(h.peakFrames, 1, 'trace, story and categorical follower never overlap clocks');
    assert.deepEqual([...new Set(h.seen.map(frame => frame.stage))], [1, 2, 3]);
    assert.ok(h.seen.every(frame => frame.focus === roles[frame.stage - 1]));
  } finally {
    h.destroy();
  }
});

test('reduced motion completes guided playback and Trace without scheduling animation', () => {
  const h = harness('chemical-potential', { reducedMotion: true });
  try {
    h.host.querySelector('[data-play]').onclick();
    aligned(h, 3);
    assert.equal(h.frames.size, 0);
    h.changeStage(1);
    h.trace.onclick();
    aligned(h, 3);
    assert.equal(h.frames.size, 0);
    h.advance(30000);
    aligned(h, 3);
    assert.equal(h.peakFrames, 0);
  } finally {
    h.destroy();
  }
});

test('a reduced-motion preference change cancels a running trace and keeps the selected stage', () => {
  const h = harness();
  try {
    h.trace.onclick();
    h.advanceFrame(4100);
    aligned(h, 2);
    h.setReducedMotion(true);
    assert.equal(h.frames.size, 0);
    h.advance(12000);
    aligned(h, 2);
    h.host.querySelector('[data-play]').onclick();
    aligned(h, 3);
    assert.equal(h.frames.size, 0);
  } finally {
    h.destroy();
  }
});

test('selecting case two then case five replaces givens, formulas and scene reasoning together', () => {
  for (const id of ['chemical-potential', 'debye-functions', 'hopfield-networks']) {
    const h = harness(id);
    try {
      for (const example of ['case-2', 'case-5']) {
        h.changeExample(example);
        for (const stage of [1, 2, 3]) {
          h.changeStage(stage);
          aligned(h, stage, example);
        }
        assert.equal(h.frames.size, 0, 'case and stage selections are categorical');
      }
    } finally {
      h.destroy();
    }
  }
});

test('changing the worked case cancels Trace and Follow stages without replacing the selected stage', () => {
  const h = harness();
  try {
    h.trace.onclick();
    h.advanceFrame(4100);
    aligned(h, 2);
    h.changeExample('case-2');
    aligned(h, 2, 'case-2');
    assert.equal(h.frames.size, 0, 'case choice cancels the trace clock');
    h.advance(12000);
    aligned(h, 2, 'case-2');

    h.host.querySelector('[data-play]').onclick();
    h.advanceFrame(0);
    h.advance(1000);
    assert.equal(h.frames.size, 1);
    const stage = h.player.getParameters().stage;
    h.changeExample('case-5');
    aligned(h, stage, 'case-5');
    assert.equal(h.frames.size, 0, 'case choice cancels the full-story clock');
    h.advance(30000);
    aligned(h, stage, 'case-5');
    assert.equal(h.host.querySelector('[data-play]').getAttribute('aria-pressed'), 'false');
  } finally {
    h.destroy();
  }
});

test('two mounted instances keep their chosen cases, stages and clocks independent', () => {
  const a = harness();
  const b = harness();
  try {
    a.changeExample('case-2');
    a.changeStage(2);
    b.changeExample('case-5');
    b.changeStage(3);
    aligned(a, 2, 'case-2');
    aligned(b, 3, 'case-5');
    a.trace.onclick();
    a.advanceFrame(4100);
    aligned(a, 2, 'case-2');
    aligned(b, 3, 'case-5');
    b.changeExample('case-2');
    assert.equal(a.frames.size, 1, 'another instance cannot cancel this trace');
    a.advanceFrame(4100);
    aligned(a, 3, 'case-2');
    aligned(b, 3, 'case-2');
    b.changeExample('case-5');
    aligned(a, 3, 'case-2');
    aligned(b, 3, 'case-5');
  } finally {
    a.destroy();
    b.destroy();
  }
});
