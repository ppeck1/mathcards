import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Session = require('../src/workspace-session.js');
const Links = require('../src/workspace-links.js');
const Runtime = require('../src/workspace-runtime.js');
const Modules = require('../src/playground-modules.js');
const clone = value => JSON.parse(JSON.stringify(value));

function definition(id, key = 'x') {
  return {
    id,
    version: '1',
    title: id,
    defaults: () => ({ [key]: 2 }),
    validateParams(p) {
      const valid =
        Object.keys(p).length === 1 &&
        typeof p[key] === 'number' &&
        Number.isFinite(p[key]) &&
        p[key] >= 0 &&
        p[key] <= 10;
      return {
        valid,
        parameters: { ...p },
        errors: valid ? [] : [{ message: 'Use one finite input from 0 to 10.' }]
      };
    },
    evaluate: p => ({ valid: true, output: p[key] * 2 }),
    views: [{ id: 'geometry' }, { id: 'graph' }],
    defaultView: 'geometry',
    ports: [
      { id: 'input:' + key, key, label: key, direction: 'input', type: 'scalar', unit: '1' },
      {
        id: 'output:output',
        key: 'output',
        label: 'Double',
        direction: 'output',
        type: 'scalar',
        unit: '1'
      }
    ]
  };
}
function harness(configuration = {}) {
  const definitions = [definition('alpha'), definition('beta'), definition('gamma', 'y')];
  const modules = configuration.modules || {
    get: id => definitions.find(module => module.id === id)
  };
  const inputs =
    configuration.slots ||
    ['alpha', 'beta'].map((id, index) => ({
      id: 'work-' + index,
      module_id: id,
      parameters: modules.get(id).defaults()
    }));
  const events = [],
    changes = [],
    controllers = [],
    tally = { mounted: 0, maximum: 0 };
  function mount(slot) {
    configuration.beforeMount?.(slot, events);
    events.push('mount:' + slot.id + ':' + slot.module.id);
    tally.mounted++;
    tally.maximum = Math.max(tally.maximum, tally.mounted);
    assert.equal(tally.mounted, 1, 'The previous host is destroyed before another mounts.');
    let state = { view: slot.module.defaultView, camera: 0.65, baseline: null, inspector: null },
      destroyed = false;
    const controller = {
      id: slot.id,
      parameters: slot.parameters,
      pause() {
        events.push('pause:' + slot.id);
      },
      getParameters() {
        return { ...slot.parameters };
      },
      getViewState() {
        return clone(state);
      },
      restoreViewState(next) {
        if (configuration.failRestore?.(slot))
          return { valid: false, errors: [{ message: 'Injected restore failure.' }] };
        state = clone(next);
        return { valid: true };
      },
      applyParameters(patch) {
        const checked = slot.module.validateParams({ ...slot.parameters, ...patch });
        if (checked.valid) Object.assign(slot.parameters, checked.parameters);
        return checked;
      },
      redraw() {
        events.push('redraw:' + slot.id);
      },
      refresh() {
        events.push('refresh:' + slot.id);
      },
      selectQuantities(keys) {
        return keys.length;
      },
      destroy() {
        if (destroyed) return;
        configuration.beforeDestroy?.(slot);
        destroyed = true;
        tally.mounted--;
        events.push('destroy:' + slot.id);
      }
    };
    configuration.decorateController?.(controller, slot);
    controllers.push(controller);
    return controller;
  }
  const session = Session.create({
    modules,
    slots: inputs,
    mount,
    onChange: (id, reason) => changes.push([id, reason])
  });
  return { session, inputs, modules, events, changes, controllers, tally };
}

function withChallenges(controller) {
  let progress = null;
  controller.getExperimentState = () => clone(progress);
  controller.setChallenge = state => {
    progress = clone(state);
  };
  controller.restoreExperimentState = state => {
    if (state.storyId === 'removed') return { valid: false };
    progress = clone(state);
    return { valid: true };
  };
}

