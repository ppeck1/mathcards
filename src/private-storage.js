/* Cooperative browser writers share a Web Lock. Legacy/synchronous callers
   retain stale-byte detection in their stores; it is not an atomic fallback. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasPrivateStorage = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function create(options) {
    let locks = options.lockManager,
      target = options.eventTarget,
      disposed = false;
    if (!Object.hasOwn(options, 'lockManager')) {
      try {
        locks = globalThis.window === globalThis ? globalThis.navigator?.locks : null;
      } catch (_) {
        locks = null;
      }
    }
    if (!Object.hasOwn(options, 'eventTarget'))
      target = typeof globalThis.addEventListener === 'function' ? globalThis : null;
    const listeners = new Set();
    let usable = !!(locks && typeof locks.request === 'function');
    const emit = () => {
      if (!disposed)
        for (const listener of [...listeners]) {
          try {
            listener();
          } catch (_) {
            /* A view observer cannot undo a completed private write. */
          }
        }
    };
    const changed = event => {
      if (
        disposed ||
        (event.key !== options.key && event.key !== null) ||
        (event.storageArea && options.storage && event.storageArea !== options.storage)
      )
        return;
      if (options.onExternal?.() !== false) emit();
    };
    target?.addEventListener?.('storage', changed);
    const closed = () => ({ ok: false, error: 'This private store has been closed.' });
    return Object.freeze({
      get mode() {
        return usable ? 'web-locks' : 'stale-check';
      },
      run(action, settings = {}) {
        if (disposed) return closed();
        const cancelled = () => ({
          ok: false,
          error: 'The pending save was cancelled. Stored records were left unchanged.'
        });
        let started = false;
        const failed = error => {
          if (settings.signal?.aborted) return cancelled();
          if (
            !started &&
            (error?.name === 'SecurityError' || error?.name === 'NotSupportedError')
          ) {
            usable = false;
            return disposed ? closed() : action();
          }
          return {
            ok: false,
            error:
              'The save could not obtain its browser write lock. Your current work has not been replaced. Try again or export a backup.'
          };
        };
        if (settings.signal?.aborted) return cancelled();
        if (!usable) return action();
        try {
          return Promise.resolve(
            locks.request(
              'math-atlas:' + options.key,
              { mode: 'exclusive', ...(settings.signal ? { signal: settings.signal } : {}) },
              () => {
                started = true;
                return disposed ? closed() : settings.signal?.aborted ? cancelled() : action();
              }
            )
          ).catch(failed);
        } catch (error) {
          return failed(error);
        }
      },
      emit,
      subscribe(listener) {
        if (typeof listener !== 'function')
          throw new TypeError('Provide a private-store listener.');
        if (!disposed) listeners.add(listener);
        return () => listeners.delete(listener);
      },
      destroy() {
        if (disposed) return;
        disposed = true;
        target?.removeEventListener?.('storage', changed);
        listeners.clear();
      }
    });
  }
  return Object.freeze({ create });
});
