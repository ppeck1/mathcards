/* Measured stories; the shared host owns every animation clock. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./measurement-geometry.js')
      : root.AtlasMeasurementGeometry
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasMeasurementGeometryStories = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (M) {
  'use strict';
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  const data = {
    'euclidean-distance': {
      question: 'How far apart are the two floor marks?',
      conclusionTemplate:
        'The marks are about {{output}} m apart. Squaring the signed coordinate differences keeps the distance the same when the endpoints swap.',
      summary:
        'Follow two locations into signed coordinate changes, then into one nonnegative diagonal length.',
      symbols: { px: 'x₁', py: 'y₁', qx: 'x₂', qy: 'y₂' },
      calculation: [
        {
          role: 'input',
          label: 'Locate both endpoints',
          template: 'P ({{px}}, {{py}}); Q ({{qx}}, {{qy}}) m',
          description: 'The cyan and gold marks share the same metre frame.'
        },
        {
          role: 'intermediate',
          label: 'Subtract matching coordinates',
          template: 'Δx = {{dx}} m; Δy = {{dy}} m',
          description: 'The colored triangle legs show the two signed changes.'
        },
        {
          role: 'output',
          label: 'Read the diagonal',
          template: 'd = {{output}} m',
          description:
            'The green segment measures separation, including zero for coincident endpoints.'
        }
      ],
      extra: {
        dx: [
          'Horizontal displacement',
          'intermediate',
          'm',
          'Second horizontal coordinate minus first.'
        ],
        dy: [
          'Vertical displacement',
          'intermediate',
          'm',
          'Second vertical coordinate minus first.'
        ]
      }
    },
    'metric-space': {
      question: 'Which locations lie inside the chosen neighborhood?',
      conclusionTemplate:
        'The point is {{membership}}. Its {{metricLabel}} distance is about {{output}} m. Only distances strictly below {{radius}} m qualify.',
      summary:
        'Choose a distance rule, locate the point and compare distance strictly with the radius.',
      symbols: { x: 'x', y: 'y', radius: 'r' },
      calculation: [
        {
          role: 'input',
          label: 'Set the point and radius',
          template: 'Point ({{x}}, {{y}}) m; r = {{radius}} m',
          description: 'The gold point and cyan boundary share a fixed coordinate frame.'
        },
        {
          role: 'intermediate',
          label: 'Apply the distance rule',
          template: '{{metricLabel}} distance = {{output}} m',
          description: 'The selected metric changes both ball shape and numerical distance.'
        },
        {
          role: 'output',
          label: 'Compare with the open radius',
          template: '{{membership}}',
          description: 'Inside requires strictly smaller distance. Equality is excluded.'
        }
      ],
      extra: {
        metricLabel: [
          'Selected metric name',
          'intermediate',
          '',
          'The actual selected distance rule.'
        ],
        membership: [
          'Open-ball membership',
          'output',
          '',
          'The strict comparison of distance with radius.'
        ]
      }
    },
    'polar-coordinate': {
      question: 'Where does the turning inspection arm place its endpoint?',
      conclusionTemplate:
        'At radius {{radius}} m the endpoint moves around the origin. Cosine sets its horizontal position and sine sets its vertical position. At zero radius it stays at the origin.',
      summary:
        'Follow radius and angle through cosine and sine into separate horizontal and vertical projections.',
      symbols: { radius: 'r', angle: 'θ' },
      calculation: [
        {
          role: 'input',
          label: 'Choose radius and angle',
          template: 'r = {{radius}} m; θ = {{angle}} rad',
          description: 'The gold arm measures radius and the violet arc follows signed angle.'
        },
        {
          role: 'intermediate',
          label: 'Read the trigonometric factors',
          template: 'cos θ = {{cosine}}; sin θ = {{sine}}',
          description: 'Multiply these factors by radius to obtain the signed projections.'
        },
        {
          role: 'output',
          label: 'Locate Cartesian coordinates',
          template: 'x = {{output}} m; y = {{y}} m',
          description:
            'The green horizontal projection is primary. At zero radius every angle represents the origin.'
        }
      ],
      extra: {
        cosine: [
          'Cosine of chosen angle',
          'intermediate',
          'dimensionless',
          'The factor multiplying radius for horizontal position.'
        ],
        sine: [
          'Sine of chosen angle',
          'intermediate',
          'dimensionless',
          'The factor multiplying radius for vertical position.'
        ],
        x: [
          'Horizontal Cartesian coordinate',
          'output',
          'm',
          'The signed horizontal projection, also returned as the primary output.'
        ],
        y: ['Vertical coordinate', 'output', 'm', 'The signed vertical projection.']
      }
    }
  };
  const quantities = {},
    stories = M.ids.map(slug => {
      const d = data[slug],
        s = M.specs(slug),
        axis = M.controls(slug).find(c => c.key === s.axis);
      quantities[slug] = Object.fromEntries([
        ...M.controls(slug)
          .filter(c => c.type !== 'select')
          .map(c => [
            c.key,
            {
              label: c.label,
              role: 'input',
              unit: c.unit,
              description: c.label + ' in this declared model.'
            }
          ]),
        [
          'output',
          {
            label: s.primaryLabel,
            role: 'output',
            unit: s.unit,
            description: s.primaryLabel + ' on its fixed measured scale.'
          }
        ],
        ...Object.entries(d.extra).map(([k, [label, role, unit, description]]) => [
          k,
          { label, role, unit, description }
        ])
      ]);
      const stages = [
        {
          focus: 'reference',
          title: 'Declare the model',
          body: s.setting,
          formula: s.expression,
          focusLabel: 'The declared geometry',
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
        id: 'story:measurement-geometry:' + slug,
        slug,
        scene: slug + '-measurement-scene',
        unit: s.unit,
        title: d.question,
        question: d.question,
        eyebrow: 'Coordinates, a rule and measured marks',
        presentation: {
          compact: true,
          controlHint:
            'Follow a quantity from the story through its formula into measured geometry.'
        },
        summary: d.summary,
        context: s.setting,
        variables: M.controls(slug)
          .filter(c => c.type !== 'select')
          .map(c => ({ ...c, symbol: d.symbols[c.key] })),
        parameters: M.defaults(slug),
        goal: { kind: 'exploration' },
        timeline: { key: s.axis, from: axis.min, to: axis.max, durationMs: 18000 },
        steps: stages.map((v, i) => ({ id: v.focus, from: i / 4, to: (i + 1) / 4, ...v })),
        calculation: d.calculation,
        assumptions: [s.limits],
        sourceRefs: ['source:measurement-geometry:' + slug],
        conclusion: d.summary,
        conclusionTemplate: d.conclusionTemplate
      };
    });
  const links = Object.fromEntries(
    stories.map(s => {
      const v = s.variables.find(v => v.key === s.timeline.key);
      return [
        s.slug,
        {
          variableKey: v.key,
          symbol: v.symbol,
          variableLabel: v.label,
          unit: v.unit,
          effectLabel: s.summary,
          steps: s.steps.map(v => ({
            focus: v.focus,
            label: v.focusLabel,
            description: v.focusDescription
          }))
        }
      ];
    })
  );
  freeze({ stories, links, quantities });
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
