/* Original offline scoped number readers; no runtime evaluation. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasEssentialNumberTerms = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const data = {
    entries: [
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Constant values and a fixed fee'],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: [],
        id: 'essential-number-constant-introduction',
        title: 'Constant values and a fixed fee',
        symbols: [],
        tokens: [],
        definition:
          'A constant is held fixed in the stated setting. A constant function returns the same value at every input in its domain. Here the workshop entry fee c stays fixed while the visit input x changes. Editing c chooses another constant function; it does not make the old function depend on x.',
        example: 'Two hours of permitted use receives the selected fixed entry fee.',
        readAs: 'Constant values and a fixed fee'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: ['constant'],
        id: 'essential-number-constant-symbol-1',
        title: 'Visit length, a live input in hours',
        symbols: ['x'],
        tokens: ['x'],
        mathSymbols: ['x'],
        definition:
          'Visit length, a live input in hours. A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.',
        example:
          'The chosen entry fee applies once. Moving the visit input changes the hour marker, while the measured credit bar stays fixed. Editing the fee chooses another rule.',
        readAs: 'Visit length, a live input in hours'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: ['constant'],
        id: 'essential-number-constant-symbol-2',
        title: 'Fixed fee for the selected rule, in fictional credits',
        symbols: ['c'],
        tokens: ['c'],
        mathSymbols: ['c'],
        definition:
          'Fixed fee for the selected rule, in fictional credits. A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.',
        example:
          'The chosen entry fee applies once. Moving the visit input changes the hour marker, while the measured credit bar stays fixed. Editing the fee chooses another rule.',
        readAs: 'Fixed fee for the selected rule, in fictional credits'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: ['constant'],
        id: 'essential-number-constant-symbol-3',
        title: 'Entry fee returned by the selected constant function',
        symbols: ['y'],
        tokens: ['y'],
        mathSymbols: ['y'],
        definition:
          'Entry fee returned by the selected constant function. A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.',
        example:
          'The chosen entry fee applies once. Moving the visit input changes the hour marker, while the measured credit bar stays fixed. Editing the fee chooses another rule.',
        readAs: 'Entry fee returned by the selected constant function'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: [],
        id: 'essential-number-constant-f_c',
        title: 'The constant function selected by parameter c',
        symbols: ['f_c'],
        tokens: ['f_c', 'f_c(x)'],
        mathSymbols: ['f_c', 'f_c(x)'],
        definition: 'The constant function selected by parameter c',
        example:
          'A constant is held fixed in the stated setting. A constant function returns the same value at every input in its domain. Here the workshop entry fee c stays fixed while the visit input x changes. Editing c chooses another constant function; it does not make the old function depend on x.',
        readAs: 'The constant function selected by parameter c',
        callableHeads: ['f_c']
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Constant function'],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: [],
        id: 'essential-number-constant-constant-function',
        title: 'Constant function',
        definition: 'A function with the same output for every input in its declared domain.',
        example: 'The workshop fee stays six credits for visits of two or nine hours.',
        symbols: [],
        tokens: [],
        readAs: 'Constant function'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Rule parameter'],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: [],
        id: 'essential-number-constant-rule-parameter',
        title: 'Rule parameter',
        definition:
          'A value selecting one member of a family of rules, held fixed while that member is evaluated.',
        example: 'Choosing a fee of nine selects a different rule from a fee of six.',
        symbols: [],
        tokens: [],
        readAs: 'Rule parameter'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Input independence'],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: [],
        id: 'essential-number-constant-input-independence',
        title: 'Input independence',
        definition:
          'The property that a result does not change when one specified input varies while the rule is fixed.',
        example: 'Moving the visit marker does not move the fixed fee bar.',
        symbols: [],
        tokens: [],
        readAs: 'Input independence'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Natural numbers and whole counting rules'],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: [],
        id: 'essential-number-natural-number-introduction',
        title: 'Natural numbers and whole counting rules',
        symbols: [],
        tokens: [],
        definition:
          'Natural numbers describe whole counts. This lesson uses the explicit convention N0={0,1,2,...}; some authors reserve N for positive integers instead. Successor adds one, addition combines two whole counts, and multiplication counts equal groups. These operations stay within the nonnegative integers. The live model uses small exact whole counts, not a continuous approximation to counters.',
        example: 'The zero result is an exact count, not a missing reading.',
        readAs: 'Natural numbers and whole counting rules'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: ['natural-number'],
        id: 'essential-number-natural-number-symbol-1',
        title: 'First exact whole count',
        symbols: ['n'],
        tokens: ['n'],
        mathSymbols: ['n'],
        definition:
          'First exact whole count. A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.',
        example:
          'Choose an operation on whole counts. Successor appends one, addition appends the other count, and multiplication arranges equal groups. Zero is an allowed count here.',
        readAs: 'First exact whole count'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: ['natural-number'],
        id: 'essential-number-natural-number-symbol-2',
        title: 'Other whole count: addend or group size; unused by successor',
        symbols: ['m'],
        tokens: ['m'],
        mathSymbols: ['m'],
        definition:
          'Other whole count: addend or group size; unused by successor. A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.',
        example:
          'Choose an operation on whole counts. Successor appends one, addition appends the other count, and multiplication arranges equal groups. Zero is an allowed count here.',
        readAs: 'Other whole count: addend or group size; unused by successor'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: ['natural-number'],
        id: 'essential-number-natural-number-symbol-3',
        title: 'Exact result count of the selected operation',
        symbols: ['r'],
        tokens: ['r'],
        mathSymbols: ['r'],
        definition:
          'Exact result count of the selected operation. A classroom arranges whole counters. Choose successor, addition or equal groups. Every filled dot is one counter; the fixed frame holds at most sixty. This lesson explicitly uses the zero-including natural numbers.',
        example:
          'Choose an operation on whole counts. Successor appends one, addition appends the other count, and multiplication arranges equal groups. Zero is an allowed count here.',
        readAs: 'Exact result count of the selected operation'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: [],
        id: 'essential-number-natural-number-N0',
        title: 'Nonnegative integers under the zero-including convention',
        symbols: ['\\mathbb N_0'],
        tokens: ['\\mathbb N_0', '\\mathbb N_{0}', 'ℕ₀', 'N0'],
        mathSymbols: ['\\mathbb N_0', '\\mathbb N_{0}', 'ℕ₀', 'N0'],
        definition: 'Nonnegative integers under the zero-including convention',
        example:
          'Natural numbers describe whole counts. This lesson uses the explicit convention N0={0,1,2,...}; some authors reserve N for positive integers instead. Successor adds one, addition combines two whole counts, and multiplication counts equal groups. These operations stay within the nonnegative integers. The live model uses small exact whole counts, not a continuous approximation to counters.',
        readAs: 'Nonnegative integers under the zero-including convention'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: [],
        id: 'essential-number-natural-number-Npositive',
        title: 'Positive integer convention, excluding zero',
        symbols: ['\\mathbb N_+'],
        tokens: ['\\mathbb N_+', 'ℕ⁺'],
        mathSymbols: ['\\mathbb N_+', 'ℕ⁺'],
        definition: 'Positive integer convention, excluding zero',
        example:
          'Natural numbers describe whole counts. This lesson uses the explicit convention N0={0,1,2,...}; some authors reserve N for positive integers instead. Successor adds one, addition combines two whole counts, and multiplication counts equal groups. These operations stay within the nonnegative integers. The live model uses small exact whole counts, not a continuous approximation to counters.',
        readAs: 'Positive integer convention, excluding zero'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Natural-number convention'],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: [],
        id: 'essential-number-natural-number-natural-number-convention',
        title: 'Natural-number convention',
        definition: 'The explicit choice whether the name natural numbers includes zero.',
        example: 'This lesson uses N0 for zero and all positive integers.',
        symbols: [],
        tokens: [],
        readAs: 'Natural-number convention'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Successor'],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: [],
        id: 'essential-number-natural-number-successor',
        title: 'Successor',
        definition: 'The next whole number obtained by adding one.',
        example: 'The successor of ten is eleven.',
        symbols: [],
        tokens: [],
        readAs: 'Successor'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Closure of an operation'],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: [],
        id: 'essential-number-natural-number-closure-of-an-operation',
        title: 'Closure of an operation',
        definition:
          'The requirement that allowed inputs always give an output inside the stated set.',
        example: 'Adding two nonnegative integers gives another nonnegative integer.',
        symbols: [],
        tokens: [],
        readAs: 'Closure of an operation'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Equal groups'],
        grammarCards: ['natural-number'],
        formulaCards: ['natural-number'],
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: [],
        id: 'essential-number-natural-number-equal-groups',
        title: 'Equal groups',
        definition: 'A counting arrangement with the same whole count in every group.',
        example: 'Four groups of three contain twelve counters.',
        symbols: [],
        tokens: [],
        readAs: 'Equal groups'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Integers, directed steps and cancellation'],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: [],
        id: 'essential-number-integer-introduction',
        title: 'Integers, directed steps and cancellation',
        symbols: [],
        tokens: [],
        definition:
          'Integers are whole numbers extending in both directions from zero. Their signs can encode a reference direction or a deficit. This model uses signed whole steps on an aisle: start at zero, move by a and then by b, and finish at s=a+b. Opposite movements cancel in displacement, while total travelled distance remains nonnegative. A negative coordinate is not a negative count of physical objects.',
        example: 'Both movements contribute in the same direction.',
        readAs: 'Integers, directed steps and cancellation'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: ['integer'],
        id: 'essential-number-integer-symbol-1',
        title: 'First signed whole-step movement from zero',
        symbols: ['a'],
        tokens: ['a'],
        mathSymbols: ['a'],
        definition:
          'First signed whole-step movement from zero. A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.',
        example:
          'Trace the signed first move, then start the second arrow at that endpoint. The final coordinate is the sum; overlapping opposite steps cancel in displacement.',
        readAs: 'First signed whole-step movement from zero'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: ['integer'],
        id: 'essential-number-integer-symbol-2',
        title: 'Second signed whole-step movement',
        symbols: ['b'],
        tokens: ['b'],
        mathSymbols: ['b'],
        definition:
          'Second signed whole-step movement. A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.',
        example:
          'Trace the signed first move, then start the second arrow at that endpoint. The final coordinate is the sum; overlapping opposite steps cancel in displacement.',
        readAs: 'Second signed whole-step movement'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: ['integer'],
        id: 'essential-number-integer-symbol-3',
        title: 'Final signed coordinate after both moves',
        symbols: ['s'],
        tokens: ['s'],
        mathSymbols: ['s'],
        definition:
          'Final signed coordinate after both moves. A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.',
        example:
          'Trace the signed first move, then start the second arrow at that endpoint. The final coordinate is the sum; overlapping opposite steps cancel in displacement.',
        readAs: 'Final signed coordinate after both moves'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: ['integer'],
        id: 'essential-number-integer-symbol-4',
        title: 'Nonnegative total travelled distance in steps',
        symbols: ['D'],
        tokens: ['D'],
        mathSymbols: ['D'],
        definition:
          'Nonnegative total travelled distance in steps. A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.',
        example:
          'Trace the signed first move, then start the second arrow at that endpoint. The final coordinate is the sum; overlapping opposite steps cancel in displacement.',
        readAs: 'Nonnegative total travelled distance in steps'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: [],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: ['integer'],
        id: 'essential-number-integer-symbol-5',
        title: 'Length travelled once in each opposing direction',
        symbols: ['k'],
        tokens: ['k'],
        mathSymbols: ['k'],
        definition:
          'Length travelled once in each opposing direction. A cart starts at zero on a straight marked aisle. Rightward steps are positive and leftward steps negative. Follow the first move a and then the signed change b; the endpoint is their sum.',
        example:
          'Trace the signed first move, then start the second arrow at that endpoint. The final coordinate is the sum; overlapping opposite steps cancel in displacement.',
        readAs: 'Length travelled once in each opposing direction'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Signed coordinate'],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: [],
        id: 'essential-number-integer-signed-coordinate',
        title: 'Signed coordinate',
        definition: 'A position relative to a chosen zero and positive direction.',
        example: 'Minus three steps means three steps left of zero when right is positive.',
        symbols: [],
        tokens: [],
        readAs: 'Signed coordinate'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Integer additive inverse'],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: [],
        id: 'essential-number-integer-integer-additive-inverse',
        title: 'Integer additive inverse',
        definition: 'The integer that cancels a given integer under addition.',
        example: 'Minus four cancels four.',
        symbols: [],
        tokens: [],
        readAs: 'Integer additive inverse'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Opposite-step cancellation'],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: [],
        id: 'essential-number-integer-opposite-step-cancellation',
        title: 'Opposite-step cancellation',
        definition:
          'Equal-length movement in opposite directions contributing zero net displacement.',
        example: 'Four rightward and four leftward steps return to zero.',
        symbols: [],
        tokens: [],
        readAs: 'Opposite-step cancellation'
      },
      {
        category: 'operations',
        aliases: [],
        wordMatches: ['Travelled distance'],
        grammarCards: ['integer'],
        formulaCards: ['integer'],
        sourceKeys: ['essential_number_integer'],
        relatedIds: [],
        id: 'essential-number-integer-travelled-distance',
        title: 'Travelled distance',
        definition: 'The nonnegative sum of the lengths of the movements actually followed.',
        example: 'Six rightward and four leftward steps travel ten steps but finish at two.',
        symbols: [],
        tokens: [],
        readAs: 'Travelled distance'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Polynomials, terms and degree'],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: [],
        id: 'essential-number-polynomial-introduction',
        title: 'Polynomials, terms and degree',
        symbols: [],
        tokens: [],
        definition:
          'A polynomial expression is a finite sum of coefficient-weighted nonnegative integer powers of its variables. The degree of a nonzero one-variable polynomial is its highest power with a nonzero coefficient. A nonzero constant has degree zero; the zero polynomial has no defined degree here. The live family p(x)=ax squared+bx+c has degree at most two, with real coefficients. Moving x evaluates the selected rule, while editing a coefficient changes that rule.',
        example: 'The square coefficient is nonzero, so the selected rule is quadratic.',
        readAs: 'Polynomials, terms and degree'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: ['polynomial'],
        id: 'essential-number-polynomial-symbol-1',
        title: 'Coefficient of the square term',
        symbols: ['a'],
        tokens: ['a'],
        mathSymbols: ['a'],
        definition:
          'Coefficient of the square term. A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
        example:
          'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
        readAs: 'Coefficient of the square term'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: ['polynomial'],
        id: 'essential-number-polynomial-symbol-2',
        title: 'Coefficient of the first-power term',
        symbols: ['b'],
        tokens: ['b'],
        mathSymbols: ['b'],
        definition:
          'Coefficient of the first-power term. A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
        example:
          'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
        readAs: 'Coefficient of the first-power term'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: ['polynomial'],
        id: 'essential-number-polynomial-symbol-3',
        title: 'Constant coefficient and fixed offset',
        symbols: ['c'],
        tokens: ['c'],
        mathSymbols: ['c'],
        definition:
          'Constant coefficient and fixed offset. A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
        example:
          'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
        readAs: 'Constant coefficient and fixed offset'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: ['polynomial'],
        id: 'essential-number-polynomial-symbol-4',
        title: 'Real input at which the selected polynomial is evaluated',
        symbols: ['x'],
        tokens: ['x'],
        mathSymbols: ['x'],
        definition:
          'Real input at which the selected polynomial is evaluated. A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
        example:
          'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
        readAs: 'Real input at which the selected polynomial is evaluated'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: ['polynomial'],
        id: 'essential-number-polynomial-symbol-5',
        title: 'Signed square-term contribution',
        symbols: ['Q'],
        tokens: ['Q'],
        mathSymbols: ['Q'],
        definition:
          'Signed square-term contribution. A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
        example:
          'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
        readAs: 'Signed square-term contribution'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: ['polynomial'],
        id: 'essential-number-polynomial-symbol-6',
        title: 'Signed linear-term contribution',
        symbols: ['L'],
        tokens: ['L'],
        mathSymbols: ['L'],
        definition:
          'Signed linear-term contribution. A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
        example:
          'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
        readAs: 'Signed linear-term contribution'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: ['polynomial'],
        id: 'essential-number-polynomial-symbol-7',
        title: 'Value of the selected polynomial at x',
        symbols: ['p(x)'],
        tokens: ['p(x)'],
        mathSymbols: ['p(x)'],
        definition:
          'Value of the selected polynomial at x. A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
        example:
          'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
        readAs: 'Value of the selected polynomial at x'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: ['polynomial'],
        id: 'essential-number-polynomial-symbol-8',
        title: 'Squared input before multiplication by a',
        symbols: ['x^2'],
        tokens: ['x^2', 'x²'],
        mathSymbols: ['x^2', 'x²'],
        definition:
          'Squared input before multiplication by a. A drawing controller combines a square term, a straight-line term and a fixed offset. Move x to evaluate one rule; edit a coefficient to change the complete curve. Signed term bars and the curve use fixed scales.',
        example:
          'At one input, evaluate the square term, linear term and fixed offset. Their signed sum is the marked curve value. Editing any coefficient selects a new polynomial.',
        readAs: 'Squared input before multiplication by a'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: [],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: [],
        id: 'essential-number-polynomial-p',
        title: 'Selected polynomial function',
        symbols: ['p'],
        tokens: ['p', 'p(x)'],
        mathSymbols: ['p', 'p(x)'],
        definition: 'Selected polynomial function',
        example:
          'A polynomial expression is a finite sum of coefficient-weighted nonnegative integer powers of its variables. The degree of a nonzero one-variable polynomial is its highest power with a nonzero coefficient. A nonzero constant has degree zero; the zero polynomial has no defined degree here. The live family p(x)=ax squared+bx+c has degree at most two, with real coefficients. Moving x evaluates the selected rule, while editing a coefficient changes that rule.',
        readAs: 'Selected polynomial function',
        callableHeads: ['p']
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Polynomial expression'],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: [],
        id: 'essential-number-polynomial-polynomial-expression',
        title: 'Polynomial expression',
        definition:
          'A finite sum of terms whose variable exponents are nonnegative integers and whose coefficients are fixed in the stated coefficient system.',
        example: 'The expression three x squared minus two x plus one is a real polynomial.',
        symbols: [],
        tokens: [],
        readAs: 'Polynomial expression'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Leading nonzero coefficient'],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: [],
        id: 'essential-number-polynomial-leading-nonzero-coefficient',
        title: 'Leading nonzero coefficient',
        definition: 'The nonzero coefficient of the highest power actually present.',
        example:
          'When the square coefficient is zero and the linear coefficient is two, the leading nonzero coefficient is two.',
        symbols: [],
        tokens: [],
        readAs: 'Leading nonzero coefficient'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Polynomial degree'],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: [],
        id: 'essential-number-polynomial-polynomial-degree',
        title: 'Polynomial degree',
        definition:
          'The largest exponent with nonzero coefficient in a nonzero one-variable polynomial.',
        example: 'A nonzero constant has degree zero.',
        symbols: [],
        tokens: [],
        readAs: 'Polynomial degree'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Zero polynomial'],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: [],
        id: 'essential-number-polynomial-zero-polynomial',
        title: 'Zero polynomial',
        definition:
          'The polynomial with every coefficient zero, evaluating to zero at every input.',
        example: 'Its degree is not defined by this lesson’s convention.',
        symbols: [],
        tokens: [],
        readAs: 'Zero polynomial'
      },
      {
        category: 'functions',
        aliases: [],
        wordMatches: ['Non-polynomial expression'],
        grammarCards: ['polynomial'],
        formulaCards: ['polynomial'],
        sourceKeys: ['essential_number_polynomial'],
        relatedIds: [],
        id: 'essential-number-polynomial-non-polynomial-expression',
        title: 'Non-polynomial expression',
        definition: 'An expression outside the stated finite nonnegative-integer-power form.',
        example:
          'A reciprocal, square-root power or exponential with variable exponent supplies a counterexample.',
        symbols: [],
        tokens: [],
        readAs: 'Non-polynomial expression'
      },
      {
        id: 'essential-number-constant-selected-rules',
        title: 'Particular constant-fee rules',
        category: 'functions',
        symbols: ['f_0', 'f_6', 'f_9', 'f_{12}'],
        tokens: ['f_0', 'f_{0}', 'f_6', 'f_{6}', 'f_9', 'f_{9}', 'f_12', 'f_{12}'],
        mathSymbols: ['f_0', 'f_{0}', 'f_6', 'f_{6}', 'f_9', 'f_{9}', 'f_12', 'f_{12}'],
        callableHeads: ['f_0', 'f_6', 'f_9', 'f_12'],
        aliases: [],
        wordMatches: [],
        grammarCards: ['constant'],
        formulaCards: ['constant'],
        sourceKeys: ['essential_number_constant'],
        relatedIds: ['constant'],
        definition:
          'In the constant-fee family, the subscript selects the fee in fictional credits. Each named rule returns that fixed value for every permitted visit input.',
        example:
          'The six-credit rule returns six credits at both a two-hour and a nine-hour input.',
        readAs: 'selected constant-fee rule'
      },
      {
        id: 'essential-number-unit-hours',
        title: 'Hours',
        category: 'units',
        symbols: [],
        tokens: ['h', 'hour', 'hours'],
        mathSymbols: [],
        notationKinds: ['unit'],
        unitCards: ['constant'],
        grammarCards: [],
        formulaCards: ['constant'],
        aliases: [],
        wordMatches: [],
        definition:
          'Hours are the declared model unit. Unit words are not live mathematical variables.',
        example: 'Use one consistent declared unit throughout the calculation.',
        readAs: 'Hours',
        sourceKeys: ['essential_number_constant'],
        relatedIds: []
      },
      {
        id: 'essential-number-unit-credits',
        title: 'Fictional workshop credits',
        category: 'units',
        symbols: [],
        tokens: ['credits'],
        mathSymbols: [],
        notationKinds: ['unit'],
        unitCards: ['constant'],
        grammarCards: [],
        formulaCards: ['constant'],
        aliases: [],
        wordMatches: [],
        definition:
          'Fictional workshop credits are the declared model unit. Unit words are not live mathematical variables.',
        example: 'Use one consistent declared unit throughout the calculation.',
        readAs: 'Fictional workshop credits',
        sourceKeys: ['essential_number_constant'],
        relatedIds: []
      },
      {
        id: 'essential-number-unit-items',
        title: 'Whole items',
        category: 'units',
        symbols: [],
        tokens: ['items'],
        mathSymbols: [],
        notationKinds: ['unit'],
        unitCards: ['natural-number'],
        grammarCards: [],
        formulaCards: ['natural-number'],
        aliases: [],
        wordMatches: [],
        definition:
          'Whole items are the declared model unit. Unit words are not live mathematical variables.',
        example: 'Use one consistent declared unit throughout the calculation.',
        readAs: 'Whole items',
        sourceKeys: ['essential_number_natural_number'],
        relatedIds: []
      },
      {
        id: 'essential-number-unit-steps',
        title: 'Signed ruler steps',
        category: 'units',
        symbols: [],
        tokens: ['steps'],
        mathSymbols: [],
        notationKinds: ['unit'],
        unitCards: ['integer'],
        grammarCards: [],
        formulaCards: ['integer'],
        aliases: [],
        wordMatches: [],
        definition:
          'Signed ruler steps are the declared model unit. Unit words are not live mathematical variables.',
        example: 'Use one consistent declared unit throughout the calculation.',
        readAs: 'Signed ruler steps',
        sourceKeys: ['essential_number_integer'],
        relatedIds: []
      }
    ],
    sources: {
      essential_number_constant: {
        title: 'Original offline number lesson: Constant values and a fixed fee',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/constant.json',
        note: 'Original author explanation; source and teaching review remain pending.'
      },
      essential_number_natural_number: {
        title: 'Original offline number lesson: Natural numbers and whole counting rules',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/natural-number.json',
        note: 'Original author explanation; source and teaching review remain pending.'
      },
      essential_number_integer: {
        title: 'Original offline number lesson: Integers, directed steps and cancellation',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/integer.json',
        note: 'Original author explanation; source and teaching review remain pending.'
      },
      essential_number_polynomial: {
        title: 'Original offline number lesson: Polynomials, terms and degree',
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/polynomial.json',
        note: 'Original author explanation; source and teaching review remain pending.'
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
