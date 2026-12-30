/* First-visit workspaces. Existing sessions and explicit restores own their state. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasWorkspaceStarters = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function compositionPair(models) {
    return ['f_after_g', 'g_after_f'].map(order => ({
      slug: 'function-composition',
      parameters: { ...models.defaults('function-composition'), order },
      viewState: { view: 'graph', camera: 0.65, baseline: null, inspector: null }
    }));
  }
  function resultLabel(id, parameters) {
    if (id !== 'function-composition') return '';
    return parameters.order === 'f_after_g'
      ? 'f(g(x))'
      : parameters.order === 'g_after_f'
        ? 'g(f(x))'
        : '';
  }
  function moduleName(slot) {
    if (slot.module.id === 'function-composition') {
      if (slot.parameters.order === 'f_after_g') return 'g first, then f';
      if (slot.parameters.order === 'g_after_f') return 'f first, then g';
    }
    return slot.module.title;
  }
  function comparisonIntro(slots) {
    if (slots.length !== 2 || slots.some(slot => slot.module.id !== 'function-composition'))
      return '';
    const [a, b] = slots.map(slot => slot.parameters);
    const keys = ['a', 'b', 'c', 'm', 'n'];
    if (
      keys.some(key => !Number.isFinite(a[key]) || a[key] !== b[key]) ||
      !resultLabel('function-composition', a) ||
      !resultLabel('function-composition', b) ||
      a.order === b.order
    )
      return '';
    const standard = keys.every((key, index) => a[key] === [1, 0, 0, 2, 1][index]);
    return standard
      ? 'Try f(x) = x² and g(x) = 2x + 1 in both orders.'
      : 'Compare the same two functions in opposite orders.';
  }
  return Object.freeze({ compositionPair, resultLabel, comparisonIntro, moduleName });
});
