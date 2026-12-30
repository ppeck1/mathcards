/* Expensive optional resources initialize only when a reader uses them. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasRuntimeResources = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function deferred(factory) {
    if (typeof factory !== 'function') throw new TypeError('A resource needs a factory.');
    let instance = null;
    return new Proxy(
      {},
      {
        get(_target, key) {
          if (key === 'isInitialized') return () => instance !== null;
          if (key === 'peek') return () => instance;
          const resource = instance || (instance = factory());
          const value = resource[key];
          return typeof value === 'function' ? value.bind(resource) : value;
        }
      }
    );
  }
  function reference(factory) {
    const resource = deferred(factory),
      facade = {};
    for (const key of ['entries', 'categories'])
      Object.defineProperty(facade, key, { enumerable: true, get: () => resource[key] });
    for (const key of [
      'get',
      'search',
      'isNotation',
      'forCard',
      'symbolCatalog',
      'markup',
      'mount'
    ])
      facade[key] = (...args) => resource[key](...args);
    facade.isInitialized = resource.isInitialized;
    return Object.freeze(facade);
  }
  function mountOnIntent(host, factory) {
    let controller = null,
      disposed = false;
    const events = ['focusin', 'pointerdown', 'click', 'toggle'];
    function activate() {
      if (disposed) return null;
      if (!controller) {
        controller = factory();
        for (const name of events) host.removeEventListener(name, activate, true);
      }
      return controller;
    }
    for (const name of events) host.addEventListener(name, activate, true);
    return Object.freeze({
      activate,
      isInitialized: () => controller !== null,
      destroy() {
        if (disposed) return;
        disposed = true;
        for (const name of events) host.removeEventListener(name, activate, true);
        controller?.destroy();
      }
    });
  }
  return Object.freeze({ deferred, reference, mountOnIntent });
});
