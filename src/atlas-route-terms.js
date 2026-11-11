/* Plain-language readers for atlas labels. Links require actual lesson prose;
   these entries never claim a numerical symbol or a completed general theory. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasRouteTerms = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const freeze = value => {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  };
  const sourceKey = 'atlas_route_terms_offline';
  const sources = {
    [sourceKey]: {
      title: 'Original offline atlas reference definitions',
      url: '',
      kind: 'original-offline',
      verification: 'unverified-offline',
      locator: 'src/atlas-route-terms.js',
      note: 'Author-derived definitions. Independent mathematical and source review remains pending.'
    }
  };
  const entry = (
    id,
    title,
    category,
    definition,
    example,
    wordMatches,
    relatedIds,
    aliases = []
  ) => ({
    id,
    title,
    category,
    definition,
    example,
    readAs: title.toLowerCase(),
    aliases,
    wordMatches,
    relatedIds,
    sourceKeys: [sourceKey],
    symbols: [],
    tokens: [],
    mathSymbols: [],
    grammarCards: [],
    formulaCards: []
  });
  const entries = [
    entry(
      'complex-logarithm',
      'Complex logarithm',
      'functions',
      'For a nonzero complex number, a complex logarithm is a number whose complex exponential gives that number. Different whole turns of the argument give different logarithm values. A branch is a single-valued continuous choice on a suitable specified open domain; not every domain admits one. Zero has no complex logarithm.',
      'The number one has logarithm zero and also logarithms with imaginary parts corresponding to whole numbers of full turns.',
      ['complex logarithm', 'complex logarithms', 'complex log'],
      ['logarithm', 'complex-number', 'complex-argument', 'exponential-function'],
      ['complex log', 'logarithm branch']
    ),
    entry(
      'constraint',
      'Constraint',
      'functions',
      'A condition candidate values must satisfy to be allowed in a problem. Constraints can be equalities, inequalities or logical requirements. All required conditions act together; violating any one makes a candidate infeasible.',
      'The paint workshop’s capacity and total-material limits must all hold for an allowed production plan.',
      ['constraint', 'constraints'],
      ['domain', 'equality', 'less-or-equal', 'linear-programming-feasible-region'],
      ['constraints', 'required condition']
    ),
    entry(
      'coordinate-system',
      'Coordinate system',
      'geometry',
      'A scheme representing locations by ordered coordinates, together with the convention relating those coordinates to points. Changing the scheme can change the numbers without moving the point. Some spaces require several local coordinate charts.',
      'Turning an orthonormal measuring frame changes a fixed floor marker’s coordinates while leaving the marker in place.',
      ['coordinate system', 'coordinate systems', 'measuring frame', 'orthonormal frames'],
      ['coordinate-vector', 'coordinate-transformation', 'ordered-pair', 'change-of-basis'],
      ['coordinate systems', 'coordinate convention']
    ),
    entry(
      'topological-space',
      'Topological space',
      'sets',
      'A set together with a collection of subsets called open sets. That collection includes the empty and whole sets, is closed under arbitrary unions, and is closed under finite intersections. This structure defines continuity without requiring a distance.',
      'On a three-state set, declaring every subset open gives the discrete topology.',
      ['topological space', 'topological spaces', 'topology'],
      ['set', 'open-set', 'local-concept-topology'],
      ['topological spaces']
    ),
    entry(
      'phase-space',
      'Phase space',
      'dynamics',
      'A space whose points specify the state variables needed by a declared dynamical model at one time. A mechanical model may need positions and momenta together. A trajectory traces those states over time; position alone is insufficient when velocity is also needed to determine the state.',
      'A scalar first-order model can use one state coordinate; a second-order oscillator can use position and velocity.',
      ['phase space', 'phase-space', 'phase plane', 'phase-plane'],
      ['trajectory', 'equilibrium'],
      ['phase-space', 'phase plane']
    ),
    entry(
      'probability-measure',
      'Probability measure',
      'chance',
      'A rule assigning nonnegative probabilities to allowed events, giving the whole sample space probability one and adding probabilities across countable collections of pairwise disjoint events. The allowed events form a sigma-algebra. Normalized finite outcome weights give a special case.',
      'Give each of four equally likely outcomes one quarter of the weight; an event receives the total weight of the outcomes it contains.',
      ['probability measure', 'probability measures', 'nonnegative weights totaling one'],
      ['sample-space', 'event', 'probability-distribution', 'sigma-algebra'],
      ['probability measures']
    ),
    entry(
      'sigma-algebra',
      'Sigma-algebra of events',
      'chance',
      'A collection of subsets of a sample space that includes the whole space, includes the complement of every set it contains, and is closed under countable unions. Its members are the events to which a probability measure assigns probabilities.',
      'All subsets of a finite sample space form a sigma-algebra, though a model may use a smaller collection of allowed events.',
      ['sigma-algebra', 'sigma algebra'],
      ['sample-space', 'event', 'set-union', 'set-intersection', 'probability-measure'],
      ['sigma algebra', 'event sigma-algebra']
    ),
    entry(
      'bayes-rule',
      'Bayes rule',
      'chance',
      'A probability identity reversing a conditional probability by combining a prior probability with the probability of the observed information under the hypothesis, then normalizing by the probability of that information. The conditioning information must have positive probability.',
      'Both target and non-target items can enter the flagged pool; their separate contributions determine the target share among flagged items.',
      ['Bayes theorem', 'Bayes rule', 'Bayes’ theorem'],
      ['prior', 'posterior', 'conditional-probability'],
      ['Bayes theorem', 'Bayes’ theorem', 'Bayes rule']
    ),
    entry(
      'bayesian-inference',
      'Bayesian inference',
      'chance',
      'Updating uncertainty about hypotheses or parameters using a probability model, a prior and the likelihood of observed data through Bayes rule. The resulting posterior and predictions inherit the model’s assumptions; updating alone does not validate those assumptions.',
      'The inspection model updates target-group membership after a flag using the starting mix and both conditional flag rates.',
      ['Bayesian inference', 'Bayes theorem', 'posterior probability'],
      ['prior', 'posterior', 'conditional-probability'],
      ['Bayesian updating', 'prior-to-posterior update']
    ),
    entry(
      'regression',
      'Regression',
      'chance',
      'Statistical modeling of an outcome in relation to one or more predictors. Many models describe a conditional mean, while other targets require their own specification. A fitted relationship describes the stated data model and does not automatically identify a causal effect.',
      'The five-point line lesson refits its slope and intercept when one recorded seedling height changes.',
      ['regression', 'least squares'],
      ['linear-regression', 'local-concept-multiple-regression', 'local-concept-matrix-regression'],
      ['regression modeling', 'regression model']
    ),
    entry(
      'graph',
      'Graph of vertices and edges',
      'discrete',
      'A mathematical structure of vertices representing objects and edges recording connections. Undirected edges have no direction; directed edges have an orientation. Weights can attach quantities to edges. The conventions specify whether loops or repeated edges are allowed.',
      'In the four-location route graph, changing one edge weight can switch which complete route is shortest.',
      [
        'graph theory',
        'route graph',
        'conflict graph',
        'connected four-station graph',
        'graph is undirected'
      ],
      ['graph-node-label', 'minimum-spanning-tree', 'graph-coloring', 'path-cycle', 'tree'],
      ['network graph', 'vertices and edges']
    ),
    entry(
      'path-cycle',
      'Graph paths and cycles',
      'discrete',
      'A simple path follows edges without repeating a vertex. In a simple undirected graph, a cycle follows at least three edges back to its starting vertex without repeating any other vertex. A walk can repeat vertices or edges; these conventions distinguish the terms.',
      'The courier’s five-station route visits each station once, while its four-edge ring returns only to the start. The shortest-route model and four-session conflict ring supply other path and cycle examples.',
      [
        'shortest path',
        'shortest paths',
        'complete path',
        'four-session cycle',
        'graph cycle',
        'simple path',
        'simple paths',
        'simple cycle',
        'simple cycles'
      ],
      ['graph-node-label', 'minimum-spanning-tree', 'graph-coloring', 'graph', 'tree'],
      ['graph path', 'graph cycle', 'path and cycle', 'simple path']
    ),
    entry(
      'tree',
      'Tree in graph theory',
      'discrete',
      'An undirected connected graph with no cycles. In a finite tree, every pair of vertices has exactly one simple connecting path. A spanning tree includes every vertex of a given connected graph while retaining only a tree’s edges.',
      'The four-station cable model connects every station with three edges and introduces no cycle.',
      ['spanning tree', 'spanning trees', 'tree in graph theory'],
      ['minimum-spanning-tree', 'graph-node-label', 'graph', 'path-cycle'],
      ['graph tree', 'spanning tree']
    ),
    entry(
      'computability',
      'Computability',
      'discrete',
      'Whether a specified computation can be carried out by an algorithm under a declared model. A total computable function has a correct terminating algorithm for every allowed input; a partial computation may not halt on some inputs. This existence question is separate from efficiency.',
      'Successor returns for every nonnegative integer, while the exact-square search routine can fail to halt on a nonsquare input.',
      ['computability', 'computable function', 'computable functions', 'partial computation'],
      [
        'algorithm',
        'local-computable-functions-preparation-total-function',
        'local-algorithmic-information-incomputability'
      ],
      ['effective computability']
    ),
    entry(
      'convexity',
      'Convexity of sets and functions',
      'functions',
      'A set is convex when the entire segment between any two of its points remains in the set. A real-valued function on a convex domain is convex when its value along each segment is no greater than the corresponding weighted average of endpoint values. Strict convexity makes the inequality strict at interior points of segments joining distinct inputs; endpoints give equality.',
      'A straight-line cost on an interval is convex without being strictly convex. The positive quadratic descent model uses the stronger strict property.',
      [
        'convexity',
        'convex domain',
        'convex quadratic',
        'convex polygon',
        'convex function',
        'convex functions'
      ],
      ['convex-combination', 'strict-convexity', 'cost-function', 'local-extremum'],
      ['convex set', 'convex function']
    )
  ];
  return freeze({ entries, sources });
});
