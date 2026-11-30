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
