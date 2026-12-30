import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const loader = readFileSync(new URL('../src/web-loading.js', import.meta.url), 'utf8');

function start(elapsed) {
  const events = {};
  const main = {
    querySelector: () => ({ isConnected: true }),
    hasAttribute: name => name === 'data-app-ready' && main.ready,
    append: progress => (main.progress = progress)
  };
  const document = {
    getElementById: () => main,
    createElement: () => ({ setAttribute() {} }),
    querySelectorAll: () => [1, 2, 3],
    querySelector: () => ({ sheet: { cssRules: [{}] } }),
    addEventListener: (name, handler) => (events[name] = handler),
    removeEventListener: name => delete events[name]
  };
  runInNewContext(loader, {
    document,
    window: document,
    performance: { now: () => elapsed },
    setTimeout(callback, delay) {
      events.tick = callback;
      events.delay = delay;
    },
    clearTimeout: () => delete events.tick
  });
  return { events, main };
}

test('waiting for styles counts toward progress and completed scripts are counted', () => {
  for (const [elapsed, delay] of [
    [0, 1500],
    [450, 1050],
    [2300, 0]
  ]) {
    const { events, main } = start(elapsed);
    assert.equal(events.delay, delay);
    events.load({ target: { matches: () => true } });
    events.tick();
    assert.equal(main.progress.value, 1);
    assert.equal(main.progress.max, 3);
  }
});

test('a fast launch cancels progress without adding anything to the running page', () => {
  const { events, main } = start(25);
  main.ready = true;
  events.DOMContentLoaded();
  assert.equal(events.tick, undefined);
  assert.equal(main.progress, undefined);
});
