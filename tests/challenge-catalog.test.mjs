import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Challenges = require('../src/experiments.js');
const Panel = require('../src/experiment-panel.js');
const Modules = require('../src/playground-modules.js');
const Models = require('../src/models.js');

test('three offline content providers assemble the same 36 challenges for 18 existing lessons', () => {
  const context = vm.createContext({});
  for (const name of ['core-challenges', 'geometry-challenges', 'chance-challenges', 'experiments'])
    vm.runInContext(
      fs.readFileSync(new URL('../src/' + name + '.js', import.meta.url), 'utf8'),
      context
    );
  assert.equal(Challenges.slugs.length, 18);
  assert.equal(
    Challenges.slugs.reduce((sum, slug) => sum + Challenges.forSlug(slug).length, 0),
    36
  );
  assert.equal(JSON.stringify(context.AtlasExperiments.slugs), JSON.stringify(Challenges.slugs));
  for (const slug of Challenges.slugs)
    assert.equal(
      JSON.stringify(context.AtlasExperiments.forSlug(slug)),
      JSON.stringify(Challenges.forSlug(slug))
    );
  assert.throws(
    () =>
      vm.runInNewContext(
        fs.readFileSync(new URL('../src/experiments.js', import.meta.url), 'utf8')
      ),
    /Load every prediction/
  );
});

test('rendered answers are balanced and each question keeps its button order through replay', () => {
  const positions = [0, 0, 0];
  const buttons = html => [...html.matchAll(/data-prediction="([^"]+)"/g)].map(match => match[1]);
  const providers = ['core', 'geometry', 'chance'].map(name =>
    require('../src/' + name + '-challenges.js')
  );
  for (const slug of Challenges.slugs) {
    const lessonPositions = new Set();
    const authored = providers.find(provider => provider.slugs.includes(slug)).forSlug(slug);
    for (const story of Modules.get(slug).experiments) {
      const source = authored.find(entry => entry.id === story.id);
      assert.equal(story.answerId, source.answerId);
      const order = buttons(Panel.markup(story, { phase: 'ready' }));
      assert.deepEqual(
        order,
        story.prediction.map(choice => choice.id)
      );
      const index = order.indexOf(story.answerId);
      assert.ok(index >= 0);
      positions[index]++;
      lessonPositions.add(index);
      for (const choice of source.prediction) {
        assert.ok(
          story.prediction.includes(choice),
          'Reuse each original choice with its feedback'
        );
        for (const phase of ['ready', 'running', 'complete', 'exploring', 'running']) {
          const html = Panel.markup(story, { prediction: choice.id, phase, hasBackup: true });
          assert.deepEqual(buttons(html), order, story.id);
          assert.ok(html.includes('data-prediction="' + choice.id + '" aria-pressed="true"'));
          if (phase === 'complete') {
            assert.equal(html.includes('PREDICTION MATCHED'), choice.id === story.answerId);
            assert.equal(Panel.feedback(story, choice.id).explanation, choice.feedback);
          }
        }
      }
    }
    if (Challenges.forSlug(slug).length > 1) assert.ok(lessonPositions.size > 1, slug);
  }
  assert.deepEqual(positions, [12, 12, 12]);
});

test('every answer has distinct immutable reasoning and evidence from the actual chosen visual', () => {
  const ids = new Set();
  for (const slug of Challenges.slugs) {
    const module = Modules.get(slug);
    assert.notEqual(module.presentationKind, 'guided');
    for (const story of Challenges.forSlug(slug)) {
      assert.equal(ids.has(story.id), false);
      ids.add(story.id);
      assert.ok(Object.isFrozen(story));
      assert.equal(new Set(story.prediction.map(choice => choice.feedback)).size, 3);
      assert.equal(story.prediction.filter(choice => choice.id === story.answerId).length, 1);
      assert.ok(story.connection.transfer.question.length > 15);
      assert.ok(story.connection.transfer.answer.length > 15);
      const layer = module.views.find(view => view.id === story.view);
      assert.ok(layer);
      for (const parameters of [story.start, story.finish]) {
        assert.deepEqual(Object.keys(parameters).sort(), Object.keys(module.defaults()).sort());
        assert.equal(module.validateParams(parameters).valid, true);
        assert.equal(module.evaluate(parameters).valid, true);
        const html = layer.render(parameters, { id: 'challenge-check', reference: story.start });
        const keys = new Set(
          [...html.matchAll(/data-quantity="([^"]+)"/g)].flatMap(match => match[1].split(/\s+/))
        );
        for (const key of story.connection.focus)
          assert.ok(keys.has(key), story.id + ' has a real mark for ' + key);
      }
      for (const choice of story.prediction) {
        const answer = Challenges.outcome(slug, story.id, choice.id);
        assert.equal(answer.correct, choice.id === story.answerId);
        assert.equal(answer.explanation, choice.feedback);
        assert.equal(answer.summary, story.explanation);
        assert.equal(answer.connection, story.connection);
        assert.ok(Object.isFrozen(answer));
      }
      assert.equal(Challenges.outcome(slug, story.id, 'missing'), null);
    }
  }
  assert.equal(ids.size, 36);
  for (const slug of ['__proto__', 'constructor', 'missing'])
    assert.deepEqual(Challenges.forSlug(slug), []);
});

test('core follow-on examples retain the stated finite and analytic distinctions', () => {
  assert.equal(
    Models.evaluate('function-composition', { ...Models.defaults('function-composition'), x: -0.5 })
      .output,
    0
  );
  assert.equal(Models.evaluate('real-logarithm', { base: 2, argument: 32 }).output, 5);
  assert.equal(Models.evaluate('derivative', { preset: 'cubic', a: 3, h: 0.1 }).analytic, 27);
  assert.equal(
    Models.evaluate('ratio-scale', { servings: 10, amount: 300, baseServings: 4 }).output,
    750
  );
  assert.equal(Models.evaluate('linear-model', { initial: 20, rate: 4, time: 8 }).output, 52);
  assert.ok(
    Math.abs(
      Models.evaluate('exponential-change', { initial: 1200, factor: 0.8, time: 4 }).output - 491.52
    ) < 1e-9
  );
});
