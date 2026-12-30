import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Challenges = require('../src/chance-challenges.js');
const Modules = require('../src/playground-modules.js');
const plain = value => JSON.parse(JSON.stringify(value));
const close = (actual, expected, epsilon = 1e-12) =>
  assert.ok(
    Math.abs(actual - expected) <= epsilon * Math.max(1, Math.abs(expected)),
    `${actual} ≈ ${expected}`
  );
const find = (slug, id) => Challenges.forSlug(slug).find(story => story.id === id);

test('chance questions load as immutable offline data without DOM, models or clocks', () => {
  const source = fs.readFileSync(new URL('../src/chance-challenges.js', import.meta.url), 'utf8');
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.deepEqual(plain(context.AtlasChanceChallenges.slugs), Challenges.slugs);
  assert.equal(Challenges.slugs.length, 6);
  assert.ok(Object.isFrozen(Challenges));
  assert.ok(Object.isFrozen(Challenges.slugs));
  assert.doesNotMatch(source, /fetch\(|document\.|requestAnimationFrame|setInterval|Math\.random/);
  for (const invalid of ['constructor', '__proto__', 'missing', null, undefined])
    assert.deepEqual(Challenges.forSlug(invalid), []);
});

test('twelve complete challenge setups use supported views, distinct answer feedback and actual scene quantities', () => {
  const ids = new Set();
  for (const slug of Challenges.slugs) {
    const module = Modules.get(slug),
      defaults = module.defaults(),
      stories = Challenges.forSlug(slug);
    assert.equal(stories.length, 2, slug);
    assert.ok(Object.isFrozen(stories));
    for (const story of stories) {
      assert.ok(!ids.has(story.id));
      ids.add(story.id);
      assert.ok(Object.isFrozen(story));
      assert.equal(story.prediction.length, 3);
      assert.equal(new Set(story.prediction.map(choice => choice.id)).size, 3);
      assert.equal(story.prediction.filter(choice => choice.id === story.answerId).length, 1);
      assert.equal(new Set(story.prediction.map(choice => choice.feedback)).size, 3);
      assert.ok(
        story.prediction.every(choice => Object.isFrozen(choice) && choice.feedback.length > 50)
      );
      assert.ok(story.connection.formula.length > 10);
      assert.ok(story.connection.visual.length > 30);
      assert.ok(story.connection.transfer.question.length > 20);
      assert.ok(story.connection.transfer.answer.length > 15);
      assert.ok(Object.isFrozen(story.connection));
      const view = module.views.find(item => item.id === story.view);
      assert.ok(view);
      for (const endpoint of [story.start, story.finish]) {
        const before = plain(endpoint);
        assert.deepEqual(Object.keys(endpoint).sort(), Object.keys(defaults).sort(), story.id);
        assert.equal(module.validateParams(endpoint).valid, true, story.id);
        assert.equal(module.evaluate(endpoint).valid, true, story.id);
        const html = view.render(endpoint, { id: 'prediction-qa', sceneControl: false });
        const quantities = new Set(
          [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(match => match[1].split(/\s+/))
        );
        for (const key of story.connection.focus)
          assert.ok(quantities.has(key), `${story.id}: ${key}`);
        assert.deepEqual(
          endpoint,
          before,
          'Validation and rendering cannot mutate a challenge preset'
        );
      }
    }
  }
  assert.equal(ids.size, 12);
});

test('continuous paths change one declared field, and whole-count paths stay on the model lattice', () => {
  for (const slug of Challenges.slugs) {
    const module = Modules.get(slug);
    for (const story of Challenges.forSlug(slug)) {
      if (!story.sweep) {
        assert.equal(story.id, 'count-the-success-positions');
        assert.equal(module.canInterpolate(story.start, story.finish), false);
        continue;
      }
      const path = story.sweep,
        field = module.sweeps.find(item => item.key === path.key);
      assert.ok(field);
      assert.equal(path.from, story.start[path.key]);
      assert.equal(path.to, story.finish[path.key]);
      for (const key of Object.keys(story.start).filter(key => key !== path.key))
        assert.equal(story.start[key], story.finish[key], `${story.id}: ${key} remains fixed`);
      const visited = new Set();
      for (let i = 0; i <= 100; i++) {
        const raw =
          i === 0 ? path.from : i === 100 ? path.to : path.from + ((path.to - path.from) * i) / 100;
        // The shared host snaps discrete sweeps before evaluating or drawing.
        const value = field.discrete
          ? field.min + Math.round((raw - field.min) / field.step) * field.step
          : raw;
        const parameters = { ...story.start, [path.key]: value };
        visited.add(value);
        assert.equal(module.validateParams(parameters).valid, true, `${story.id}: ${value}`);
        assert.equal(module.evaluate(parameters).valid, true, `${story.id}: ${value}`);
        if (field.discrete) assert.equal(Number.isInteger(value), true);
      }
      if (slug === 'sampling-distribution') {
        assert.equal(module.canInterpolate(story.start, story.finish), false);
        assert.equal(visited.size, Math.abs(path.to - path.from) + 1);
      }
    }
  }
});

test('authored final readings agree with independent rational and elementary reference values', () => {
  const fixtures = [
    ['probability-distribution', 'remaining-book-chance', 3 / 8],
    ['probability-distribution', 'certain-one-book', 0],
    ['expected-value', 'fractional-book-average', 5 / 4],
    ['expected-value', 'same-mean-different-returns', 1],
    ['entropy', 'certainty-has-no-surprise', 0],
    ['entropy', 'same-average-more-uncertainty', 1],
    ['bayes-theorem', 'rare-defect-flags', 1 / 12],
    ['bayes-theorem', 'fewer-false-flags', 2 / 3],
    ['binomial-distribution', 'four-empty-packets', 1 / 16],
    ['binomial-distribution', 'count-the-success-positions', 1 / 4],
    ['sampling-distribution', 'four-draws-half-spread', Math.sqrt(10) / 2],
    ['sampling-distribution', 'average-is-not-total', Math.sqrt(5)]
  ];
  for (const [slug, id, expected] of fixtures)
    close(Modules.get(slug).evaluate(find(slug, id).finish).output, expected);
});

test('mean and entropy questions preserve their distinctions at endpoints and through the three-outcome mixture', () => {
  const mean = Modules.get('expected-value'),
    entropy = Modules.get('entropy');
  const a = find('expected-value', 'same-mean-different-returns');
  for (let q = 0; q <= 1; q += 0.05) close(mean.evaluate({ oneChance: q, twoShare: 0.5 }).mean, 1);
  close(entropy.evaluate(a.start).entropy, 0);
  close(entropy.evaluate(a.finish).entropy, 1);
  close(entropy.evaluate({ oneChance: 1 / 3, twoShare: 0.5 }).entropy, Math.log2(3));
  assert.ok(
    entropy.evaluate({ oneChance: 1 / 3, twoShare: 0.5 }).entropy >
      entropy.evaluate(a.finish).entropy
  );
  assert.match(
    find('entropy', 'same-average-more-uncertainty').explanation,
    /need not increase at every moment/
  );
  const certain = entropy.evaluate(find('entropy', 'certainty-has-no-surprise').finish);
  assert.equal(certain.rows[0].surprisal, null);
  assert.equal(certain.rows[0].entropyContribution, 0);
});

test('Bayes questions use the flagged pool, not sensitivity or the prior, as their denominator', () => {
  const module = Modules.get('bayes-theorem');
  const rare = module.evaluate(find('bayes-theorem', 'rare-defect-flags').finish);
  close(rare.truePositive * 1000, 9);
  close(rare.falseAlarm * 1000, 99);
  close(rare.posterior, 9 / 108);
  const cleaner = module.evaluate(find('bayes-theorem', 'fewer-false-flags').finish);
  close(cleaner.truePositive * 1000, 90);
  close(cleaner.falseAlarm * 1000, 45);
  close(cleaner.posterior, 90 / 135);
});

test('four-packet probabilities agree with enumerating sixteen ordered binary sequences', () => {
  const module = Modules.get('binomial-distribution');
  for (const story of Challenges.forSlug('binomial-distribution')) {
    for (const parameters of [story.start, story.finish]) {
      let mass = 0,
        ways = 0;
      for (let bits = 0; bits < 16; bits++) {
        const count = [...bits.toString(2)].filter(bit => bit === '1').length;
        if (count !== parameters.count) continue;
        ways++;
        mass += parameters.chance ** count * (1 - parameters.chance) ** (4 - count);
      }
      close(module.evaluate(parameters).output, mass);
      if (parameters.chance === 0.5) close(module.evaluate(parameters).output, ways / 16);
    }
  }
});

test('sample-mean questions retain the population center and variance law at every whole draw count', () => {
  const module = Modules.get('sampling-distribution');
  for (const sampleSize of [1, 2, 3, 4]) {
    const result = module.evaluate({ sampleSize });
    const total = result.rows.reduce((sum, row) => sum + row.probability, 0);
    const center = result.rows.reduce((sum, row) => sum + row.x * row.probability, 0);
    const variance = result.rows.reduce((sum, row) => sum + (row.x - 6) ** 2 * row.probability, 0);
    close(total, 1);
    close(center, 6);
    close(variance, 10 / sampleSize);
    close(result.standardError, Math.sqrt(variance));
    assert.equal(result.sampleCount, 4 ** sampleSize);
  }
});
