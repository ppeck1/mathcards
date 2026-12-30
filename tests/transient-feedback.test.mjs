import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
function fixture() {
  const status = { textContent: '' };
  const toast = { hidden: true, textContent: '' };
  const timers = new Map(),
    listeners = new Map();
  let next = 0;
  const context = vm.createContext({
    document: {
      getElementById: id => ({ toast, 'notice-status': status })[id],
      addEventListener(name, handler, capture) {
        listeners.set(name, { handler, capture });
      }
    },
    clearTimeout: id => timers.delete(id),
    setTimeout: callback => {
      timers.set(++next, callback);
      return next;
    }
  });
  const start = source.indexOf('function message('),
    end = source.indexOf('\nfunction download(', start);
  assert.ok(start >= 0 && end > start);
  const registration = source
    .split('\n')
    .find(line => line.startsWith("['pointerdown','keydown'].forEach"));
  assert.ok(registration);
  vm.runInContext(source.slice(start, end) + '\n' + registration, context);
  return { toast, status, timers, listeners, context };
}
test('transient feedback remains visible at rest and dismisses on the next interaction without consuming it', () => {
  const h = fixture();
  for (const name of ['pointerdown', 'keydown']) {
    h.context.message('Workspace saved.');
    assert.equal(h.toast.hidden, false);
    assert.equal(h.status.textContent, 'Workspace saved.');
    assert.equal(h.timers.size, 1);
    const event = {
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      }
    };
    assert.equal(h.listeners.get(name).capture, true);
    h.listeners.get(name).handler(event);
    assert.equal(h.toast.hidden, true);
    assert.equal(h.toast.textContent, 'Workspace saved.');
    assert.equal(h.timers.size, 0);
    assert.equal(h.status.textContent, '');
    assert.equal(event.defaultPrevented, false);
  }
});

test('a programmatic focus handoff does not erase a newly displayed route explanation', () => {
  const h = fixture();
  h.context.message('That section or example is unavailable.');
  h.listeners.get('focusin')?.handler({ type: 'focusin' });
  assert.equal(h.toast.hidden, false);
  assert.equal(h.toast.textContent, 'That section or example is unavailable.');
  h.listeners.get('keydown').handler({ type: 'keydown' });
  assert.equal(h.toast.hidden, true);
});
test('replacing a notice cancels the earlier timer and preserves the authored announcement policy', () => {
  const h = fixture();
  h.context.message('Earlier notice.');
  const oldTimer = [...h.timers.keys()][0];
  h.context.message('Persistent inline feedback already announced this.', { announce: false });
  assert.equal(h.timers.has(oldTimer), false);
  assert.equal(h.timers.size, 1);
  assert.equal(h.status.textContent, '');
  assert.equal(h.toast.hidden, false);
  [...h.timers.values()][0]();
  assert.equal(h.toast.hidden, true);
});
