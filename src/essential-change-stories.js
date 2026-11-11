/* One state feeds the story, calculation and measured scene. No local clocks. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./essential-change.js') : root.AtlasEssentialChange);
  if (node) module.exports = api;
  root.AtlasEssentialChangeStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const content = {
    'complex-logarithm': {
      question: 'What happens to a logarithm when a signal turns past the cut?',
      summary:
        'The input point rotates continuously. Its natural log-radius is the real log coordinate. Its principal angle resets at the cut; adding an integer sheet shifts the selected imaginary coordinate by a full turn.',
      context:
        'A designer tracks a rotating complex signal. Radius r and unwrapped direction θ place the cyan point. The second plane records the log-radius u and selected angle v. Crossing the red cut moves the selected log point discontinuously, even while the original signal keeps moving smoothly.',
      timeline: { key: 'angle', from: 2.5, to: 3.8, durationMs: 18000 },
      formula: 'z=r\\exp(i\\theta),\\quad u=\\ln r,\\quad v=\\operatorname{Arg}z+2\\pi k.',
      steps: [
        [
          'Locate the input signal',
          'Radius and direction jointly locate the same complex input. The input vector uses one fixed coordinate scale.',
          'r = {{radius}}; θ = {{angle}} rad; z ≈ {{zReal}} + i·{{zImag}}'
        ],
        [
          'Choose an angle representative',
          'The principal argument lies in (−π,π]. The integer k chooses a log value with the same exponential; it is separate from the unwrapped input history.',
          'Arg z ≈ {{principalAngle}} rad; k = {{sheet}}; u = ln r ≈ {{realPart}}'
        ],
        [
          'Read the selected logarithm',
          'The green log point uses u horizontally and v vertically. The graph leaves the cut jump open; its dashed gold line is an angle-history lift, not a single-valued function of z.',
          'v ≈ {{principalAngle}} + 2π × {{sheet}} ≈ {{output}} rad'
        ]
      ],
      conclusion:
        'Every nonzero complex input has logarithm values separated by full imaginary turns. A branch needs a suitable domain; a principal boundary value is not holomorphic on its cut.'
    },
    continuity: {
      question: 'Does this one passing window prove a plotting rule is continuous?',
      summary:
        'Choose the separate value at zero, then a punctured input window and output tolerance. Compare the exact supremum with the tolerance, and read the separate analytic continuity classification.',
      context:
        'A plotting rule assigns a value c at its zero input. Around that input, choose either a punctured line or a jump. The blue strip is the input neighborhood; the green band is the permitted output neighborhood around c. Move their widths and watch the gold nearby values.',
      timeline: { key: 'delta', from: 1.5, to: 0.5, durationMs: 18000 },
      formula: '0<|x|<\\delta\\ \\Longrightarrow\\ |f(x)-c|<\\varepsilon.',
      steps: [
        [
          'Choose the two neighborhoods',
          'The zero input itself is excluded from the blue strip test. Its assigned function value c centers the vertical output band.',
          'c = {{pointValue}}; δ = {{delta}}; ε = {{epsilon}}'
        ],
        [
          'Find the worst nearby distance',
          'For the punctured line the supremum is δ+|c| and is not attained. For the jump it is 1+|c| and is attained. The green bracket measures that supremum.',
          'B ≈ {{bound}}; left limit = {{leftLimit}}; right limit = {{rightLimit}}'
        ],
        [
          'Separate this test from continuity',
          'Window flag 1 means every tested nearby value lies strictly inside the output band. Continuity flag 1 means the full family is continuous at zero: line and c=0. One passing window alone cannot establish that claim.',
          'B ≈ {{output}}; window flag = {{windowIndicator}}; continuity flag = {{continuityIndicator}}'
        ]
      ],
      conclusion:
        'Continuity quantifies over every positive output tolerance and some matching input radius. This model classifies its two analytic families separately from the supplied finite window.'
    },
    'local-global-optimum': {
      question: 'Can a locally best planning choice still lose to another well?',
      summary:
        'A bias tilts two wells of a toy score. Evaluate the chosen setting, locate all three stationary points, and compare both endpoint scores before identifying the global minimum.',
      context:
        'A toy planning score favors two arrangements near −1 and +1. The tilt t favors one side. Move a proposed setting x and compare its height with both local wells. Geometry measures score; Graph measures its derivative, so their vertical axes answer different questions.',
      timeline: { key: 'probeX', from: -1.5, to: 0.9, durationMs: 18000 },
      formula: 'V(x)=(x^2-1)^2+tx,\\quad V\\prime(x)=4x^3-4x+t,\\quad -2\\le x\\le2.',
      steps: [
        [
          'Choose a feasible setting',
          'The whole closed interval from −2 to 2 is feasible. The tilt changes the score function; the blue probe selects where to evaluate it.',
          't = {{tilt}}; x = {{probeX}}'
        ],
        [
          'Inspect all candidate extrema',
          'Derivative zeros locate two local minima and one local maximum. Both endpoints also enter the global comparison; a zero derivative alone does not identify the best score.',
          'left well x ≈ {{leftMinimumX}}; right well x ≈ {{rightMinimumX}}; V′(x) ≈ {{derivative}}'
        ],
        [
          'Measure the gap to the best score',
          'The green bracket is the current score minus the least candidate score. With zero tilt both wells are global minima; the central stationary point remains a maximum.',
          'V(x) ≈ {{output}}; best ≈ {{globalValue}}; gap ≈ {{gap}}'
        ]
      ],
      conclusion:
        'A local minimum compares nearby feasible settings. A global minimum compares every feasible setting. This analytic quartic makes that distinction checkable, including its boundary candidates.'
    }
  };
  const meaning = {
    'complex-logarithm': {
      radius: [
        'Signal modulus r',
        'input',
        'dimensionless',
        'Distance of the input point from zero; changing r moves the input radius and the real log coordinate.'
      ],
      angle: [
        'Unwrapped signal direction θ',
        'input',
        'rad',
        'The input angle includes turn history, while its principal representative resets at the cut.'
      ],
      sheet: [
        'Integer log sheet k',
        'input',
        'dimensionless',
        'An integer adding a full imaginary turn to the selected logarithm; it is not input winding history.'
      ],
      zReal: [
        'Real input coordinate',
        'input',
        'dimensionless',
        'Horizontal coordinate of the cyan input point on its fixed ruler.'
      ],
      zImag: [
        'Imaginary input coordinate',
        'input',
        'dimensionless',
        'Vertical coordinate of the same cyan input point.'
      ],
      principalAngle: [
        'Principal argument of z',
        'intermediate',
        'rad',
        'Angle representative in (−π,π], with the stated value π on the negative real axis.'
      ],
      realPart: [
        'Real log coordinate u',
        'intermediate',
        'dimensionless',
        'The natural logarithm of the positive radius.'
      ],
      imaginary: [
        'Selected imaginary log coordinate v',
        'output',
        'rad',
        'Principal argument plus the selected integer number of full turns.'
      ],
      output: [
        'Selected imaginary log coordinate v',
        'output',
        'rad',
        'The height of the green log point on the fixed radians ruler.'
      ],
      liftedImaginary: [
        'Continuous history lift',
        'reference',
        'rad',
        'Unwrapped input angle plus the initial sheet offset; this depends on history and is not a single-valued logarithm of z.'
      ]
    },
    continuity: {
      pointValue: [
        'Assigned center value c',
        'input',
        'dimensionless',
        'The filled value f(0); the surrounding rule need not approach it.'
      ],
      delta: [
        'Input neighborhood radius δ',
        'input',
        'dimensionless',
        'Positive half-width of the punctured input window; its endpoints are excluded.'
      ],
      epsilon: [
        'Output tolerance ε',
        'input',
        'dimensionless',
        'Positive radius of the output band centered at c; its boundary is excluded.'
      ],
      function: [
        'Nearby function rule',
        'reference',
        'dimensionless',
        'The line or jump rule away from zero; the central value is assigned separately.'
      ],
      leftLimit: [
        'Left-hand limit at zero',
        'intermediate',
        'dimensionless',
        'The value approached from negative inputs, computed analytically for the chosen family.'
      ],
      rightLimit: [
        'Right-hand limit at zero',
        'intermediate',
        'dimensionless',
        'The value approached from positive inputs, computed analytically for the chosen family.'
      ],
      bound: [
        'Punctured-window supremum B',
        'intermediate',
        'dimensionless',
        'Least upper bound of the distances to c within the current punctured neighborhood.'
      ],
      output: [
        'Punctured-window supremum B',
        'output',
        'dimensionless',
        'The same worst-distance supremum shown by the green bracket and Graph.'
      ],
      windowIndicator: [
        'Current window flag',
        'output',
        'dimensionless',
        'One means every point in this supplied punctured window satisfies the strict output tolerance.'
      ],
      continuityIndicator: [
        'Analytic continuity flag',
        'output',
        'dimensionless',
        'One exactly for the punctured line with center value zero; it is not inferred from the finite window flag.'
      ]
    },
    'local-global-optimum': {
      tilt: [
        'Score bias t',
        'input',
        'dimensionless',
        'Coefficient tilting the two preferred wells of the declared quartic.'
      ],
      probeX: [
        'Chosen feasible setting x',
        'input',
        'dimensionless',
        'The horizontal location of the blue probe within the closed feasible interval.'
      ],
      function: [
        'Quartic objective V',
        'reference',
        'dimensionless',
        'The entire score curve at the chosen tilt, on a fixed vertical score scale.'
      ],
      derivative: [
        'Derivative at the chosen setting',
        'intermediate',
        'dimensionless',
        'Slope of the score curve; Graph uses this quantity vertically.'
      ],
      leftMinimumX: [
        'Left local-minimum setting',
        'intermediate',
        'dimensionless',
        'Leftmost stationary root, where the derivative changes from negative to positive.'
      ],
      rightMinimumX: [
        'Right local-minimum setting',
        'intermediate',
        'dimensionless',
        'Rightmost stationary root; it need not have the lowest feasible score.'
      ],
      stationary: [
        'Stationary candidate locations',
        'reference',
        'dimensionless',
        'Three derivative zeros, including a local maximum; endpoints are additional candidates.'
      ],
      globalX: [
        'One global-minimum setting',
        'output',
        'dimensionless',
        'The lower well, or the left of two equally global wells at zero tilt.'
      ],
      globalValue: [
        'Least feasible score',
        'output',
        'dimensionless',
        'Minimum score after comparison of all three stationary values and both endpoints.'
      ],
      cost: [
        'Current objective value V(x)',
        'output',
        'dimensionless',
        'Height of the blue probe on the quartic curve.'
      ],
      output: [
        'Current objective value V(x)',
        'output',
        'dimensionless',
        'The current score, distinct from its slope and from the globally least score.'
      ],
      gap: [
        'Excess score over the global minimum',
        'output',
        'dimensionless',
        'Nonnegative vertical difference from the global level to the current score.'
      ]
    }
  };
  const quantities = {},
    links = {};
  const symbols = {
    radius: 'r',
    angle: 'θ',
    sheet: 'k',
    pointValue: 'c',
    delta: 'δ',
    epsilon: 'ε',
    tilt: 't',
    probeX: 'x'
  };
  const roles = ['input', 'intermediate', 'output'];
  const stories = M.ids.map(slug => {
    const c = content[slug],
      spec = M.specs(slug),
      controls = M.controls(slug),
      variables = controls
        .filter(v => v.type !== 'select')
        .map(v => ({ ...v, symbol: symbols[v.key] }));
    quantities[slug] = Object.fromEntries(
      Object.entries(meaning[slug]).map(([key, [label, role, unit, description]]) => [
        key,
        { label, role, unit, description }
      ])
    );
    const steps = [
      {
        id: 'reference',
        from: 0,
        to: 0.25,
        focus: 'reference',
        title: 'Keep the declared mathematical setting',
        body: c.context,
        formula: c.formula,
        focusLabel: 'The mathematical setting',
        focusDescription: spec.limits
      },
      ...c.steps.map(([title, body, formula], i) => ({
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
    const variable = variables.find(v => v.key === c.timeline.key);
    links[slug] = {
      variableKey: variable.key,
      symbol: variable.symbol,
      variableLabel: variable.label,
      unit: variable.unit,
      effectLabel: c.summary,
      steps: steps.map(s => ({
        focus: s.focus,
        label: s.focusLabel,
        description: s.focusDescription
      }))
    };
    return {
      id: 'story:essential-change:' + slug,
      slug,
      scene: slug + '-essential-change-scene',
      unit: spec.unit,
      title: c.question,
      question: c.question,
      eyebrow: 'Follow a quantity, then test the claim',
      presentation: {
        compact: true,
        controlHint: 'Follow each chosen quantity into the formula and its measured scene mark.'
      },
      summary: c.summary,
      context: c.context,
      variables,
      choices: controls
        .filter(v => v.type === 'select')
        .map(v => ({ key: v.key, label: v.label, options: v.options })),
      parameters: M.defaults(slug),
      timeline: c.timeline,
      steps,
      calculation: c.steps.map(([label, description, template], i) => ({
        role: roles[i],
        label,
        description,
        template
      })),
      assumptions: [spec.limits],
      sourceRefs: ['source:essential-change:' + slug],
      conclusion: c.conclusion
    };
  });
  function freeze(v) {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  }
  freeze({ stories, quantities, links });
  return Object.freeze({
    all: () => stories.slice(),
    forSlug: slug => stories.find(s => s.slug === slug) || null,
    find: id => stories.find(s => s.id === id) || null,
    linksFor: slug => (Object.hasOwn(links, slug) ? links[slug] : null),
    quantityFor: (slug, key) =>
      Object.hasOwn(quantities, slug) && Object.hasOwn(quantities[slug], key)
        ? quantities[slug][key]
        : null
  });
});
