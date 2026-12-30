/* Stories bind to real space, walk and state quantities; they own no clock. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./essential-space.js')
      : root.AtlasEssentialSpace
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasEssentialSpaceStories = api;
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
    'vector-space': {
      question: 'How can the same combination describe an arrow or a whole function?',
      conclusionTemplate:
        'The two coordinates can also serve as the coefficients of a polynomial. At the selected probe, the reading is about {{output}}. A single reading cannot identify both coordinates.',
      summary:
        'Combine two independent vectors with real weights. In the polynomial representation, the coordinates are constant and linear coefficients. A chosen linear functional reads a scalar without replacing the vector itself.',
      context:
        'A display designer mixes two patterns with weights a and b. Switch between coordinate pairs and polynomials. The violet probe z sets the linear reading w₁+z·w₂, which equals p(z) for the polynomial with those coefficients.',
      timeline: { key: 'a', from: -2, to: 2, durationMs: 18000 },
      choices: [
        { key: 'model', label: 'Representation', options: M.controls('vector-space')[0].options }
      ],
      formula: 'c₀=a+b, c₁=a−b; L(w)=c₀+z·c₁',
      steps: [
        [
          'Choose both weights',
          'The blue and gold arrows are the two weighted contributions. Their head-to-tail sum has two coordinates.',
          'a = {{a}}; b = {{b}}'
        ],
        [
          'Combine the coordinates',
          'Add like coordinates. The same two numbers are coefficients of a whole polynomial in P₁.',
          'c₀ = {{a}} + {{b}} = {{constant}}; c₁ = {{a}} − {{b}} = {{linear}}'
        ],
        [
          'Apply a chosen reading',
          'The violet probe selects the linear functional. The green marker measures its value on one fixed signed scale; it is not vector length.',
          'L(w) = {{constant}} + {{sample}} × {{linear}} = {{output}}'
        ]
      ],
      conclusion:
        'All real weights define combinations in the full space. The finite slider box is only a viewing window, and a scalar reading does not identify the whole vector.'
    },
    'path-cycle': {
      question: 'What kind of route has the courier traced, and how many stations has it visited?',
      conclusionTemplate:
        'The current route is a {{classification}}. Its distinct station count is {{uniqueVertices}}. Repeating an edge rules out a simple cycle.',
      summary:
        'A prefix counts actual traversed links. Count distinct visited vertices separately from traversals; the same edge can be used more than once.',
      context:
        'A courier starts at A. Reveal the route one edge at a time, then compare Simple cycle with Closed walk in the Itinerary menu. Both return to A, but only one repeats an edge. The network contains only AB, BC, CD, DA and DE.',
      timeline: { key: 'prefix', from: 0, to: 4, durationMs: 18000 },
      choices: [{ key: 'walk', label: 'Itinerary', options: M.controls('path-cycle')[1].options }],
      formula: 'K = |{v₀,…,vₙ}|',
      steps: [
        [
          'Choose an edge prefix',
          'Start at A and reveal the selected integer number of actual traversals. An invalid whole itinerary is unavailable.',
          'n = {{prefix}} edges'
        ],
        [
          'Track repeated use',
          'The sequence retains repeated vertices and edges. Each numbered lane is a separate traversal.',
          '{{routeText}}; repeated edges = {{repeatedEdges}}'
        ],
        [
          'Count distinct stations',
          'Count each visited station once. Zero traversed edges still visits the starting station.',
          'K = {{uniqueVertices}} vertices; {{classification}}'
        ]
      ],
      conclusion:
        'A simple cycle closes with no repeated internal vertex and at least three edges. A closed walk can repeat edges and fail that condition.'
    },
    'phase-space': {
      question: 'Can a cart have the same position and a different future?',
      conclusionTemplate:
        'A quarter-second later the green position is about {{futurePosition}} m and the gold position is about {{oppositeFuture}} m. At zero velocity the two states coincide.',
      summary:
        'Position and velocity together determine the state in the stated harmonic model. The rail shows physical position; the ellipse is a phase-plane diagram with different units on its axes.',
      context:
        'An ideal cart starts at rest at displacement A. Choose time t and angular frequency ω. The green state is (x,v); the gold comparison is (x,−v). They share position now but generally reach different positions a quarter-second later.',
      timeline: { key: 'time', from: 0, to: 8, durationMs: 24000 },
      choices: [],
      formula: 'x=A cos(ωt); v=−Aω sin(ωt)',
      steps: [
        [
          'Choose the physical parameters',
          'The time and frequency set phase. The same amplitude fixes the maximum displacement.',
          't = {{time}} s; A = {{amplitude}} m; ω = {{frequency}} rad/s'
        ],
        [
          'Read a complete state',
          'The two phase coordinates have different units. A loop in this diagram is not a physical orbit.',
          'x = {{position}} m; v = {{velocity}} m/s'
        ],
        [
          'Compare the next positions',
          'Evolve the two states for the same 0.25-second interval. When velocity is zero the comparison states coincide.',
          'Green next x = {{futurePosition}} m; gold next x = {{oppositeFuture}} m'
        ]
      ],
      conclusion:
        'Knowing position alone leaves direction unresolved. The chosen state includes velocity, while the physical cart still moves along one straight rail.'
    }
  };
  const quantities = {},
    links = {};
  const meaning = {
    'vector-space': {
      a: ['First weight a', 'input', 'dimensionless'],
      b: ['Second weight b', 'input', 'dimensionless'],
      sample: ['Probe or evaluation input z', 'input', 'dimensionless'],
      constant: ['First coordinate / constant coefficient', 'intermediate', 'dimensionless'],
      linear: ['Second coordinate / linear coefficient', 'intermediate', 'dimensionless'],
      x: ['First coordinate', 'intermediate', 'dimensionless'],
      y: ['Second coordinate', 'intermediate', 'dimensionless'],
      ax: ['First contribution, coordinate one', 'intermediate', 'dimensionless'],
      ay: ['First contribution, coordinate two', 'intermediate', 'dimensionless'],
      bx: ['Second contribution, coordinate one', 'intermediate', 'dimensionless'],
      by: ['Second contribution, coordinate two', 'intermediate', 'dimensionless'],
      valueAtSample: ['Chosen linear reading', 'output', 'dimensionless'],
      output: ['Linear functional value', 'output', 'dimensionless']
    },
    'path-cycle': {
      prefix: ['Traversed prefix length n', 'input', 'edges'],
      edgeCount: ['Traversed edges', 'intermediate', 'edges'],
      repeatedEdges: ['Repeated edge traversals', 'intermediate', 'edges'],
      distinctEdges: ['Distinct used edges', 'intermediate', 'edges'],
      routeText: ['Visited vertex sequence', 'intermediate', ''],
      classification: ['Prefix classification', 'output', ''],
      uniqueVertices: ['Distinct visited vertices K', 'output', 'vertices'],
      output: ['Distinct visited vertices K', 'output', 'vertices']
    },
    'phase-space': {
      time: ['Elapsed time t', 'input', 's'],
      amplitude: ['Amplitude A', 'input', 'm'],
      frequency: ['Angular frequency ω', 'input', 'rad/s'],
      angle: ['Oscillation phase ωt', 'intermediate', 'rad'],
      position: ['Cart position x', 'output', 'm'],
      velocity: ['Cart velocity v', 'intermediate', 'm/s'],
      oppositeVelocity: ['Opposite comparison velocity', 'intermediate', 'm/s'],
      futurePosition: ['Green-state future position', 'output', 'm'],
      oppositeFuture: ['Gold-state future position', 'output', 'm'],
      lookAhead: ['Common look-ahead interval', 'reference', 's'],
      ellipseInvariant: ['Normalized state invariant', 'intermediate', 'dimensionless'],
      output: ['Cart position x', 'output', 'm']
    }
  };
  const stories = M.ids.map(slug => {
    const c = content[slug],
      spec = M.specs(slug),
      all = M.controls(slug),
      variables = all
        .filter(x => x.type !== 'select')
        .map(x => ({
          ...x,
          symbol:
            slug === 'vector-space'
              ? { a: 'a', b: 'b', sample: 'z' }[x.key]
              : slug === 'path-cycle'
                ? 'n'
                : { time: 't', amplitude: 'A', frequency: 'ω' }[x.key]
        }));
    quantities[slug] = Object.fromEntries(
      Object.entries(meaning[slug]).map(([key, [label, role, unit]]) => [
        key,
        { label, role, unit, description: label + ' in this bounded model.' }
      ])
    );
    const steps = [
      {
        id: 'reference',
        from: 0,
        to: 0.25,
        focus: 'reference',
        title: 'Keep the declared model',
        body: c.context,
        formula: c.formula,
        focusLabel: 'The mathematical setting',
        focusDescription: spec.limits
      },
      ...c.steps.map(([title, body, formula], i) => ({
        id: ['input', 'intermediate', 'output'][i],
        from: (i + 1) / 4,
        to: (i + 2) / 4,
        focus: ['input', 'intermediate', 'output'][i],
        title,
        body,
        formula,
        focusLabel: title,
        focusDescription: body
      }))
    ];
    links[slug] = {
      variableKey: c.timeline.key,
      symbol: variables.find(v => v.key === c.timeline.key).symbol,
      variableLabel: variables.find(v => v.key === c.timeline.key).label,
      unit: variables.find(v => v.key === c.timeline.key).unit,
      effectLabel: c.summary,
      steps: steps.map(s => ({
        focus: s.focus,
        label: s.focusLabel,
        description: s.focusDescription
      }))
    };
    return {
      id: 'story:essential-space:' + slug,
      slug,
      scene: slug + '-essential-space-scene',
      unit: spec.unit,
      title: c.question,
      question: c.question,
      eyebrow: 'A real mathematical model',
      presentation: {
        compact: true,
        controlHint: 'Follow the chosen quantity through the story, formula and actual scene mark.'
      },
      summary: c.summary,
      context: c.context,
      variables,
      choices: c.choices,
      parameters: M.defaults(slug),
      goal: { kind: 'exploration' },
      timeline: c.timeline,
      steps,
      calculation: c.steps.map(([label, description, template], i) => ({
        role: ['input', 'intermediate', 'output'][i],
        label,
        description,
        template
      })),
      assumptions: [spec.limits],
      sourceRefs: ['source:essential-space:' + slug],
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
