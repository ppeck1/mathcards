import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const SharedX = require('../src/workspace-shared-x.js');
const Modules = require('../src/playground-modules.js');

function definition(overrides = {}) {
  return {
    id: 'curve',
    version: '1',
    views: [{ id: 'graph' }],
    ports: [
      { id: 'input:x', key: 'x', direction: 'input', type: 'scalar', unit: '1', label: 'Input x' }
    ],
    validateParams(p) {
      const valid = Number.isFinite(p.x) && p.x >= -10 && p.x <= 10 && Number.isFinite(p.offset);
      return {
        valid,
        parameters: { ...p },
        errors: valid ? [] : [{ message: 'Use a finite x from −10 to 10.' }]
      };
    },
    evaluate: p => ({ valid: p.x !== p.offset, output: p.x === p.offset ? null : p.x + p.offset }),
    ...overrides
  };
}
function harness({
  module = definition(),
  parameters = [
    { x: 2, offset: 1 },
    { x: 7, offset: 4 }
  ],
  apply
} = {}) {
  const slots = parameters.map((p, index) => ({
    id: 'work-' + index,
    module,
    parameters: { ...p },
    view: { camera: 0.8, baseline: { x: 1, offset: 0 } }
  }));
  const calls = [];
  const shared = SharedX.create({
    getSlots: () => slots,
    apply(id, patch) {
      calls.push([id, { ...patch }]);
      const slot = slots.find(item => item.id === id);
      const checked = slot.module.validateParams({ ...slot.parameters, ...patch });
      const injected = apply?.(id, patch);
      if (injected) return injected;
      if (checked.valid) Object.assign(slot.parameters, checked.parameters);
      return checked;
    }
  });
  return { slots, calls, shared };
}

test('common x is opt-in, preserves independent inputs, and leaves other settings alone', () => {
  const h = harness();
  assert.equal(h.shared.getState().enabled, false);
  assert.equal(h.shared.inspect().available, true);
  h.slots[0].parameters.x = 3;
  h.shared.refresh('work-0');
  assert.equal(h.slots[1].parameters.x, 7);
  assert.equal(h.calls.length, 0);
  assert.equal(h.shared.enable('work-0').valid, true);
  assert.equal(h.shared.getState().enabled, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [3, 3]
  );
  h.slots[1].parameters.x = 6;
  h.slots[1].parameters.offset = 8;
  assert.equal(h.shared.refresh('work-1').valid, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [6, 6]
  );
  assert.equal(
    h.shared.enable('work-1').valid,
    true,
    'Repeated enable does not replace the independent snapshots.'
  );
  assert.equal(h.shared.disable().valid, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [3, 7]
  );
  assert.equal(
    h.slots[1].parameters.offset,
    8,
    'Changing coefficients while sharing remains an independent edit.'
  );
  assert.deepEqual(h.slots[1].view, { camera: 0.8, baseline: { x: 1, offset: 0 } });
  h.slots[0].parameters.x = 9;
  h.shared.refresh('work-0');
  assert.equal(h.slots[1].parameters.x, 7);
});

test('only matching graph modules with declared compatible scalar x inputs are offered', () => {
  for (const change of [
    slot => (slot.module = definition({ id: 'another-idea' })),
    slot => (slot.module = definition({ version: '2' })),
    slot => (slot.module = definition({ views: [{ id: 'geometry' }] })),
    slot => (slot.module = definition({ ports: [] })),
    slot => (slot.module = definition({ ports: [definition().ports[0], definition().ports[0]] })),
    slot =>
      (slot.module = definition({
        ports: [{ ...definition().ports[0], type: 'vector-component' }]
      })),
    slot => (slot.module = definition({ ports: [{ ...definition().ports[0], unit: 'm' }] }))
  ]) {
    const h = harness();
    change(h.slots[1]);
    assert.equal(h.shared.inspect().available, false);
    assert.equal(h.shared.enable().valid, false);
    assert.equal(h.calls.length, 0);
    assert.deepEqual(
      h.slots.map(slot => slot.parameters.x),
      [2, 7]
    );
  }
});

test('invalid ranges, undefined receiving calculations, and invalid initial inputs never overwrite the receiver', () => {
  for (const x of [20, NaN, Infinity, 4]) {
    const h = harness();
    h.slots[0].parameters.x = x;
    assert.equal(h.shared.enable().valid, false);
    assert.equal(h.shared.getState().enabled, false);
    assert.equal(h.slots[1].parameters.x, 7);
    assert.equal(h.calls.length, 0);
  }
});

test('a shared input pauses at a domain failure and resumes without clamping or losing originals', () => {
  const h = harness();
  h.shared.enable();
  h.slots[0].parameters.x = 4;
  assert.equal(h.shared.refresh('work-0').valid, false);
  assert.equal(h.shared.getState().phase, 'blocked');
  assert.equal(h.slots[1].parameters.x, 2);
  h.slots[0].parameters.x = 5;
  assert.equal(h.shared.refresh('work-0').valid, true);
  assert.equal(h.slots[1].parameters.x, 5);
  assert.equal(h.shared.disable().valid, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [2, 7]
  );
});

