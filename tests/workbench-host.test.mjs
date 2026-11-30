import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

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
    workspaceLinker: { getState: () => ({ phase, connection }) }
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