test('prediction and return snapshots survive one-host switching without changing mathematical state', () => {
  const h = harness({ decorateController: withChallenges });
  const progress = {
    storyId: 'alpha-question',
    prediction: 'choice-b',
    phase: 'complete',
    backup: { parameters: { x: 9 } }
  };
  h.session.activate('work-0');
  h.session.controller('work-0').applyParameters({ x: 5 });
  h.controllers.at(-1).setChallenge(progress);
  assert.equal(h.session.activate('work-1').valid, true);
  assert.equal(h.session.controller('work-1').getExperimentState(), null);
  assert.deepEqual(h.session.controller('work-0').getExperimentState(), progress);
  assert.equal(h.session.activate('work-0').valid, true);
  assert.equal(h.session.controller('work-0').getParameters().x, 5);
  assert.deepEqual(h.session.controller('work-0').getExperimentState(), progress);
  const detached = h.session.controller('work-0').getExperimentState();
  detached.backup.parameters.x = 1;
  assert.equal(h.session.controller('work-0').getExperimentState().backup.parameters.x, 9);
  assert.equal(h.session.replaceModule('work-0', 'gamma').valid, true);
  assert.equal(h.session.controller('work-0').getExperimentState(), null);
  h.session.destroy();
});

test('rollback retains prediction progress while obsolete presentation cannot block valid inputs', () => {
  const h = harness({
    decorateController: withChallenges,
    beforeMount: slot => {
      if (slot.module.id === 'beta') throw new Error('Missing view');
    }
  });
  h.session.activate('work-0');
  h.controllers.at(-1).setChallenge({ storyId: 'keep', backup: { parameters: { x: 8 } } });
  assert.equal(h.session.activate('work-1').valid, false);
  assert.equal(h.session.controller('work-0').getExperimentState().storyId, 'keep');
  h.session.destroy();
  const stale = harness({
    decorateController: withChallenges,
    slots: [
      {
        id: 'work-0',
        module_id: 'alpha',
        parameters: { x: 7 },
        experimentState: { storyId: 'removed' }
      },
      { id: 'work-1', module_id: 'beta', parameters: { x: 2 } }
    ]
  });
  assert.equal(stale.session.activate('work-0').valid, true);
  assert.equal(stale.session.controller('work-0').getParameters().x, 7);
  assert.equal(stale.session.controller('work-0').getExperimentState(), null);
  stale.session.destroy();
});

test('a single mounted playground switches modules while keeping their inputs and exact view state', () => {
  const h = harness(),
    firstInput = h.inputs[0].parameters,
    secondInput = h.inputs[1].parameters;
  assert.equal(h.tally.mounted, 0);
  assert.equal(h.session.activate('work-0').valid, true);
  const a = h.session.controller('work-0'),
    b = h.session.controller('work-1');
  a.applyParameters({ x: 7 });
  const state = {
    view: 'graph',
    camera: 0.93,
    baseline: { x: 1.123456789012345 },
    inspector: null
  };
  a.restoreViewState(state);
  assert.equal(h.session.activate('work-1').valid, true);
  assert.deepEqual(a.getParameters(), { x: 7 });
  assert.deepEqual(a.getViewState(), state);
  assert.deepEqual(b.getParameters(), { x: 2 });
  b.applyParameters({ x: 4 });
  assert.equal(h.session.activate('work-0').valid, true);
  assert.deepEqual(h.session.getActiveController().getViewState(), state);
  assert.deepEqual(h.session.getActiveController().getParameters(), { x: 7 });
  assert.equal(h.session.getSlots()[0].parameters, firstInput);
  assert.equal(h.session.getSlots()[1].parameters, secondInput);
  assert.equal(h.session.controller('work-0'), a);
  assert.equal(h.tally.maximum, 1);
  const before = h.events.slice();
  h.session.activate('work-0');
  assert.deepEqual(h.events, before, 'Selecting the active module does not remount it.');
  h.session.destroy();
  h.session.destroy();
  assert.equal(h.tally.mounted, 0);
});

