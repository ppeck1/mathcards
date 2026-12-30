import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Continuity = require('../src/workspace-continuity.js');
const Modules = require('../src/playground-modules.js');
const Stories = require('../src/story-library.js');
const Session = require('../src/workspace-session.js');
const SharedX = require('../src/workspace-shared-x.js');
const composition = Modules.get('function-composition');

function sessionFor({ slots }) {
  return Session.create({
    modules: Modules,
    slots: slots.map((item, index) => ({ ...item, id: 'work-' + index, module_id: item.slug })),
    mount() {
      throw new Error('A parked comparison should not mount a renderer.');
    }
  });
}
function lesson(x = 4) {
  const parameters = { ...composition.defaults(), order: 'g_after_f', x };
  const viewState = {
    view: 'graph',
    camera: 0.38,
    baseline: { ...parameters, x: 1 },
    inspector: null
  };
  return Continuity.fromLesson(
    composition,
    { kind: 'lab', parameters },
    { getViewState: () => viewState }
  );
}

test('Compare starts on A with the selected graph, camera and pin, and reverses only B', () => {
  const pair = lesson();
  assert.equal(pair.activeSlot, 'work-0');
  const [a, b] = pair.slots;
  assert.deepEqual(a.parameters, { ...b.parameters, order: 'g_after_f' });
  assert.equal(b.parameters.order, 'f_after_g');
  assert.equal(a.viewState.baseline.x, 1);
  assert.equal(a.viewState.view, 'graph');
  assert.deepEqual(b.viewState, { ...a.viewState, baseline: null });
  const session = sessionFor(pair);
  assert.deepEqual(session.controller('work-0').getViewState(), a.viewState);
  assert.equal(session.controller('work-1').applyParameters({ x: 0 }).valid, true);
  assert.deepEqual(
    session.getSlots().map(slot => slot.parameters.x),
    [4, 0]
  );
  session.destroy();
});

test('every story produces valid workspace views without leaking story-only fields', () => {
  const stories = Stories.all();
  assert.equal(stories.length, Modules.list().length);
  for (const story of stories) {
    const module = Modules.get(story.slug);
    const pair = Continuity.fromLesson(
      module,
      { kind: 'story', parameters: story.parameters },
      {
        getViewState: () => ({
          step: 2,
          presentation: 'story',
          camera: 0.05,
          focus: 'x',
          quantities: ['x'],
          inspector: null
        })
      },
      story
    );
    const session = sessionFor(pair);
    for (const slot of session.getSlots()) {
      const view = slot.controller.getViewState();
      assert.equal(view.camera, 0.15, module.id);
      assert.equal(view.baseline, null);
      const mode = story.presentation?.stage === 'spatial' ? 'spatial' : story.view;
      assert.equal(
        view.view,
        module.views.some(v => v.id === mode) ? mode : module.defaultView,
        module.id
      );
    }
    session.destroy();
  }
});

test('every declared playground view transfers to A with an independent peer', () => {
  for (const module of Modules.list()) {
    for (const { id: view } of module.views) {
      const parameters = module.defaults();
      const state = { view, camera: 0.44, baseline: { ...parameters }, inspector: null };
      const pair = Continuity.fromLesson(
        module,
        { kind: 'lab', parameters },
        { getViewState: () => state }
      );
      const session = sessionFor(pair);
      assert.deepEqual(session.controller('work-0').getViewState(), state, module.id);
      assert.deepEqual(
        session.controller('work-1').getViewState(),
        { ...state, baseline: null },
        module.id
      );
      session.destroy();
    }
  }
});

test('resume swaps the whole pair, including unfinished input, challenge, pin and selected module', () => {
  const memory = Continuity.create(),
    original = lesson();
  Object.assign(original, { activeSlot: 'work-1', overlay: false, selectedId: 'saved' });
  original.slots[0].experimentState = { previous: { parameters: { x: 3 } } };
  original.slots[1].draft = [{ kind: 'number', key: 'x', value: '' }];
  const before = structuredClone(original);
  memory.park(original);
  original.slots[0].viewState.baseline.x = 10;
  memory.start(lesson(2));
  const next = memory.take();
  assert.equal(next.slots[0].parameters.x, 2);
  memory.park(next);
  memory.start(lesson(3));
  memory.park(memory.take());
  assert.equal(memory.resume(-1), false);
  assert.equal(memory.resume(1), true);
  assert.deepEqual(memory.take(), before);
  assert.deepEqual(
    memory.list().map(pair => pair.slots[0].parameters.x),
    [3, 2]
  );
  assert.equal(Continuity.create().take(), null);
});

test('a failed replacement keeps the original snapshot, successful replacement archives once', () => {
  const memory = Continuity.create();
  memory.park(lesson(1));
  memory.park(lesson(2));
  assert.deepEqual(memory.take(), lesson(1));
  assert.equal(memory.list().length, 0);
  memory.park(lesson(1));
  memory.archive();
  memory.archive();
  assert.deepEqual(memory.list(), [lesson(1)]);
  assert.equal(memory.take(), null);
});

test('replaying a shared comparison keeps the displayed x and both original inputs', () => {
  const pair = lesson(2);
  pair.slots[1].parameters.x = -1;
  const session = sessionFor(pair);
  const shared = SharedX.create({
    getSlots: () => session.getSlots(),
    apply: (id, p) => session.controller(id).applyParameters(p)
  });
  const inputs = () => session.getSlots().map(slot => slot.parameters.x);
  const restore = value =>
    Continuity.restoreSharing({ shared: { sourceSlotId: 'work-1', value } }, shared, session);
  assert.equal(restore(3), undefined);
  assert.equal(shared.getState().sourceSlotId, 'work-1');
  assert.deepEqual(inputs(), [3, 3]);
  assert.ok(shared.disable().valid);
  assert.deepEqual(inputs(), [2, -1]);
  assert.ok(restore(NaN));
  assert.equal(shared.getState().enabled, false);
  assert.deepEqual(inputs(), [2, -1]);
  session.destroy();
});

test('a quantity link is replayed through the connection panel and reports a rejected link', () => {
  const connection = {
    sourceSlotId: 'work-1',
    targetSlotId: 'work-0',
    sourcePortId: 'input:x',
    targetPortId: 'input:x'
  };
  const replay = restored =>
    Continuity.restoreSharing({ connection }, null, null, {
      restoreConnection(descriptor) {
        assert.deepEqual(descriptor, connection);
        return { restored, error: { reason: 'Unavailable input' } };
      }
    });
  assert.equal(replay(true), undefined);
  assert.equal(replay(false), 'Unavailable input');
});
