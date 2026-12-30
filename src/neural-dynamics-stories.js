/* Narrative quantities share the pure decay models and the host's one timeline. */
(function (root, factory) {
  const api = factory(
    typeof module === 'object' && module.exports
      ? require('./neural-dynamics.js')
      : root.AtlasNeuralDynamics
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasNeuralDynamicsStories = api;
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
    'passive-membrane': {
      question: 'How does a displaced membrane voltage return toward rest?',
      summary:
        'Follow elapsed time into a decay fraction, then multiply the initial displacement to find the residual and voltage.',
      context:
        'In a teaching laboratory, an ideal passive membrane starts at a chosen initial voltage V₀ with a fixed rest E. Move elapsed time t. The cyan starting point stays put while the mint voltage approaches the gold resting mark.',
      symbols: { time: 't', tau: 'τ', initial: 'V₀', rest: 'E' },
      end: 80,
      stages: [
        [
          'Read time in time constants',
          'Divide elapsed milliseconds by the membrane time constant. One time constant has ratio one.',
          't / τ = {{time}} / {{tau}} = {{elapsedRatio}}'
        ],
        [
          'Keep a fraction of the displacement',
          'The gold bar is the exponential fraction. The cyan segment is initial minus rest; its surviving green part has the same sign.',
          'q = exp(−{{elapsedRatio}}) = {{remainingFraction}}; ΔV₀ = {{initial}} − {{rest}} = {{initialOffset}} mV'
        ],
        [
          'Place the voltage above or below rest',
          'Multiply the initial displacement by q, then add it to the resting voltage. Both ruler markers share a fixed scale.',
          'ΔV(t) = {{initialOffset}} × {{remainingFraction}} = {{residual}} mV; V(t) = {{rest}} + {{residual}} = {{output}} mV'
        ]
      ],
      conclusion:
        'After each equal time constant, the same fraction of the remaining displacement survives. Starting below rest reverses the direction of relaxation.'
    },
    'synaptic-decay': {
      question: 'Why can a fading synaptic conductance carry current in either direction?',
      summary:
        'Follow time into the remaining conductance, then use reversal minus held voltage to find inward-positive current.',
      context:
        'A teaching laboratory holds a membrane voltage fixed after a synaptic conductance reaches its stipulated peak. Move time to watch the conductance bar shorten. Change the driving difference to send the current arrow inward or outward.',
      symbols: { time: 't', tau: 'τ', initialConductance: 'g₀', drivingDifference: 'ΔE' },
      end: 30,
      stages: [
        [
          'Compare time with the decay constant',
          'Milliseconds cancel in the ratio; the gold fraction bar shows how much of the peak remains.',
          't / τ = {{time}} / {{tau}} = {{elapsedRatio}}; q = {{remainingFraction}}'
        ],
        [
          'Scale the peak conductance',
          'Multiply the initial conductance by the remaining fraction. The blue reference marks the peak, while gold marks the current conductance.',
          'g(t) = {{initialConductance}} × {{remainingFraction}} = {{conductance}} nS'
        ],
        [
          'Read the signed current',
          'Multiplying conductance by reversal minus held voltage gives inward-positive current. Positive points right; negative points left.',
          'I(t) = {{conductance}} nS × {{drivingDifference}} mV = {{output}} pA'
        ]
      ],
      conclusion:
        'Conductance stays nonnegative. Its size controls current magnitude, while the driving difference sets the direction; at reversal the current is exactly zero.'
    }
  };
  const descriptions = {
    'passive-membrane': {
      time: ['Elapsed time', 'input', 'ms'],
      tau: ['Membrane time constant', 'input', 'ms'],
      initial: ['Initial membrane voltage', 'input', 'mV'],
      rest: ['Fixed resting voltage', 'input', 'mV'],
      elapsedRatio: ['Elapsed time in time constants', 'intermediate', ''],
      remainingFraction: ['Fraction of initial displacement remaining', 'intermediate', ''],
      lostFraction: ['Fraction of initial displacement relaxed', 'intermediate', ''],
      initialOffset: ['Signed initial displacement from rest', 'intermediate', 'mV'],
      residual: ['Signed remaining displacement from rest', 'intermediate', 'mV'],
      voltageChange: ['Signed change from initial voltage', 'intermediate', 'mV'],
      output: ['Membrane voltage at the chosen time', 'output', 'mV']
    },
    'synaptic-decay': {
      time: ['Time since conductance peak', 'input', 'ms'],
      tau: ['Synaptic decay time constant', 'input', 'ms'],
      initialConductance: ['Stipulated peak conductance', 'input', 'nS'],
      drivingDifference: ['Reversal minus held voltage', 'input', 'mV'],
      elapsedRatio: ['Elapsed time in time constants', 'intermediate', ''],
      remainingFraction: ['Fraction of peak conductance remaining', 'intermediate', ''],
      lostFraction: ['Fraction of peak conductance lost', 'intermediate', ''],
      conductance: ['Remaining nonnegative conductance', 'intermediate', 'nS'],
      initialCurrent: ['Inward-positive current at the conductance peak', 'reference', 'pA'],
      currentDirection: ['Current direction under the inward-positive convention', 'output', ''],
      output: ['Inward-positive current at the chosen time', 'output', 'pA']
    }
  };
  const quantities = {},
    links = {},
    roles = ['input', 'intermediate', 'output'];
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
        title: 'The laboratory setting',
        body: c.context,
        formula: spec.expression,
        focusLabel: 'The starting reference',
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
      variableKey: 'time',
      symbol: 't',
      variableLabel: M.controls(slug)[0].label,
      unit: 'ms',
      effectLabel: c.summary,
      steps: steps.map(s => ({
        focus: s.focus,
        label: s.focusLabel,
        description: s.focusDescription
      }))
    };
    return {
      id: 'story:neural-dynamics:' + slug,
      slug,
      scene: slug + '-decay-scene',
      unit: spec.unit,
      title: c.question,
      question: c.question,
      eyebrow: 'Follow a neural decay',
      presentation: {
        compact: true,
        controlHint: 'Follow time through the fraction into the physical mark.'
      },
      summary: c.summary,
      context: c.context,
      variables: M.controls(slug).map(v => ({ ...v, symbol: c.symbols[v.key] })),
      choices: [],
      parameters: M.defaults(slug),
      goal: { kind: 'exploration' },
      timeline: { key: 'time', from: 0, to: c.end, durationMs: 24000 },
      steps,
      calculation: c.stages.map(([label, description, template], i) => ({
        role: roles[i],
        label,
        description,
        template
      })),
      assumptions: [spec.limits],
      sourceRefs: ['source:neural-dynamics:' + slug],
      conclusion: c.conclusion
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
