import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const Panel = createRequire(import.meta.url)('../src/experiment-panel.js');
const story = {
  title: 'A tank',
  kicker: 'Radius and volume',
  question: 'Double the radius?',
  prediction: [
    {
      id: 'eight',
      label: 'Eight times',
      feedback: 'The radius appears three times in the volume product.'
    },
    {
      id: 'two',
      label: 'Twice',
      feedback: 'Twice describes diameter. Volume includes three radius factors.'
    }
  ],
  answerId: 'eight',
  explanation: 'The capacity grows eightfold.',
  insight: 'Length and volume use different powers.',
  connection: {
    formula: 'V(2r) = 8V(r)',
    focus: ['radius', 'output'],
    visual: 'Compare the capacity bar with the radius.',
    transfer: { question: 'What if radius triples?', answer: 'Capacity becomes 27 times as large.' }
  }
};

test('feedback distinguishes each prediction and preserves the common mathematical explanation', () => {
  const before = JSON.stringify(story);
  assert.equal(Panel.feedback(story, 'eight').correct, true);
  assert.equal(Panel.feedback(story, 'two').correct, false);
  assert.notEqual(
    Panel.feedback(story, 'eight').explanation,
    Panel.feedback(story, 'two').explanation
  );
  assert.equal(Panel.feedback(story, 'two').summary, story.explanation);
  assert.equal(Panel.feedback(story, null).correct, null);
  assert.equal(Panel.feedback(story, null).explanation, story.explanation);
  assert.equal(JSON.stringify(story), before);
});

test('predictions do not reveal answers before the example finishes', () => {
  const html = Panel.markup(story, { prediction: 'two', phase: 'ready', hasBackup: false });
  assert.match(html, /data-prediction="two" aria-pressed="true"/);
  assert.doesNotMatch(html, /Twice describes diameter|V\(2r\)|27 times/);
  assert.doesNotMatch(html, /data-experiment-return/);
});

test('completed feedback joins the selected answer, formula, scene action and optional transfer case', () => {
  const html = Panel.markup(story, {
    prediction: 'two',
    phase: 'complete',
    hasBackup: true,
    connectionViewLabel: 'Geometry'
  });
  assert.match(html, /Twice describes diameter/);
  assert.match(html, /V\(2r\) = 8V\(r\)/);
  assert.match(html, /data-challenge-scene/);
  assert.match(html, /Show this in Geometry/);
  assert.match(html, /Return to my settings/);
  assert.match(html, /data-transfer-answer hidden/);
  const revealed = Panel.markup(story, {
    phase: 'complete',
    transferOpen: true,
    transferRevealed: true
  });
  assert.match(revealed, /class="challenge-transfer" open/);
  assert.match(revealed, /data-transfer-reveal aria-expanded="true"/);
});

test('all authored feedback, formulas and notices remain text', () => {
  const html = Panel.markup(
    {
      ...story,
      question: '<img>',
      prediction: [{ id: 'unsafe"', label: '<script>', feedback: '<em>' }],
      connection: { ...story.connection, formula: '<svg>', visual: 'a < b' }
    },
    { prediction: 'unsafe"', phase: 'complete', notice: '<iframe>' }
  );
  assert.doesNotMatch(html, /<img>|<script>|<svg>|<em>|<iframe>/);
  assert.match(html, /&lt;svg&gt;/);
  assert.match(html, /unsafe&quot;/);
});
