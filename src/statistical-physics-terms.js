/* Authored statistical-physics reference data; no executable formulas. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasStatisticalPhysicsTerms = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const data = {
    entries: [
      {
        category: 'chance',
        aliases: [],
        wordMatches: ['boltzmann populations'],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-introduction',
        title: 'Boltzmann populations: a group and its microstates',
        symbols: [],
        tokens: [],
        definition:
          'For one unit in a thermal bath, each microstate receives a weight exp(−energy/(k_B T)). This model has one lower state and g equally energetic upper states. The partition function normalizes all state weights. Upper-group probability adds the g upper probabilities, while one upper microstate has only one of those equal shares. The mean energy divided by k_B is an energy coordinate in kelvin units, not a temperature.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.',
        readAs: 'Boltzmann populations: a group and its microstates'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-1',
        title: 'Bath temperature',
        symbols: ['T'],
        tokens: ['T'],
        mathSymbols: ['T'],
        readAs: 'Bath temperature',
        definition:
          'Bath temperature. A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-2',
        title: 'Energy gap divided by the Boltzmann constant',
        symbols: ['θ'],
        tokens: ['θ', '\\theta'],
        mathSymbols: ['θ', '\\theta'],
        readAs: 'Energy gap divided by the Boltzmann constant',
        definition:
          'Energy gap divided by the Boltzmann constant. A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-3',
        title: 'Whole number of equally energetic upper states',
        symbols: ['g'],
        tokens: ['g'],
        mathSymbols: ['g'],
        readAs: 'Whole number of equally energetic upper states',
        definition:
          'Whole number of equally energetic upper states. A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-4',
        title: 'Weight of one upper state relative to the lower state',
        symbols: ['q'],
        tokens: ['q'],
        mathSymbols: ['q'],
        readAs: 'Weight of one upper state relative to the lower state',
        definition:
          'Weight of one upper state relative to the lower state. A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-5',
        title: 'Single-unit canonical partition function',
        symbols: ['Z'],
        tokens: ['Z'],
        mathSymbols: ['Z'],
        readAs: 'Single-unit canonical partition function',
        definition:
          'Single-unit canonical partition function. A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-6',
        title: 'Probability of the single lower state',
        symbols: ['p₀'],
        tokens: ['p₀', 'p_0', 'p_{0}'],
        mathSymbols: ['p₀', 'p_0', 'p_{0}'],
        readAs: 'Probability of the single lower state',
        definition:
          'Probability of the single lower state. A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-7',
        title: 'Probability of one upper microstate',
        symbols: ['pₛ'],
        tokens: ['pₛ', 'p_s', 'p_{s}'],
        mathSymbols: ['pₛ', 'p_s', 'p_{s}'],
        readAs: 'Probability of one upper microstate',
        definition:
          'Probability of one upper microstate. A fictional thermal laboratory compares many independent units with one lower state and g equally energetic upper states. A bath sets T; the energy gap divided by the Boltzmann constant is θ. The display shows expected probabilities, not randomly sampled counts.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-8',
        title: 'Probability of the entire upper energy group',
        symbols: ['pᵤ'],
        tokens: ['pᵤ', 'p_u', 'p_{u}'],
        mathSymbols: ['pᵤ', 'p_u', 'p_{u}'],
        readAs: 'Probability of the entire upper energy group',
        definition:
          'Probability of the entire upper energy group. The primary value adds all g upper microstates, not just one state.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: [],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-symbol-9',
        title: 'Mean energy divided by the Boltzmann constant',
        symbols: ['M'],
        tokens: ['M'],
        mathSymbols: ['M'],
        readAs: 'Mean energy divided by the Boltzmann constant',
        definition:
          'Mean energy divided by the Boltzmann constant. The quantity is energy divided by k_B, not a temperature.',
        example:
          'The upper group has probability one half; the zero energy reference makes the mean energy zero.'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: ['Upper-level degeneracy'],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-state-degeneracy',
        title: 'Upper-level degeneracy',
        definition:
          'The number g of distinct microstates at the same upper energy. The lower group in this model has one microstate.',
        example:
          'At zero gap and g=4, each of the five states has probability one fifth, so the upper group has probability four fifths.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Upper-level degeneracy'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: ['Single-unit partition function'],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-partition-function',
        title: 'Single-unit partition function',
        definition:
          'The sum of the weights of all microstates of one unit, used to normalize its thermal probabilities. Independent units do not interact in this construction.',
        example: 'One lower weight and g equal upper weights sum to Z=1+gq.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Single-unit partition function'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: ['Energy-group probability'],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-group-probability',
        title: 'Energy-group probability',
        definition:
          'The probability of any state in the named energy group. Sum the probabilities of its disjoint microstates rather than confusing the group with one microstate.',
        example: 'The upper group has g times the probability of one upper state.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Energy-group probability'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: ['Energy in kelvin coordinates'],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-energy-over-kb',
        title: 'Energy in kelvin coordinates',
        definition:
          'An energy divided by the Boltzmann constant, with unit kelvin. This rescaling does not make the quantity a bath temperature.',
        example: 'A level height of 600 K means an energy of 600 times the Boltzmann constant.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Energy in kelvin coordinates'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: ['Boltzmann constant'],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-boltzmann-constant',
        title: 'Boltzmann constant',
        definition:
          'The physical constant k_B relating temperature and energy scales. Its SI value is exactly 1.380649×10⁻²³ J/K; computed representations use ordinary floating arithmetic.',
        example: 'The energy gap divided by the Boltzmann constant defines θ.',
        symbols: ['k_B'],
        tokens: ['k_B', 'k_{B}'],
        mathSymbols: ['k_B', 'k_{B}'],
        readAs: 'Boltzmann constant'
      },
      {
        category: 'chance',
        aliases: [],
        wordMatches: ['Physical energy gap'],
        grammarCards: ['boltzmann-populations'],
        formulaCards: ['boltzmann-populations'],
        sourceKeys: [
          'statistical_physics_boltzmann_populations',
          'statistical_physics_boltzmann_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-boltzmann-populations-energy-gap',
        title: 'Physical energy gap',
        definition:
          'The upper-state energy minus the lower-state energy. Its physical unit is joule; this lesson controls and plots the scaled value θ=ΔE/k_B in kelvin energy units.',
        example: 'The lower energy is chosen as zero and all g upper states share one gap.',
        symbols: ['ΔE', '\\Delta E'],
        tokens: ['ΔE', '\\Delta E'],
        mathSymbols: ['ΔE', '\\Delta E'],
        readAs: 'Physical energy gap'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['ideal mixing entropy'],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-introduction',
        title: 'Ideal mixing entropy and its free-energy change',
        symbols: [],
        tokens: [],
        definition:
          'Mixing distinct ideal gases initially at the same temperature and pressure increases each present species’ accessible volume. The entropy gain is −nR times the natural-log composition sum. With no ideal-gas enthalpy change, the Gibbs-energy change is minus temperature times that entropy gain. At fixed amounts and composition the entropy does not depend on temperature, while free energy does. Pure-species and empty boundaries have zero changes.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.',
        readAs: 'Ideal mixing entropy and its free-energy change'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-1',
        title: 'Prepared mole fraction of species A',
        symbols: ['x'],
        tokens: ['x'],
        mathSymbols: ['x'],
        readAs: 'Prepared mole fraction of species A',
        definition:
          'Prepared mole fraction of species A. A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-2',
        title: 'Total amount of the two gases',
        symbols: ['n'],
        tokens: ['n'],
        mathSymbols: ['n'],
        readAs: 'Total amount of the two gases',
        definition:
          'Total amount of the two gases. A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-3',
        title: 'Common initial and final temperature',
        symbols: ['T'],
        tokens: ['T'],
        mathSymbols: ['T'],
        readAs: 'Common initial and final temperature',
        definition:
          'Common initial and final temperature. A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-4',
        title: 'Amount of species A',
        symbols: ['n_A'],
        tokens: ['n_A', 'n_{A}'],
        mathSymbols: ['n_A', 'n_{A}'],
        readAs: 'Amount of species A',
        definition:
          'Amount of species A. A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-5',
        title: 'Amount of species B',
        symbols: ['n_B'],
        tokens: ['n_B', 'n_{B}'],
        mathSymbols: ['n_B', 'n_{B}'],
        readAs: 'Amount of species B',
        definition:
          'Amount of species B. A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-6',
        title: 'Dimensionless natural-log composition factor',
        symbols: ['C'],
        tokens: ['C'],
        mathSymbols: ['C'],
        readAs: 'Dimensionless natural-log composition factor',
        definition:
          'Dimensionless natural-log composition factor. A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-7',
        title: 'Molar gas constant',
        symbols: ['R'],
        tokens: ['R'],
        mathSymbols: ['R'],
        readAs: 'Molar gas constant',
        definition:
          'Molar gas constant. A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-8',
        title: 'Thermodynamic entropy change on mixing',
        symbols: ['ΔS'],
        tokens: ['ΔS', '\\Delta S'],
        mathSymbols: ['ΔS', '\\Delta S'],
        readAs: 'Thermodynamic entropy change on mixing',
        definition:
          'Thermodynamic entropy change on mixing. The entropy is physical, in J/K, not an information quantity in bits.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: [],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-symbol-9',
        title: 'Gibbs-energy change on mixing',
        symbols: ['ΔG'],
        tokens: ['ΔG', '\\Delta G'],
        mathSymbols: ['ΔG', '\\Delta G'],
        readAs: 'Gibbs-energy change on mixing',
        definition:
          'Gibbs-energy change on mixing. A fictional laboratory prepares different ideal gases A and B, initially separated at the same temperature and pressure. It compares the initial pure gases with their uniform mixture in the common total volume. Moving x selects a different prepared mixture; it does not convert one species into another.',
        example:
          'The entropy gain is about 5.763 J/K, and the Gibbs-energy change is about −1729 J.'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Distinct ideal-gas species'],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-distinct-ideal-species',
        title: 'Distinct ideal-gas species',
        definition:
          'Two distinguishable gas species that do not react and whose ideal-gas model excludes intermolecular interaction energy. Mixing identical gas with itself is not the experiment described here.',
        example: 'The original scenario labels the two fictional species A and B.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Distinct ideal-gas species'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Prepared mole fraction'],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-mole-fraction',
        title: 'Prepared mole fraction',
        definition:
          'The amount of one species divided by the total amount when material is present. With n=0, x is only a chosen preparation parameter, not a measured ratio of two zeros.',
        example: 'For 2 mol total and x=0.25, the A amount is 0.5 mol.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Prepared mole fraction'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Thermodynamic entropy of ideal mixing'],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-physical-mixing-entropy',
        title: 'Thermodynamic entropy of ideal mixing',
        definition:
          'The physical entropy change in J/K from the stated ideal-gas state comparison. Its natural-log composition factor resembles an information expression, but the physical amount and gas constant determine its units.',
        example: 'Equal amounts give an entropy gain of nR ln2, not a value in bits.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Thermodynamic entropy of ideal mixing'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Continuous zero-log endpoint convention'],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-zero-log-limit',
        title: 'Continuous zero-log endpoint convention',
        definition:
          'The continuous extension of x ln x at x=0 is zero. It does not assert that ln0 itself is finite or defined.',
        example: 'A missing species contributes zero to the entropy sum.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Continuous zero-log endpoint convention'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Isothermal mixing state comparison'],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-isothermal-state-comparison',
        title: 'Isothermal mixing state comparison',
        definition:
          'Compare separated pure ideal gases and their mixture at the same common temperature and pressure. A composition sweep selects different preparations, not species conversion during one closed experiment.',
        example: 'Changing only T changes ΔG while ΔS stays fixed.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Isothermal mixing state comparison'
      },
      {
        category: 'dynamics',
        aliases: [],
        wordMatches: ['Molar gas constant in mixing'],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        sourceKeys: [
          'statistical_physics_ideal_mixing_entropy',
          'statistical_physics_mixing_background',
          'statistical_physics_constants_background'
        ],
        relatedIds: [],
        id: 'statistical-physics-ideal-mixing-entropy-gas-constant',
        title: 'Molar gas constant in mixing',
        definition:
          'The SI molar gas constant equals the Avogadro constant times the Boltzmann constant. The model uses 8.31446261815324 J/(mol K), with floating representation of that value.',
        example: 'Multiplying nR by the dimensionless composition factor gives entropy in J/K.',
        symbols: [],
        tokens: [],
        mathSymbols: [],
        readAs: 'Molar gas constant in mixing'
      },
      {
        id: 'statistical-physics-gas-constant-unit',
        title: 'Joules per mole per kelvin',
        category: 'units',
        symbols: ['J/(mol·K)'],
        tokens: ['J/(mol·K)', 'J/(mol K)', 'J/mol/K'],
        mathSymbols: [],
        notationKinds: ['unit'],
        grammarCards: ['ideal-mixing-entropy'],
        formulaCards: ['ideal-mixing-entropy'],
        aliases: [],
        wordMatches: [],
        readAs: 'joules per mole per kelvin',
        definition:
          'The SI unit of molar entropy and of the molar gas constant. Multiplication by an amount in moles and a dimensionless logarithm gives a physical entropy in J/K, not bits.',
        example: 'The molar gas constant is about 8.314462618 joules per mole per kelvin.',
        sourceKeys: ['statistical_physics_constants_background'],
        relatedIds: []
      }
    ],
    sources: {
      statistical_physics_boltzmann_background: {
        title: 'David Tong, Statistical Physics: canonical ensemble and partition function',
        url: 'https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html',
        locator:
          'David Tong, Statistical Physics, §1.3 The Canonical Ensemble and §1.3.1 The Partition Function, Eqs. (1.20)–(1.22), plus the degeneracy-weighted energy-level sum in §1.3.',
        kind: 'academic-lecture-notes',
        note: 'Checked the state probability and partition sum in §1.3/§1.3.1, and the explicit degeneracy-weighted state sum. The bounded g-state lab and all examples are original.',
        verification:
          'checked-online 2026-11-30 for the stated formulas/constants only; independent lesson review pending',
        rights: 'Linked primary reference; no source passage, exercise or diagram reproduced.'
      },
      statistical_physics_mixing_background: {
        title: 'J. Carstensen, Thermodynamics and Kinetics II: ideal-gas mixing',
        url: 'https://www.tf.uni-kiel.de/matwis/amat/td_kin_ii/kap_1/backbone/r_se4.html',
        locator:
          'J. Carstensen, Thermodynamics and Kinetics II, §1.4 Free classical particles: The ideal gas, Eqs. (1.37)–(1.39).',
        kind: 'academic-course-notes',
        note: 'Checked §1.4 Eqs.1.37–1.39 for distinct ideal gases at common temperature and pressure. Pure and empty endpoint extensions are stated and derived in this lesson.',
        verification:
          'checked-online 2026-11-30 for the stated formulas/constants only; independent lesson review pending',
        rights: 'Linked primary reference; no source passage, exercise or diagram reproduced.'
      },
      statistical_physics_constants_background: {
        title: 'NIST CODATA 2022 fundamental constants table',
        url: 'https://physics.nist.gov/cuu/Constants/Table/allascii.txt',
        locator:
          '2022 CODATA complete listing, retrieved rows 50 (Avogadro constant), 57 (Boltzmann constant) and 201 (molar gas constant).',
        kind: 'official-constants',
        note: 'Checked exact SI Avogadro and Boltzmann constants and the molar gas constant listing. Runtime arithmetic uses floating representations.',
        verification:
          'checked-online 2026-11-30 for the stated formulas/constants only; independent lesson review pending',
        rights: 'Linked primary reference; no source passage, exercise or diagram reproduced.'
      },
      statistical_physics_boltzmann_populations: {
        title: 'Mathcards · Original Boltzmann populations: a group and its microstates',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/boltzmann-populations.json',
        rights:
          'Original constructed laboratory scenarios, worked calculations and code-native diagrams. No textbook exercise, figure or passage reproduced.',
        note: 'Authored 2026-11-30; finite independent reference checks do not certify general theories, teaching quality or exact-edition Lewis/Randall coverage.'
      },
      statistical_physics_ideal_mixing_entropy: {
        title: 'Mathcards · Original Ideal mixing entropy and its free-energy change',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/ideal-mixing-entropy.json',
        rights:
          'Original constructed laboratory scenarios, worked calculations and code-native diagrams. No textbook exercise, figure or passage reproduced.',
        note: 'Authored 2026-11-30; finite independent reference checks do not certify general theories, teaching quality or exact-edition Lewis/Randall coverage.'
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
