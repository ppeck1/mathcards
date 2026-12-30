/* Original thermal stories; the shared player owns every clock. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./thermal-dynamics.js') : root.AtlasThermalDynamics);
  if (node) module.exports = api;
  root.AtlasThermalDynamicsStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const content = {
    'heat-conduction': {
      question:
        'How does a larger face-temperature difference change the heat passing through each second?',
      context:
        'Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.',
      meaning:
        'Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.',
      key: 'deltaT',
      unit: 'W',
      expression: 'Q̇ = k A ΔT / L',
      limits:
        'This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.',
      stages: [
        [
          'Hold a face-temperature difference',
          'The thermostats maintain {{hotTemperature}} K and {{coldTemperature}} K.',
          'ΔT = {{hotTemperature}} − {{coldTemperature}} = {{deltaT}} K'
        ],
        [
          'Resolve the wall resistance',
          'A thicker wall resists transfer; more area and higher conductivity reduce the resistance.',
          'R_th = {{thickness}} / ({{conductivity}} × {{area}}) ≈ {{thermalResistance}} K/W'
        ],
        [
          'Read heat passing each second',
          'The gold bar measures heat rate, not stored energy or heat per unit area.',
          'Q̇ = {{deltaT}} / {{thermalResistance}} ≈ {{output}} W'
        ]
      ],
      quantities: {
        hotTemperature: ['Hot face temperature', 'input', 'K'],
        coldTemperature: ['Cold face temperature', 'reference', 'K'],
        faceSide: ['Side length of the square face', 'intermediate', 'm'],
        temperatureGradient: ['Signed temperature gradient across the wall', 'intermediate', 'K/m'],
        thermalResistance: ['Thermal resistance of the whole wall', 'intermediate', 'K/W'],
        heatFlux: ['Surface heat flux', 'intermediate', 'W/m²'],
        heatRate: ['Total steady heat rate', 'output', 'W'],
        output: ['Total steady heat rate', 'output', 'W']
      },
      controls: [
        ['deltaT', 'ΔT', 'Face temperature difference', 20, 0, 40, 0.2, 'K'],
        ['conductivity', 'k', 'Thermal conductivity', 2, 0.1, 2, 0.01, 'W/(m·K)'],
        ['area', 'A', 'Square face area', 0.5, 0.1, 1, 0.01, 'm²'],
        ['thickness', 'L', 'Wall thickness', 0.2, 0.1, 1, 0.01, 'm']
      ]
    },
    'heat-engine-efficiency': {
      question: 'How much of one cycle’s absorbed heat can leave as work?',
      context:
        'A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.',
      meaning:
        'For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.',
      key: 'reversibleFraction',
      unit: 'J',
      expression: 'η = r η_C; W_out = η Q_h; Q_c = Q_h − W_out',
      limits:
        'Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.',
      stages: [
        [
          'Choose a fraction of the ceiling',
          'The model fraction is {{reversibleFraction}}. Reservoir temperatures are {{hotTemperature}} K and {{coldTemperature}} K.',
          'r = {{reversibleFraction}}; Q_h = {{heatInput}} J'
        ],
        [
          'Apply the reversible ceiling',
          'The temperatures set a Carnot ceiling of {{carnotEfficiency}}. Multiply it by the chosen fraction.',
          'η = {{reversibleFraction}} × {{carnotEfficiency}} ≈ {{efficiency}}'
        ],
        [
          'Balance work and rejected heat',
          'The same input heat is divided into work and heat rejected to the cold reservoir.',
          'W_out = {{efficiency}} × {{heatInput}} ≈ {{output}} J; Q_c ≈ {{rejectedHeat}} J'
        ]
      ],
      quantities: {
        carnotEfficiency: ['Reversible efficiency ceiling', 'reference', 'dimensionless'],
        efficiency: ['Chosen work-to-heat ratio', 'intermediate', 'dimensionless'],
        work: ['Work delivered per cycle', 'output', 'J'],
        rejectedHeat: ['Heat rejected per cycle', 'output', 'J'],
        entropyProduction: ['Total reservoir entropy produced per cycle', 'intermediate', 'J/K'],
        hotEntropyChange: ['Hot-reservoir entropy change per cycle', 'intermediate', 'J/K'],
        coldEntropyChange: ['Cold-reservoir entropy change per cycle', 'intermediate', 'J/K'],
        engineEntropyChange: ['Net cyclic engine entropy change', 'reference', 'J/K'],
        output: ['Work delivered per cycle', 'output', 'J']
      },
      controls: [
        ['reversibleFraction', 'r', 'Fraction of Carnot ceiling', 0.6, 0, 1, 0.01, 'dimensionless'],
        ['hotTemperature', 'T_h', 'Hot reservoir temperature', 600, 400, 800, 5, 'K'],
        ['coldTemperature', 'T_c', 'Cold reservoir temperature', 300, 250, 350, 2, 'K'],
        ['heatInput', 'Q_h', 'Heat absorbed per cycle', 200, 100, 400, 5, 'J']
      ]
    }
  };
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  const quantities = {},
    links = {},
    roles = ['input', 'intermediate', 'output'];
  const stories = M.ids.map(slug => {
    const c = content[slug],
      fields = M.controls(slug),
      meta = M.specs(slug),
      symbols = Object.fromEntries(c.controls.map(v => [v[0], v[1]]));
    quantities[slug] = Object.fromEntries(
      fields.map(v => [
        v.key,
        {
          label: v.label,
          role: 'input',
          unit: v.unit,
          description: v.label + ' in this declared thermal experiment.'
        }
      ])
    );
    for (const [key, [label, role, unit]] of Object.entries(c.quantities))
      quantities[slug][key] = { label, role, unit, description: label + '. ' + c.meaning };
    const steps = [
      {
        id: 'reference',
        from: 0,
        to: 0.25,
        focus: 'reference',
        title: 'Set the physical experiment',
        body: c.context,
        formula: c.expression,
        focusLabel: 'The declared thermal setting',
        focusDescription: c.meaning
      },
      ...c.stages.map(([label, body, formula], i) => ({
        id: roles[i],
        from: 0.25 + i * 0.25,
        to: 0.5 + i * 0.25,
        focus: roles[i],
        title: label,
        body,
        formula,
        focusLabel: label,
        focusDescription: body.replace(/\{\{[^}]+\}\}/g, 'the current reading')
      }))
    ];
    links[slug] = {
      variableKey: c.key,
      symbol: symbols[c.key],
      variableLabel: fields[0].label,
      unit: fields[0].unit,
      effectLabel: c.meaning,
      steps: steps.map(s => ({
        focus: s.focus,
        label: s.focusLabel,
        description: s.focusDescription
      }))
    };
    return {
      id: 'story:thermal-dynamics:' + slug,
      slug,
      scene: slug + '-thermal-scene',
      unit: c.unit,
      title: c.question,
      question: c.question,
      eyebrow: 'A measured thermal ledger',
      presentation: {
        compact: true,
        sceneReadout: false,
        resultLabel: slug === 'heat-conduction' ? 'Heat-transfer rate' : 'Work per cycle',
        controlHint:
          'Change one physical input. Follow its formula into the wall, reservoir or energy mark.'
      },
      summary: c.meaning,
      context: c.context,
      variables: fields.map(v => ({ ...v, symbol: symbols[v.key] })),
      choices: [],
      parameters: M.defaults(slug),
      goal: { kind: 'exploration' },
      timeline: { key: c.key, from: fields[0].min, to: fields[0].max, durationMs: 22000 },
      steps,
      calculation: c.stages.map(([label, description, template], i) => ({
        role: roles[i],
        label,
        description,
        template
      })),
      assumptions: [meta.limits],
      sourceRefs: ['source:thermal-dynamics:' + slug],
      conclusionTemplate:
        slug === 'heat-conduction'
          ? 'At a difference of {{deltaT}} K, heat passes through the panel at about {{output}} W. Doubling the difference doubles the rate for the same wall.'
          : 'Of {{heatInput}} J absorbed, about {{output}} J becomes work and {{rejectedHeat}} J goes to the cold reservoir. The reversible limit sets the highest possible work fraction.',
      conclusion:
        slug === 'heat-conduction'
          ? 'The heat rate follows the maintained difference and the wall geometry.'
          : 'Absorbed heat equals work plus rejected heat; the reversible temperature ceiling still applies.'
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
