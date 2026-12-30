/* Original scoped strategy learning data. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./strategic-games.js') : root.AtlasStrategicGames);
  if (node) module.exports = api;
  root.AtlasStrategyStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const data = {
    'mixed-strategies': {
      story: {
        id: 'story:strategy:mixed-strategies',
        slug: 'mixed-strategies',
        scene: 'mixed-strategies-scene',
        unit: 'payoffPoints',
        title: 'How much unpredictability protects your score?',
        question: 'How much unpredictability protects your score?',
        eyebrow: 'Choose a plan. Follow its consequences.',
        presentation: {
          compact: true,
          playgroundFirst: true,
          controlHint: 'Follow one input through the calculation into the measured scene.'
        },
        summary:
          'At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.',
        context:
          'At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.',
        parameters: {
          p: 0.65,
          q: 0.35,
          left: 2,
          right: 1
        },
        goal: { kind: 'exploration' },
        timeline: {
          key: 'p',
          to: 0.65,
          durationMs: 18000,
          from: 0
        },
        choices: [],
        steps: [
          {
            id: 'reference',
            to: 0.25,
            focus: 'reference',
            title: 'Read the declared game',
            body: 'At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.',
            formula:
              'w_{LL}=pq,\\quad w_{LR}=p(1-q),\\quad w_{RL}=(1-p)q,\\quad w_{RR}=(1-p)(1-q).',
            focusLabel: 'The declared game',
            focusDescription:
              'At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.',
            from: 0
          },
          {
            id: 'input',
            to: 0.5,
            focus: 'input',
            title: 'Choose both distributions',
            body: 'A’s slider changes the Left/Right row sizes. B’s slider changes the column sizes. Because the current choices are independent, each rectangle’s area is a product of its two probabilities.',
            formula: 'p={{p}}; q={{q}}; L={{left}}; R={{right}}',
            focusLabel: 'Choose both distributions',
            focusDescription:
              'A’s slider changes the Left/Right row sizes. B’s slider changes the column sizes. Because the current choices are independent, each rectangle’s area is a product of its two probabilities.',
            from: 0.25
          },
          {
            id: 'intermediate',
            to: 0.75,
            focus: 'intermediate',
            title: 'Weight each scoring outcome',
            body: 'The LR area earns L points when it occurs; the RL area earns R points. Multiply each area by its own reward. The matching areas stay visible but contribute zero score.',
            formula: 'w_{LR}={{wLR}}; w_{RL}={{wRL}}\nc_{LR}={{cLR}}; c_{RL}={{cRL}}',
            focusLabel: 'Weight each scoring outcome',
            focusDescription:
              'The LR area earns L points when it occurs; the RL area earns R points. Multiply each area by its own reward. The matching areas stay visible but contribute zero score.',
            from: 0.5
          },
          {
            id: 'output',
            to: 1.0,
            focus: 'output',
            title: 'Compare expectation with protection',
            body: 'Add the two weighted contributions to get the expected score against this q. The guaranteed score asks a different question: how much remains if B selects its best counteraction?',
            formula:
              'E_A={{output}}; W_A={{worstCase}}\np^*={{equilibriumP}}; q^*={{equilibriumQ}}; v={{gameValue}}',
            focusLabel: 'Compare expectation with protection',
            focusDescription:
              'Add the two weighted contributions to get the expected score against this q. The guaranteed score asks a different question: how much remains if B selects its best counteraction?',
            from: 0.75
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Choose both distributions',
            description:
              'A’s slider changes the Left/Right row sizes. B’s slider changes the column sizes. Because the current choices are independent, each rectangle’s area is a product of its two probabilities.',
            template: 'p={{p}}; q={{q}}; L={{left}}; R={{right}}'
          },
          {
            role: 'intermediate',
            label: 'Weight each scoring outcome',
            description:
              'The LR area earns L points when it occurs; the RL area earns R points. Multiply each area by its own reward. The matching areas stay visible but contribute zero score.',
            template: 'w_{LR}={{wLR}}; w_{RL}={{wRL}}\nc_{LR}={{cLR}}; c_{RL}={{cRL}}'
          },
          {
            role: 'output',
            label: 'Compare expectation with protection',
            description:
              'Add the two weighted contributions to get the expected score against this q. The guaranteed score asks a different question: how much remains if B selects its best counteraction?',
            template:
              'E_A={{output}}; W_A={{worstCase}}\np^*={{equilibriumP}}; q^*={{equilibriumQ}}; v={{gameValue}}'
          }
        ],
        assumptions: [
          'Current choices are independent and simultaneous. The two positive rewards are stipulated training-score utilities.',
          'B’s utility is the negative of A’s score. A probability area and a payoff contribution have different units.'
        ],
        sourceRefs: ['source:strategy:original-mixed'],
        conclusion:
          'At equilibrium, each player makes the other indifferent between supported pure actions. Equal probability is required only when the two rewards are equal.',
        conclusionTemplate:
          'A guarantees about {{worstCase}} points with this mix. Choosing Left with probability {{equilibriumP}} protects about {{gameValue}} points against any reply.'
      },
      variables: ['p', 'q'],
      quantities: {
        p: {
          label: 'A chooses Left',
          role: 'input',
          unit: '1',
          description: 'A’s independent Left-choice probability;1−p is the Right probability.'
        },
        q: {
          label: 'B chooses Left',
          role: 'input',
          unit: '1',
          description: 'B’s independent Left-choice probability.'
        },
        left: {
          label: 'Left mismatch reward',
          role: 'input',
          unit: 'payoffPoints',
          description: 'A’s stipulated points for Left against Right.'
        },
        right: {
          label: 'Right mismatch reward',
          role: 'input',
          unit: 'payoffPoints',
          description: 'A’s stipulated points for Right against Left.'
        },
        wLL: {
          label: 'LL joint probability',
          role: 'intermediate',
          unit: '1',
          description: 'The area for both choices Left.'
        },
        wLR: {
          label: 'LR joint probability',
          role: 'intermediate',
          unit: '1',
          description: 'The area for A Left and B Right.'
        },
        wRL: {
          label: 'RL joint probability',
          role: 'intermediate',
          unit: '1',
          description: 'The area for A Right and B Left.'
        },
        wRR: {
          label: 'RR joint probability',
          role: 'intermediate',
          unit: '1',
          description: 'The area for both choices Right.'
        },
        cLR: {
          label: 'Left contribution',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'The LR joint probability multiplied by L.'
        },
        cRL: {
          label: 'Right contribution',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'The RL joint probability multiplied by R.'
        },
        aLeft: {
          label: 'A pure Left value',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'A’s score if choosing Left for certain at the current q.'
        },
        aRight: {
          label: 'A pure Right value',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'A’s score if choosing Right for certain at the current q.'
        },
        output: {
          label: 'A expected score',
          role: 'output',
          unit: 'payoffPoints',
          description: 'The joint-probability-weighted expected payoff, not a goal probability.'
        },
        equilibriumP: {
          label: 'A equilibrium mix',
          role: 'intermediate',
          unit: '1',
          description: 'R/(L+R), which equalizes B’s two column values.'
        },
        equilibriumQ: {
          label: 'B equilibrium mix',
          role: 'intermediate',
          unit: '1',
          description: 'L/(L+R), which equalizes A’s pure-action values.'
        },
        gameValue: {
          label: 'Equilibrium game value',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'The guaranteed and capped A payoff at the equilibrium.'
        },
        worstCase: {
          label: 'A guaranteed score',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'The smaller A payoff against B’s pure Left and Right actions.'
        },
        regretA: {
          label: 'A available improvement',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'A’s possible gain from a unilateral change while q stays fixed.'
        },
        regretB: {
          label: 'B available improvement',
          role: 'intermediate',
          unit: 'payoffPoints',
          description:
            'B’s possible gain, equivalently a reduction of A’s score, while p stays fixed.'
        }
      },
      links: {
        variableKey: 'p',
        symbol: 'p',
        variableLabel: 'A left-choice probability',
        unit: '1',
        effectLabel: 'The same input changes the probability areas and weighted expected score.',
        steps: [
          {
            focus: 'reference',
            label: 'The declared game',
            description:
              'At a training shootout, A chooses a direction while keeper B chooses a direction without seeing A’s current choice. The coach awards L points for Left against Right and R points for Right against Left; matching directions earn zero. Choose each player’s mix, then follow the four outcome areas into A’s expected score.'
          },
          {
            focus: 'input',
            label: 'Choose both distributions',
            description:
              'A’s slider changes the Left/Right row sizes. B’s slider changes the column sizes. Because the current choices are independent, each rectangle’s area is a product of its two probabilities.'
          },
          {
            focus: 'intermediate',
            label: 'Weight each scoring outcome',
            description:
              'The LR area earns L points when it occurs; the RL area earns R points. Multiply each area by its own reward. The matching areas stay visible but contribute zero score.'
          },
          {
            focus: 'output',
            label: 'Compare expectation with protection',
            description:
              'Add the two weighted contributions to get the expected score against this q. The guaranteed score asks a different question: how much remains if B selects its best counteraction?'
          }
        ]
      }
    },
    'repeated-games': {
      story: {
        id: 'story:strategy:repeated-games',
        slug: 'repeated-games',
        scene: 'repeated-games-scene',
        unit: 'payoffPoints',
        title: 'Can one missed contribution keep echoing?',
        question: 'Can one missed contribution keep echoing?',
        eyebrow: 'Choose a plan. Follow its consequences.',
        presentation: {
          compact: true,
          playgroundFirst: true,
          controlHint: 'Follow one input through the calculation into the measured scene.'
        },
        summary:
          'Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both 3 for contributing, both 1 for skipping, and 5 to a lone skipper while the contributor gets 0. Select response rules and watch each neighbor react. In the interactive sandbox, set a round for a single flip of A’s action or disable the flip.',
        context:
          'Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both 3 for contributing, both 1 for skipping, and 5 to a lone skipper while the contributor gets 0. Select response rules and watch each neighbor react. In the interactive sandbox, set a round for a single flip of A’s action or disable the flip.',
        parameters: {
          strategyA: 'tit-for-tat',
          strategyB: 'tit-for-tat',
          rounds: 8,
          discount: 0.9,
          mistakeAt: 3
        },
        goal: { kind: 'exploration' },
        timeline: {
          key: 'rounds',
          to: 8,
          durationMs: 18000,
          from: 1
        },
        choices: [],
        steps: [
          {
            id: 'reference',
            to: 0.25,
            focus: 'reference',
            title: 'Read the declared game',
            body: 'Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both 3 for contributing, both 1 for skipping, and 5 to a lone skipper while the contributor gets 0. Select response rules and watch each neighbor react. In the interactive sandbox, set a round for a single flip of A’s action or disable the flip.',
            formula:
              'G_A(N)=\\sum_{t=1}^{N}\\delta^{t-1}u_A(t),\\qquad G_B(N)=\\sum_{t=1}^{N}\\delta^{t-1}u_B(t).',
            focusLabel: 'The declared game',
            focusDescription:
              'Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both 3 for contributing, both 1 for skipping, and 5 to a lone skipper while the contributor gets 0. Select response rules and watch each neighbor react. In the interactive sandbox, set a round for a single flip of A’s action or disable the flip.',
            from: 0
          },
          {
            id: 'input',
            to: 0.5,
            focus: 'input',
            title: 'Reveal a shared history',
            body: 'N selects the whole number of completed rounds shown. The response rules consult only earlier actual choices. The sandbox sets the flip round m for A. Zero disables the flip.',
            formula: 'N={{rounds}}; δ={{discount}}; m={{mistakeAt}}',
            focusLabel: 'Reveal a shared history',
            focusDescription:
              'N selects the whole number of completed rounds shown. The response rules consult only earlier actual choices. The sandbox sets the flip round m for A. Zero disables the flip.',
            from: 0.25
          },
          {
            id: 'intermediate',
            to: 0.75,
            focus: 'intermediate',
            title: 'Follow the last round into its weight',
            body: 'The last simultaneous action pair selects two stage payoffs. Its future weight is δ raised to N−1. Multiply that weight by each payoff; the same rule applies to every earlier round.',
            formula:
              'u_{A,N}={{lastPayoffA}}; u_{B,N}={{lastPayoffB}}\n\\delta^{N-1}={{lastWeight}}; \\delta^{N-1}u_{A,N}={{lastWeightedA}}',
            focusLabel: 'Follow the last round into its weight',
            focusDescription:
              'The last simultaneous action pair selects two stage payoffs. Its future weight is δ raised to N−1. Multiply that weight by each payoff; the same rule applies to every earlier round.',
            from: 0.5
          },
          {
            id: 'output',
            to: 1.0,
            focus: 'output',
            title: 'Add the observed contributions',
            body: 'The two cumulative lines add exactly the displayed weighted terms. Extending observation appends history; it does not announce a final round or prove that these prescribed rules form an equilibrium.',
            formula: 'G_A(N)={{output}}; G_B(N)={{discountedB}}',
            focusLabel: 'Add the observed contributions',
            focusDescription:
              'The two cumulative lines add exactly the displayed weighted terms. Extending observation appends history; it does not announce a final round or prove that these prescribed rules form an equilibrium.',
            from: 0.75
          }
        ],
        calculation: [
          {
            role: 'input',
            label: 'Reveal a shared history',
            description:
              'N selects the whole number of completed rounds shown. The response rules consult only earlier actual choices. The sandbox sets the flip round m for A. Zero disables the flip.',
            template: 'N={{rounds}}; δ={{discount}}; m={{mistakeAt}}'
          },
          {
            role: 'intermediate',
            label: 'Follow the last round into its weight',
            description:
              'The last simultaneous action pair selects two stage payoffs. Its future weight is δ raised to N−1. Multiply that weight by each payoff; the same rule applies to every earlier round.',
            template:
              'u_{A,N}={{lastPayoffA}}; u_{B,N}={{lastPayoffB}}\n\\delta^{N-1}={{lastWeight}}; \\delta^{N-1}u_{A,N}={{lastWeightedA}}'
          },
          {
            role: 'output',
            label: 'Add the observed contributions',
            description:
              'The two cumulative lines add exactly the displayed weighted terms. Extending observation appends history; it does not announce a final round or prove that these prescribed rules form an equilibrium.',
            template: 'G_A(N)={{output}}; G_B(N)={{discountedB}}'
          }
        ],
        assumptions: [
          'Both current actions use the same completed actual history. The one-time flip affects only A.',
          'The opponent-trigger variant changes forever after an opponent D; a player’s own forced flip alone does not trigger that player.',
          'The window is an observed prefix of prescribed behavior, with finite discounted totals and no repeated-equilibrium calculation.'
        ],
        sourceRefs: ['source:strategy:original-repeated'],
        conclusion:
          'A simple history rule can carry one action into many later rounds. Changing δ changes their score weight while preserving the chosen history.',
        conclusionTemplate:
          'When both players use Tit for tat, a single flip can echo as they copy each other. Through round {{rounds}} the discounted totals are about {{output}} for A and {{discountedB}} for B.'
      },
      variables: ['rounds', 'discount'],
      quantities: {
        strategyA: {
          label: 'A response rule',
          role: 'input',
          unit: '1',
          description: 'A’s prescribed action rule based on completed history.'
        },
        strategyB: {
          label: 'B response rule',
          role: 'input',
          unit: '1',
          description: 'B’s prescribed rule, using the same completed history.'
        },
        rounds: {
          label: 'Observed rounds',
          role: 'input',
          unit: 'rounds',
          description: 'A whole observed prefix, not an announced terminal horizon.'
        },
        discount: {
          label: 'Future payoff factor',
          role: 'input',
          unit: '1',
          description: 'Each successive round’s payoff weight is multiplied by δ.'
        },
        mistakeAt: {
          label: 'A action-flip round',
          role: 'input',
          unit: 'rounds',
          description: 'One explicit action flip for A;0 means disabled.'
        },
        output: {
          label: 'A discounted score',
          role: 'output',
          unit: 'payoffPoints',
          description: 'The sum of A’s weighted payoffs over exactly the displayed history.'
        },
        discountedB: {
          label: 'B discounted score',
          role: 'output',
          unit: 'payoffPoints',
          description: 'B’s finite weighted score over the same prefix.'
        },
        rawA: {
          label: 'A undiscounted score',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'The sum of A’s stage payoffs before discounting.'
        },
        rawB: {
          label: 'B undiscounted score',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'The sum of B’s stage payoffs before discounting.'
        },
        lastWeight: {
          label: 'Last round weight',
          role: 'intermediate',
          unit: '1',
          description: 'δ raised to the observed round count minus one.'
        },
        lastPayoffA: {
          label: 'A last stage payoff',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'A’s unweighted payoff from the last simultaneous action pair.'
        },
        lastPayoffB: {
          label: 'B last stage payoff',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'B’s unweighted payoff from that same action pair.'
        },
        lastWeightedA: {
          label: 'A last contribution',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'A’s last stage payoff multiplied by the last round weight.'
        },
        lastWeightedB: {
          label: 'B last contribution',
          role: 'intermediate',
          unit: 'payoffPoints',
          description: 'B’s last stage payoff multiplied by the same weight.'
        },
        cooperationA: {
          label: 'A observed cooperation rate',
          role: 'intermediate',
          unit: '1',
          description:
            'Fraction of displayed A actions that are C; an empirical proportion of this prescribed trace.'
        },
        cooperationB: {
          label: 'B observed cooperation rate',
          role: 'intermediate',
          unit: '1',
          description: 'Fraction of displayed B actions that are C.'
        },
        weightSum: {
          label: 'Observed weight sum',
          role: 'intermediate',
          unit: '1',
          description:
            'The sum of the round weights; this is not used to normalize the cumulative score.'
        }
      },
      links: {
        variableKey: 'rounds',
        symbol: 'N',
        variableLabel: 'Observed rounds',
        unit: 'rounds',
        effectLabel:
          'A whole new observed round appends its simultaneous decisions and weighted payoff.',
        steps: [
          {
            focus: 'reference',
            label: 'The declared game',
            description:
              'Two neighbors share a garden chore each round. They choose Contribute or Skip simultaneously. The agreed point table gives both 3 for contributing, both 1 for skipping, and 5 to a lone skipper while the contributor gets 0. Select response rules and watch each neighbor react. In the interactive sandbox, set a round for a single flip of A’s action or disable the flip.'
          },
          {
            focus: 'input',
            label: 'Reveal a shared history',
            description:
              'N selects the whole number of completed rounds shown. The response rules consult only earlier actual choices. The sandbox sets the flip round m for A. Zero disables the flip.'
          },
          {
            focus: 'intermediate',
            label: 'Follow the last round into its weight',
            description:
              'The last simultaneous action pair selects two stage payoffs. Its future weight is δ raised to N−1. Multiply that weight by each payoff; the same rule applies to every earlier round.'
          },
          {
            focus: 'output',
            label: 'Add the observed contributions',
            description:
              'The two cumulative lines add exactly the displayed weighted terms. Extending observation appends history; it does not announce a final round or prove that these prescribed rules form an equilibrium.'
          }
        ]
      }
    }
  };

  for (const [slug, row] of Object.entries(data))
    row.story.variables = M.controls(slug)
      .filter(c => row.variables.includes(c.key))
      .map(c => ({ ...c, symbol: { p: 'p', q: 'q', rounds: 'N', discount: 'δ' }[c.key] }));
  function freeze(v) {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  }
  freeze(data);
  return Object.freeze({
    all: () => Object.values(data).map(row => row.story),
    forSlug: slug => (Object.hasOwn(data, slug) ? data[slug].story : null),
    find: id => Object.values(data).find(row => row.story.id === id)?.story || null,
    linksFor: slug => (Object.hasOwn(data, slug) ? data[slug].links : null),
    quantityFor: (slug, key) =>
      Object.hasOwn(data, slug) && Object.hasOwn(data[slug].quantities, key)
        ? data[slug].quantities[key]
        : null
  });
});
