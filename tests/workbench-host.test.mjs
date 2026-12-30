import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const WorkspaceStarters = createRequire(import.meta.url)('../src/workspace-starters.js');

const source = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
function harness(phase = 'linked', reverse = false) {
  const active = {
    id: 'work-0',
    module: {
      ports: [
        { id: 'input:x', direction: 'input', key: 'x' },
        { id: 'output:output', direction: 'output', key: 'output' }
      ]
    },
    parameters: { x: 2 }
  };
  const peer = {
    id: 'work-1',
    module: {
      ports: [{ id: 'input:width', direction: 'input', key: 'width' }],
      validateParams: parameters => ({
        valid: parameters.width >= 0 && parameters.width <= 10,
        parameters: { ...parameters }
      })
    },
    parameters: { width: 4 }
  };
  const connection = {
    sourceSlotId: reverse ? peer.id : active.id,
    targetSlotId: reverse ? active.id : peer.id,
    sourcePortId: 'output:output',
    targetPortId: 'input:width'
  };
  const context = vm.createContext({
    workspaceLinker: { getState: () => ({ phase, connection }) },
    workspaceSharedX: null
  });
  vm.runInContext(
    source.slice(
      source.indexOf('function workspacePeerDisplay('),
      source.indexOf('\nfunction paintWorkspace(')
    ),
    context
  );
  return {
    active,
    peer,
    connection,
    display: painted => context.workspacePeerDisplay(active, peer, painted)
  };
}

test('shared graph connections follow the painted source rather than its future target', () => {
  const h = harness();
  const displayed = h.display({ parameters: { x: 1.5 }, result: { valid: true, output: 2.25 } });
  assert.equal(displayed.parameters.width, 2.25);
  assert.notEqual(displayed, h.peer);
  assert.equal(
    h.peer.parameters.width,
    4,
    'Display interpolation cannot mutate saved or linked target parameters.'
  );
  h.connection.sourcePortId = 'input:x';
  assert.equal(
    h.display({ parameters: { x: 1.5 }, result: { valid: false } }).parameters.width,
    1.5,
    'A valid input does not depend on an unrelated output being defined.'
  );
});

test('held, reverse and invalid intermediate values retain the actual receiving state', () => {
  for (const [phase, reverse] of [
    ['blocked', false],
    ['idle', false],
    ['linked', true]
  ]) {
    const h = harness(phase, reverse);
    assert.equal(h.display({ parameters: { x: 1 }, result: { valid: true, output: 1 } }), h.peer);
  }
  const h = harness();
  for (const result of [
    { valid: false, output: 1 },
    { valid: true, output: NaN },
    { valid: true, output: 16 }
  ])
    assert.equal(h.display({ parameters: { x: 2 }, result }), h.peer);
  assert.equal(h.display(null), h.peer);
});

test('a first mounted graph keeps its complete context before activation commits', () => {
  const stage = {},
    otherStage = {},
    slots = ['work-0', 'work-1'].map(id => ({
      id,
      label: id === 'work-0' ? 'A' : 'B',
      module: { id: 'sample', views: [{ id: 'graph' }], ports: [] },
      parameters: { x: 2 },
      controller: {
        getViewState: () => ({ view: 'graph', camera: 0.65, baseline: null, inspector: null })
      },
      motion: 'paused'
    }));
  let activeId = null,
    lastOverlay;
  const context = vm.createContext({
    workspaceSession: { getActiveId: () => activeId },
    workspaceSlots: () => slots,
    workspaceLastPaint: null,
    workspaceOverlayEnabled: true,
    workspacePeerRevision: 0,
    workspaceReadPacer: { take: () => false },
    workspacePeerDisplay: (_a, b) => b,
    main: {
      querySelector: selector => (selector.includes('.visual-stage') ? stage : null),
      querySelectorAll: () => []
    },
    WorkspaceStarters,
    WorkspaceOverlay: {
      paint: (_stage, options) => {
        lastOverlay = options;
        return { available: true };
      }
    },
    AtlasReadableValues: { writeText() {} },
    matchMedia: () => ({ matches: false })
  });
  vm.runInContext(
    source.slice(
      source.indexOf('function paintWorkspace('),
      source.indexOf('function applyWorkspaceConfiguration(')
    ),
    context
  );
  const peers = [{ x: 2 }, { x: 3 }],
    frame = {
      stage,
      slot: 'work-0',
      slug: 'sample',
      parameters: { x: 2 },
      graphPeers: peers,
      graphReference: { x: 4 },
      settled: true,
      compact: false
    };
  context.paintWorkspace(frame);
  assert.equal(context.workspaceLastPaint, frame);
  activeId = 'work-0';
  context.paintWorkspace();
  assert.equal(lastOverlay.active.graphPeers, peers);
  assert.equal(lastOverlay.active.graphReference, frame.graphReference);
  context.paintWorkspace({ ...frame, stage: otherStage, graphPeers: [] });
  assert.equal(
    context.workspaceLastPaint,
    frame,
    'An old detached renderer cannot overwrite the actual mounted scene context.'
  );
});

