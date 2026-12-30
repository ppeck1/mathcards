/* Optional editorial routes through existing lessons. These are suggestions,
   not completion records, compulsory prerequisites or a claim of proficiency. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasLearningPaths = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const routes = [
    {
      id: 'quantity-and-change',
      title: 'From portions to growth',
      question: 'How much flour feeds six if the recipe serves four?',
      description:
        'Compare a fixed amount per unit, a fixed addition and a fixed multiplier, then read the inverse growth scale.',
      steps: ['ratio-scale', 'linear-model', 'exponential-change', 'real-logarithm']
    },
    {
      id: 'functions-and-order',
      title: 'Follow an input',
      question: 'What happens when you put a number through two rules?',
      description:
        'Start with a function, combine and reverse rules, then inspect a local rate of change.',
      steps: ['function', 'function-composition', 'inverse-function', 'derivative']
    },
    {
      id: 'measure-space',
      title: 'Measure a changing shape',
      question: 'What if a triangle gets twice as tall but keeps the same base?',
      description:
        'Measure a triangle, scale similar shapes, compare perpendicular lengths and separate surface from capacity.',
      steps: [
        'triangle-measurement',
        'similar-triangles',
        'pythagorean-theorem',
        'sphere-measurement'
      ]
    },
    {
      id: 'uncertainty-and-evidence',
      title: 'Describe uncertainty',
      question: 'How likely is each outcome, and what can you expect on average?',
      description:
        'Assign probabilities, distinguish mean from uncertainty, then condition on evidence and update a probability.',
      steps: [
        'probability-distribution',
        'expected-value',
        'entropy',
        'conditional-probability',
        'bayes-theorem'
      ]
    },
    {
      id: 'vectors-and-maps',
      title: 'Move from arrows to maps',
      question: 'Where do you end up if you follow two arrows in a row?',
      description:
        'Read a vector, combine arrows, transform a grid and inspect area scale and orientation.',
      steps: ['vector', 'linear-combination', 'matrix-linear-map', 'determinant']
    },
    {
      id: 'language-and-reasoning',
      title: 'Say precisely what you mean',
      question: 'Which items belong to both groups?',
      description:
        'Describe collections, combine statements, state their scope and follow a proof.',
      steps: ['set', 'logical-connectives', 'quantifier', 'proof']
    }
  ];
  function freeze(value) {
    if (value && typeof value === 'object') {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
    return value;
  }
  freeze(routes);
  const beginnerQueries = new Set([
    'beginner',
    'beginners',
    'beginner math',
    'math for beginners',
    'math basics',
    'basic math',
    'basics',
    'first lesson',
    'first lessons',
    'start here',
    'getting started',
    'where do i start',
    'learning path',
    'learning paths'
  ]);
  function create({ cards = [] } = {}) {
    if (!Array.isArray(cards)) throw new TypeError('Learning paths need the available cards.');
    const available = new Map();
    for (const card of cards) {
      if (
        !card ||
        !Object.hasOwn(card, 'slug') ||
        !Object.hasOwn(card, 'title') ||
        typeof card.slug !== 'string' ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(card.slug) ||
        typeof card.title !== 'string'
      )
        throw new TypeError('A learning path needs canonical lesson identities and titles.');
      if (available.has(card.slug))
        throw new RangeError('Duplicate learning-path lesson: ' + card.slug);
      available.set(card.slug, card);
    }
    // A partial build must not silently omit a suggested step and imply that
    // it is the same route. Only complete available routes are offered.
    const paths = freeze(
      routes
        .filter(route => route.steps.every(slug => available.has(slug)))
        .map(route => ({
          ...route,
          steps: route.steps.map(slug => ({
            slug,
            title: available.get(slug).title,
            href: '#card/' + slug
          }))
        }))
    );
    const byId = new Map(paths.map(path => [path.id, path]));
    function startingPoints(query) {
      const phrase = String(query)
        .trim()
        .toLowerCase()
        .replace(/[?!]+$/, '')
        .replace(/\s+/g, ' ');
      if (beginnerQueries.has(phrase)) return paths.map(path => path.steps[0].slug);
      if (/^(servings?|portions?)$/.test(phrase) && available.has('ratio-scale'))
        return ['ratio-scale'];
      return [];
    }
    function forCard(slug) {
      return Object.freeze(paths.filter(path => path.steps.some(step => step.slug === slug)));
    }
    function nextFor(slug, pathId) {
      const path = typeof pathId === 'string' ? byId.get(pathId) : forCard(slug)[0];
      const index = path?.steps.findIndex(step => step.slug === slug) ?? -1;
      if (index < 0) return null;
      return Object.freeze({
        pathId: path.id,
        title: path.title,
        position: index + 1,
        total: path.steps.length,
        previous: path.steps[index - 1] || null,
        next: path.steps[index + 1] || null
      });
    }
    return Object.freeze({
      paths,
      get: id => byId.get(id) || null,
      forCard,
      nextFor,
      startingPoints
    });
  }
  return Object.freeze({ create });
});