test('inactive receiving parameters remain connected data without mounting another playground', () => {
  const h = harness();
  h.session.activate('work-0');
  const wire = {
    sourceSlotId: 'work-0',
    sourcePortId: 'output:output',
    targetSlotId: 'work-1',
    targetPortId: 'input:x'
  };
  const link = Links.createSession({
    getSlots: () => h.session.getSlots(),
    apply: (id, p) => h.session.controller(id).applyParameters(p)
  });
  assert.equal(link.connect(wire).phase, 'linked');
  assert.deepEqual(h.inputs[1].parameters, { x: 4 });
  assert.equal(h.controllers.length, 1);
  h.session.controller('work-0').applyParameters({ x: 3 });
  link.refresh('work-0');
  assert.deepEqual(h.inputs[1].parameters, { x: 6 });
  assert.equal(h.controllers.length, 1);
  h.session.activate('work-1');
  assert.deepEqual(h.session.getActiveController().getParameters(), { x: 6 });
  assert.equal(h.tally.maximum, 1);
  link.destroy();
  h.session.destroy();
});

test('inactive edits reject unknown, nonfinite, accessor and invalid fields without changing prior state', () => {
  const h = harness();
  h.session.activate('work-0');
  const proxy = h.session.controller('work-1'),
    before = proxy.getParameters();
  let reads = 0;
  const accessor = {};
  Object.defineProperty(accessor, 'x', {
    enumerable: true,
    get() {
      reads++;
      return 3;
    }
  });
  for (const patch of [
    { z: 3 },
    { x: Infinity },
    { x: NaN },
    { x: null },
    { x: [] },
    { x: true },
    { x: -1 },
    { x: 11 },
    accessor,
    null,
    []
  ]) {
    assert.equal(proxy.applyParameters(patch).valid, false);
    assert.deepEqual(proxy.getParameters(), before);
  }
  assert.equal(reads, 0);
  assert.deepEqual(h.changes, [['work-0', 'activate']]);
  assert.equal(h.controllers.length, 1);
  h.session.destroy();
});

test('an incomplete live numeric edit can be inspected and corrected without losing its current view', () => {
  const h = harness();
  h.session.activate('work-0');
  const proxy = h.session.controller('work-0');
  const state = { view: 'graph', camera: 0.8, baseline: { x: 1 }, inspector: null };
  proxy.restoreViewState(state);
  // The real numeric control can briefly hold NaN while the field is empty.
  // This is a displayed error state, not a serializable module configuration.
  h.inputs[0].parameters.x = NaN;
  assert.ok(Number.isNaN(proxy.getParameters().x));
  assert.deepEqual(proxy.getViewState(), state);
  proxy.pause();
  assert.equal(h.session.activate('work-1').valid, false);
  assert.equal(h.session.getActiveId(), 'work-0');
  assert.equal(proxy.applyParameters({ x: 3 }).valid, true);
  assert.deepEqual(proxy.getParameters(), { x: 3 });
  assert.equal(h.session.activate('work-1').valid, true);
  h.session.destroy();
});

test('module replacement resets one slot in place and preserves the other module and pin', () => {
  const h = harness();
  h.session.activate('work-0');
  const a = h.session.controller('work-0'),
    b = h.session.controller('work-1'),
    input = h.inputs[1].parameters;
  const state = { view: 'graph', camera: 0.8, baseline: { x: 5 }, inspector: null };
  a.restoreViewState(state);
  b.applyParameters({ x: 8 });
  assert.equal(h.session.replaceModule('work-1', 'gamma').valid, true);
  assert.equal(h.controllers.length, 1, 'An inactive replacement is data only.');
  assert.equal(h.session.getSlots()[1].parameters, input);
  assert.deepEqual(input, { y: 2 });
  assert.equal(b.slug, 'gamma');
  assert.equal(h.session.getSlots()[1].module.id, 'gamma');
  assert.deepEqual(a.getViewState(), state);
  assert.equal(h.session.replaceModule('work-0', 'gamma').valid, true);
  assert.deepEqual(a.getParameters(), { y: 2 });
  assert.equal(a.slug, 'gamma');
  assert.equal(h.tally.maximum, 1);
  assert.deepEqual(a.getViewState(), {
    view: 'geometry',
    camera: 0.65,
    baseline: null,
    inspector: null
  });
  const before = h.controllers.length;
  assert.equal(h.session.replaceModule('work-0', 'missing').valid, false);
  assert.equal(h.controllers.length, before);
  h.session.destroy();
});

