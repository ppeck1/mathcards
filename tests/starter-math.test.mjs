import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const Models = require('../src/models.js');
const Stories = require('../src/story-library.js');
const Player = require('../src/life-story.js');
const Scenes = require('../src/story-scenes.js');
const Paths = require('../src/learning-paths.js');
require('../src/catalog.js');

// Recalculate from the story premises independently of the model and authored answer.
const recipe = 300 + 2 * (300 / 4);
const sensor = 1 + 2 + 2;
const sail = 4 * 2 - (4 * 2) / 2;
const twoBooks = (1 - 1 / 2) / 2;
const displacement = Math.sqrt(3 ** 2 + 4 ** 2);
const pegs = [4, 5, 6, 7];
const answers = [
  ['ratio-scale', recipe, /450 g/, /450 g.*150 g/],
  ['function', sensor, /5 display units/, /5 display units/],
  ['triangle-measurement', sail, /4 m²/, /4 m²/],
  ['probability-distribution', twoBooks, /0\.25/, /1\/4,\s*1\/2,\s*1\/4/],
  ['vector', displacement, /5 m/, /5 metres.*7 metres/],
  ['set', pegs.length, /4 items/, /\{4,\s*5,\s*6,\s*7\}/]
];

test('each suggested first lesson has an independently checked answer', () => {
  const paths = Paths.create({ cards: globalThis.AtlasCatalog.cards });
  assert.deepEqual(
    paths.startingPoints('first lesson').sort(),
    answers.map(([slug]) => slug).sort()
  );
});

for (const [slug, answer, formula, conclusion] of answers) {
  test(slug + ' shows the calculated answer in the last frame and the conclusion', () => {
    const story = Stories.forSlug(slug);
    const end = Player.parametersAt(story, 1);
    const result = Models.evaluate(slug, end);
    const values = Scenes.values(slug, end);
    assert.equal(result.valid, true);
    assert.equal(result.output, answer);
    assert.equal(values.output, answer);
    const goal = Player.goalState(story, end, values);
    if (slug === 'triangle-measurement') assert.equal(goal.kind, 'exploration');
    else assert.equal(goal.reached, true);
    assert.match(Player.formatTemplate(story.steps.at(-1).formula, values), formula);
    assert.match(
      Player.formatTemplate(story.conclusionTemplate || story.conclusion, values),
      conclusion
    );
    if (slug === 'set') assert.deepEqual(result.resultIDs, pegs);
    if (slug === 'probability-distribution') {
      assert.deepEqual(result.probabilities, [twoBooks, 1 / 2, twoBooks]);
      assert.equal(result.mean, 1);
    }
  });
}

test('mirror-image sails preserve perimeter, and doubling height doubles area', () => {
  const slug = 'triangle-measurement';
  const end = Player.parametersAt(Stories.forSlug(slug), 1);
  const right = Models.evaluate(slug, end);
  const left = Models.evaluate(slug, { ...end, skew: -end.skew });
  const taller = Models.evaluate(slug, { ...end, height: end.height * 2 });
  assert.equal(right.rightSide, end.height);
  assert.equal(left.leftSide, end.height);
  assert.equal(left.perimeter, right.perimeter);
  assert.equal(left.output, sail);
  assert.equal(taller.output, 2 * sail);
});