test('route cleanup captures both module views before destroying the shared host', () => {
  const events = [],
    live = ['fractal', 'chaos'].map((id, index) => ({
      module: { id, validateParams: () => ({ valid: true }), defaults: () => ({ value: 0 }) },
      parameters: { value: index + 2 },
      controller: {
        getViewState() {
          events.push('read:' + id);
          return {
            view: index ? 'graph' : 'spatial',
            camera: [0.35, 0.65][index],
            baseline: { value: index + 1 },
            inspector: { selection: index + 3 }
          };
        }
      }
    }));
  const context = vm.createContext({
    work: [],
    activeLesson: null,
    workspaceSharedX: null,
    main: { querySelector: () => null },
    workspaceActiveSlot: 'work-0',
    workspaceSession: {
      getSlots: () => live,
      getActiveId: () => 'work-1',
      destroy: () => events.push('destroy')
    },
    headerSearch: { close() {} },
    subjectController: null,
    notebookController: null,
    indexController: null,
    searchController: null,
    atlasController: null,
    workspaceLibrary: null,
    workspaceRuntime: null,
    workspaceLinker: null,
    workspaceLastPaint: null,
    activeStudios: new Set(),
    exploreController: null,
    lessonHandoff: null
  });
  vm.runInContext(
    source.slice(
      source.indexOf('function captureEditor('),
      source.indexOf('function workspaceChanged(')
    ) + source.slice(source.indexOf('function clearStudios('), source.indexOf('\nlet observe=')),
    context
  );
  context.clearStudios();
  assert.deepEqual(events, ['read:fractal', 'read:chaos', 'destroy']);
  assert.equal(context.workspaceActiveSlot, 'work-1');
  assert.equal(context.workspaceSession, null);
  assert.deepEqual(JSON.parse(JSON.stringify(context.work)), [
    {
      slug: 'fractal',
      draft: null,
      parameters: { value: 2 },
      viewState: {
        view: 'spatial',
        camera: 0.35,
        baseline: { value: 1 },
        inspector: { selection: 3 }
      }
    },
    {
      slug: 'chaos',
      draft: null,
      parameters: { value: 3 },
      viewState: {
        view: 'graph',
        camera: 0.65,
        baseline: { value: 2 },
        inspector: { selection: 4 }
      }
    }
  ]);
  live[0].parameters.value = 99;
  assert.equal(
    context.work[0].parameters.value,
    2,
    'The disposed host cannot edit the retained inputs.'
  );
  context.clearStudios();
  assert.equal(events.length, 3, 'Later route cleanup cannot erase the retained views.');
});

