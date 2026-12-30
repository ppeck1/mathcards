/* Stories follow declared physical quantities; they never start an animation clock. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./measurement-models.js')
      : root.AtlasMeasurementModels
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasMeasurementModelsStories = api;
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
    'dimensional-analysis': {
      question: 'Why does changing a square from centimetres to metres need two factors of 100?',
      conclusionTemplate:
        'Each side converts from centimetres to metres by dividing by 100. For area the two factors multiply to 10,000, giving about {{output}} m².',
      summary:
        'The side and area describe one square, using different numerical units. Convert each length before forming its area.',
      context:
        'A workshop cuts a square panel whose side is reported in centimetres. The floor-plan square uses the same physical size on a fixed metre grid. Move the side reading and follow both length factors into square metres.',
      formula: 'ℓₘ = ℓc / 100; Aₘ = ℓₘ × ℓₘ',
      key: 'sideCm',
      from: 0,
      to: 300,
      durationMs: 22000,
      stages: [
        [
          'Read one measured side',
          'The blue dimension mark follows the panel side reported in centimetres.',
          'ℓc = {{sideCm}} cm'
        ],
        [
          'Convert that same length',
          'Dividing by 100 relabels the same physical side in metres; it does not shrink the panel.',
          'ℓₘ = {{sideCm}} / 100 = {{sideM}} m'
        ],
        [
          'Multiply two metre lengths',
          'Both side factors convert, so the area conversion divides by 10000. The green square is the actual area.',
          'Aₘ = {{sideM}} × {{sideM}} = {{output}} m²'
        ]
      ],
      conclusion:
        'A consistent unit conversion preserves physical size. Dimensional consistency alone cannot certify an arbitrary physical formula.'
    },
    'measurement-error': {
      question: 'Does a negative error mean a negative distance?',
      conclusionTemplate:
        'No. A negative error places the reading below the reference. Here the signed error is {{signedError}} m and the separation is {{absoluteError}} m.',
      summary:
        'Keep direction and magnitude separate: subtract a stipulated reference from a reading, then take the absolute value for separation.',
      context:
        'In a constructed calibration exercise, a reference rail length is stipulated exactly. A second marker shows the reported reading. The green arrow points from reference to reading on one fixed metre ruler.',
      formula: 'e = y − r; |e| is the separation',
      key: 'reading',
      from: 0,
      to: 5,
      durationMs: 22000,
      stages: [
        [
          'Place the two readings',
          'The cyan reference and gold reported value share the same physical metre scale.',
          'r = {{reference}} m; y = {{reading}} m'
        ],
        [
          'Keep the sign of the difference',
          'The directed green mark is reading minus reference. A leftward mark is negative.',
          'e = {{reading}} − {{reference}} = {{signedError}} m'
        ],
        [
          'Read magnitude and units',
          'The separation is nonnegative. Reporting the same error in centimetres changes its number, not its physical size.',
          '|e| = {{absoluteError}} m; e = {{errorCm}} cm'
        ]
      ],
      conclusion:
        'An error uses a stipulated reference; it is not an uncertainty estimate. At reference zero, relative error is undefined while the primary signed difference remains valid.'
    },
    'uncertainty-propagation': {
      question: 'How wide can a panel’s area range be when both side lengths have bounds?',
      conclusionTemplate:
        'The smallest area is {{minimumArea}} m² and the largest is {{maximumArea}} m². Their difference, {{output}} m², spans all permitted areas.',
      summary:
        'Use the smallest and largest permitted positive sides to obtain exact attainable area limits. The shaded shell measures their full difference.',
      context:
        'A workshop allows every length-width pair in two bounded side intervals. Green encloses the largest rectangle; gold encloses the smallest. Dashed cyan marks nominal dimensions. The shell is a possible-area span, not a probability.',
      formula: 'A₋ = (L−δL)(W−δW); A₊ = (L+δL)(W+δW)',
      key: 'uL',
      from: 0,
      to: 0.5,
      durationMs: 22000,
      stages: [
        [
          'Declare absolute side bounds',
          'Both side intervals stay positive. Every pair in their Cartesian product is permitted.',
          'L = {{length}} ± {{uL}} m; W = {{width}} ± {{uW}} m'
        ],
        [
          'Multiply the endpoint pairs',
          'Multiplication increases with each positive side, so the two extreme rectangles attain the limits.',
          'A₋ = {{lowLength}} × {{lowWidth}} = {{minimumArea}} m²; A₊ = {{highLength}} × {{highWidth}} = {{maximumArea}} m²'
        ],
        [
          'Read the full possible span',
          'The outer-minus-inner area is the exact interval width. The nominal rectangle is generally not its midpoint.',
          'S = {{maximumArea}} − {{minimumArea}} = {{output}} m²'
        ]
      ],
      conclusion:
        'These intervals carry no probability or confidence level. Their area midpoint is nominal area plus δL·δW; a symmetric band around nominal area would be wrong when both bounds are positive.'
    }
  };
  const roles = ['input', 'intermediate', 'output'],
    quantities = {},
    links = {};
  const descriptions = {
    'dimensional-analysis': {
      sideCm: ['Side reading in centimetres', 'input', 'cm'],
      sideM: ['Same side reading in metres', 'intermediate', 'm'],
      areaCm2: ['Area reading in square centimetres', 'intermediate', 'cm²'],
      areaM2: ['Area reading in square metres', 'output', 'm²'],
      output: ['Square area in square metres', 'output', 'm²']
    },
    'measurement-error': {
      reference: ['Stipulated reference length', 'input', 'm'],
      reading: ['Reported rail length', 'input', 'm'],
      signedError: ['Signed calibration error', 'intermediate', 'm'],
      absoluteError: ['Magnitude of calibration error', 'output', 'm'],
      errorCm: ['Same signed error in centimetres', 'output', 'cm'],
      relativeError: ['Signed error divided by nonzero reference', 'output', 'dimensionless'],
      relativeStatus: ['Availability of the relative secondary reading', 'reference', ''],
      output: ['Signed calibration error', 'output', 'm']
    },
    'uncertainty-propagation': {
      length: ['Nominal panel length', 'input', 'm'],
      width: ['Nominal panel width', 'input', 'm'],
      uL: ['Absolute length bound, not a standard deviation', 'input', 'm'],
      uW: ['Absolute width bound, not a standard deviation', 'input', 'm'],
      lowLength: ['Smallest permitted length', 'intermediate', 'm'],
      highLength: ['Largest permitted length', 'intermediate', 'm'],
      lowWidth: ['Smallest permitted width', 'intermediate', 'm'],
      highWidth: ['Largest permitted width', 'intermediate', 'm'],
      minimumArea: ['Attainable lower area bound', 'intermediate', 'm²'],
      maximumArea: ['Attainable upper area bound', 'intermediate', 'm²'],
      nominalArea: ['Area at nominal sides, not interval midpoint', 'intermediate', 'm²'],
      midpoint: ['Midpoint of the area interval', 'reference', 'm²'],
      output: ['Full possible area span', 'output', 'm²']
    }
  };
  const symbols = {
    'dimensional-analysis': { sideCm: 'ℓc' },
    'measurement-error': { reference: 'r', reading: 'y' },
    'uncertainty-propagation': { length: 'L', width: 'W', uL: 'δL', uW: 'δW' }
  };
  const stories = M.ids.map(slug => {
    const c = content[slug],
      spec = M.specs(slug);
    quantities[slug] = Object.fromEntries(
      Object.entries(descriptions[slug]).map(([key, [label, role, unit]]) => [
        key,
        { label, role, unit, description: label + '.', precision: 3 }
      ])
    );
    const steps = [
      {
        id: 'reference',
        from: 0,
        to: 0.25,
        focus: 'reference',
        title: 'Keep the physical setting',
        body: c.context,
        formula: c.formula,
        focusLabel: 'The stated setting',
        focusDescription: spec.limits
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
      variableKey: c.key,
      symbol: symbols[slug][c.key],
      variableLabel: M.controls(slug).find(v => v.key === c.key).label,
      unit: M.controls(slug).find(v => v.key === c.key).unit,
      effectLabel: c.summary,
      steps: steps.map(s => ({
        focus: s.focus,
        label: s.focusLabel,
        description: s.focusDescription
      }))
    };
    return {
      id: 'story:measurement-models:' + slug,
      slug,
      scene: slug + '-measurement-scene',
      unit: spec.unit,
      title: c.question,
      question: c.question,
      eyebrow: 'A bounded measurement model',
      presentation: {
        compact: true,
        controlHint: 'Follow each declared quantity into its formula and physical mark.'
      },
      summary: c.summary,
      context: c.context,
      variables: M.controls(slug)
        .sort((a, b) => Number(b.key === c.key) - Number(a.key === c.key))
        .map(v => ({ ...v, symbol: symbols[slug][v.key] })),
      choices: [],
      parameters: M.defaults(slug),
      goal: { kind: 'exploration' },
      timeline: { key: c.key, from: c.from, to: c.to, durationMs: c.durationMs },
      steps,
      calculation: c.stages.map(([label, description, template], i) => ({
        role: roles[i],
        label,
        description,
        template
      })),
      assumptions: [spec.limits],
      sourceRefs: ['source:measurement-models:' + slug],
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
