/* Original state-comparison stories; no sampled particles or private clock. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./statistical-physics.js')
      : root.AtlasStatisticalPhysics
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasStatisticalPhysicsStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  const content = {
    'boltzmann-populations': {
      goal: { kind: 'exploration' },
      question: 'Can an upper energy group be more likely than the lower group?',
      conclusionTemplate:
        'The upper group has probability about {{output}}. It is more likely than the lower group when this exceeds 0.5. Several upper states can outweigh the energy penalty of each one.',
      summary:
        'Compare the gap with bath temperature, assign a weight to each state, then add the g upper states before normalizing.',
      context:
        'A fictional thermal lab studies many independent units. Each unit has one lower state and a chosen whole number g of equally energetic upper states. Raise bath temperature T and follow the expected probability of the entire upper group.',
      symbols: { temperature: 'T', gap: 'θ', degeneracy: 'g' },
      stages: [
        [
          'Compare gap and bath',
          'The energy gap divided by k_B is θ. Compare it with the bath temperature; their ratio has no unit. The upper-state level height itself stays fixed when T changes.',
          'θ / T = {{gap}} / {{temperature}} = {{gapRatio}}'
        ],
        [
          'Count the weighted states',
          'A lower state has weight one. Each upper state has the same Boltzmann weight q; there are exactly g such states.',
          'q ≈ {{boltzmannFactor}}; Z = 1 + {{degeneracy}} × {{boltzmannFactor}} ≈ {{partitionFunction}}'
        ],
        [
          'Separate a group from one state',
          'Each gold probability area is one upper state. Their sum is the group probability. The green mean-energy marker averages energy over all states.',
          'pᵤ ≈ {{output}}; each upper pₛ ≈ {{perUpperProbability}}; mean E / k_B ≈ {{meanEnergyOverKb}} K'
        ]
      ],
      conclusion:
        'More upper states can outweigh their individual energy penalty. Group probability and probability of one state answer different questions.'
    },
    'ideal-mixing-entropy': {
      goal: {
        kind: 'target',
        parameters: { fraction: 0.5 },
        requiresPositive: 'moles',
        unavailable:
          'With zero moles, every preparation gives zero entropy change. Add some gas to compare mixtures.',
        hint: 'Hold the total amount fixed. Move the fraction toward equal amounts and watch the entropy bar.'
      },
      question: 'Which prepared mixture gives the largest entropy gain?',
      summary:
        'Prepare the species amounts, form the natural-log composition factor, then scale it into entropy and free energy.',
      context:
        'A fictional lab prepares different ideal gases A and B at one common temperature and pressure. Before mixing, a partition separates them; afterward each present species accesses the common volume. The bars record the same amounts before and after. Changing x selects another preparation.',
      symbols: { fraction: 'x', moles: 'n', temperature: 'T' },
      stages: [
        [
          'Prepare the two amounts',
          'The total n and selected fraction x determine the two species amounts. Their sum is conserved in the before/after ledgers.',
          'n_A = {{moles}} × {{fraction}} ≈ {{amountA}} mol; n_B = {{moles}} × {{otherFraction}} ≈ {{amountB}} mol'
        ],
        [
          'Read the composition factor',
          'Use natural logarithms and the continuous zero-endpoint rule. This factor peaks at equal fractions and depends on composition, not on temperature.',
          '−[x ln x + (1−x)ln(1−x)] ≈ {{compositionFactor}}'
        ],
        [
          'Apply physical units and temperature',
          'Multiplying by nR gives the entropy change. At fixed amount and composition, T changes only the free-energy result and its own ruler.',
          'ΔS ≈ {{output}} J/K; ΔG = −{{temperature}} × {{output}} ≈ {{freeEnergy}} J'
        ]
      ],
      conclusion:
        'At a fixed positive amount, equal fractions maximize the entropy gain. Temperature changes the free energy while the entropy gain stays the same.'
    }
  };
  const extra = {
    'boltzmann-populations': {
      gapRatio: ['Gap in bath-energy units', 'intermediate', ''],
      boltzmannFactor: ['Relative weight of one upper state', 'intermediate', ''],
      upperWeight: ['Combined upper-state weight', 'intermediate', ''],
      partitionFunction: ['Single-unit partition function', 'intermediate', ''],
      lowerProbability: ['Probability of the single lower state', 'intermediate', ''],
      perUpperProbability: ['Probability of one upper microstate', 'intermediate', ''],
      upperProbability: ['Probability of the entire upper group', 'output', ''],
      meanEnergyOverKb: ['Mean energy divided by k_B, not temperature', 'intermediate', 'K'],
      output: ['Probability of the entire upper group', 'output', '']
    },
    'ideal-mixing-entropy': {
      otherFraction: ['Prepared mole fraction of B', 'intermediate', ''],
      amountA: ['Amount of ideal species A', 'intermediate', 'mol'],
      amountB: ['Amount of ideal species B', 'intermediate', 'mol'],
      compositionFactor: ['Natural-log composition factor', 'intermediate', ''],
      gasConstant: ['Molar gas constant', 'reference', 'J/(mol·K)'],
      entropy: ['Thermodynamic entropy of mixing', 'output', 'J/K'],
      freeEnergy: ['Gibbs energy of mixing at the common temperature', 'intermediate', 'J'],
      output: ['Thermodynamic entropy of mixing', 'output', 'J/K']
    }
  };
  const quantities = {},
    links = {},
    roles = ['input', 'intermediate', 'output'];
  const stories = M.ids.map(slug => {
    const c = content[slug],
      fields = M.controls(slug),
      spec = M.specs(slug);
    quantities[slug] = Object.fromEntries(
      fields.map(v => [
        v.key,
        {
          label: v.label,
          role: 'input',
          unit: v.unit,
          description: v.label + '.',
          ...(v.discrete ? { precision: 0 } : {})
        }
      ])
    );
    for (const [key, [label, role, unit]] of Object.entries(extra[slug]))
      quantities[slug][key] = { label, role, unit, description: label + '.' };
    const steps = [
      {
        id: 'reference',
        from: 0,
        to: 0.25,
        focus: 'reference',
        title: 'The prepared laboratory setting',
        body: c.context,
        formula: spec.expression,
        focusLabel: 'The declared state comparison',
        focusDescription: c.context
      },
      ...c.stages.map(([title, body, formula], i) => ({
        id: roles[i],
        from: (i + 1) / 4,
        to: (i + 2) / 4,
        focus: roles[i],
        title,
        body,
        formula,
        focusLabel: title,
        focusDescription: body
      }))
    ];
    links[slug] = {
      variableKey: fields[0].key,
      symbol: c.symbols[fields[0].key],
      variableLabel: fields[0].label,
      unit: fields[0].unit,
      effectLabel: c.summary,
      steps: steps.map(s => ({
        focus: s.focus,
        label: s.focusLabel,
        description: s.focusDescription
      }))
    };
    return {
      id: 'story:statistical-physics:' + slug,
      slug,
      scene: slug + '-statistical-physics-scene',
      unit: spec.unit,
      title: c.question,
      question: c.question,
      eyebrow: 'Follow a physical state comparison',
      presentation: {
        compact: true,
        controlHint: 'Change one input and follow its actual probability, amount or energy mark.'
      },
      summary: c.summary,
      context: c.context,
      variables: fields.map(v => ({ ...v, symbol: c.symbols[v.key] })),
      choices: [],
      parameters: M.defaults(slug),
      goal: c.goal,
      timeline: {
        key: fields[0].key,
        from: fields[0].min,
        to: c.goal.parameters?.[fields[0].key] ?? fields[0].max,
        durationMs: 24000
      },
      steps,
      calculation: c.stages.map(([label, description, template], i) => ({
        role: roles[i],
        label,
        description,
        template
      })),
      assumptions: [spec.limits],
      sourceRefs: ['source:statistical-physics:' + slug],
      conclusion: c.conclusion,
      conclusionTemplate: c.conclusionTemplate
    };
  });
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
