/* Web builds keep each family synchronous, but open only the families in use.
   Registry membership checks need the small build-time list, not every model. */
globalThis.AtlasWebProvider = function webProvider(keys, slugs, install) {
  'use strict';
  const members = new Set(slugs);
  let instance;
  // Give the original classic script a private export target. Dependencies
  // still come from the page, including adapters installed later in the build.
  const read = () => (instance ??= install(Object.create(globalThis)));
  const api = {};
  for (const key of keys) {
    if (key === 'has') {
      api.has = slug => members.has(slug);
    } else if (key === 'forSlug' || key === 'linksFor' || key === 'quantityFor') {
      api[key] = (slug, ...args) => (members.has(slug) ? read()[key](slug, ...args) : null);
    } else {
      Object.defineProperty(api, key, { enumerable: true, get: () => read()[key] });
    }
  }
  return Object.freeze(api);
};
