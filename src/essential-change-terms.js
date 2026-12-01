/* Contextual readers for three bounded lessons. Generic atlas definitions stay separate. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasEssentialChangeTerms = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const entries = [],
    sources = {};
  const slugs = ['complex-logarithm', 'continuity', 'local-global-optimum'];
  slugs.forEach(
    slug =>
      (sources['essential_change_' + slug.replace(/-/g, '_')] = {
        title: 'Original offline derivation: ' + slug,
        url: '',
        kind: 'original-offline',
        verification: 'unverified-offline',
        locator: 'content/cards/' + slug + '.json',
        note: 'Original mathematical examples and code-native measured diagrams. Independent source, teaching and exact-edition review remains pending.'
      })
  );
  function add(slug, id, title, notation, definition, example, extra = {}) {
    entries.push({
      id: 'essential-change-' + id,
      title,
      category:
        slug === 'complex-logarithm'
          ? 'functions'
          : slug === 'continuity'
            ? 'calculus'
            : 'calculus',
      symbols: notation,
      tokens: notation,
      mathSymbols: notation,
      aliases: [],
      wordMatches: [],
      definition,
      example,
      readAs: title,
      sourceKeys: ['essential_change_' + slug.replace(/-/g, '_')],
      grammarCards: [slug],
      formulaCards: [slug],
      relatedIds: [],
      ...extra
    });
  }
  const log = 'complex-logarithm',
    cont = 'continuity',
    opt = 'local-global-optimum';
  add(
    log,
    'log-input',
    'Complex input in the rotating-signal model',
    ['z'],
    'The nonzero complex input; its real and imaginary coordinates locate the cyan point. Its angle history may contain extra full turns that leave this same input unchanged.',
    'A unit-radius signal at angle zero or one full turn has the same input z=1.',
    { relatedIds: ['complex-logarithm'] }
  );
  add(
    log,
    'log-radius',
    'Positive modulus in the complex-log model',
    ['r'],
    'The strictly positive distance of z from zero. Its natural logarithm gives the real log coordinate. Zero has no complex logarithm.',
    'Radius one gives real log coordinate zero; radius two gives about 0.69315.',
    { relatedIds: ['complex-logarithm', 'logarithm'] }
  );
  add(
    log,
    'log-angle',
    'Unwrapped input angle',
    ['θ', '\\theta'],
    'The angle, in radians, carried by the input history. It can increase through a full turn even though the complex input returns to the same point.',
    'An angle of two pi gives the same unit input as zero, but records one additional turn.',
    { relatedIds: ['complex-logarithm'] }
  );
  add(
    log,
    'log-real',
    'Real component of the selected logarithm',
    ['u'],
    'The real log coordinate u is the natural logarithm of the positive radius; it does not depend on the chosen sheet.',
    'Doubling radius from one to two changes u from zero to about 0.69315.',
    { relatedIds: ['complex-logarithm', 'logarithm'] }
  );
  add(
    log,
    'log-imaginary',
    'Imaginary component of the selected logarithm',
    ['v'],
    'The imaginary coordinate of one selected logarithm value. It is the principal argument plus two pi times the chosen integer sheet. Its displayed unit is radians.',
    'At input one, sheet zero gives v=0; sheet one gives v=2π.',
    { relatedIds: ['complex-logarithm'] }
  );
  add(
    log,
    'log-sheet',
    'Integer sheet of a complex logarithm',
    ['k'],
    'An integer labeling logarithm values of the same nonzero input. Changing k by one changes the imaginary coordinate by two pi, while exponentiation returns the same input. A sheet label differs from the winding count of an input history.',
    'The logarithms of one include 0, 2πi and −2πi.',
    { relatedIds: ['complex-logarithm'] }
  );
  add(
    log,
    'log-argument',
    'Principal argument convention in this lesson',
    ['Arg', '\\operatorname{Arg}'],
    'The selected angle representative in the interval open at minus pi and closed at plus pi. The negative real axis therefore receives the boundary value plus pi. The holomorphic principal branch excludes that axis; assigning its principal boundary value does not make it continuous there.',
    'The principal argument of a negative real input is π here; approaching from below gives values tending to −π.',
    { callableHeads: ['Arg'], relatedIds: ['complex-logarithm'] }
  );
  add(
    log,
    'imaginary-unit',
    'Imaginary unit in the complex-log model',
    ['i'],
    'The complex number whose square is minus one. Multiplying a real angle by i places it along the imaginary coordinate of a logarithm. This is a fixed complex unit, not a varying index.',
    'The complex logarithms of one include 0 and 2πi.',
    { relatedIds: ['complex-number', 'complex-logarithm'] }
  );
  add(
    log,
    'log-lift',
    'Winding lift of an angle history',
    [],
    'A continuous real angle followed along a chosen continuous path of nonzero inputs, after an initial angle is selected. A full turn changes this lift by two pi. Because it depends on path history, it is not a single-valued logarithm on the punctured plane.',
    'One full counterclockwise turn returns z to its start while adding 2π to the lifted angle.',
    {
      wordMatches: ['winding lift', 'angle-history lift', 'continuous history lift'],
      relatedIds: ['complex-logarithm']
    }
  );
  add(
    cont,
    'center-value',
    'Separately assigned value at zero',
    ['c'],
    'The chosen value f(0). In this lesson the nonzero-input rule is selected independently, so changing c alone may create or remove a removable discontinuity.',
    'The punctured line with c=1/4 has limit zero but value one quarter.',
    { relatedIds: ['continuity'] }
  );
  add(
    cont,
    'input-radius',
    'Input neighborhood radius at zero',
    ['δ', '\\delta'],
    'A strictly positive radius selecting inputs with absolute value less than delta. The punctured test also excludes zero; its two boundary inputs are excluded.',
    'With δ=1/2, the tested inputs satisfy 0<|x|<1/2.',
    { relatedIds: ['continuity'] }
  );
  add(
    cont,
    'output-tolerance',
    'Strict output tolerance at zero',
    ['ε', '\\varepsilon', '\\epsilon'],
    'A strictly positive permitted distance from the assigned center value c. Every tested function value must have distance strictly less than epsilon.',
    'A distance exactly equal to ε fails the pointwise strict inequality.',
    { relatedIds: ['continuity'] }
  );
  add(
    cont,
    'window-bound',
    'Supremum of nearby output distances',
    ['B'],
    'The least upper bound of |f(x)−c| over the supplied punctured input window. An unattained supremum equal to epsilon can permit every distance to be strictly smaller; an attained supremum cannot.',
    'The punctured line with c=0 and δ=ε=1/2 passes; the jump with c=0 and ε=1 fails.',
    { relatedIds: ['continuity'] }
  );
  add(
    cont,
    'supremum-operator',
    'Supremum operator in the window test',
    ['sup', '\\sup'],
    'The supremum is the least upper bound of a set of real values. It may fail to be an actual value of that set, unlike an attained maximum. The subscript here specifies the punctured set of inputs whose distances are bounded.',
    'Distances in the open line window can approach one half without attaining it, so their supremum is one half.',
    { relatedIds: ['continuity', 'maximum'] }
  );
  add(
    cont,
    'nearby-function',
    'Function in the line-or-jump continuity model',
    ['f'],
    'The chosen real function: a line or a two-sided jump away from zero, with a separately assigned center value. These two families illustrate continuity; they do not exhaust real functions.',
    'A punctured line has f(x)=x for nonzero x and an independently chosen f(0).',
    { callableHeads: ['f'], relatedIds: ['continuity', 'function'] }
  );
  add(
    cont,
    'nearby-input',
    'Input coordinate of a punctured window',
    ['x'],
    'A real input ranging through the chosen neighborhood. It is a quantified varying point in the continuity test, not the separately controlled assigned value at zero.',
    'The point x=1/4 lies inside a punctured neighborhood of radius 1/2.',
    { relatedIds: ['continuity', 'variable'] }
  );
  add(
    cont,
    'punctured-window',
    'Punctured input neighborhood',
    [],
    'A neighborhood with its center removed. Removing the center allows a limit to be compared with the function value assigned there, rather than assuming they agree.',
    'The punctured interval of radius one half about zero contains one quarter but excludes zero and both half-unit boundaries.',
    {
      wordMatches: ['punctured window', 'punctured neighborhood', 'punctured input neighborhood'],
      relatedIds: ['continuity']
    }
  );
  add(
    cont,
    'analytic-classification',
    'Continuity classification for the two live families',
    [],
    'For these exact analytic families, the punctured line is continuous at zero exactly when c is zero, and the jump is discontinuous there for every c. This classification uses the limits, not a finite sample of plotted points or one passing tolerance window.',
    'A jump can pass a generous current tolerance window while still being discontinuous at zero.',
    { wordMatches: ['analytic continuity classification'], relatedIds: ['continuity'] }
  );
  add(
    opt,
    'objective',
    'Quartic objective in the two-well model',
    ['V'],
    'The complete score function on the closed interval from minus two to two. The chosen bounded family is a quartic plus a linear tilt. A lower score is preferred in this constructed optimization problem.',
    'At zero tilt, V(x)=(x²−1)² has equal global minima at −1 and 1.',
    { callableHeads: ['V'], relatedIds: ['cost-function', 'local-extremum'] }
  );
  add(
    opt,
    'objective-value',
    'Current value of the quartic objective',
    ['V(x)'],
    'The score at the selected feasible input x. It differs from the derivative, the minimizing input, and the global minimum score.',
    'At zero tilt and input zero, the current score is one although the globally least score is zero.',
    { relatedIds: ['cost-function'] }
  );
  add(
    opt,
    'derivative',
    'Derivative of the quartic objective',
    ['V′', 'V\\prime', 'V^{\\prime}'],
    'The slope function 4x³−4x+t. Its three zeros locate two local minima and one local maximum in the stated tilt range; zero slope alone does not certify a minimum.',
    'At zero tilt, the derivative is zero at x=0, which is a local maximum.',
    { callableHeads: ['V′'], relatedIds: ['derivative', 'local-extremum'] }
  );
  add(
    opt,
    'tilt',
    'Linear bias of the two-well score',
    ['t'],
    'The coefficient multiplying x in the quartic objective. Positive tilt lowers the negative-input well relative to the positive-input well; negative tilt reverses that preference.',
    'With t=1/2, the value at −2 is 8 and the value at 2 is 10.',
    { relatedIds: ['cost-function'] }
  );
  add(
    opt,
    'setting',
    'Feasible input in the two-well score',
    ['x'],
    'The chosen scalar setting in the full closed feasible interval from minus two to two. Geometry plots its score; Graph plots the derivative at this same setting.',
    'Both endpoints x=−2 and x=2 are feasible and must be considered in a global comparison.',
    { relatedIds: ['variable', 'local-extremum'] }
  );
  add(
    opt,
    'endpoint-candidate',
    'Endpoint candidate in a closed-interval minimum',
    [],
    'A boundary input whose objective value must be compared with interior critical values when finding the global minimum of a differentiable function on a closed interval. The derivative need not vanish at an endpoint.',
    'The two-well lesson compares both endpoint scores along with all three stationary scores.',
    {
      wordMatches: ['endpoint candidate', 'boundary candidate'],
      relatedIds: ['local-extremum', 'cost-function']
    }
  );
  add(
    opt,
    'score-gap',
    'Gap above the global minimum',
    [],
    'The current feasible score minus the globally least feasible score. It is nonnegative when the global comparison is correct, and zero at every global minimizing input. A local minimum can have a positive gap.',
    'At zero tilt and input zero, score one minus global score zero gives gap one.',
    {
      wordMatches: ['gap to global', 'score gap', 'excess score'],
      relatedIds: ['local-extremum', 'cost-function']
    }
  );
  function freeze(v) {
    if (v && typeof v === 'object' && !Object.isFrozen(v)) {
      Object.values(v).forEach(freeze);
      Object.freeze(v);
    }
    return v;
  }
  return freeze({ entries, sources });
});
