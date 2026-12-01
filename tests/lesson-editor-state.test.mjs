import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const appSource = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const playgroundSource = fs.readFileSync(new URL('../src/playground.js', import.meta.url), 'utf8');
const editorSource = appSource.slice(
  appSource.indexOf('function captureEditor('),
  appSource.indexOf('function rememberLesson(')
);
const resetControlStart = playgroundSource.indexOf("root.querySelector('[data-reset]').onclick=");
const controlSource = playgroundSource.slice(
  playgroundSource.lastIndexOf(
    "root.querySelectorAll('[data-param]').forEach(input=>{",
    resetControlStart
  ),
  resetControlStart
);

function freeze(value) {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}
const plain = value => JSON.parse(JSON.stringify(value));
const viewState = () => ({ view: 'graph', camera: 0.4, baseline: { start: 1 }, inspector: null });
const controller = { getViewState: viewState };

// The fixture has a cross-field constraint so finite input alone is not enough
// to qualify a record for persistence. Its numeric editor may also be empty.
function moduleFixture() {
  return {
    defaults: () => ({ mode: 'bounded', start: 2, end: 8 }),
    validateParams: p => ({
      valid:
        ['bounded', 'free'].includes(p.mode) &&
        Number.isFinite(p.start) &&
        Number.isFinite(p.end) &&
        (p.mode === 'free' || p.start <= p.end)
    })
  };
}

// Native Event objects run through both property handlers and listeners. This
// adapter models dispatch, not layout, browser input sanitization or focus.
class Field extends EventTarget {
  constructor(key, value, kind = 'number', checked = false) {
    super();
    this.dataset = { param: key };
    this.tagName = kind === 'select' ? 'SELECT' : 'INPUT';
    this.type = kind === 'select' ? 'select-one' : kind;
    this.value = value;
    this.checked = checked;
  }
  dispatchEvent(event) {
    super.dispatchEvent(event);
    this['on' + event.type]?.(event);
    return !event.defaultPrevented;
  }
}

function hostFixture(fields) {
  return {
    querySelectorAll(selector) {
      if (selector === '[data-param]') return fields;
      const key = /^\[data-param="([^"]+)"\]$/.exec(selector)?.[1];
      if (key) return fields.filter(field => field.dataset.param === key);
      assert.equal(
        selector,
        'input[type="number"][data-param],select[data-param],input[type="checkbox"][data-param]'
      );
      return fields.filter(
        field => field.tagName === 'SELECT' || ['number', 'checkbox'].includes(field.type)
      );
    }
  };
}

function helpers(extra = {}) {
  const context = vm.createContext({ Event, ...extra });
  vm.runInContext(editorSource, context, { filename: 'app-editor-helpers.js' });
  return context;
}

test('an unfinished number retains the last valid record and snapshots every editable raw field', () => {
  const module = moduleFixture();
  const previous = freeze({ parameters: module.defaults(), viewState: viewState(), draft: null });
  const parameters = freeze({ mode: 'free', start: NaN, end: 9.125 });
  const fields = [
    new Field('start', ''),
    new Field('end', '9.125'),
    new Field('mode', 'free', 'select'),
    new Field('enabled', 'on', 'checkbox', false),
    new Field('start', '2', 'range')
  ];
  const h = helpers();
  const captured = h.captureEditor(module, parameters, controller, previous, hostFixture(fields));
  assert.deepEqual(plain(captured.parameters), previous.parameters);
  assert.notEqual(captured.parameters, previous.parameters);
  assert.deepEqual(plain(captured.draft), [
    { key: 'start', value: '', kind: 'number' },
    { key: 'end', value: '9.125', kind: 'number' },
    { key: 'mode', value: 'free', kind: 'select' },
    { key: 'enabled', value: 'on', kind: 'checkbox', checked: false }
  ]);
  fields[0].value = '100';
  fields[2].value = 'bounded';
  fields[3].checked = true;
  assert.equal(captured.draft[0].value, '');
  assert.equal(captured.draft[2].value, 'free');
  assert.equal(captured.draft[3].checked, false);
  assert.equal(Number.isNaN(parameters.start), true);
  assert.equal(previous.draft, null);
});

test('finite but cross-field-invalid input cannot replace a valid record, with defaults on first capture', () => {
  const h = helpers();
  const module = moduleFixture();
  const parameters = freeze({ mode: 'bounded', start: 9, end: 2 });
  const host = hostFixture([new Field('start', '9'), new Field('end', '2')]);
  for (const previous of [null, freeze({ parameters: { mode: 'free', start: 4, end: 1 } })]) {
    const captured = h.captureEditor(module, parameters, controller, previous, host);
    assert.deepEqual(plain(captured.parameters), previous?.parameters || module.defaults());
    assert.equal(module.validateParams(captured.parameters).valid, true);
    assert.equal(captured.draft.length, 2);
  }
});

test('nonfinite numbers cannot enter retained parameters even if a module validator accepts them', () => {
  const h = helpers();
  const module = { defaults: () => ({ x: 3 }), validateParams: () => ({ valid: true }) };
  for (const x of [NaN, Infinity, -Infinity]) {
    const captured = h.captureEditor(module, freeze({ x }), controller, null, null);
    assert.deepEqual(plain(captured.parameters), { x: 3 });
    assert.equal(captured.draft, null);
  }
});