test('a module replacement releases the comparison without applying stale inputs to the replacement', () => {
  const h = harness();
  h.shared.enable();
  h.slots[0].parameters.x = 6;
  h.shared.refresh('work-0');
  h.slots[1].module = definition({ id: 'replacement' });
  h.slots[1].parameters.x = 9;
  assert.equal(h.shared.refresh().valid, true);
  assert.equal(h.shared.getState().enabled, false);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [2, 9]
  );
});

test('closing a visit restores independent x values, with no view or coefficient reset', () => {
  const h = harness();
  h.shared.enable('work-1');
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [7, 7]
  );
  h.slots[0].parameters.offset = 8;
  assert.equal(h.shared.destroy().valid, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [2, 7]
  );
  assert.equal(h.slots[0].parameters.offset, 8);
  assert.equal(h.shared.enable().valid, false);
  assert.equal(h.shared.destroy().valid, true);
});

test('rejected updates are reported without enabling the comparison or replacing independent values', () => {
  const h = harness({
    apply: () => ({ valid: false, errors: [{ message: 'Injected unavailable module.' }] })
  });
  assert.equal(h.shared.enable().valid, false);
  assert.equal(h.shared.getState().enabled, false);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [2, 7]
  );
});

test('sharing does not replace an invalid independent receiving input with a valid one', () => {
  const h = harness();
  h.slots[1].parameters.x = 20;
  assert.equal(h.shared.enable().valid, false);
  assert.equal(h.shared.getState().enabled, false);
  assert.equal(h.calls.length, 0);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [2, 20]
  );
});

test('failed shutdown exposes independent recovery data with valid coefficient edits intact', () => {
  let reject = false;
  const h = harness({ apply: () => (reject ? { valid: false } : null) });
  h.shared.enable();
  h.slots[0].parameters.x = 6;
  h.shared.refresh('work-0');
  h.slots[1].parameters.offset = 8;
  reject = true;
  const closed = h.shared.destroy();
  assert.equal(closed.valid, false);
  assert.deepEqual(closed.recovery, [
    { id: 'work-0', module_id: 'curve', module_version: '1', parameters: { x: 2, offset: 1 } },
    { id: 'work-1', module_id: 'curve', module_version: '1', parameters: { x: 7, offset: 8 } }
  ]);
  closed.recovery[0].parameters.x = 999;
  assert.equal(
    h.shared.destroy().recovery[0].parameters.x,
    2,
    'Recovery data cannot mutate the retained originals.'
  );
  reject = false;
  assert.equal(h.shared.destroy().valid, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [2, 7]
  );
});

test('recovery falls back to the last valid independent setup if changed coefficients reject the original x', () => {
  const base = definition();
  const module = definition({
    validateParams(p) {
      const checked = base.validateParams(p);
      return { ...checked, valid: checked.valid && p.x >= p.offset };
    }
  });
  const h = harness({ module });
  assert.equal(h.shared.enable('work-1').valid, true);
  h.slots[0].parameters.offset = 5;
  h.shared.refresh('work-0');
  const closed = h.shared.destroy();
  assert.equal(closed.valid, false);
  assert.deepEqual(closed.recovery[0].parameters, { x: 2, offset: 1 });
  assert.equal(module.validateParams(closed.recovery[0].parameters).valid, true);
  assert.deepEqual(
    h.slots[0].parameters,
    { x: 7, offset: 5 },
    'Failed shutdown leaves current values available until the host captures recovery.'
  );
});

test('synchronous host callbacks cannot reenter sharing or replace its independent snapshots', () => {
  let h,
    notifications = 0;
  h = harness({
    apply() {
      notifications++;
      assert.equal(h.shared.refresh('work-1').valid, false);
      return null;
    }
  });
  assert.equal(h.shared.enable().valid, true);
  h.slots[1].parameters.x = 6;
  assert.equal(h.shared.refresh('work-1').valid, true);
  assert.equal(h.shared.disable().valid, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [2, 7]
  );
  assert.equal(notifications, 4);
});

test('an unsuccessful release rolls back completed restores and remains available for retry', () => {
  let reject = false;
  const h = harness({
    apply: (id, patch) => (reject && id === 'work-1' && patch.x === 7 ? { valid: false } : null)
  });
  h.shared.enable();
  h.slots[0].parameters.x = 6;
  h.shared.refresh('work-0');
  reject = true;
  assert.equal(h.shared.disable().valid, false);
  assert.equal(h.shared.getState().enabled, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [6, 6]
  );
  reject = false;
  assert.equal(h.shared.disable().valid, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [2, 7]
  );
});

test('the real composition pair shares only x and retains opposite orders and independent settings', () => {
  const module = Modules.get('function-composition');
  const h = harness({
    module,
    parameters: [
      { ...module.defaults(), x: 3, order: 'f_after_g' },
      { ...module.defaults(), x: 5, order: 'g_after_f' }
    ]
  });
  assert.equal(h.shared.enable().valid, true);
  assert.deepEqual(
    h.slots.map(slot => module.evaluate(slot.parameters).output),
    [49, 19]
  );
  h.slots[1].parameters.x = 2;
  assert.equal(h.shared.refresh('work-1').valid, true);
  assert.deepEqual(
    h.slots.map(slot => module.evaluate(slot.parameters).output),
    [25, 9]
  );
  assert.equal(h.shared.disable().valid, true);
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.x),
    [3, 5]
  );
  assert.deepEqual(
    h.slots.map(slot => slot.parameters.order),
    ['f_after_g', 'g_after_f']
  );
});
