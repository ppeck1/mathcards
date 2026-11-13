/* Scoped readers for the original finite sponge game and its recorded trial. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasDuelTerms = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const entries = [],
    sourceKeys = ['duel_original_model'];
  const sources = {
    duel_original_model: {
      title: 'Original finite sponge-duel model and examples',
      url: '',
      kind: 'original-offline',
      verification: 'unverified-offline',
      locator: 'content/cards/sponge-duel.json',
      note: 'Original derivation in src/sponge-duel.js with independent rational fixtures; independent mathematical and teaching review pending.'
    },
    duel_yale_handout: {
      title: 'Yale ECON 159 · Discussion of the duel, 2007',
      url: 'https://oyc.yale.edu/sites/default/files/discussion_of_duel_0.pdf',
      kind: 'primary-reference',
      verification:
        'Primary rules inspected by the coordinating agent; the probability curves and implementation are original.'
    }
  };
  function add(id, title, symbols, definition, example, extra = {}) {
    entries.push({
      id: 'duel-' + id,
      title,
      category: 'chance',
      symbols,
      tokens: symbols,
      mathSymbols: symbols,
      aliases: [],
      wordMatches: [],
      readAs: title,
      definition,
      example,
      sourceKeys,
      grammarCards: ['sponge-duel'],
      formulaCards: ['sponge-duel'],
      definitionCards: ['sponge-duel'],
      relatedIds: [],
      ...extra
    });
  }
  add(
    'model',
    'Finite sponge-duel model',
    [],
    'An original two-player sequential decision model: at a whole-number gap, the player compares an immediate throw with a step that transfers the next decision. Its exact best-play winning probability is a decision value, separate from the outcome of one seeded trial.',
    'At the default decision, A can have best-play chance 5/9 even when a recorded trial happens to be lost.',
    {
      wordMatches: ['sponge duel', 'sponge game', 'finite duel'],
      sourceKeys: ['duel_yale_handout', 'duel_original_model']
    }
  );
  add(
    'range-a',
    'A half-hit distance',
    ['r_A', 'r_{A}'],
    'A’s positive range parameter in the original curve p_A(d)=r_A/(r_A+d), in board steps. At gap d=r_A the curve is one half; at contact it is one. Larger values improve A’s immediate hit chance at every positive gap.',
    'With r_A=6 and d=12, p_A(d)=1/3.',
    { relatedIds: ['probability'] }
  );
  add(
    'range-b',
    'B half-hit distance',
    ['r_B', 'r_{B}'],
    'The corresponding board-step range scale in B’s curve. It describes B’s immediate throw accuracy, not the eventual best-play winning chance.',
    'With r_B=4 and d=12, p_B(d)=1/4.',
    { relatedIds: ['probability'] }
  );
  add(
    'indexed-range',
    'Half-hit distance of the indexed player',
    ['r_i', 'r_{i}', 'rᵢ'],
    'The range parameter of the player named by index i: r_A for A or r_B for B. The index is a player label; it is not a new numerical input or an imaginary unit.',
    'At the default decision i=A, so r_i=r_A=6.'
  );
  add(
    'gap',
    'Decision separation',
    ['d'],
    'The nonnegative whole-number gap in board steps at the current decision, or retained last decision after a first throw. Stepping reduces it by one; throwing does not reduce it.',
    'Moving from gap 12 to gap 11 changes both the separation and the next player.'
  );
  add(
    'player-a',
    'Player A',
    ['A'],
    'A fixed name for one of the two participants. The primary probability always refers to A, even when the other player makes the current decision. It is a label, not an area or a numerical variable.',
    'If B moves first at contact, A’s best-play winning probability is zero.'
  );
  add(
    'player-b',
    'Player B',
    ['B'],
    'The fixed name of the other participant. B’s optimal winning probability is the complement of A’s probability at the same decision. This label is not a numerical parameter.',
    'When A’s best-play chance is 5/9, B’s chance is 4/9.'
  );
  add(
    'player-i',
    'Current decision player',
    ['i'],
    'A symbolic label for the player making the current decision, either A or B. Values from this player’s perspective must be converted when the main readout always names A.',
    'When i=B and V_i(0)=1, A’s best-play chance is zero.'
  );
  add(
    'player-j',
    'Other decision player',
    ['j'],
    'The other player, different from i. After i steps, j receives the next decision at the smaller gap.',
    'If i=A, then j=B; the complement of B’s next value is A’s step value.'
  );
  add(
    'chance-a',
    'A immediate hit probability',
    ['p_A(d)', 'p_A', 'p_{A}'],
    'The original curve giving the chance that A’s first throw hits at gap d. It differs from A’s chance when both players continue optimally.',
    'At the default gap 12, A’s immediate hit chance is 1/3 while A’s best-play chance is 5/9.',
    { callableHeads: ['p_A'], relatedIds: ['probability'] }
  );
  add(
    'chance-b',
    'B immediate hit probability',
    ['p_B(d)', 'p_B', 'p_{B}'],
    'The corresponding first-throw hit probability for B at the same gap. The two hit probabilities need not sum to one: they describe different potential throws.',
    'At gap 12, the default curves give p_A=1/3 and p_B=1/4.',
    { callableHeads: ['p_B'], relatedIds: ['probability'] }
  );
  add(
    'chance-i',
    'Indexed immediate hit probability',
    ['p_i', 'p_i(d)', 'p_{i}', 'pᵢ'],
    'The hit-probability function for the player named by i. The current throw value equals this probability because a miss gives the other player the eventual certain contact win.',
    'At contact p_i(0)=1 for either player.',
    { callableHeads: ['p_i'], relatedIds: ['probability'] }
  );
  add(
    'throw-value',
    'Value of throwing now',
    ['T_i(d)', 'T_i', 'T_{i}', 'Tᵢ', 'T_A', 'T_B'],
    'The current mover’s winning probability after choosing Throw now. Under the declared cleanup rule it equals the immediate hit probability. It is a probability before the seeded result, not an outcome flag.',
    'For the default A decision at gap 12, T_i=1/3.',
    { callableHeads: ['T_i', 'T_A', 'T_B'] }
  );
  add(
    'step-value',
    'Value of stepping now',
    ['S_i(d)', 'S_i', 'S_{i}', 'Sᵢ', 'S_A', 'S_B'],
    'The current mover’s winning probability after a step, assuming optimal continuation. The other player moves next at gap d−1, so this is one minus that opponent’s best-play value. It is undefined at contact, where stepping is unavailable.',
    'At the default decision S_i=5/9 exceeds T_i=1/3.',
    { callableHeads: ['S_i', 'S_A', 'S_B'] }
  );
  add(
    'mover-value',
    'Optimal value for the current mover',
    ['V_i(d)', 'V_i', 'V_{i}', 'Vᵢ', 'V_A', 'V_B'],
    'The larger available action value for the current mover, computed by backward induction. Its contact boundary value is one. A’s primary probability equals this only when A is the mover; when B moves, A receives its complement.',
    'When B is the mover at contact, V_i=1 but P_A=0.',
    { callableHeads: ['V_i', 'V_A', 'V_B'] }
  );
  add(
    'other-value',
    'Opponent value after a step',
    ['V_j', 'V_{j}', 'Vⱼ'],
    'The other player’s best-play value at the next smaller gap in the step recurrence. It is an indexed function value, not a second independent probability slider.',
    'If the opponent’s next value is 4/9, the current player’s step value is 1−4/9=5/9.',
    { callableHeads: ['V_j'] }
  );
  add(
    'a-value',
    'A optimal-continuation probability',
    ['P_A', 'P_{A}'],
    'The primary probability that A wins under optimal continuation from the current or retained last decision. It remains that counterfactual probability after a trial is revealed; it does not become one or zero according to the recorded winner.',
    'Two default early-throw trials can end with different winners while both retain P_A=5/9.',
    { relatedIds: ['probability'] }
  );
  add(
    'b-value',
    'B optimal-continuation probability',
    ['P_B', 'P_{B}'],
    'B’s complementary best-play winning probability from the same decision. The finite model has no tied outcome, so these two optimal-continuation probabilities sum to one.',
    'If P_A=5/9, then P_B=4/9.',
    { relatedIds: ['probability'] }
  );
  add(
    'backward-induction',
    'Backward induction in the finite duel',
    [],
    'Start with the solved contact decisions and compute decisions at successively larger gaps. Each step value uses an already solved smaller-gap opponent value. Comparing complete continuations avoids assuming the opponent must throw next.',
    'The default step value uses the opponent’s optimal gap 11 decision, rather than simply the opponent’s immediate hit chance.',
    { wordMatches: ['backward induction', 'optimal continuation'] }
  );
  add(
    'indifference',
    'Exact action indifference',
    [],
    'Throw and Step are both optimal when their exact rational values are equal. The suggested action selects Throw to make the automated policy deterministic; that convention does not make Step inferior.',
    'With r_A=1.5, r_B=4 and A moving at gap 3, both action values equal 1/3.',
    { wordMatches: ['indifference', 'both optimal', 'exact tie'] }
  );
  add(
    'counterfactual',
    'Counterfactual decision value',
    [],
    'A probability evaluated under a stated continuation that may differ from the action actually taken. The duel readout assumes optimal play from the last decision even if the recorded player chose a worse throw.',
    'A manual early throw can miss while the retained optimal-continuation probability remains5/9.',
    { wordMatches: ['counterfactual', 'counterfactual probability'] }
  );
  add(
    'seed',
    'Replay trial identifier',
    [],
    'An integer selecting a reproducible pseudorandom trial draw. It is not a count of trials, an accuracy parameter, or evidence that the observed outcome equals its theoretical probability.',
    'The recorded default early throw hits with trial identifier 1 and misses with identifier 2, while both best-play readouts stay5/9.',
    { wordMatches: ['replay seed', 'trial seed', 'trial identifier'] }
  );
  add(
    'trial-draw',
    'Seeded trial draw',
    [],
    'The reproducible scalar compared with the immediate throw probability to resolve one recorded throw. A trial draw is a sampled value, not a tied match or a winning-probability estimate.',
    'The recorded value about 0.704134 exceeds 1/3, so that first throw misses.',
    { wordMatches: ['trial draw', 'seeded draw'] }
  );
  add(
    'first-miss',
    'Certain continuation after a first miss',
    [],
    'Once one sponge is spent on a miss, only the other player can throw. The model resolves that player’s safe approach to contact as a certain win rather than adding a second random trial. This reduction is why the first throw’s value equals its hit chance.',
    'A missed early throw gives the other player the recorded win; it does not trigger a second pseudorandom draw.',
    { wordMatches: ['contact win', 'cleanup rule', 'first miss'] }
  );
  add(
    'board-step',
    'Board step as the duel distance unit',
    ['boardSteps', 'board steps', 'steps'],
    'The declared length unit of the fictional lane. Gaps count whole board steps, while half-hit distances can be fractional in this same unit. It is not an SI metre or a count of trials.',
    'A half-hit distance of 1.5 board steps is compatible with an integer current gap of 3 board steps.',
    { category: 'units', notationKinds: ['unit'] }
  );
  add(
    'turn-unit',
    'Revealed turns in the duel',
    ['turns'],
    'The count unit for revealed actions in a replay. A step consumes a turn and reduces the gap; a throw consumes a turn without moving the players. It is not a distance or a trial count.',
    'One step followed by a throw gives two revealed turns but only one board step of approach.',
    { category: 'units', notationKinds: ['unit'] }
  );
  function freeze(v) {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  }
  return freeze({ entries, sources });
});