test('a failed target mount restores the prior selected module and preserves both exact snapshots', () => {
  let failed = false;
  const h = harness({
    beforeMount(slot) {
      if (slot.id === 'work-1' && !failed) {
        failed = true;
        throw new Error('Injected mount failure.');
      }
    }
  });
  h.session.activate('work-0');
  h.session.controller('work-0').applyParameters({ x: 8 });
  const state = { view: 'graph', camera: 0.23, baseline: { x: 3 }, inspector: null };
  h.session.controller('work-0').restoreViewState(state);
  const result = h.session.activate('work-1');
  assert.equal(result.valid, false);
  assert.equal(result.rolledBack, true);
  assert.equal(h.session.getActiveId(), 'work-0');
  assert.deepEqual(h.session.getActiveController().getParameters(), { x: 8 });
  assert.deepEqual(h.session.getActiveController().getViewState(), state);
  assert.deepEqual(h.session.controller('work-1').getParameters(), { x: 2 });
  assert.equal(h.tally.maximum, 1);
  assert.equal(h.session.activate('work-1').valid, true);
  h.session.destroy();
});

test('a failed active replacement restores its module identity, inputs, pin and camera', () => {
  const h = harness({ failRestore: slot => slot.module.id === 'gamma' });
  h.session.activate('work-0');
  const a = h.session.controller('work-0');
  a.applyParameters({ x: 6 });
  const state = { view: 'graph', camera: 0.42, baseline: { x: 1 }, inspector: null };
  a.restoreViewState(state);
  const result = h.session.replaceModule('work-0', 'gamma');
  assert.equal(result.valid, false);
  assert.equal(result.rolledBack, true);
  assert.equal(h.session.getSlots()[0].module.id, 'alpha');
  assert.equal(a.slug, 'alpha');
  assert.deepEqual(a.getParameters(), { x: 6 });
  assert.deepEqual(a.getViewState(), state);
  assert.equal(h.tally.mounted, 1);
  assert.equal(h.tally.maximum, 1);
  h.session.destroy();
});

test('rollback failure exposes a recovery snapshot rather than fabricating a mounted playground', () => {
  let mounts = 0;
  const h = harness({
    beforeMount(slot) {
      mounts++;
      if (mounts > 1) throw new Error('No host can mount.');
    }
  });
  h.session.activate('work-0');
  h.session.controller('work-0').applyParameters({ x: 9 });
  const result = h.session.activate('work-1');
  assert.equal(result.valid, false);
  assert.equal(result.rolledBack, false);
  assert.deepEqual(result.recovery.parameters, { x: 9 });
  assert.equal(result.recovery.module_id, 'alpha');
  assert.equal(h.session.getActiveId(), null);
  assert.equal(h.session.getActiveController(), null);
  assert.equal(h.tally.mounted, 0);
  h.session.destroy();
});

test('a controller that fails cleanup blocks new mounts until the session is reopened', () => {
  let fails = true;
  const h = harness({
    beforeDestroy() {
      if (fails) throw new Error('Injected close failure.');
    }
  });
  h.session.activate('work-0');
  const result = h.session.activate('work-1');
  assert.equal(result.valid, false);
  assert.equal(result.rolledBack, false);
  assert.equal(h.session.activate('work-1').valid, false);
  assert.equal(h.session.replaceModule('work-0', 'gamma').valid, false);
  assert.equal(h.controllers.length, 1);
  fails = false;
  h.session.destroy();
  assert.equal(h.tally.mounted, 0);
});

