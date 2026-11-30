import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const input = createRequire(import.meta.url)('../src/scene-input.js');

// A delegated stage fixture keeps the input contract independent of a renderer.
function fixture({ value = 3, step = '.1', disabled = false } = {}) {
  const listeners = new Map(),
    calls = [],
    dataset = {
      dragParam: 'amount',
      dragMin: '-10',
      dragMax: '10',
      dragX0: '100',
      dragX1: '500',
      dragMode: 'absolute'
    };
  if (step !== undefined) dataset.dragStep = step;
  const handle = {
    dataset,
    getAttribute: name => (name === 'aria-disabled' && disabled ? 'true' : null)
  };
  const target = { closest: selector => (selector === '[data-drag-param]' ? handle : null) };
  const stage = {
    dataset: {},
    contains: node => node === handle,
    addEventListener: (name, fn) => listeners.set(name, fn),
    removeEventListener: (name, fn) => {
      if (listeners.get(name) === fn) listeners.delete(name);
    }
  };
  let current = value;
  const binding = input.bind(stage, {
    getValue: key => (key === 'amount' ? current : NaN),
    onStart: meta => calls.push(['start', meta.source]),
    onChange: (key, next, meta) => {
      current = next;
      calls.push(['change', key, next, meta.source]);
    },
    onEnd: meta => calls.push(['end', meta.source])
  });
  function press(key, extra = {}) {
    const event = {
      key,
      target,
      shiftKey: false,
      ctrlKey: false,
      altKey: false,
      metaKey: false,
      isComposing: false,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...extra
    };
    listeners.get('keydown')?.(event);
    return event;
  }
  return { press, calls, binding, listeners, handle, stage, current: () => current };
}

test('delegated arrows, large steps and endpoints update one declared parameter', () => {
  const f = fixture();
  for (const [key, extra, expected] of [
    ['ArrowRight', {}, 3.1],
    ['ArrowUp', { shiftKey: true }, 4.1],
    ['PageDown', {}, 3.1],
    ['PageUp', { shiftKey: true }, 4.1],
    ['Home', {}, -10],
    ['End', {}, 10]
  ]) {
    assert.equal(f.press(key, extra).defaultPrevented, true);
    assert.equal(f.current(), expected);
  }
  assert.equal(f.calls.length, 18);
  assert.deepEqual(f.calls[0], ['start', 'keyboard']);
  assert.deepEqual(f.calls[1], ['change', 'amount', 3.1, 'keyboard']);
  assert.deepEqual(f.calls[2], ['end', 'keyboard']);
});

test('navigation and browser or assistive shortcuts never edit or pause a module', () => {
  const f = fixture();
  for (const key of ['Tab', 'Escape', 'Enter', ' ', 'a', 'Arrow']) {
    assert.equal(f.press(key).defaultPrevented, false, key);
  }
  for (const extra of [
    { ctrlKey: true },
    { metaKey: true },
    { altKey: true },
    { isComposing: true }
  ]) {
    for (const key of ['ArrowRight', 'Home', 'PageUp'])
      assert.equal(f.press(key, extra).defaultPrevented, false);
  }
  f.press('ArrowRight', { defaultPrevented: true });
  f.press('ArrowRight', { target: { closest: () => null } });
  f.press('ArrowRight', { target: { closest: () => ({ dataset: f.handle.dataset }) } });
  assert.equal(f.current(), 3);
  assert.deepEqual(f.calls, []);
});

test('endpoint keys consume navigation without rewriting values or restarting motion', () => {
  const high = fixture({ value: 10 }),
    low = fixture({ value: -10 });
  for (const key of ['ArrowRight', 'ArrowUp', 'PageUp', 'End'])
    assert.equal(high.press(key).defaultPrevented, true);
  for (const key of ['ArrowLeft', 'ArrowDown', 'PageDown', 'Home'])
    assert.equal(low.press(key).defaultPrevented, true);
  assert.deepEqual(high.calls, []);
  assert.deepEqual(low.calls, []);
});

test('invalid or disabled handles are inert and destroy removes delegated listeners', () => {
  for (const step of ['0', '-1', 'NaN', 'Infinity', '']) {
    const f = fixture({ step });
    assert.equal(f.press('ArrowRight').defaultPrevented, false, step);
    assert.equal(f.current(), 3);
    assert.deepEqual(f.calls, []);
  }
  const disabled = fixture({ disabled: true });
  assert.equal(disabled.press('ArrowRight').defaultPrevented, false);
  assert.deepEqual(disabled.calls, []);
  const f = fixture();
  f.binding.destroy();
  assert.equal(f.listeners.size, 0);
  f.press('ArrowRight');
  assert.equal(f.current(), 3);
});
