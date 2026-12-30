/* One finite decision state feeds narrative, action comparison and trial replay. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./sponge-duel.js') : root.AtlasSpongeDuel);
  if (node) module.exports = api;
  root.AtlasDuelStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const slug = 'sponge-duel';
  const description = {
    rA: [
      'A accuracy range scale',
      'input',
      'boardSteps',
      'The positive range scale in A’s original probability curve; a larger value improves A’s chance at a fixed positive gap.'
    ],
    rB: [
      'B accuracy range scale',
      'input',
      'boardSteps',
      'The corresponding scale in B’s probability curve; it need not equal A’s scale.'
    ],
    start: ['Opening gap', 'input', 'boardSteps', 'Whole separation before any step is taken.'],
    seed: [
      'Replay seed',
      'input',
      '1',
      'An integer choosing a reproducible trial draw; changing it does not change the model’s best-play probabilities.'
    ],
    cursor: [
      'Revealed action count',
      'input',
      'turns',
      'The number of revealed step or throw actions. A terminal throw uses one action but does not shrink the gap.'
    ],
    gap: [
      'Current or last decision gap',
      'intermediate',
      'boardSteps',
      'Separation at the revealed decision; a completed throw retains its last decision gap for comparison.'
    ],
    stepsTaken: [
      'Completed steps',
      'intermediate',
      'boardSteps',
      'The number of one-gap advances, excluding the throw action.'
    ],
    turn: [
      'Player with the decision',
      'intermediate',
      '1',
      'A or B at the current decision, retained as the throwing player after a recorded throw.'
    ],
    pA: [
      'A’s immediate hit probability',
      'intermediate',
      '1',
      'A’s original range curve evaluated at the current decision gap.'
    ],
    pB: [
      'B’s immediate hit probability',
      'intermediate',
      '1',
      'B’s range curve at that same gap, not B’s optimal winning probability.'
    ],
    throwValue: [
      'Current mover’s throw value',
      'intermediate',
      '1',
      'Probability that the current mover wins by throwing now, because a miss gives the other player the eventual contact win.'
    ],
    stepValue: [
      'Current mover’s step value',
      'intermediate',
      '1',
      'One minus the other player’s optimal winning probability at the next smaller gap. It is undefined at contact, where no step remains.'
    ],
    moveValue: [
      'Current mover’s best-play value',
      'intermediate',
      '1',
      'The larger available action value, found by backward induction; at contact it is one.'
    ],
    bothOptimal: [
      'Both actions are optimal',
      'intermediate',
      '1',
      'True when exact action values tie. The suggested policy chooses throw in a tie, while both choices remain optimal.'
    ],
    bestAction: [
      'One optimal action',
      'output',
      '1',
      'Throw or step according to the exact comparison. Throw is the displayed choice when both actions tie.'
    ],
    output: [
      'A’s best-play winning probability',
      'output',
      '1',
      'A’s chance under optimal continuation from this decision. Even after a throw this stays the last decision’s counterfactual probability, not an outcome flag.'
    ],
    aWin: [
      'A’s best-play winning probability',
      'output',
      '1',
      'The same quantity as the primary output, expressed from A’s perspective regardless of whose turn it is.'
    ],
    bWin: [
      'B’s best-play winning probability',
      'output',
      '1',
      'The complement of A’s best-play probability; the finite model has no tied outcome.'
    ],
    draw: [
      'Seeded trial draw',
      'output',
      '1',
      'The reproducible number used for the single recorded first throw, not a probability estimate or a tied game. It is absent before the throw is revealed.'
    ],
    hit: [
      'Recorded first throw hits',
      'output',
      '1',
      'A trial outcome, distinct from a winning probability. It is absent before the throw is revealed.'
    ],
    winner: [
      'Recorded trial winner',
      'output',
      '1',
      'The realized winner of this seeded trial, absent before the throw. A miss awards the eventual contact win to the other player.'
    ],
    terminal: [
      'Throw outcome is revealed',
      'output',
      '1',
      'Whether the recorded first throw has been revealed, not whether the displayed probability equals zero or one.'
    ],
    aWinFraction: [
      'Exact A win fraction',
      'output',
      '1',
      'The rational best-play probability before decimal display rounding.'
    ],
    throwFraction: [
      'Exact throw-value fraction',
      'intermediate',
      '1',
      'Exact rational probability for throwing at the retained decision.'
    ],
    stepFraction: [
      'Exact step-value fraction',
      'intermediate',
      '1',
      'Exact rational continuation value, absent at contact.'
    ],
    moveFraction: [
      'Exact mover-value fraction',
      'intermediate',
      '1',
      'Exact rational maximum of available action values.'
    ]
  };
  const quantities = Object.fromEntries(
    Object.entries(description).map(([key, [label, role, unit, text]]) => [
      key,
      { label, role, unit, description: text }
    ])
  );
  const stages = [
    [
      'input',
      'Set the two range curves',
      'Two friends compare their sponge accuracy on a marked lane. The sliders choose the original mathematical curves; they are not measured throwing data. Both probabilities use the same current gap.',
      'r_A = {{rA}}; r_B = {{rB}}; d = {{gap}} board steps'
    ],
    [
      'intermediate',
      'Compare throwing with handing over the turn',
      'Throwing now has value T. A step shortens the gap and hands the decision to the opponent, so its value is one minus that opponent’s best-play chance. At contact the step value is undefined and throwing succeeds.',
      'p_A(d) ≈ {{pA}}; p_B(d) ≈ {{pB}}\nT ≈ {{throwValue}}; S ≈ {{stepValue}}; V ≈ {{moveValue}}'
    ],
    [
      'output',
      'Read the probability from A’s perspective',
      'The arena and decision graph show the same decision. These two complementary values assume optimal continuation. A recorded throw has a separate trial result; it does not turn this probability readout into a winner indicator.',
      'P_A ≈ {{output}}; P_B ≈ {{bWin}}'
    ]
  ];
  const context =
    'Two friends, A and B, meet for a sponge game on a lane marked in board steps. Set the two accuracy scales and the first turn. In the interactive sandbox, step closer or throw and replay the decision. The comparison follows the current player’s options while the main probability always names Player A.';
  const story = {
    id: 'story:duel:sponge-duel',
    slug,
    scene: 'sponge-duel-scene',
    unit: 'probability',
    title: 'When is getting closer worth giving the next decision away?',
    question: 'When is getting closer worth giving the next decision away?',
    eyebrow: 'Play the decision, then compare its value',
    presentation: {
      compact: true,
      playgroundFirst: true,
      controlHint:
        'Change one accuracy scale and compare the two actions. Use the interactive sandbox for a trial or replay.'
    },
    summary:
      'Work backward from certain contact success. At each gap compare an immediate throw with the opponent’s best response after a step. Read A’s optimal chance separately from a seeded trial outcome.',
    context,
    parameters: M.defaults(slug),
    variables: M.controls(slug)
      .filter(c => c.key === 'rA' || c.key === 'rB')
      .map(c => ({
        ...c,
        symbol: {
          rA: 'r_A',
          rB: 'r_B',
          start: 'opening gap',
          seed: 'replay seed',
          cursor: 'reveal count'
        }[c.key]
      })),
    choices: [],
    goal: { kind: 'exploration' },
    timeline: { key: 'rA', from: 1, to: 6, durationMs: 18000 },
    steps: [
      {
        id: 'reference',
        from: 0,
        to: 0.25,
        focus: 'reference',
        title: 'One decision, two different kinds of result',
        body: context,
        formula: 'p_i(d)=\\frac{r_i}{r_i+d},\\qquad V_i(0)=1.',
        focusLabel: 'The declared finite model',
        focusDescription:
          'The accuracy curves are original. The counterfactual best-play value and the realized seeded trial are distinct quantities.'
      },
      ...stages.map(([role, title, body, formula], i) => ({
        id: role,
        from: (i + 1) / 4,
        to: (i + 2) / 4,
        focus: role,
        title,
        body,
        formula,
        focusLabel: title,
        focusDescription: body
      }))
    ],
    calculation: stages.map(([role, label, description, template]) => ({
      role,
      label,
      description,
      template
    })),
    assumptions: [
      'A and B alternate decisions. A step reduces the whole-number gap by one. The original range scales and exact finite recurrence determine the decision values.',
      'At contact the mover succeeds with certainty. A recorded first throw ends the trial: a hit wins for the thrower; a miss gives the other player the eventual contact win.',
      'An exact tie makes both actions optimal; the suggested policy selects throw. A replay seed determines only the recorded trial draw.',
      'The primary readout is always A’s optimal-continuation probability at the current or last decision, including after the trial has ended.'
    ],
    sourceRefs: ['source:duel:yale-handout', 'source:duel:original-model'],
    conclusion:
      'A more accurate immediate throw need not be the best current choice: stepping changes both distance and whose turn it is. Backward induction compares those consequences before a trial outcome is known.',
    conclusionTemplate:
      'Stepping is better when the chance left after the opponent’s best reply exceeds the current throw chance. At contact the only action is a certain hit. A’s best-play chance here is about {{output}}.'
  };
  const links = {
    variableKey: 'rA',
    symbol: 'r_A',
    variableLabel: 'A accuracy range scale',
    unit: 'boardSteps',
    effectLabel:
      'A larger accuracy scale changes A’s throw curve and the exact best-play comparison; it does not choose a trial outcome.',
    steps: story.steps.map(s => ({
      focus: s.focus,
      label: s.focusLabel,
      description: s.focusDescription
    }))
  };
  function freeze(v) {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  }
  freeze({ story, links, quantities });
  return Object.freeze({
    all: () => [story],
    forSlug: id => (id === slug ? story : null),
    find: id => (id === story.id ? story : null),
    linksFor: id => (id === slug ? links : null),
    quantityFor: (id, key) =>
      id === slug && Object.hasOwn(quantities, key) ? quantities[key] : null
  });
});
