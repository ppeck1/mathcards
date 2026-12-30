/* Resolve page actions against the experience the learner is using. Story and
   playground readers retain independent state; selecting one never copies it. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasLessonExperiment = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function create({ initial = 'story' } = {}) {
    const readers = new Map();
    let active = initial;
    return Object.freeze({
      register(id, { label, read, available = () => true }) {
        if (typeof read !== 'function' || typeof available !== 'function')
          throw new TypeError('An experiment needs a state reader and availability check.');
        readers.set(id, { label, read, available });
      },
      select(id) {
        if (!readers.has(id)) return false;
        active = id;
        return true;
      },
      read() {
        const entry = readers.get(active);
        const id = entry?.available()
          ? active
          : [...readers.keys()].find(key => readers.get(key).available());
        if (id === undefined) throw new Error('Open an experiment before saving or comparing.');
        const reader = readers.get(id);
        // Do not substitute defaults for an invalid editor value. The existing
        // model validator must reject it instead of silently saving another state.
        return { kind: id, label: reader.label, parameters: { ...reader.read() } };
      }
    });
  }
  return Object.freeze({ create });
});
