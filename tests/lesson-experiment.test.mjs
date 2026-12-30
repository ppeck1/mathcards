import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Experiment = require('../src/lesson-experiment.js');

test('page actions read the selected live experience without overwriting the other', () => {
  const story = { radius: 0.25 },
    playground = { radius: 2 };
  const context = Experiment.create();
  context.register('story', { label: 'Story', read: () => story });
  context.register('lab', { label: 'Playground', read: () => playground });
  story.radius = 5;
  assert.deepEqual(context.read(), { kind: 'story', label: 'Story', parameters: { radius: 5 } });
  context.select('lab');
  playground.radius = 3;
  assert.equal(context.read().parameters.radius, 3);
  context.select('story');
  const saved = context.read();
  assert.equal(saved.parameters.radius, 5);
  saved.parameters.radius = 100;
  assert.equal(story.radius, 5);
  assert.equal(playground.radius, 3);
});

test('closed experiences cannot supply page actions and reopening retains independent state', () => {
  let open = true;
  const context = Experiment.create({ initial: 'lab' });
  context.register('story', { label: 'Story', read: () => ({ x: 1 }) });
  context.register('lab', { label: 'Playground', read: () => ({ x: 9 }), available: () => open });
  assert.equal(context.read().parameters.x, 9);
  open = false;
  assert.equal(context.read().parameters.x, 1);
  open = true;
  assert.equal(context.read().parameters.x, 9);
});

test('invalid current input remains invalid rather than silently saving fallback parameters', () => {
  const context = Experiment.create({ initial: 'lab' });
  context.register('story', { label: 'Story', read: () => ({ x: 1 }) });
  context.register('lab', { label: 'Playground', read: () => ({ x: NaN }) });
  assert.equal(Number.isNaN(context.read().parameters.x), true);
  assert.equal(context.select('missing'), false);
  assert.throws(() => Experiment.create().read(), /Open an experiment/);
});
