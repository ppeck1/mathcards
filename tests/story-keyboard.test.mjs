import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Journey = require('../src/story-journey.js');
const Nav = require('../src/lesson-navigation.js');
const storySource = fs.readFileSync(new URL('../src/life-story.js', import.meta.url), 'utf8');
const appSource = fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');

function stepFixture(index, held = true) {
  const button = { disabled: false },
    story = { steps: [{}, {}, {}] };
  let focused = null;
  const context = vm.createContext({
    document: { activeElement: held ? button : {} },
    story,
    activeStep: index,
    Journey,
    chooseStep(next) {
      context.activeStep = next;
      button.disabled = next === 0 || next === 2;
    },
    stepNav: {
      querySelector: () => ({
        focus() {
          focused = 'play step';
        }
      })
    }
  });
  vm.runInContext(
    storySource.slice(
      storySource.indexOf('    function moveStep('),
      storySource.indexOf('\n    play.onclick=')
    ),
    context
  );
  return { context, button, focus: () => focused };
}

test('the focused Next and Back controls hand off when reaching a disabled endpoint', () => {
  for (const [start, delta, end] of [
    [1, 1, 2],
    [1, -1, 0]
  ]) {
    const h = stepFixture(start);
    h.context.moveStep(h.button, delta);
    assert.equal(h.context.activeStep, end);
    assert.equal(h.focus(), 'play step');
  }
});

test('ordinary navigation and background story updates do not steal focus', () => {
  const ordinary = stepFixture(0);
  ordinary.context.moveStep(ordinary.button, 1);
  assert.equal(ordinary.context.activeStep, 1);
  assert.equal(ordinary.focus(), null);
  const background = stepFixture(1, false);
  background.context.moveStep(background.button, 1);
  assert.equal(background.focus(), null);
});

test('step playback announces the final result and prompts Next only when available', () => {
  const playback = storySource.slice(
    storySource.indexOf('    function announceStepComplete('),
    storySource.indexOf('    function moveStep(')
  );
  for (const reduced of [false, true]) {
    const messages = [],
      params = {};
    const context = vm.createContext({
      Journey,
      story: { steps: [{}, { title: 'Scale', to: 0.5 }, { title: 'Result', to: 1 }] },
      activeStep: 0,
      timeline: { key: 'servings', durationMs: 4000 },
      params,
      frameAt: t => ({ servings: 4 + 2 * t }),
      update: next => Object.assign(params, next),
      media: { matches: reduced },
      announce: text => messages.push(text),
      answerNote: p => p.servings + ' portions use ' + p.servings * 75 + ' g.',
      paintLinks() {},
      playing: false,
      destroyed: false,
      stepRun: null,
      phase: 0,
      last: 0,
      startClock(kind) {
        context.playing = true;
        context.playKind = kind;
        context.last = 0;
      },
      stop() {
        context.playing = false;
      }
    });
    vm.runInContext(playback, context);
    for (const index of [0, 1, 2]) {
      context.activeStep = index;
      context.playStep();
      if (!reduced && index) context.tick(2000);
    }
    assert.equal(messages.length, 3);
    assert.match(messages[0], /Choose Next/);
    assert.match(messages[1], /Choose Next/);
    assert.match(messages[2], /Step 3 complete.*6 portions use 450 g/);
    assert.doesNotMatch(messages[2], /Next/);
  }
});

function routeFixture() {
  const events = [],
    card = { slug: 'fixture', examples: [{ id: 'worked-case' }] };
  const context = vm.createContext({
    lastRoutedHash: '#card/fixture/section/story',
    lessonHandoff: leaf => events.push(['focus', leaf]),
    bySlug: slug => (slug === 'fixture' ? card : null),
    AtlasLessonNavigation: Nav,
    headerSearch: {
      close() {
        events.push('close search');
      }
    },
    activeStudios: new Set([
      {
        pause() {
          events.push('pause');
        }
      }
    ]),
    enterLesson(leaf, handoff) {
      handoff(leaf);
    }
  });
  vm.runInContext(
    appSource.slice(
      appSource.indexOf('function reuseLessonRoute('),
      appSource.indexOf('function restoreRouteFocus(')
    ),
    context
  );
  return { context, events };
}

test('same-card sections, examples and base routes reuse the existing lesson handoff', () => {
  const h = routeFixture();
  for (const [parts, leaf] of [
    [['card', 'fixture', 'section', 'lab'], 'lab'],
    [['card', 'fixture', 'section', 'meaning'], 'meaning'],
    [['card', 'fixture', 'example', 'worked-case'], 'worked-case'],
    [['card', 'fixture'], null]
  ]) {
    assert.equal(h.context.reuseLessonRoute(parts), true);
    assert.deepEqual(h.events.splice(0), ['close search', 'pause', ['focus', leaf]]);
  }
});

test('other lessons and malformed section routes retain the normal validated router path', () => {
  const h = routeFixture();
  for (const parts of [
    ['subjects'],
    ['card', 'other', 'section', 'lab'],
    ['card', 'fixture', 'section', '%E0%A4%A'],
    ['card', 'fixture', 'section', 'missing'],
    ['card', 'fixture', 'unknown', 'lab']
  ])
    assert.equal(h.context.reuseLessonRoute(parts), false);
  h.context.lessonHandoff = null;
  assert.equal(h.context.reuseLessonRoute(['card', 'fixture']), false);
  assert.deepEqual(h.events, []);
});

test('Subjects retains trusted controller settings while the URL selects a different concept', () => {
  const calls = [],
    remembered = {
      query: 'lattice',
      subject: 'order',
      book: 'lattice-theory',
      status: 'all',
      limit: 24
    };
  const context = vm.createContext({
    subjectState: remembered,
    subjectController: null,
    main: {},
    clearStudios() {},
    subjectInventory: {
      mount(_host, options) {
        calls.push(options);
        return {};
      }
    },
    history: { replaceState() {} }
  });
  vm.runInContext(
    appSource.slice(
      appSource.indexOf('function subjectsPage('),
      appSource.indexOf('function onExplorePopState(')
    ),
    context
  );
  context.subjectsPage(['meet-join']);
  context.subjectsPage([]);
  assert.equal(calls[0].selected, 'meet-join');
  assert.equal(calls[1].selected, '');
  for (const options of calls)
    for (const [key, value] of Object.entries(remembered)) assert.equal(options[key], value);
});

test('full search restores the selected kind only for its matching URL query', () => {
  const calls = [],
    context = vm.createContext({
      searchState: { query: 'entropy', kind: 'card' },
      main: { querySelector: () => null },
      clearStudios() {},
      searchData: {
        mount(_host, options) {
          calls.push(options);
          return {};
        }
      },
      history: { replaceState() {} }
    });
  vm.runInContext(
    appSource.slice(
      appSource.indexOf('function searchPage('),
      appSource.indexOf('function atlasPage(')
    ),
    context
  );
  context.searchPage(['entropy']);
  context.searchPage(['matrix']);
  assert.equal(calls[0].kind, 'card');
  assert.equal(calls[1].kind, 'all');
});