test('inactive editors retain pending drafts until a valid mounted edit clears them', () => {
  const h = helpers();
  const module = moduleFixture();
  const draft = freeze([
    { key: 'mode', kind: 'select', value: 'free' },
    { key: 'start', kind: 'number', value: '' }
  ]);
  const previous = freeze({ parameters: module.defaults(), viewState: viewState(), draft });
  for (const parameters of [module.defaults(), { ...module.defaults(), start: NaN }]) {
    const captured = h.captureEditor(module, freeze(parameters), controller, previous, null);
    assert.deepEqual(plain(captured.draft), draft);
    assert.deepEqual(plain(captured.parameters), previous.parameters);
  }
  const valid = freeze({ mode: 'free', start: 7, end: 3 });
  const captured = h.captureEditor(module, valid, controller, previous, hostFixture([]));
  assert.equal(captured.draft, null);
  assert.deepEqual(plain(captured.parameters), valid);
  assert.notEqual(captured.parameters, valid);
  assert.deepEqual(plain(previous.draft), draft);
});

test('draft replay selects the formula before finite edits, then restores the unfinished number', () => {
  const module = moduleFixture();
  const parameters = module.defaults();
  const fields = [
    new Field('start', '2'),
    new Field('end', '8'),
    new Field('mode', 'bounded', 'select')
  ];
  const host = hostFixture(fields);
  const draft = freeze([
    { key: 'start', value: '', kind: 'number' },
    { key: 'end', value: '1.25', kind: 'number' },
    { key: 'mode', value: 'free', kind: 'select' },
    { key: 'missing', value: '99', kind: 'number' }
  ]);
  const events = [];
  const records = [];
  let previous = { parameters: module.defaults(), viewState: viewState(), draft: null };
  const h = helpers({
    root: host,
    p: parameters,
    disposed: false,
    interacting: false,
    manual() {},
    follower: { settle() {} },
    draw() {
      previous = h.captureEditor(module, parameters, controller, previous, host);
      records.push(plain(previous.parameters));
    }
  });
  // Use the production binding, where SELECT and number edits update the model
  // on input. A change-only replay would leave the formula's select stale.
  vm.runInContext(controlSource, h, { filename: 'playground-native-control-bindings.js' });
  for (const field of fields) {
    for (const type of ['input', 'change']) {
      field.addEventListener(type, event => {
        assert.equal(event instanceof Event, true);
        assert.equal(event.bubbles, true);
        events.push(field.dataset.param + ':' + type);
      });
    }
  }
  h.restoreEditorDraft(host, draft);
  assert.deepEqual(events, ['mode:input', 'mode:change', 'end:input', 'start:input']);
  assert.equal(parameters.mode, 'free');
  assert.equal(parameters.end, 1.25);
  assert.equal(Number.isNaN(parameters.start), true);
  assert.equal(fields[0].value, '');
  assert.equal(records.length, 3);
  assert.equal(
    records.every(record => module.validateParams(record).valid),
    true
  );
  assert.deepEqual(records.at(-1), { mode: 'free', start: 2, end: 1.25 });
  assert.deepEqual(plain(previous.draft), [
    { key: 'start', value: '', kind: 'number' },
    { key: 'end', value: '1.25', kind: 'number' },
    { key: 'mode', value: 'free', kind: 'select' }
  ]);
  assert.equal(draft[0].key, 'start', 'Sorting for replay must not reorder the stored snapshot.');
});

test('checkbox drafts restore checked state through change without overwriting their value', () => {
  const h = helpers();
  const field = new Field('enabled', 'on', 'checkbox', true);
  const draft = freeze([
    { key: 'enabled', kind: 'checkbox', value: 'saved-label', checked: false }
  ]);
  const changes = [];
  field.addEventListener('change', event => changes.push([field.checked, event.bubbles]));
  h.restoreEditorDraft(hostFixture([field]), draft);
  assert.equal(field.checked, false);
  assert.equal(field.value, 'on');
  assert.deepEqual(changes, [[false, true]]);
  assert.deepEqual(plain(draft), [
    { key: 'enabled', kind: 'checkbox', value: 'saved-label', checked: false }
  ]);
});

test('unmounted hosts, absent drafts and missing or noneditor fields do not emit edits', () => {
  const h = helpers();
  const fields = [new Field('x', '4'), new Field('range-only', '2', 'range')];
  const host = hostFixture(fields);
  for (const field of fields) {
    field.addEventListener('input', () => assert.fail('No field should receive an edit.'));
    field.addEventListener('change', () => assert.fail('No field should receive an edit.'));
  }
  const draft = freeze([
    { key: 'missing', kind: 'number', value: '8' },
    { key: 'range-only', kind: 'number', value: '9' }
  ]);
  assert.doesNotThrow(() => h.restoreEditorDraft(null, draft));
  assert.doesNotThrow(() => h.restoreEditorDraft(host, null));
  h.restoreEditorDraft(host, draft);
  assert.deepEqual(
    fields.map(field => field.value),
    ['4', '2']
  );
});