test('failed shared-input shutdown retains independent recovery parameters and current views', () => {
  const recovery = [{ id: 'work-0', module_id: 'sample', parameters: { x: 2, a: 7 } }];
  const events = [];
  const context = vm.createContext({
    workspaceSharedX: { destroy: () => ({ valid: false, recovery }) },
    syncWork: () => events.push('capture'),
    work: [
      {
        slug: 'sample',
        parameters: { x: 5, a: 7 },
        viewState: { view: 'graph', camera: 0.4 },
        draft: ['old']
      }
    ],
    message: () => events.push('recovery message'),
    activeLesson: null,
    headerSearch: { close() {} },
    subjectController: null,
    notebookController: null,
    indexController: null,
    searchController: null,
    atlasController: null,
    workspaceLibrary: null,
    workspaceRuntime: null,
    workspaceLinker: null,
    workspaceSession: { destroy: () => events.push('destroy') },
    workspaceLastPaint: null,
    activeStudios: new Set(),
    exploreController: null,
    lessonHandoff: null
  });
  vm.runInContext(
    source.slice(source.indexOf('function clearStudios('), source.indexOf('\nlet observe=')),
    context
  );
  context.clearStudios();
  assert.deepEqual(events, ['capture', 'recovery message', 'destroy']);
  assert.deepEqual(JSON.parse(JSON.stringify(context.work[0])), {
    slug: 'sample',
    parameters: { x: 2, a: 7 },
    viewState: { view: 'graph', camera: 0.4 },
    draft: null
  });
  context.work[0].parameters.x = 9;
  assert.equal(recovery[0].parameters.x, 2);
});

test('explicit saved restoration mounts its full configuration and retains the inspected slot', () => {
  let configured,
    selected,
    connected,
    redraws = 0;
  const connection = { sourceSlotId: 'work-1', targetSlotId: 'work-0' },
    slots = [0, 1].map(index => ({
      id: 'work-' + index,
      module_id: 'saved-' + index,
      parameters: { x: 4 + index },
      view: 'graph',
      camera: 0.45,
      baseline: { x: index },
      inspector: null
    }));
  const context = vm.createContext({
    workspaceSession: { getActiveId: () => 'work-1' },
    workspaceActiveSlot: 'work-0',
    workbench(configuration) {
      configured = configuration;
      // The replacement path consumes explicit data after cleaning up the old
      // session. It must not rely on the old route cache being left untouched.
      context.workspaceSession = {
        activate(id) {
          selected = id;
          return { valid: true };
        }
      };
    },
    workspaceLinker: {
      restoreConnection(value) {
        connected = value;
        return { restored: true };
      }
    },
    activeStudios: new Set([
      {
        redraw() {
          redraws++;
        }
      }
    ]),
    comparison() {}
  });
  vm.runInContext(
    source.slice(
      source.indexOf('function applyWorkspaceConfiguration('),
      source.indexOf('function restoreSavedWorkspace(')
    ),
    context
  );
  assert.equal(context.applyWorkspaceConfiguration(slots, connection).ok, true);
  assert.equal(selected, 'work-1');
  assert.equal(connected, connection);
  assert.equal(redraws, 1);
  assert.deepEqual(
    JSON.parse(JSON.stringify(configured)),
    slots.map(slot => ({
      slug: slot.module_id,
      parameters: slot.parameters,
      viewState: {
        view: slot.view,
        camera: slot.camera,
        baseline: slot.baseline,
        inspector: slot.inspector
      }
    }))
  );
  slots[0].parameters.x = 90;
  assert.equal(configured[0].parameters.x, 4);
});

test('restoring from the keyboard transfers focus after remount without stealing unrelated focus', () => {
  for (const fromLibrary of [true, false]) {
    let focusCount = 0;
    const details = { open: true },
      focused = { isConnected: false, closest: () => (fromLibrary ? {} : null) },
      selection = {
        focus() {
          focusCount++;
        }
      };
    const context = vm.createContext({
      document: { activeElement: focused },
      main: { querySelector: selector => (selector.includes('details') ? details : selection) },
      workspaceRuntime: { restore: () => ({ ok: true }) },
      selectedWorkspaceId: null,
      message() {}
    });
    vm.runInContext(
      source.slice(
        source.indexOf('function restoreSavedWorkspace('),
        source.indexOf('function workbench(')
      ),
      context
    );
    assert.equal(context.restoreSavedWorkspace({ id: 'saved' }).ok, true);
    assert.equal(context.selectedWorkspaceId, 'saved');
    assert.equal(focusCount, fromLibrary ? 1 : 0);
    assert.equal(details.open, true);
  }
});
