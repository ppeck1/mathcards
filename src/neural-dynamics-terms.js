/* Authored scoped neural definitions; inert reference data. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasNeuralDynamicsTerms = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const data = {
    entries: [
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['passive membrane'],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-introduction',
        title: 'Passive membrane: relaxation toward rest',
        symbols: [],
        tokens: [],
        definition:
          'After an initial displacement, a single passive membrane voltage approaches its fixed resting value exponentially. The time constant sets the duration that leaves a fraction exp(−1) of the signed displacement. The voltage stays between its starting and resting values. A signed residual describes which side of rest the membrane remains on.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Passive membrane: relaxation toward rest'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-symbol-1',
        title: 'Elapsed time since the initial displacement',
        symbols: ['t'],
        tokens: ['t'],
        mathSymbols: ['t'],
        definition:
          'Elapsed time since the initial displacement. A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Elapsed time since the initial displacement'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-symbol-2',
        title: 'Positive membrane time constant',
        symbols: ['τ'],
        tokens: ['τ', '\\tau'],
        mathSymbols: ['τ', '\\tau'],
        definition:
          'Positive membrane time constant. A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Positive membrane time constant'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-symbol-3',
        title: 'Initial membrane voltage',
        symbols: ['V₀'],
        tokens: ['V₀', 'V_0', 'V_{0}'],
        mathSymbols: ['V₀', 'V_0', 'V_{0}'],
        definition:
          'Initial membrane voltage. A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Initial membrane voltage'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-symbol-4',
        title: 'Fixed resting membrane voltage',
        symbols: ['E'],
        tokens: ['E'],
        mathSymbols: ['E'],
        definition:
          'Fixed resting membrane voltage. A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Fixed resting membrane voltage'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-symbol-5',
        title: 'Fraction of initial displacement remaining',
        symbols: ['q'],
        tokens: ['q'],
        mathSymbols: ['q'],
        definition:
          'Fraction of initial displacement remaining. A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Fraction of initial displacement remaining'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-symbol-6',
        title: 'Signed initial voltage displacement from rest',
        symbols: ['ΔV₀'],
        tokens: ['ΔV₀', '\\Delta V_0', '\\Delta V_{0}'],
        mathSymbols: ['ΔV₀', '\\Delta V_0', '\\Delta V_{0}'],
        definition:
          'Signed initial voltage displacement from rest. A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Signed initial voltage displacement from rest'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-symbol-7',
        title: 'Signed voltage displacement remaining at time t',
        symbols: ['ΔV(t)'],
        tokens: ['ΔV(t)', '\\Delta V(t)'],
        mathSymbols: ['ΔV(t)', '\\Delta V(t)'],
        definition:
          'Signed voltage displacement remaining at time t. A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Signed voltage displacement remaining at time t'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-symbol-8',
        title: 'Membrane voltage at the chosen elapsed time',
        symbols: ['V(t)'],
        tokens: ['V(t)', 'V'],
        mathSymbols: ['V(t)', 'V'],
        definition:
          'Membrane voltage at the chosen elapsed time. A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.',
        example: 'The membrane is about −62.64 mV, still above its fixed rest.',
        readAs: 'Membrane voltage at the chosen elapsed time',
        callableHeads: ['V']
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Passive membrane relaxation'],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-passive-relaxation',
        title: 'Passive membrane relaxation',
        definition:
          'Exponential return of a single passive membrane voltage toward a fixed rest after the initial displacement, under the declared zero continuing-input model.',
        example: 'A voltage starting above rest approaches it from above.',
        symbols: [],
        tokens: [],
        readAs: 'Passive membrane relaxation'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Membrane time constant'],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-membrane-time-constant',
        title: 'Membrane time constant',
        definition:
          'The positive duration τ that leaves exp(−1), about 0.3679, of an initial voltage displacement. It sets the time scale rather than a finite arrival time.',
        example: 'With τ=10 ms, a displacement of 20 mV becomes about 7.358 mV after 10 ms.',
        symbols: [],
        tokens: [],
        readAs: 'Membrane time constant'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Signed membrane-voltage residual'],
        sourceKeys: ['neural_dynamics_passive_membrane', 'neural_dynamics_passive_reference'],
        grammarCards: ['passive-membrane'],
        formulaCards: ['passive-membrane'],
        relatedIds: [],
        id: 'neural-dynamics-passive-membrane-signed-residual',
        title: 'Signed membrane-voltage residual',
        definition:
          'The voltage relative to rest, V(t)−E, retaining its sign while its magnitude decays.',
        example: 'A residual of −5 mV places the membrane five millivolts below rest.',
        symbols: [],
        tokens: [],
        readAs: 'Signed membrane-voltage residual'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['synaptic decay'],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-introduction',
        title: 'Synaptic decay: conductance and signed current',
        symbols: [],
        tokens: [],
        definition:
          'An idealized single synaptic conductance decays exponentially after its stipulated peak. With membrane voltage held fixed, inward-positive current equals conductance times reversal potential minus held voltage. Conductance remains nonnegative; the driving difference sets current direction. The same nonzero conductance can therefore carry inward, outward or zero current.',
        example: 'The current is about 110.4 pA inward while conductance is about 1.839 nS.',
        readAs: 'Synaptic decay: conductance and signed current'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-symbol-1',
        title: 'Elapsed time after the conductance peak',
        symbols: ['t'],
        tokens: ['t'],
        mathSymbols: ['t'],
        definition:
          'Elapsed time after the conductance peak. A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.',
        example: 'The current is about 110.4 pA inward while conductance is about 1.839 nS.',
        readAs: 'Elapsed time after the conductance peak'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-symbol-2',
        title: 'Positive synaptic decay time constant',
        symbols: ['τ'],
        tokens: ['τ', '\\tau'],
        mathSymbols: ['τ', '\\tau'],
        definition:
          'Positive synaptic decay time constant. A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.',
        example: 'The current is about 110.4 pA inward while conductance is about 1.839 nS.',
        readAs: 'Positive synaptic decay time constant'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-symbol-3',
        title: 'Stipulated peak synaptic conductance',
        symbols: ['g₀'],
        tokens: ['g₀', 'g_0', 'g_{0}'],
        mathSymbols: ['g₀', 'g_0', 'g_{0}'],
        definition:
          'Stipulated peak synaptic conductance. A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.',
        example: 'The current is about 110.4 pA inward while conductance is about 1.839 nS.',
        readAs: 'Stipulated peak synaptic conductance'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-symbol-4',
        title: 'Reversal potential minus fixed held membrane voltage',
        symbols: ['ΔE'],
        tokens: ['ΔE', '\\Delta E'],
        mathSymbols: ['ΔE', '\\Delta E'],
        definition:
          'Reversal potential minus fixed held membrane voltage. A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.',
        example: 'The current is about 110.4 pA inward while conductance is about 1.839 nS.',
        readAs: 'Reversal potential minus fixed held membrane voltage'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-symbol-5',
        title: 'Fraction of peak conductance remaining',
        symbols: ['q'],
        tokens: ['q'],
        mathSymbols: ['q'],
        definition:
          'Fraction of peak conductance remaining. A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.',
        example: 'The current is about 110.4 pA inward while conductance is about 1.839 nS.',
        readAs: 'Fraction of peak conductance remaining'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-symbol-6',
        title: 'Remaining nonnegative synaptic conductance',
        symbols: ['g(t)'],
        tokens: ['g(t)', 'g'],
        mathSymbols: ['g(t)', 'g'],
        definition:
          'Remaining nonnegative synaptic conductance. A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.',
        example: 'The current is about 110.4 pA inward while conductance is about 1.839 nS.',
        readAs: 'Remaining nonnegative synaptic conductance',
        callableHeads: ['g']
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-symbol-7',
        title: 'Inward-positive synaptic current',
        symbols: ['I(t)'],
        tokens: ['I(t)', 'I'],
        mathSymbols: ['I(t)', 'I'],
        definition:
          'Inward-positive synaptic current. This current is inward-positive, the negative of the cited outward-positive convention.',
        example: 'The current is about 110.4 pA inward while conductance is about 1.839 nS.',
        readAs: 'Inward-positive synaptic current',
        callableHeads: ['I']
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-reversal-potential',
        title: 'Fixed synaptic reversal potential',
        symbols: ['Erev'],
        tokens: ['Erev', 'E_{\\mathrm{rev}}', 'E_{rev}', 'E_{\\mathrm{rev}}'],
        mathSymbols: ['Erev', 'E_{\\mathrm{rev}}', 'E_{rev}', 'E_{\\mathrm{rev}}'],
        definition:
          'Fixed synaptic reversal potential. Its difference with the other fixed potential is supplied as ΔE; the two absolute potentials are not independently adjustable in this model.',
        example: 'A reversal of 0 mV and held voltage of −60 mV give ΔE=60 mV.',
        readAs: 'Fixed synaptic reversal potential'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-held-voltage',
        title: 'Fixed held membrane voltage',
        symbols: ['Vheld'],
        tokens: ['Vheld', 'V_{\\mathrm{held}}', 'V_{held}', 'V_{\\mathrm{held}}'],
        mathSymbols: ['Vheld', 'V_{\\mathrm{held}}', 'V_{held}', 'V_{\\mathrm{held}}'],
        definition:
          'Fixed held membrane voltage. Its difference with the other fixed potential is supplied as ΔE; the two absolute potentials are not independently adjustable in this model.',
        example: 'A reversal of 0 mV and held voltage of −60 mV give ΔE=60 mV.',
        readAs: 'Fixed held membrane voltage'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Single-exponential conductance decay'],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-conductance-decay',
        title: 'Single-exponential conductance decay',
        definition:
          'A stipulated peak conductance multiplied by exp(−t/τ) for elapsed time t at or after the peak.',
        example: 'After one decay time constant, about 36.79 percent of peak conductance remains.',
        symbols: [],
        tokens: [],
        readAs: 'Single-exponential conductance decay'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Fixed voltage clamp'],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-voltage-clamp',
        title: 'Fixed voltage clamp',
        definition:
          'The model condition that the membrane voltage is held fixed during the conductance trace, so the driving difference does not change with time.',
        example: 'A fixed held voltage and reversal potential give a constant driving difference.',
        symbols: [],
        tokens: [],
        readAs: 'Fixed voltage clamp'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Synaptic driving difference'],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-driving-difference',
        title: 'Synaptic driving difference',
        definition:
          'Reversal potential minus held voltage, ΔE=Erev−Vheld, under the declared inward-positive current convention.',
        example: 'A driving difference of −20 mV makes positive conductance carry outward current.',
        symbols: [],
        tokens: [],
        readAs: 'Synaptic driving difference'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Inward-positive synaptic current'],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-inward-positive-current',
        title: 'Inward-positive synaptic current',
        definition:
          'A current sign convention in which I=g(Erev−Vheld) is positive for the inward direction and negative for outward current. It is the negative of the cited textbook’s outward-positive expression.',
        example: 'At 2 nS and a 30 mV driving difference, the inward-positive current is 60 pA.',
        symbols: [],
        tokens: [],
        readAs: 'Inward-positive synaptic current'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Zero current at synaptic reversal'],
        sourceKeys: ['neural_dynamics_synaptic_decay', 'neural_dynamics_synaptic_reference'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        relatedIds: [],
        id: 'neural-dynamics-synaptic-decay-reversal-state',
        title: 'Zero current at synaptic reversal',
        definition:
          'The condition that reversal and held membrane voltages agree, making the driving difference zero and the current zero even when conductance is positive.',
        example: 'A conductance of 5 nS times a zero driving difference gives zero current.',
        symbols: [],
        tokens: [],
        readAs: 'Zero current at synaptic reversal'
      },
      {
        id: 'neural-dynamics-unit-ms',
        title: 'Milliseconds',
        category: 'units',
        aliases: [],
        symbols: ['ms'],
        tokens: ['ms', 'millisecond', 'milliseconds'],
        mathSymbols: [],
        notationKinds: ['unit'],
        unitCards: ['passive-membrane', 'synaptic-decay'],
        grammarCards: ['passive-membrane', 'synaptic-decay'],
        formulaCards: ['passive-membrane', 'synaptic-decay'],
        wordMatches: [],
        definition: 'Milliseconds are the declared physical unit: one thousandth of a second.',
        example:
          'The formula keeps time ratios dimensionless and each physical output in its declared unit.',
        readAs: 'Milliseconds',
        sourceKeys: ['neural_dynamics_passive_reference'],
        relatedIds: []
      },
      {
        id: 'neural-dynamics-unit-mv',
        title: 'Millivolts',
        category: 'units',
        aliases: [],
        symbols: ['mV'],
        tokens: ['mV', 'millivolt', 'millivolts'],
        mathSymbols: [],
        notationKinds: ['unit'],
        unitCards: ['passive-membrane', 'synaptic-decay'],
        grammarCards: ['passive-membrane', 'synaptic-decay'],
        formulaCards: ['passive-membrane', 'synaptic-decay'],
        wordMatches: [],
        definition: 'Millivolts are the declared physical unit: one thousandth of a volt.',
        example:
          'The formula keeps time ratios dimensionless and each physical output in its declared unit.',
        readAs: 'Millivolts',
        sourceKeys: ['neural_dynamics_passive_reference'],
        relatedIds: []
      },
      {
        id: 'neural-dynamics-unit-ns',
        title: 'Nanosiemens',
        category: 'units',
        aliases: [],
        symbols: ['nS'],
        tokens: ['nS', 'nanosiemens'],
        mathSymbols: [],
        notationKinds: ['unit'],
        unitCards: ['synaptic-decay'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        wordMatches: [],
        definition:
          'Nanosiemens are the declared physical unit: one billionth of a siemens; electrical conductance.',
        example:
          'The formula keeps time ratios dimensionless and each physical output in its declared unit.',
        readAs: 'Nanosiemens',
        sourceKeys: ['neural_dynamics_synaptic_reference'],
        relatedIds: []
      },
      {
        id: 'neural-dynamics-unit-pa',
        title: 'Picoamperes',
        category: 'units',
        aliases: [],
        symbols: ['pA'],
        tokens: ['pA', 'picoampere', 'picoamperes'],
        mathSymbols: [],
        notationKinds: ['unit'],
        unitCards: ['synaptic-decay'],
        grammarCards: ['synaptic-decay'],
        formulaCards: ['synaptic-decay'],
        wordMatches: [],
        definition:
          'Picoamperes are the declared physical unit: one trillionth of an ampere; electrical current. In the declared units, one nanosiemens times one millivolt equals one picoampere.',
        example:
          'The formula keeps time ratios dimensionless and each physical output in its declared unit.',
        readAs: 'Picoamperes',
        sourceKeys: ['neural_dynamics_synaptic_reference'],
        relatedIds: []
      }
    ],
    sources: {
      neural_dynamics_passive_reference: {
        title: 'Neuronal Dynamics, §1.3.1: passive membrane',
        url: 'https://neuronaldynamics.epfl.ch/online/Ch1.S3.html',
        note: 'Eqs. 1.5–1.6 support passive relaxation and τ=RC; the lesson uses zero continuing input and an original initial displacement.',
        kind: 'online-textbook',
        verification:
          'checked-online 2026-11-28 for the stated equations and sign convention only; not independent lesson review',
        locator: 'https://neuronaldynamics.epfl.ch/online/Ch1.S3.html',
        rights:
          'Linked primary textbook reference; no source exercise, illustration or passage reproduced.'
      },
      neural_dynamics_synaptic_reference: {
        title: 'Neuronal Dynamics, §3.1: synaptic input',
        url: 'https://neuronaldynamics.epfl.ch/online/Ch3.S1.html',
        note: 'Eq. 3.2 supports single-event exponential conductance decay. Eq. 3.1 uses outward-positive g(V−E); this lesson explicitly uses its negative, inward-positive g(E−V).',
        kind: 'online-textbook',
        verification:
          'checked-online 2026-11-28 for the stated equations and sign convention only; not independent lesson review',
        locator: 'https://neuronaldynamics.epfl.ch/online/Ch3.S1.html',
        rights:
          'Linked primary textbook reference; no source exercise, illustration or passage reproduced.'
      },
      neural_dynamics_passive_membrane: {
        title: 'Original lesson: Passive membrane: relaxation toward rest',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/passive-membrane.json',
        rights:
          'Original constructed laboratory scenarios, calculations and code-native diagrams. No textbook exercise, figure or chapter text reproduced.',
        note: 'Original authored derivations with independent high-precision reference cases; independent human teaching review pending.'
      },
      neural_dynamics_synaptic_decay: {
        title: 'Original lesson: Synaptic decay: conductance and signed current',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/synaptic-decay.json',
        rights:
          'Original constructed laboratory scenarios, calculations and code-native diagrams. No textbook exercise, figure or chapter text reproduced.',
        note: 'Original authored derivations with independent high-precision reference cases; independent human teaching review pending.'
      }
    }
  };
  const freeze = v => {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  };
  return freeze(data);
});
