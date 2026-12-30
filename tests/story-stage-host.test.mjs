import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Player = require('../src/life-story.js');
const Models = require('../src/models.js');
const Registry = require('../src/model-registry.js');
const Scenes = require('../src/story-scenes.js');
const Stories = require('../src/calculus-field-stories.js');
const StoryLibrary = require('../src/story-library.js');
const Motion = require('../src/motion.js');
const Readable = require('../src/readable-values.js');
const Journey = require('../src/story-journey.js');
const Links = require('../src/story-links.js');
const Modules = require('../src/playground-modules.js');
const Inspector = require('../src/scene-inspector.js');
const plain = value => JSON.parse(JSON.stringify(value));

// This adapts the existing discrete-story harness. The actual story player,
// calculation-flow controller, follower, model and scene renderer execute with
// controlled frames. HTML parsing, CSS layout and browser events are not mocked
// into claims of device qualification.
const text = value => ({
  nodeType: 3,
  nodeName: '#text',
  nodeValue: String(value),
  get textContent() {
    return this.nodeValue;
  }
});
class Element {
  constructor(name = 'div', width = 500) {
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
    this.clientWidth = width;
    this.classList = {
      contains: value => this.className.split(/\s+/).includes(value),
      toggle() {},
      add() {},
      remove() {}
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
    if (value.includes('data-story-index='))
      this.groups.set(
        '.life-reader-step',
        [0, 1, 2, 3].map(() => new Element('div', this.clientWidth))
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
  scrollIntoView(options) {
    this.scrollCalls ??= [];
    this.scrollCalls.push(options);
  }
  closest(selector) {
    return selector === 'li' ? new Element('li', this.clientWidth) : null;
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
  hasAttribute(key) {
    return Object.hasOwn(this.attrs, key);
  }
  querySelector(key) {
    if (!this.selectors.has(key)) {
      const node = new Element('div', this.clientWidth);
      if (key.startsWith('[data-formula=') || key === '.life-reader-formula')
        node.className = 'life-formula';
      this.selectors.set(key, node);
    }
    return this.selectors.get(key);
  }
  querySelectorAll(key) {
    return this.groups.get(key) || [];
  }
  addEventListener(key, listener) {
    this.listeners.set(key, listener);
  }
  removeEventListener(key) {
    this.listeners.delete(key);
  }
}
function harness({
  width = 500,
  reducedMotion = false,
  story = Stories.forSlug('gradient'),
  initialParameters,
  beforeMount
} = {}) {
  const host = new Element('section', width),
    sliders = new Map(
      story.variables.map(variable => {
        const input = new Element('input', width);
        input.dataset.storyParam = variable.key;
        input.value = String(
          variable.key === story.timeline.key ? story.timeline.from : story.parameters[variable.key]
        );
        input.setAttribute('data-story-param', variable.key);
        return [variable.key, input];
      })
    ),
    slider = sliders.get(story.timeline.key),
    camera = story.presentation?.stage === 'spatial' ? new Element('input', width) : null,
    frames = new Map(),
    seen = [],
    created = [];
  let now = 1000,
    nextFrame = 0;
  if (camera) {
    camera.dataset.stageCamera = '';
    camera.value = '65';
    camera.setAttribute('data-stage-camera', '');
  }
  for (const [key, input] of sliders) host.selectors.set('[data-story-param="' + key + '"]', input);
  host.selectors.set('[data-stage-camera]', camera);
  host.groups.set('[data-story-param]', [...sliders.values()]);
  const play = host.querySelector('[data-play]'),
    timeline = host.querySelector('[data-timeline]');
  host.groups.set('input[type=range]', [
    ...sliders.values(),
    timeline,
    ...(camera ? [camera] : [])
  ]);
  host.groups.set('button,input,select', [
    ...sliders.values(),
    timeline,
    ...(camera ? [camera] : []),
    play
  ]);
  host.groups.set(
    'button[data-step]',
    story.steps.map((_, index) => {
      const button = host.querySelector('[data-step="' + index + '"]');
      button.dataset.step = String(index);
      return button;
    })
  );
  const request = callback => {
      frames.set(++nextFrame, callback);
      return nextFrame;
    },
    cancel = id => frames.delete(id);
  const media = { matches: reducedMotion, addEventListener() {}, removeEventListener() {} };
  const context = vm.createContext({
    document: {
      hidden: false,
      createElement: name => {
        const node = new Element(name, width);
        created.push(node);
        return node;
      },
      createTextNode: text,
      addEventListener() {},
      removeEventListener() {}
    },
    matchMedia: query =>
      query.includes('prefers-reduced-motion')
        ? media
        : { matches: width <= 760, addEventListener() {}, removeEventListener() {} },
    performance: { now: () => now },
    requestAnimationFrame: request,
    cancelAnimationFrame: cancel,
    AtlasModels: Models,
    AtlasModules: Modules,
    AtlasStoryScenes: {
      ...Scenes,
      render(id, p, options) {
        const html = Scenes.render(id, p, options);
        seen.push({
          parameters: plain(p),
          options: plain(options),
          output: Models.evaluate(id, p).output,
          html
        });
        return html;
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
    AtlasPlayground: {
      renderInto: (node, html) => {
        node.innerHTML = html;
      }
    },
    AtlasStoryLinks: { ...Links, paint() {} },
    AtlasSemanticLinks: { paint() {} },
    AtlasStoryJourney: Journey,
    AtlasSceneInput: { bind: () => ({ destroy() {} }) },
    AtlasSceneInspector: {
      validateState: Inspector.validateState,
      mount: () => ({
        update() {},
        settle() {},
        destroy() {},
        getState: () => null,
        restoreState() {},
        viewOptions: () => ({})
      })
    }
  });
  for (const file of ['calculation-flow.js', 'life-story.js'])
    vm.runInContext(fs.readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'), context, {
      filename: file
    });
  beforeMount?.(context, host);
  const player = context.AtlasLifeStory.mount(host, { story, initialParameters });
  const advanceFrame = elapsed => {
    now += elapsed;
    const callbacks = [...frames.values()];
    frames.clear();
    for (const callback of callbacks) callback(now);
  };
  const turnView = value => {
    camera.onpointerdown?.({ target: camera });
    host.listeners.get('focusin')?.({ target: camera, type: 'focusin' });
    camera.value = String(value);
    camera.oninput?.({ target: camera });
    camera.onchange?.({ target: camera });
    host.listeners.get('pointerup')?.({ target: camera });
  };
  return {
    story,
    host,
    slider,
    sliders,
    camera,
    play,
    player,
    frames,
    seen,
    created,
    turnView,
    advanceFrame
  };
}

test('Story measures once on mount and reuses that width until a real resize', () => {
  let width = 500,
    reads = 0,
    notify,
    disconnected = false;
  const h = harness({
    beforeMount(context, host) {
      const scene = host.querySelector('.life-scene');
      Object.defineProperty(scene, 'clientWidth', {
        get() {
          reads++;
          return width;
        }
      });
      context.ResizeObserver = class {
        constructor(callback) {
          notify = callback;
        }
        observe(target) {
          assert.equal(target, scene);
        }
        disconnect() {
          disconnected = true;
        }
      };
    }
  });
  try {
    assert.equal(reads, 1);
    h.camera.oninput();
    assert.equal(reads, 1);
    assert.equal(h.seen.at(-1).options.storyWidth, 500);
    width = 499;
    notify();
    assert.equal(h.frames.size, 0);
    width = 470;
    notify();
    width = 360;
    notify();
    assert.equal(h.frames.size, 1);
    const before = reads;
    h.advanceFrame(16);
    assert.equal(reads, before + 1);
    assert.equal(h.seen.at(-1).options.storyWidth, 360);
    assert.equal(h.seen.at(-1).options.compact, true);
    width = 600;
    notify();
  } finally {
    h.player.destroy();
  }
  assert.ok(disconnected);
  assert.equal(h.frames.size, 0);
});

test('Story checks the live width on redraw without ResizeObserver', () => {
  const h = harness();
  try {
    h.host.querySelector('.life-scene').clientWidth = 360;
    h.camera.oninput();
    assert.equal(h.seen.at(-1).options.storyWidth, 360);
  } finally {
    h.player.destroy();
  }
});

test('only opted-in stories forward the spatial stage and actual width while separating mathematical and viewing controls', () => {
  const story = Stories.forSlug('gradient');
  for (const width of [360, 500, 760]) {
    const options = Player.sceneOptions(story, width);
    assert.equal(options.storyStage, 'spatial');
    assert.equal(options.stageReference, story.parameters);
    assert.equal(options.storyWidth, width);
    assert.equal(options.compact, width < 480);
  }
  const ordinary = Stories.forSlug('chain-rule');
  assert.deepEqual(Player.sceneOptions(ordinary, 500), {
    view: 'geometry',
    compact: false,
    sceneControl: true
  });
  const html = Player.markup(story, story.parameters);
  assert.equal((html.match(/data-story-param="/g) || []).length, 1);
  assert.equal((html.match(/data-stage-camera/g) || []).length, 1);
  assert.match(html, /Viewing angle, changes the view only/);
  assert.doesNotMatch(Player.markup(ordinary, ordinary.parameters), /data-stage-camera/);
  for (const selected of [story, ordinary]) {
    const h = harness({ story: selected, width: 360 });
    try {
      const body = h.host.querySelector('[data-body="0"]');
      body.dataset.body = '0';
      const token = body.childNodes.find(node => node.dataset?.tokenKey === 'x');
      assert.ok(token, 'The real story compiler produces the clickable quantity.');
      token.closest = selector =>
        selector === '[data-link-role]'
          ? token
          : selector === '[data-body],[data-formula],[data-story-index]'
            ? body
            : null;
      h.host.contains = candidate => candidate === token;
      const scene = h.host.querySelector('.life-scene');
      const connection = h.created.find(node => node.className === 'life-connection');
      h.host.listeners.get('click')({ target: token, type: 'click' });
      assert.equal(
        scene.scrollCalls?.length || 0,
        1,
        'A selected quantity reveals the scene above its secondary explanation.'
      );
      assert.equal(connection.scrollCalls?.length || 0, 0);
    } finally {
      h.player.destroy();
    }
  }
});

test('a saved story view restores its camera, step and semantic selection without editing its values', () => {
  const h = harness({ reducedMotion: true });
  try {
    const parameters = plain(h.player.getParameters());
    h.turnView(22);
    h.player.selectQuantities(['radius', 'volume']);
    const saved = plain(h.player.getViewState());
    h.turnView(81);
    assert.equal(h.player.restoreViewState(saved).valid, true);
    assert.deepEqual(plain(h.player.getParameters()), parameters);
    assert.deepEqual(plain(h.player.getViewState()), saved);
    assert.equal(h.camera.value, '22');
    for (const bad of [
      { ...saved, camera: 2 },
      { ...saved, step: 500 },
      { ...saved, focus: 'unknown' },
      { ...saved, quantities: ['x'.repeat(161)] }
    ]) {
      assert.equal(h.player.restoreViewState(bad).valid, false);
      assert.deepEqual(plain(h.player.getViewState()), saved);
    }
  } finally {
    h.player.destroy();
  }
});

test('a real camera drag redraws only the projection without changing model values, trace state or pending clocks', () => {
  const h = harness();
  try {
    const before = plain(h.player.getParameters()),
      first = h.seen.at(-1),
      output = first.output;
    assert.equal(h.frames.size, 0);
    assert.equal(first.options.storyWidth, 500);
    assert.equal(first.options.camera, 0.65);
    h.turnView(0);
    const last = h.seen.at(-1);
    assert.equal(last.options.camera, 0);
    assert.notEqual(last.html, first.html, 'The actual scene is reprojected.');
    assert.deepEqual(last.parameters, before);
    assert.deepEqual(plain(h.player.getParameters()), before);
    assert.equal(last.output, output);
    assert.equal(
      last.options.storyFocus,
      first.options.storyFocus,
      'A viewing drag does not start the mathematical trace.'
    );
    assert.equal(h.frames.size, 0, 'The real calculation-flow controller starts no view-only RAF.');
    h.slider.value = '0.75';
    h.slider.oninput();
    assert.ok(
      h.frames.size > 0,
      'A mathematical edit still starts the existing follower and trace.'
    );
    h.advanceFrame(250);
    h.advanceFrame(250);
    h.advanceFrame(1000);
    assert.equal(h.player.getParameters().x, 0.75);
    const settled = plain(h.player.getParameters()),
      frames = [...h.frames.keys()];
    h.turnView(100);
    assert.deepEqual(plain(h.player.getParameters()), settled);
    assert.deepEqual([...h.frames.keys()], frames);
  } finally {
    h.player.destroy();
  }
  assert.equal(h.camera.oninput, null);
  assert.equal(h.frames.size, 0);
});

test('camera edits preserve live playback, reduced motion and destruction use the existing lifecycle', () => {
  const h = harness();
  try {
    h.play.onclick();
    h.advanceFrame(200);
    h.advanceFrame(200);
    const before = plain(h.player.getParameters()),
      pending = [...h.frames.keys()];
    assert.ok(pending.length > 0);
    assert.equal(h.play.getAttribute('aria-pressed'), 'true');
    h.turnView(25);
    assert.deepEqual(plain(h.player.getParameters()), before);
    assert.deepEqual(
      [...h.frames.keys()],
      pending,
      'Turning the view neither forks nor restarts the existing clocks.'
    );
    h.advanceFrame(500);
    assert.ok(
      h.player.getParameters().x > before.x,
      'The same playback continues its authored progression.'
    );
    const lateCamera = h.camera.oninput;
    h.player.destroy();
    const renders = h.seen.length;
    assert.equal(h.frames.size, 0);
    assert.equal(h.camera.oninput, null);
    lateCamera();
    assert.equal(h.seen.length, renders, 'A retained callback cannot redraw a destroyed story.');
  } finally {
    h.player.destroy();
  }
  const reduced = harness({ width: 360, reducedMotion: true });
  try {
    reduced.turnView(100);
    assert.equal(reduced.frames.size, 0);
    assert.equal(reduced.seen.at(-1).options.compact, true);
    reduced.play.onclick();
    assert.equal(reduced.player.getParameters().x, reduced.story.timeline.to);
    assert.equal(reduced.frames.size, 0);
    const atGoal = plain(reduced.player.getParameters());
    reduced.turnView(0);
    assert.deepEqual(plain(reduced.player.getParameters()), atGoal);
    assert.equal(reduced.frames.size, 0);
  } finally {
    reduced.player.destroy();
  }
  assert.equal(reduced.camera.oninput, null);
});

test('sphere exploration keeps its current explanation at any radius and finishes playback without a hidden goal', () => {
  const story = StoryLibrary.forSlug('sphere-measurement');
  for (const reducedMotion of [false, true]) {
    const h = harness({ story, reducedMotion, initialParameters: { radius: 3 } });
    try {
      assert.equal(
        h.player.getParameters().radius,
        3,
        'A remembered story state is restored before the first draw.'
      );
      h.slider.value = '5';
      h.slider.oninput();
      h.slider.onchange();
      const answer = h.host.querySelector('.life-answer'),
        note = answer.querySelector('.life-answer-note');
      assert.equal(h.player.getParameters().radius, 5);
      assert.equal(answer.getAttribute('data-goal-state'), 'exploration');
      assert.match(note.textContent, /radius 5 m.*523\.599 m³.*eightfold/);
      assert.doesNotMatch(note.textContent, /final story marker|set .*2.*check/i);
      h.play.onclick();
      if (!reducedMotion) {
        h.advanceFrame(1);
        h.advanceFrame(story.timeline.durationMs);
      }
      assert.equal(h.player.getParameters().radius, 2);
      assert.equal(answer.getAttribute('data-goal-state'), 'exploration');
      assert.match(note.textContent, /radius 2 m.*33\.5103 m³.*eightfold/);
      const status = h.created.find(node => node.className === 'sr-only life-step-status');
      assert.match(status.textContent, /^Playback complete\./);
      assert.match(
        h.host.querySelector('[data-running]').textContent,
        /PLAYBACK COMPLETE|FINAL STATE/
      );
      assert.equal(h.play.getAttribute('aria-pressed'), 'false');
    } finally {
      h.player.destroy();
    }
  }
});

test('question stories show the named target while changed and complete only when that target is restored', () => {
  const story = StoryLibrary.forSlug('ratio-scale'),
    h = harness({ story, reducedMotion: true });
  try {
    const answer = h.host.querySelector('.life-answer'),
      note = answer.querySelector('.life-answer-note');
    assert.equal(answer.getAttribute('data-goal-state'), 'pending');
    assert.match(note.textContent, /For the original question, set/);
    assert.doesNotMatch(note.textContent, /final story marker/);
    h.play.onclick();
    assert.equal(answer.getAttribute('data-goal-state'), 'reached');
    assert.equal(h.play.getAttribute('aria-pressed'), 'false');
    assert.equal(note.textContent, story.conclusion);
    h.slider.value = String(story.variables[0].max);
    h.slider.oninput();
    assert.equal(answer.getAttribute('data-goal-state'), 'pending');
    assert.match(note.textContent, /For the original question, set/);
  } finally {
    h.player.destroy();
  }
});

test('the mixing story accepts equal fractions with the chosen amount and temperature', () => {
  const story = StoryLibrary.forSlug('ideal-mixing-entropy');
  for (const reducedMotion of [false, true]) {
    const h = harness({
      story,
      reducedMotion,
      initialParameters: { fraction: 0.25, moles: 3, temperature: 490 }
    });
    try {
      const answer = h.host.querySelector('.life-answer'),
        note = answer.querySelector('.life-answer-note');
      assert.equal(answer.getAttribute('data-goal-state'), 'pending');
      assert.match(note.textContent, /equal amounts/);
      h.play.onclick();
      if (!reducedMotion) {
        h.advanceFrame(1);
        h.advanceFrame(story.timeline.durationMs);
      }
      assert.deepEqual(plain(h.player.getParameters()), {
        fraction: 0.5,
        moles: 3,
        temperature: 490
      });
      assert.equal(answer.getAttribute('data-goal-state'), 'reached');
      assert.equal(note.textContent, story.conclusion);
      const amount = h.sliders.get('moles');
      for (const value of ['0', '1']) {
        amount.value = value;
        amount.oninput();
        amount.onchange();
        assert.equal(
          answer.getAttribute('data-goal-state'),
          value === '0' ? 'unavailable' : 'reached'
        );
        assert.equal(note.textContent, value === '0' ? story.goal.unavailable : story.conclusion);
      }
    } finally {
      h.player.destroy();
    }
  }
});

test('an inverse with zero gain gives a recovery instruction, then follows the new calibration', () => {
  const story = StoryLibrary.forSlug('inverse-function'),
    h = harness({ story, reducedMotion: true, initialParameters: story.parameters });
  try {
    const answer = h.host.querySelector('.life-answer'),
      note = answer.querySelector('.life-answer-note'),
      gain = h.sliders.get('gain');
    gain.value = '0';
    gain.oninput();
    assert.equal(answer.getAttribute('data-goal-state'), 'unavailable');
    assert.match(note.textContent, /nonzero calibration gain/);
    gain.value = '-1';
    gain.oninput();
    assert.equal(answer.getAttribute('data-goal-state'), 'exploration');
    assert.match(note.textContent, /-4 cm/);
  } finally {
    h.player.destroy();
  }
});

test('the added stages retain their own mathematical controls and continuous flow uses the same host clock', () => {
  for (const id of ['partial-derivative', 'gradient-descent', 'gradient-flow']) {
    const story = StoryLibrary.forSlug(id),
      options = Player.sceneOptions(story, 500),
      html = Player.markup(story, story.parameters);
    assert.equal(options.view, 'spatial', id);
    assert.equal(options.storyStage, 'spatial', id);
    assert.equal(options.stageReference, story.parameters, id);
    assert.ok(
      Registry.specs(id).views.includes(story.view || 'geometry'),
      id + ' retains a declared provider view'
    );
    assert.equal((html.match(/data-story-param="/g) || []).length, story.variables.length, id);
    assert.equal((html.match(/data-stage-camera/g) || []).length, 1, id);
    for (const variable of story.variables)
      assert.ok(html.includes('data-story-param="' + variable.key + '"'), variable.key);
    const mounted = harness({ story });
    try {
      assert.equal(mounted.seen.at(-1).options.view, 'spatial');
      assert.match(mounted.seen.at(-1).html, /class="[^"]*story-stage-scene/);
      assert.ok(mounted.seen.at(-1).html.includes('data-stage-model="' + id + '"'));
    } finally {
      mounted.player.destroy();
    }
  }
  const story = StoryLibrary.forSlug('gradient-flow'),
    h = harness({ story });
  try {
    assert.deepEqual([...h.sliders.keys()], ['time', 'a', 'b']);
    h.play.onclick();
    h.advanceFrame(200);
    h.advanceFrame(200);
    const parameters = plain(h.player.getParameters()),
      before = h.seen.at(-1),
      pending = [...h.frames.keys()];
    assert.ok(pending.length > 0);
    h.turnView(0);
    const after = h.seen.at(-1);
    assert.deepEqual(plain(h.player.getParameters()), parameters);
    assert.deepEqual(after.parameters, before.parameters);
    assert.equal(after.output, before.output);
    assert.equal(after.options.storyFocus, before.options.storyFocus);
    assert.notEqual(after.html, before.html);
    assert.deepEqual([...h.frames.keys()], pending);
    h.advanceFrame(500);
    assert.ok(h.player.getParameters().time > parameters.time);
  } finally {
    h.player.destroy();
  }
  assert.equal(h.frames.size, 0);
  assert.equal(h.camera.oninput, null);
  for (const slider of h.sliders.values()) assert.equal(slider.oninput, null);

  const reduced = harness({ story, reducedMotion: true, width: 360 });
  try {
    reduced.sliders.get('time').value = '1';
    reduced.sliders.get('time').oninput();
    for (const [key, value] of [
      ['a', 1.5],
      ['b', 1.25]
    ]) {
      const input = reduced.sliders.get(key);
      input.value = String(value);
      input.oninput();
      assert.equal(reduced.player.getParameters()[key], value);
      const last = reduced.seen.at(-1);
      assert.equal(last.parameters[key], value);
      assert.equal(last.output, Models.evaluate('gradient-flow', last.parameters).cost);
    }
    const parameters = plain(reduced.player.getParameters());
    reduced.turnView(100);
    assert.deepEqual(plain(reduced.player.getParameters()), parameters);
    assert.equal(reduced.frames.size, 0);
    reduced.play.onclick();
    assert.equal(reduced.player.getParameters().time, story.timeline.to);
    assert.equal(reduced.player.getParameters().a, 1.5);
    assert.equal(reduced.player.getParameters().b, 1.25);
    assert.equal(reduced.frames.size, 0);
  } finally {
    reduced.player.destroy();
  }
  assert.equal(reduced.camera.oninput, null);
});

test('geometry stories preserve model views, one mathematical control and the shared view-only lifecycle', () => {
  for (const id of ['cross-product', 'sphere-measurement']) {
    const story = StoryLibrary.forSlug(id),
      options = Player.sceneOptions(story, 360),
      html = Player.markup(story, story.parameters);
    assert.doesNotMatch(
      html,
      /\\(?:quad|frac|pi)\b/,
      'The story displays readable mathematics, not raw TeX commands.'
    );
    assert.ok(Registry.specs(id).views.includes(story.view || 'geometry'));
    assert.equal(options.view, 'spatial');
    assert.equal(options.storyStage, 'spatial');
    assert.equal((html.match(/data-story-param="/g) || []).length, story.variables.length);
    assert.equal((html.match(/data-stage-camera/g) || []).length, 1);
    const h = harness({ story, width: 360 });
    try {
      assert.ok(h.seen.at(-1).html.includes('data-stage-model="' + id + '"'));
      h.play.onclick();
      h.advanceFrame(200);
      h.advanceFrame(200);
      const before = plain(h.player.getParameters()),
        last = h.seen.at(-1),
        pending = [...h.frames.keys()];
      assert.ok(pending.length > 0);
      h.turnView(0);
      assert.deepEqual(plain(h.player.getParameters()), before);
      assert.equal(h.seen.at(-1).output, last.output);
      assert.equal(h.seen.at(-1).options.storyFocus, last.options.storyFocus);
      assert.notEqual(h.seen.at(-1).html, last.html);
      assert.deepEqual([...h.frames.keys()], pending);
    } finally {
      h.player.destroy();
    }
    assert.equal(h.frames.size, 0);
    assert.equal(h.camera.oninput, null);
    for (const input of h.sliders.values()) assert.equal(input.oninput, null);
    const reduced = harness({ story, reducedMotion: true, width: 500 });
    try {
      const variable = story.variables[0],
        input = reduced.sliders.get(variable.key),
        value = id === 'cross-product' ? -90 : 4;
      input.value = String(value);
      input.oninput();
      assert.equal(reduced.player.getParameters()[variable.key], value);
      assert.equal(
        reduced.seen.at(-1).output,
        Models.evaluate(id, reduced.player.getParameters()).output
      );
      assert.ok(reduced.seen.at(-1).html.includes('data-stage-model="' + id + '"'));
      const before = plain(reduced.player.getParameters());
      reduced.turnView(100);
      assert.deepEqual(plain(reduced.player.getParameters()), before);
      assert.equal(reduced.frames.size, 0);
      reduced.play.onclick();
      assert.equal(reduced.player.getParameters()[variable.key], story.timeline.to);
      assert.equal(reduced.frames.size, 0);
    } finally {
      reduced.player.destroy();
    }
    assert.equal(reduced.camera.oninput, null);
  }
});

test('spatial vector stories keep every mathematical input separate from the camera and preserve the shared lifecycle', () => {
  const edits = {
    'scalar-triple-product': { height: -1, length: 2.5, width: 2, shear: -1.5 },
    'vector-projection': { ux: 1.25, uy: -0.75, uz: 1.5, vx: 1, vy: 0.5, vz: -1 }
  };
  for (const id of ['scalar-triple-product', 'vector-projection']) {
    const story = StoryLibrary.forSlug(id),
      options = Player.sceneOptions(story, 360),
      html = Player.markup(story, story.parameters);
    assert.ok(Registry.specs(id).views.includes(story.view || 'geometry'));
    assert.equal(story.presentation.stage, 'spatial');
    assert.notEqual(story.presentation.compact, true);
    assert.equal(options.view, 'spatial');
    assert.equal(options.storyStage, 'spatial');
    assert.equal(
      (html.match(/data-story-param="/g) || []).length,
      id === 'scalar-triple-product' ? 4 : 6
    );
    assert.equal((html.match(/data-stage-camera/g) || []).length, 1);
    assert.doesNotMatch(html, /\\(?:quad|frac|pi|operatorname)\b|\{\{[^}]+\}\}|undefined=/);
    assert.ok(
      story.assumptions.length &&
        story.sourceRefs.length &&
        (story.conclusion || story.conclusionTemplate)
    );
    const h = harness({ story, width: 360 });
    try {
      assert.deepEqual(
        [...h.sliders.keys()],
        story.variables.map(variable => variable.key)
      );
      assert.ok(h.seen.at(-1).html.includes('data-stage-model="' + id + '"'));
      h.play.onclick();
      h.advanceFrame(200);
      h.advanceFrame(200);
      const parameters = plain(h.player.getParameters()),
        previous = h.seen.at(-1),
        pending = [...h.frames.keys()];
      assert.ok(pending.length > 0);
      h.turnView(0);
      assert.deepEqual(plain(h.player.getParameters()), parameters);
      assert.equal(h.seen.at(-1).output, previous.output);
      assert.equal(h.seen.at(-1).options.storyFocus, previous.options.storyFocus);
      assert.notEqual(h.seen.at(-1).html, previous.html);
      assert.deepEqual([...h.frames.keys()], pending);
      h.advanceFrame(300);
    } finally {
      h.player.destroy();
    }
    assert.equal(h.frames.size, 0);
    assert.equal(h.camera.oninput, null);
    for (const input of h.sliders.values()) assert.equal(input.oninput, null);

    const reduced = harness({ story, reducedMotion: true, width: 500 });
    try {
      for (const [key, value] of Object.entries(edits[id])) {
        const input = reduced.sliders.get(key);
        input.value = String(value);
        input.oninput();
        assert.equal(reduced.player.getParameters()[key], value);
        assert.equal(reduced.seen.at(-1).parameters[key], value);
        assert.equal(
          reduced.seen.at(-1).output,
          Models.evaluate(id, reduced.player.getParameters()).output
        );
        assert.ok(reduced.seen.at(-1).html.includes('data-stage-model="' + id + '"'));
      }
      const parameters = plain(reduced.player.getParameters());
      reduced.turnView(100);
      assert.deepEqual(plain(reduced.player.getParameters()), parameters);
      assert.equal(reduced.frames.size, 0);
      if (id === 'vector-projection') {
        for (const key of ['vx', 'vy', 'vz']) {
          const input = reduced.sliders.get(key);
          input.value = '0';
          input.oninput();
        }
        const undefinedState = reduced.seen.at(-1);
        assert.equal(undefinedState.output, null);
        assert.doesNotMatch(
          undefinedState.html,
          /class="[^"]*\bstory-stage-scene\b|data-role="stage-vector-(?:projection|residual)"/
        );
        assert.match(undefinedState.html, /Choose a nonzero reference vector/);
        reduced.sliders.get('vx').value = '1';
        reduced.sliders.get('vx').oninput();
        assert.ok(reduced.seen.at(-1).html.includes('data-stage-model="vector-projection"'));
      }
    } finally {
      reduced.player.destroy();
    }
    assert.equal(reduced.frames.size, 0);
    for (const input of reduced.sliders.values()) assert.equal(input.oninput, null);
  }
});
