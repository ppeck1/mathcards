/* Editorial starting points for the original atlas placeholders.
   An introduction is bounded coverage, not identity with or completion of a subject.
   Related routes leave the lesson gap open. Only canonical cards are destinations. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AtlasConceptRoutes = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const records = [
    {
      slug: 'algorithm',
      level: 'introduction',
      cards: ['linear-search', 'binary-search'],
      definitionId: 'algorithm',
      note: 'Trace two specified finite search procedures; these examples do not characterize all algorithms.'
    },
    {
      slug: 'angle',
      level: 'introduction',
      cards: ['vector-rotation', 'trigonometry'],
      definitionId: 'angle',
      note: 'Plane turns and signed components with degree controls, plus a radian definition and trigonometric examples; other angle settings remain separate.'
    },
    {
      slug: 'bayes-rule',
      definitionId: 'bayes-rule',
      level: 'introduction',
      cards: ['bayes-theorem'],
      note: 'Bayes rule for a binary target group and one observed flag under supplied conditional probabilities.'
    },
    {
      slug: 'bayesian-inference',
      definitionId: 'bayesian-inference',
      level: 'introduction',
      cards: ['bayes-theorem'],
      note: 'A binary-hypothesis prior-to-posterior update; general parameter inference and posterior prediction are outside this introduction.'
    },
    {
      slug: 'bifurcation',
      level: 'introduction',
      cards: ['fold-bifurcation'],
      note: 'The local scalar fold changes its equilibrium count as one control crosses zero; other bifurcation types and general classification remain separate.'
    },
    {
      slug: 'circle',
      level: 'introduction',
      cards: ['circle-measurement'],
      note: 'Circle versus disk, radius, diameter, circumference and disk area in the Euclidean plane.'
    },
    {
      slug: 'complex-logarithm',
      definitionId: 'complex-logarithm',
      level: 'related',
      cards: ['complex-number', 'complex-multiplication', 'real-logarithm'],
      note: 'Complex arithmetic and real logarithms supply preparation; complex logarithm values, branches and branch cuts still need their own lesson.'
    },
    {
      slug: 'computability',
      definitionId: 'computability',
      level: 'introduction',
      cards: ['computable-functions'],
      note: 'Total versus partial integer routines with explicit termination reasoning; no general halting decision or universality proof is claimed.'
    },
    {
      slug: 'constant',
      level: 'related',
      cards: ['function', 'euler-number'],
      definitionId: 'constant',
      note: 'A constant function and the named Euler constant supply examples; a general lesson distinguishing constants, fixed parameters and variables remains missing.'
    },
    {
      slug: 'constraint',
      definitionId: 'constraint',
      level: 'introduction',
      cards: ['optimization', 'linear-programming'],
      note: 'Allowed intervals, discrete choices, active boundaries and linear half-planes make constraints concrete; arbitrary constraint systems are outside these models.'
    },
    {
      slug: 'continuity',
      level: 'related',
      cards: ['limit', 'topology'],
      definitionId: 'continuity',
      note: 'The index defines continuity at a point, while limits and finite topological examples supply preparation; a dedicated real-function continuity lesson remains missing.'
    },
    {
      slug: 'convexity',
      definitionId: 'convexity',
      level: 'introduction',
      cards: ['gradient-descent'],
      note: 'A strictly convex positive quadratic has one global minimizer; general convex sets and functions, including non-strict convexity, remain outside this specimen.'
    },
    {
      slug: 'coordinate-system',
      definitionId: 'coordinate-system',
      level: 'introduction',
      cards: ['analytic-geometry', 'coordinate-transformation'],
      note: 'Cartesian point coordinates and passive changes between orthonormal planar frames; arbitrary coordinate systems are outside these examples.'
    },
    {
      slug: 'differential-equation',
      level: 'introduction',
      cards: ['continuous-flow', 'basin-attraction'],
      note: 'Exact solutions of declared scalar autonomous differential equations; no general numerical solver or existence-and-uniqueness theorem is claimed.'
    },
    {
      slug: 'domain-codomain',
      level: 'introduction',
      cards: ['function', 'function-composition', 'inverse-function'],
      note: 'Declared input and target sets, compatible composition and inverse-domain restrictions; codomain versus image deserves further dedicated examples.'
    },
    {
      slug: 'equation',
      level: 'introduction',
      cards: ['equality', 'quadratic-equation'],
      definitionId: 'equation',
      note: 'Equations assert equality; examples solve them while checking domains and reversible steps. An equation is not identical to the equality relation itself.'
    },
    {
      slug: 'estimator',
      level: 'introduction',
      cards: ['point-estimation'],
      definitionId: 'local-prep-point-estimation-estimator-versus-estimate',
      note: 'Sample-mean estimator versus realized estimate, unbiasedness under a stated sampling model and a biased-selection counterexample.'
    },
    {
      slug: 'euclidean-distance',
      level: 'introduction',
      cards: ['euclidean-geometry', 'vector'],
      note: 'Two-point Cartesian distance and a three-four-five example, with a live vector norm from the origin; other metrics remain separate.'
    },
    {
      slug: 'event',
      level: 'introduction',
      cards: ['events'],
      definitionId: 'event',
      note: 'Finite event sets, overlap, complements and consistent probability ledgers.'
    },
    {
      slug: 'expression',
      level: 'introduction',
      cards: ['algebraic-symbolism', 'grouping-symbols'],
      definitionId: 'expression',
      note: 'Elementary algebraic expressions, grouping, rewrites and excluded inputs; this does not provide a general formal expression grammar.'
    },
    {
      slug: 'feasible-set',
      level: 'introduction',
      cards: ['optimization', 'linear-programming'],
      definitionId: 'local-optimization-preparation-feasible-set',
      note: 'An interval, singleton or discrete set of permitted inputs, plus a bounded linear-constraint polygon.'
    },
    {
      slug: 'fundamental-theorem-calculus',
      level: 'introduction',
      cards: ['calculus'],
      note: 'A continuous rate and an antiderivative give an endpoint formula under explicit hypotheses, with worked examples; other forms and a full theorem proof remain separate.'
    },
    {
      slug: 'geometric-transformation',
      level: 'introduction',
      cards: ['matrix-linear-map'],
      note: 'Planar linear shear, stretch, rotation, reflection and collapse, all fixing the origin; translations and nonlinear transformations are outside this module.'
    },
    {
      slug: 'graph',
      definitionId: 'graph',
      level: 'introduction',
      cards: ['graph-theory'],
      note: 'Vertices and weighted undirected edges in a fixed four-location shortest-route model.'
    },
    {
      slug: 'inequality',
      level: 'introduction',
      cards: ['inequalities'],
      note: 'Real-number strict and non-strict order, sign-dependent transformations and interval bounds; other ordered structures need their own rules.'
    },
    {
      slug: 'initial-condition',
      level: 'introduction',
      cards: ['continuous-flow', 'recurrence'],
      note: 'Explicit starting values determine these fixed continuous and discrete rules; arbitrary initial-value problems remain separate.'
    },
    {
      slug: 'integer',
      level: 'related',
      cards: ['negative-numbers', 'countability', 'rational-number'],
      definitionId: 'integer',
      note: 'Signed quantities, integer enumeration and integer fractions supply preparation; a standalone integer-system arithmetic introduction remains missing.'
    },
    {
      slug: 'integral',
      level: 'introduction',
      cards: ['integral-accumulation', 'calculus'],
      definitionId: 'integral',
      note: 'Definite accumulation for prescribed velocity models, including signed cancellation; arbitrary integrands and general integration theory remain outside these introductions.'
    },
    {
      slug: 'linear-affine',
      level: 'introduction',
      cards: ['function', 'linear-model', 'matrix-linear-map'],
      note: 'Scalar affine rules with offsets are compared with origin-preserving plane linear maps; general affine-space theory is outside these examples.'
    },
    {
      slug: 'linear-map',
      level: 'introduction',
      cards: ['matrix-linear-map'],
      definitionId: 'linear-map',
      note: 'Real plane matrix maps preserve addition, scalar multiplication and zero; examples include singular collapse. Arbitrary vector-space maps remain separate.'
    },
    {
      slug: 'local-global-optimum',
      level: 'related',
      cards: ['quadratic-optimization', 'gradient-descent', 'cusp-potential'],
      definitionId: 'local-extremum',
      note: 'Global optima and stationary wells are available, but a worked comparison of a non-global local optimum with a global optimum is still missing.'
    },
    {
      slug: 'natural-number',
      level: 'related',
      cards: ['numeral-system', 'infinite-sets'],
      definitionId: 'natural-number',
      note: 'Nonnegative integer notation and an explicit zero-including convention supply preparation; basic natural-number arithmetic and convention comparisons remain missing.'
    },
    {
      slug: 'objective-function',
      level: 'introduction',
      cards: ['optimization', 'gradient-descent', 'linear-programming'],
      definitionId: 'cost-function',
      note: 'Declared squared-error, quadratic-cost and linear-contribution objectives, each under its own constraints.'
    },
    {
      slug: 'path-cycle',
      definitionId: 'path-cycle',
      level: 'related',
      cards: ['graph-theory', 'graph-coloring'],
      note: 'Shortest paths are worked and a four-cycle is depicted; a lesson distinguishing paths, walks and graph cycles remains missing.'
    },
    {
      slug: 'phase-space',
      definitionId: 'phase-space',
      level: 'related',
      cards: ['vector-field', 'continuous-flow', 'basin-attraction'],
      note: 'Spatial velocity arrows and scalar trajectories supply preparation; a lesson explicitly constructing a space of complete system states remains missing.'
    },
    {
      slug: 'point-line-plane',
      level: 'introduction',
      cards: ['euclidean-geometry'],
      note: 'Ideal points, straight lines and a flat Euclidean plane with midpoint and parallel examples; spatial incidence axioms and three-dimensional planes remain separate.'
    },
    {
      slug: 'polynomial',
      level: 'related',
      cards: ['algebraic-symbolism', 'roots', 'cubic-equations'],
      definitionId: 'polynomial',
      note: 'Polynomial rewrites, roots and particular degrees supply preparation; a general lesson defining allowed terms, coefficients and zero-polynomial conventions remains missing.'
    },
    {
      slug: 'probability-measure',
      definitionId: 'probability-measure',
      level: 'introduction',
      cards: ['sample-spaces'],
      note: 'Normalized nonnegative weights define probabilities on subsets of a finite space; general sigma-algebras and countable-additivity theory remain outside this guide.'
    },
    {
      slug: 'proportion',
      level: 'introduction',
      cards: ['ratio-scale', 'similar-triangles'],
      note: 'Direct proportionality preserves amount per portion or corresponding side ratios; a proportional response is a model assumption, not a universal rule.'
    },
    {
      slug: 'random-variable',
      level: 'introduction',
      cards: ['probability-distribution'],
      definitionId: 'random-variable',
      note: 'A finite variable counts zero, one or two books; no general continuous-variable construction is provided.'
    },
    {
      slug: 'ratio',
      level: 'introduction',
      cards: ['ratio-scale', 'rational-number'],
      definitionId: 'ratio',
      note: 'Divide compatible quantities to obtain a scaling ratio and preserve the reference amount per portion; a quantity ratio is not synonymous with a rational number.'
    },
    {
      slug: 'real-number',
      level: 'introduction',
      cards: ['real-numbers'],
      definitionId: 'real-number',
      note: 'Rational and irrational real-line examples, radical bounds and the completeness property; a full foundational construction of the reals remains separate.'
    },
    {
      slug: 'regression',
      definitionId: 'regression',
      level: 'introduction',
      cards: ['linear-regression', 'multiple-regression', 'matrix-regression'],
      note: 'Five-point straight-line refitting plus bounded multiple-predictor and matrix formulations; no general regression-inference claim is made.'
    },
    {
      slug: 'sample-space',
      level: 'introduction',
      cards: ['sample-spaces'],
      definitionId: 'sample-space',
      note: 'Finite sample spaces with explicit outcome weights and unequal-likelihood cases; general measurable spaces remain separate.'
    },
    {
      slug: 'similarity',
      level: 'introduction',
      cards: ['similar-triangles'],
      definitionId: 'similarity',
      note: 'Uniform positive scaling of a right triangle preserves angles and scales area by the square of length scale; broader similarity classifications remain separate.'
    },
    {
      slug: 'topological-continuity',
      level: 'introduction',
      cards: ['topology'],
      note: 'The open-set preimage criterion is worked for a finite map; this bounded introduction is not general topology certification.'
    },
    {
      slug: 'topological-space',
      definitionId: 'topological-space',
      level: 'introduction',
      cards: ['topology'],
      note: 'Topology axioms are stated and checked on discrete, indiscrete and nested finite spaces, including an invalid proposed collection.'
    },
    {
      slug: 'tree',
      definitionId: 'tree',
      level: 'introduction',
      cards: ['minimum-spanning-tree'],
      note: 'Spanning trees of one four-station graph, with sixteen candidates and exact tied minima; broader tree structures remain outside the model.'
    },
    {
      slug: 'triangle',
      level: 'introduction',
      cards: ['triangle-measurement', 'euclidean-geometry'],
      note: 'Planar triangle base, perpendicular height, shear and area, plus a right-isosceles angle-sum example; broader triangle theory remains separate.'
    },
    {
      slug: 'variable',
      level: 'introduction',
      cards: ['variables'],
      definitionId: 'variable',
      note: 'Named inputs, unknowns and bound indices with substitution examples; each variable role and allowed domain is declared locally.'
    },
    {
      slug: 'vector-space',
      level: 'related',
      cards: ['vector', 'linear-combination', 'basis'],
      note: 'Real plane vectors, span, independence and coordinates supply preparation; general vector-space axioms and other examples remain missing.'
    }
  ];
  function freeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  }
  return freeze({ records });
});
