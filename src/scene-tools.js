/* Explicit trusted domain-tool installation; no downloaded code or shared sessions. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./duel-tools.js') : root.AtlasDuelTools);
  if (node) module.exports = api;
  root.AtlasSceneTools = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (DuelTools) {
  'use strict';
  const installed = Object.freeze({ 'sponge-duel': DuelTools });
  const provider = slug =>
    typeof slug === 'string' && Object.hasOwn(installed, slug) ? installed[slug] : null;
  const supported = slug => !!provider(slug)?.supported(slug);
  const validateState = (slug, state) =>
    supported(slug)
      ? provider(slug).validateState(slug, state)
      : state === null
        ? { valid: true, state: null, errors: [] }
        : {
            valid: false,
            state: null,
            errors: [
              {
                field: 'inspector',
                message: 'This module has no installed domain presentation tools.'
              }
            ]
          };
  function mount(host, options = {}) {
    if (!supported(options.slug)) {
      if (host) host.hidden = true;
      return null;
    }
    return provider(options.slug).mount(host, options);
  }
  return Object.freeze({ supported, validateState, mount });
});
