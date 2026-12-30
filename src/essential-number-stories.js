/* Original stories share the numerical model's input ranges and evaluated values. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./essential-number.js') : root.AtlasEssentialNumber);
  if (node) module.exports = api;
  root.AtlasEssentialNumberStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const data = {
    constant: {
      question: 'Why does a longer workshop visit leave this entry fee unchanged?',
      conclusionTemplate:
        'The entry fee stays at {{output}} credits for every permitted visit length. Only changing the fee itself moves the bar.',
      summary:
        'The chosen entry fee applies once. Moving the visit input changes the hour marker, while the measured credit bar stays fixed. Editing the fee chooses another rule.',
      symbols: { x: 'x', c: 'c' },
      calculation: [
        {
          role: 'input',
          label: 'Choose a permitted visit',
          template: 'x = {{x}} h',
          description: 'The cyan marker measures the visit input on its own fixed hour ruler.'
        },
        {
          role: 'intermediate',
          label: 'Hold the selected fee fixed',
          template: 'c = {{c}} credits',
          description:
            'This is the fee for the current experiment. Editing it selects a different constant rule.'
        },
        {
          role: 'output',
          label: 'Read the same fee',
          template: 'y = c = {{output}} credits',
          description: 'The green bar measures the fee, which does not depend on the visit length.'
        }
      ],
      quantities: {
        x: [
          'Visit input x',
          'input',
          'h',
          'Elapsed visit length; moving it does not change the selected fee.'
        ],
        c: [
          'Fixed fee c for the selected rule',
          'input',
          'credits',
          'This parameter chooses the constant fee rule; it is held fixed while x varies.'
        ],
        output: [
          'Entry fee y',
          'output',
          'credits',
          'The fixed fee returned for every permitted x.'
        ]
      }
    },
    'natural-number': {
      question: 'How do whole counters show a successor, a sum and equal groups?',
      conclusionTemplate:
        '{{operationLabel}} gives {{rule}}. Each filled dot represents exactly one counter.',
      summary:
        'Choose an operation on whole counts. Successor appends one, addition appends the other count, and multiplication arranges equal groups. Zero is an allowed count here.',
      symbols: { count: 'n', second: 'm' },
      calculation: [
        {
          role: 'input',
          label: 'Choose exact whole counts',
          template: 'n = {{count}}; m = {{second}}',
          description: 'The inputs are whole counts; fractional and negative entries are rejected.'
        },
        {
          role: 'intermediate',
          label: 'Choose the counting rule',
          template: '{{operationLabel}}',
          description:
            'The operation determines how counters combine. Successor uses one extra counter and does not use m.'
        },
        {
          role: 'output',
          label: 'Count the filled positions',
          template: '{{rule}}',
          description: 'Every filled dot is one item on the same fixed sixty-counter frame.'
        }
      ],
      quantities: {
        count: ['First whole count n', 'input', 'items', 'The first exact count of counters.'],
        second: [
          'Other whole count m',
          'input',
          'items',
          'The addend or equal-group size; successor does not use this input.'
        ],
        operation: [
          'Selected natural operation',
          'input',
          '',
          'The actual choice of successor, addition or multiplication.'
        ],
        operationLabel: [
          'Selected operation name',
          'intermediate',
          '',
          'The name of the selected arithmetic operation.'
        ],
        rule: [
          'Substituted natural-number rule',
          'output',
          '',
          'The selected arithmetic expression with its exact inputs and result.'
        ],
        output: [
          'Exact whole result r',
          'output',
          'items',
          'The number of filled counters, without fractional objects.'
        ]
      }
    },
    integer: {
      question: 'Where does the cart finish, and how far does it travel?',
      conclusionTemplate:
        'The cart finishes at {{output}}. It travels {{distance}} steps in all. Moves in opposite directions cancel in the final position.',
      summary:
        'Trace the signed first move, then start the second arrow at that endpoint. The final coordinate is the sum; overlapping opposite steps cancel in displacement.',
      symbols: { a: 'a', b: 'b' },
      calculation: [
        {
          role: 'input',
          label: 'Set both directed moves',
          template: 'a = {{a}}; b = {{b}}',
          description:
            'Positive means rightward and negative means leftward on one fixed step ruler.'
        },
        {
          role: 'intermediate',
          label: 'Follow both arrows',
          template: 'Travel = {{distance}}; cancelled each way = {{cancelledPairs}}',
          description:
            'Travelled distance counts both arrow lengths; overlapping opposite movements cancel in the final displacement.'
        },
        {
          role: 'output',
          label: 'Read the final coordinate',
          template: 's = {{a}} + {{b}} = {{output}}',
          description:
            'The green point gives the signed endpoint after both moves, not a count of negative objects.'
        }
      ],
      quantities: {
        a: [
          'First signed move a',
          'input',
          'steps',
          'Move from zero to a; arrow direction records the sign.'
        ],
        b: [
          'Second signed move b',
          'input',
          'steps',
          'Begin this signed change at the end of the first move.'
        ],
        distance: [
          'Total travelled distance',
          'intermediate',
          'steps',
          'The sum of the nonnegative lengths of the two moves.'
        ],
        cancelledPairs: [
          'Overlapping opposite steps',
          'intermediate',
          'steps',
          'The overlap length travelled once in each direction when the moves oppose.'
        ],
        output: [
          'Final signed position s',
          'output',
          'steps',
          'The sum a+b measured from the starting zero.'
        ]
      }
    },
    polynomial: {
      question: 'Which control moves the point, and which edits change the whole curve?',
      conclusionTemplate:
        'At x = {{x}}, the signed terms add to about {{output}}. Changing x moves the point along this curve. Editing a coefficient changes the rule itself.',
      summary:
        'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
      symbols: { a: 'a', b: 'b', c: 'c', x: 'x' },
      calculation: [
        {
          role: 'input',
          label: 'Choose the rule and its input',
          template: 'a = {{a}}; b = {{b}}; c = {{c}}; x = {{x}}',
          description:
            'The coefficients specify the rule; x selects the evaluation point on that rule.'
        },
        {
          role: 'intermediate',
          label: 'Evaluate the varying terms',
          template: 'a·x² = {{quadraticTerm}}; b·x = {{linearTerm}}',
          description:
            'The cyan and gold bars measure the two varying signed contributions on a fixed scale.'
        },
        {
          role: 'output',
          label: 'Add the fixed offset',
          template: 'p(x) = {{quadraticTerm}} + {{linearTerm}} + {{constantTerm}} = {{output}}',
          description:
            'The green bar and graph point share this sum. A zero leading coefficient changes the degree classification.'
        }
      ],
      quantities: {
        a: [
          'Square coefficient a',
          'input',
          'dimensionless',
          'The selected weight of the square term; zero removes that term.'
        ],
        b: [
          'Linear coefficient b',
          'input',
          'dimensionless',
          'The selected weight of the first-power term.'
        ],
        c: [
          'Constant coefficient c',
          'input',
          'dimensionless',
          'The fixed offset in the selected polynomial.'
        ],
        x: [
          'Polynomial input x',
          'input',
          'dimensionless',
          'Move along the chosen rule without changing its coefficients.'
        ],
        square: [
          'Squared input x²',
          'intermediate',
          'dimensionless',
          'The square of the same input before weighting.'
        ],
        quadraticTerm: [
          'Square contribution a·x²',
          'intermediate',
          'dimensionless',
          'The signed square term measured by its own bar.'
        ],
        linearTerm: [
          'Linear contribution b·x',
          'intermediate',
          'dimensionless',
          'The signed first-power term measured by its own bar.'
        ],
        constantTerm: [
          'Constant contribution c',
          'intermediate',
          'dimensionless',
          'The fixed signed offset, unchanged when only x moves.'
        ],
        degreeLabel: [
          'Degree classification',
          'intermediate',
          '',
          'The highest nonzero exponent, or not defined for the zero polynomial.'
        ],
        output: [
          'Polynomial value p(x)',
          'output',
          'dimensionless',
          'The signed sum of the three terms at the selected input.'
        ]
      }
    }
  };
  const stories = M.ids.map(slug => {
    const d = data[slug],
      spec = M.specs(slug),
      axis = M.controls(slug).find(c => c.key === spec.axis);
    const stages = [
      {
        focus: 'reference',
        title: 'Declare the model',
        body: spec.setting,
        formula: spec.expression,
        focusLabel: 'The declared rule',
        focusDescription: d.summary
      },
      ...d.calculation.map(c => ({
        focus: c.role,
        title: c.label,
        body: c.description,
        formula: c.template,
        focusLabel: c.label,
        focusDescription: c.description
      }))
    ];
    return {
      id: 'story:essential-number:' + slug,
      slug,
      scene: slug + '-essential-number-scene',
      unit: spec.unit,
      title: d.question,
      question: d.question,
      eyebrow: 'An input, a rule, a measured result',
      presentation: {
        compact: true,
        controlHint:
          'Follow a selected quantity from the story through the formula into its measured mark.'
      },
      summary: d.summary,
      context: spec.setting,
      variables: M.controls(slug)
        .filter(c => c.type !== 'select')
        .map(c => ({ ...c, symbol: d.symbols[c.key] })),
      parameters: M.defaults(slug),
      goal: { kind: 'exploration' },
      timeline: { key: spec.axis, from: axis.min, to: axis.max, durationMs: 18000 },
      steps: stages.map((stage, i) => ({
        id: stage.focus,
        from: i / 4,
        to: (i + 1) / 4,
        ...stage
      })),
      calculation: d.calculation,
      assumptions: [spec.limits],
      sourceRefs: ['source:essential-number:' + slug],
      conclusion: d.summary,
      conclusionTemplate: d.conclusionTemplate
    };
  });
  const quantities = Object.fromEntries(
    M.ids.map(slug => [
      slug,
      Object.fromEntries(
        Object.entries(data[slug].quantities).map(([key, [label, role, unit, description]]) => [
          key,
          { label, role, unit, description }
        ])
      )
    ])
  );
  const links = Object.fromEntries(
    stories.map(story => {
      const first = story.variables.find(v => v.key === story.timeline.key);
      return [
        story.slug,
        {
          variableKey: first.key,
          symbol: first.symbol,
          variableLabel: first.label,
          unit: first.unit,
          effectLabel: story.summary,
          steps: story.steps.map(s => ({
            focus: s.focus,
            label: s.focusLabel,
            description: s.focusDescription
          }))
        }
      ];
    })
  );
  freeze({ stories, quantities, links });
  return Object.freeze({
    all: () => stories.slice(),
    forSlug: slug => stories.find(s => s.slug === slug) || null,
    find: id => stories.find(s => s.id === id) || null,
    quantityFor: (slug, key) =>
      Object.hasOwn(quantities, slug) && Object.hasOwn(quantities[slug], key)
        ? quantities[slug][key]
        : null,
    linksFor: slug => (Object.hasOwn(links, slug) ? links[slug] : null)
  });
});