test('the saved-workspace runtime captures both modules through proxies while only one host exists', () => {
  const h = harness();
  h.session.activate('work-0');
  h.session.controller('work-1').applyParameters({ x: 4.123456789012345 });
  const state = { view: 'graph', camera: 0.9, baseline: { x: 1 }, inspector: null };
  h.session.controller('work-1').restoreViewState(state);
  const runtime = Runtime.create({
    modules: h.modules,
    getSlots: () => h.session.getSlots(),
    getConnection: () => null,
    replace() {
      throw new Error('Capture must not replace the workspace.');
    }
  });
  const snapshot = runtime.capture();
  assert.equal(snapshot.slots.length, 2);
  assert.equal(snapshot.slots[0].id, 'work-0');
  assert.equal(snapshot.slots[1].id, 'work-1');
  assert.equal(snapshot.slots[1].parameters.x, 4.123456789012345);
  assert.deepEqual(snapshot.slots[1].baseline, { x: 1 });
  assert.equal(snapshot.slots[1].view, 'graph');
  snapshot.slots[1].baseline.x = 10;
  assert.deepEqual(h.session.controller('work-1').getBaseline(), { x: 1 });
  assert.equal(h.controllers.length, 1);
  h.session.destroy();
});

test('real fractal zoom and chaos trace states survive selection without inventing an inspector for unopened modules', () => {
  const slots = ['fractal-geometry', 'chaos-theory'].map((id, i) => ({
    id: 'work-' + i,
    module_id: id,
    parameters: Modules.get(id).defaults()
  }));
  const h = harness({ modules: Modules, slots });
  assert.equal(h.session.controller('work-0').getViewState().inspector, null);
  assert.equal(h.session.controller('work-1').getViewState().inspector, null);
  h.session.activate('work-0');
  const fractal = {
    view: 'geometry',
    camera: 0.25,
    baseline: clone(slots[0].parameters),
    inspector: { kind: 'fractal', version: 1, zoom: 9, compare: true }
  };
  const chaos = {
    view: 'graph',
    camera: 0.8,
    baseline: clone(slots[1].parameters),
    inspector: { kind: 'chaos', version: 1, traceExpanded: true }
  };
  assert.equal(h.session.controller('work-0').restoreViewState(fractal).valid, true);
  assert.equal(h.session.controller('work-1').restoreViewState(chaos).valid, true);
  h.session.activate('work-1');
  assert.deepEqual(h.session.getActiveController().getViewState(), chaos);
  h.session.activate('work-0');
  assert.deepEqual(h.session.getActiveController().getViewState(), fractal);
  assert.equal(
    h.session.controller('work-1').restoreViewState({
      ...chaos,
      inspector: { kind: 'fractal', version: 1, zoom: 9, compare: true }
    }).valid,
    false
  );
  assert.deepEqual(h.session.controller('work-1').getViewState(), chaos);
  assert.equal(h.tally.maximum, 1);
  h.session.destroy();
});

test('the browser entry is inert and destroyed or malformed sessions cannot mount another host', () => {
  const source = fs.readFileSync(new URL('../src/workspace-session.js', import.meta.url), 'utf8');
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.AtlasWorkspaceSession.create, 'function');
  assert.doesNotMatch(
    source,
    /requestAnimationFrame|setTimeout\s*\(|setInterval\s*\(|localStorage|fetch\s*\(/
  );
  const h = harness();
  h.session.activate('work-0');
  const proxy = h.session.controller('work-0');
  h.session.destroy();
  assert.equal(h.session.activate('work-1').valid, false);
  assert.equal(proxy.applyParameters({ x: 3 }).valid, false);
  assert.throws(() => proxy.getParameters(), /closed/);
  assert.equal(h.controllers.length, 1);
  assert.throws(
    () =>
      harness({
        slots: [
          { id: 'work-1', module_id: 'alpha', parameters: { x: 2 } },
          { id: 'work-0', module_id: 'beta', parameters: { x: 2 } }
        ]
      }),
    /work-0/
  );
  assert.throws(
    () =>
      harness({
        slots: [
          { id: 'work-0', module_id: 'alpha', parameters: Object.freeze({ x: 2 }) },
          { id: 'work-1', module_id: 'beta', parameters: { x: 2 } }
        ]
      }),
    /mutable/
  );
});
