import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Starters = require('../src/workspace-starters.js');
const Models = require('../src/models.js');
const Modules = require('../src/playground-modules.js');
const Session = require('../src/workspace-session.js');
const clone = value => structuredClone(value);
const slots = input =>
  input.map(item => ({ module: { id: item.slug }, parameters: item.parameters }));

test('the composition starter uses the same two actual functions in opposite orders', () => {
  const pair = Starters.compositionPair(Models);
  assert.deepEqual(
    pair.map(item => item.slug),
    ['function-composition', 'function-composition']
  );
  assert.deepEqual(
    pair.map(item => item.parameters.order),
    ['f_after_g', 'g_after_f']
  );
  assert.deepEqual(
    pair.map(item => Models.evaluate(item.slug, item.parameters).output),
    [49, 19]
  );
  for (const x of [-3, 0, 2, 3]) {
    const [a, b] = pair.map(item => Models.evaluate(item.slug, { ...item.parameters, x }));
    assert.equal(a.output, (2 * x + 1) ** 2);
    assert.equal(b.output, 2 * x ** 2 + 1);
  }
});

test('complete graph records are independent across slots and repeated starter requests', () => {
  const defaults = Models.defaults('function-composition');
  const before = clone(defaults);
  const pair = Starters.compositionPair(Models);
  const again = Starters.compositionPair(Models);
  for (const item of pair) {
    assert.deepEqual(item.viewState, {
      view: 'graph',
      camera: 0.65,
      baseline: null,
      inspector: null
    });
    assert.equal(Models.validateParams(item.slug, item.parameters).valid, true);
  }
  assert.notEqual(pair[0].parameters, pair[1].parameters);
  assert.notEqual(pair[0].viewState, pair[1].viewState);
  assert.notEqual(pair[0].parameters, again[0].parameters);
  assert.notEqual(pair[0].viewState, again[0].viewState);
  pair[0].parameters.x = 1.25;
  pair[0].viewState.camera = 0.37;
  assert.equal(pair[1].parameters.x, 3);
  assert.equal(again[0].parameters.x, 3);
  assert.equal(pair[1].viewState.camera, 0.65);
  assert.equal(again[0].viewState.camera, 0.65);
  assert.deepEqual(defaults, before);
  assert.deepEqual(Models.defaults('function-composition'), before);
  assert.equal(Modules.get('function-composition').defaultView, 'spatial');
});

test('comparison labels identify valid orders without inventing labels for other modules', () => {
  assert.equal(Starters.resultLabel('function-composition', { order: 'f_after_g' }), 'f(g(x))');
  assert.equal(Starters.resultLabel('function-composition', { order: 'g_after_f' }), 'g(f(x))');
  for (const order of ['unknown', 'toString', 'constructor', '__proto__'])
    assert.equal(Starters.resultLabel('function-composition', { order }), '');
  assert.equal(Starters.resultLabel('linear-model', {}), '');
});

test('the introduction follows current functions and does not imply linked inputs', () => {
  const pair = Starters.compositionPair(Models);
  const intro = () => Starters.comparisonIntro(slots(pair));
  assert.match(intro(), /f\(x\) = x² and g\(x\) = 2x \+ 1/);
  pair[0].parameters.x = 3.125;
  assert.match(intro(), /in both orders/);
  assert.doesNotMatch(intro(), /same input|linked|49|19/);
  pair[0].parameters.a = 2;
  assert.equal(intro(), '', 'The two slots no longer represent the same two functions.');
  pair[1].parameters.a = 2;
  assert.match(intro(), /same two functions in opposite orders/);
  assert.doesNotMatch(intro(), /x² and g\(x\) = 2x \+ 1/);
  pair[1].parameters.order = pair[0].parameters.order;
  assert.equal(intro(), '');
  for (const order of ['unknown', 'toString', 'constructor', '__proto__']) {
    pair[1].parameters.order = order;
    assert.equal(intro(), '');
  }
  pair[1].parameters.order = 'g_after_f';
  pair[0].parameters.a = pair[1].parameters.a = NaN;
  assert.equal(intro(), '');
  assert.equal(Starters.comparisonIntro([]), '');
  assert.equal(Starters.comparisonIntro([{ module: { id: 'linear-model' } }]), '');
});

test('selectors follow changes to composition order and keep other module titles', () => {
  const [a, b] = slots(Starters.compositionPair(Models));
  assert.equal(Starters.moduleName(a), 'g first, then f');
  assert.equal(Starters.moduleName(b), 'f first, then g');
  b.parameters.order = 'f_after_g';
  assert.equal(Starters.moduleName(b), Starters.moduleName(a));
  assert.equal(Starters.moduleName({ module: { id: 'vector', title: 'Vector' } }), 'Vector');
});

test('the source loads as a browser classic script without DOM or Node capabilities', () => {
  const source = fs.readFileSync(new URL('../src/workspace-starters.js', import.meta.url), 'utf8');
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(Object.isFrozen(context.AtlasWorkspaceStarters), true);
  const pair = context.AtlasWorkspaceStarters.compositionPair(Models);
  assert.deepEqual(JSON.parse(JSON.stringify(pair)), Starters.compositionPair(Models));
});

test('a real workspace session hydrates both graph views and preserves edits through one-host switches', () => {
  const pair = Starters.compositionPair(Models);
  let mounted = 0;
  const session = Session.create({
    modules: Modules,
    slots: pair.map((item, index) => ({
      id: 'work-' + index,
      module_id: item.slug,
      parameters: item.parameters,
      viewState: item.viewState
    })),
    mount(slot) {
      assert.equal(++mounted, 1);
      let state = { view: slot.module.defaultView, camera: 0.65, baseline: null, inspector: null };
      let disposed = false;
      return {
        pause() {},
        getParameters: () => ({ ...slot.parameters }),
        getViewState: () => clone(state),
        restoreViewState(next) {
          state = clone(next);
          return { valid: true };
        },
        applyParameters(patch) {
          const checked = slot.module.validateParams({ ...slot.parameters, ...patch });
          if (checked.valid) Object.assign(slot.parameters, checked.parameters);
          return checked;
        },
        destroy() {
          if (!disposed) {
            disposed = true;
            mounted--;
          }
        }
      };
    }
  });
  try {
    assert.equal(session.activate('work-0').valid, true);
    const a = session.controller('work-0'),
      b = session.controller('work-1');
    assert.equal(a.getViewState().view, 'graph');
    assert.equal(b.getViewState().view, 'graph');
    assert.equal(a.applyParameters({ x: 3.125 }).valid, true);
    const saved = {
      view: 'graph',
      camera: 0.37,
      baseline: Models.defaults('function-composition'),
      inspector: null
    };
    assert.equal(a.restoreViewState(saved).valid, true);
    assert.equal(session.activate('work-1').valid, true);
    assert.equal(b.getParameters().x, 3);
    assert.equal(b.getParameters().order, 'g_after_f');
    assert.equal(b.getViewState().view, 'graph');
    assert.equal(session.activate('work-0').valid, true);
    assert.equal(a.getParameters().x, 3.125);
    assert.deepEqual(a.getViewState(), saved);
    assert.equal(b.getParameters().x, 3);
    assert.equal(mounted, 1);
  } finally {
    session.destroy();
  }
  assert.equal(mounted, 0);
});
