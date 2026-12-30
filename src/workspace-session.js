/* One mounted playground, with independent mathematical and viewing state per
   module. The caller owns DOM mounting; this service owns switching and recovery. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasWorkspaceSession = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const own = (value, key) => Object.hasOwn(value, key);
  const unsafe = new Set(['__proto__', 'prototype', 'constructor']);
  const record = value => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === null || Object.getPrototypeOf(prototype) === null;
  };
  function copy(value, active = new Set()) {
    if (value === null || typeof value === 'string' || typeof value === 'boolean') return value;
    if (typeof value === 'number' && Number.isFinite(value)) return value;
    if (!value || typeof value !== 'object' || (!Array.isArray(value) && !record(value)))
      throw new TypeError('Module state must contain finite, plain data.');
    if (active.has(value)) throw new TypeError('Module state cannot contain cycles.');
    const array = Array.isArray(value),
      result = array ? [] : {};
    const keys = Reflect.ownKeys(value).filter(key => !(array && key === 'length'));
    if (array && keys.length !== value.length)
      throw new TypeError('Module state arrays cannot have holes or extra fields.');
    active.add(value);
    for (const key of keys) {
      if (typeof key !== 'string' || unsafe.has(key) || (array && !/^(0|[1-9]\d*)$/.test(key)))
        throw new TypeError('Unsafe module state field.');
      const descriptor = Object.getOwnPropertyDescriptor(value, key);
      if (!own(descriptor, 'value') || !descriptor.enumerable)
        throw new TypeError('Module state cannot contain accessors or hidden fields.');
      Object.defineProperty(result, key, {
        value: copy(descriptor.value, active),
        enumerable: true,
        writable: true,
        configurable: true
      });
    }
    active.delete(value);
    return result;
  }
  const errorText = error => (typeof error?.message === 'string' ? error.message : String(error));
  const failure = (message, parameters, extra = {}) => ({
    valid: false,
    // A live numeric field can temporarily be NaN while the user edits it.
    // Error payloads retain that field; saving/switching still requires finite data.
    ...(parameters ? { parameters: { ...parameters } } : {}),
    errors: [{ field: 'workspace', message }],
    ...extra
  });
  function create(options) {
    if (
      !record(options) ||
      !options.modules ||
      typeof options.modules.get !== 'function' ||
      typeof options.mount !== 'function' ||
      !Array.isArray(options.slots) ||
      options.slots.length !== 2
    )
      throw new TypeError(
        'A workspace session needs modules, two slots, and a synchronous mount function.'
      );
    const { modules, mount, onChange } = options;
    let disposed = false,
      changing = false,
      activeId = null,
      live = null,
      blocked = null,
      stranded = null;
    const slots = [];
    function moduleFor(id) {
      const module = modules.get(id);
      if (!module) throw new RangeError('Unknown workspace module: ' + id);
      return module;
    }
    function parametersFor(module, input) {
      const parameters = copy(input),
        defaults = copy(module.defaults());
      if (
        !record(parameters) ||
        Object.keys(parameters).length !== Object.keys(defaults).length ||
        Object.keys(defaults).some(key => !own(parameters, key))
      )
        throw new TypeError('Module parameters must contain exactly the declared keys.');
      const checked = module.validateParams(copy(parameters));
      if (!checked?.valid || !record(checked.parameters))
        throw new TypeError(checked?.errors?.[0]?.message || 'Module parameters are unsupported.');
      const normalized = copy(checked.parameters);
      if (
        Object.keys(normalized).length !== Object.keys(defaults).length ||
        Object.keys(defaults).some(key => !own(normalized, key))
      )
        throw new TypeError('Validated parameters must retain the declared keys.');
      if (
        Object.values(normalized).some(
          value => !['number', 'string', 'boolean'].includes(typeof value)
        )
      )
        throw new TypeError('Module parameters need finite numbers or declared scalar values.');
      return normalized;
    }
    function viewFor(module, input) {
      const state = copy(input);
      if (
        !record(state) ||
        Object.keys(state).length !== 4 ||
        !['view', 'camera', 'baseline', 'inspector'].every(key => own(state, key))
      )
        throw new TypeError('A complete module view state is required.');
      if (!module.views.some(view => view.id === state.view))
        throw new TypeError('This module view is unavailable.');
      if (!Number.isFinite(state.camera) || state.camera < 0.15 || state.camera > 1)
        throw new TypeError('Use a camera angle from 0.15 to 1.');
      if (state.baseline !== null) state.baseline = parametersFor(module, state.baseline);
      const inspection = module.validateInspectorState
        ? module.validateInspectorState(copy(state.inspector))
        : { valid: state.inspector === null, state: null };
      if (inspection !== true && inspection?.valid !== true)
        throw new TypeError(
          inspection?.errors?.[0]?.message || 'This module inspector state is unavailable.'
        );
      if (inspection !== true && own(inspection, 'state')) state.inspector = copy(inspection.state);
      return state;
    }
    function initialView(module) {
      return viewFor(module, {
        view: module.defaultView,
        camera: 0.65,
        baseline: null,
        inspector: null
      });
    }
    function setParameters(slot, parameters) {
      // Preserve the caller's parameter object: connections and the single host
      // must always observe the same target record, including after replacement.
      const next = copy(parameters);
      for (const key of Object.keys(slot.parameters)) delete slot.parameters[key];
      Object.assign(slot.parameters, next);
    }
    const find = id => slots.find(slot => slot.id === id);
    const notify = (id, reason) => onChange?.(id, reason);
    function saveLive(slot, pause = false) {
      if (!live || slot.id !== activeId) return;
      if (pause) live.pause();
      const parameters = parametersFor(slot.module, live.getParameters());
      const state = viewFor(slot.module, live.getViewState());
      setParameters(slot, parameters);
      slot.viewState = state;
      slot.experimentState = copy(live.getExperimentState?.() ?? null);
    }
    function snapshot(slot) {
      return {
        id: slot.id,
        module_id: slot.module.id,
        parameters: copy(slot.parameters),
        viewState: copy(slot.viewState),
        ...(slot.experimentState ? { experimentState: copy(slot.experimentState) } : {})
      };
    }
    function restoreRecord(slot, saved) {
      slot.module = moduleFor(saved.module_id);
      setParameters(slot, saved.parameters);
      slot.viewState = copy(saved.viewState);
      slot.experimentState = copy(saved.experimentState ?? null);
    }
    function mountSlot(slot) {
      // The caller must clean up a partially created host if mount itself throws.
      // Once a controller is returned, its lifecycle belongs to this session.
      const controller = mount({
        id: slot.id,
        module_id: slot.module.id,
        module: slot.module,
        parameters: slot.parameters
      });
      try {
        if (
          !controller ||
          typeof controller.then === 'function' ||
          ![
            'pause',
            'getParameters',
            'getViewState',
            'restoreViewState',
            'applyParameters',
            'destroy'
          ].every(key => typeof controller[key] === 'function')
        )
          throw new TypeError('Mount must return a complete synchronous playground controller.');
        const restored = controller.restoreViewState(copy(slot.viewState));
        if (!restored?.valid)
          throw new Error(
            restored?.errors?.[0]?.message || 'The module view could not be restored.'
          );
        // Challenge progress is transient presentation state, outside portable
        // workspace schemas. Stale challenge IDs must not block valid math.
        if (slot.experimentState && controller.restoreExperimentState) {
          const restoredExperiment = controller.restoreExperimentState(copy(slot.experimentState));
          if (!restoredExperiment?.valid) slot.experimentState = null;
        }
        return controller;
      } catch (error) {
        try {
          controller?.destroy?.();
        } catch (cleanupError) {
          const combined = new Error(
            errorText(error) + ' Cleanup failed: ' + errorText(cleanupError),
            { cause: error }
          );
          combined.cleanupFailed = true;
          combined.controller = controller;
          throw combined;
        }
        throw error;
      }
    }
    function transition(target, replacement = null) {
      if (disposed) return failure('This workspace session is closed.');
      if (blocked) return failure(blocked);
      if (changing) return failure('A module switch is already in progress.');
      if (!replacement && activeId === target.id && live) return { valid: true, activeId };
      changing = true;
      const previous = find(activeId);
      let beforeTarget,
        beforePrevious,
        removed = false,
        removing = false;
      try {
        if (previous) saveLive(previous, true);
        beforeTarget = snapshot(target);
        beforePrevious = previous ? snapshot(previous) : null;
        // Destroy before mounting. At no time are two playgrounds mounted.
        if (live) {
          removing = true;
          live.destroy();
          removing = false;
        }
        live = null;
        activeId = null;
        removed = true;
        if (replacement) restoreRecord(target, replacement);
        const expected = copy(target.parameters);
        live = mountSlot(target);
        activeId = target.id;
        const mounted = parametersFor(target.module, live.getParameters());
        if (Object.keys(expected).some(key => mounted[key] !== expected[key]))
          throw new Error('The mounted playground changed the selected module parameters.');
        saveLive(target);
      } catch (error) {
        if (removing) {
          blocked = 'The previous playground could not close. Reopen the workspace to recover.';
          changing = false;
          return failure(errorText(error), null, { rolledBack: false, recovery: beforePrevious });
        }
        if (!removed) {
          changing = false;
          return failure(errorText(error), null, { rolledBack: true, activeId });
        }
        if (error.cleanupFailed) {
          blocked = 'A failed playground could not close. Reopen the workspace to recover.';
          stranded = error.controller;
          live = null;
          activeId = null;
          changing = false;
          if (beforeTarget) restoreRecord(target, beforeTarget);
          if (previous && beforePrevious) restoreRecord(previous, beforePrevious);
          return failure(errorText(error), null, { rolledBack: false, recovery: beforePrevious });
        }
        // A completed mount may fail its final readback. Dispose it before any
        // rollback attempt, then restore the previous module records exactly.
        try {
          live?.destroy();
        } catch (cleanupError) {
          blocked = 'A failed playground could not close. Reopen the workspace to recover.';
          changing = false;
          return failure(errorText(error) + ' Cleanup failed: ' + errorText(cleanupError), null, {
            rolledBack: false,
            recovery: beforePrevious
          });
        }
        live = null;
        activeId = null;
        if (beforeTarget) restoreRecord(target, beforeTarget);
        if (previous && beforePrevious) restoreRecord(previous, beforePrevious);
        try {
          if (previous) {
            live = mountSlot(previous);
            activeId = previous.id;
            saveLive(previous);
          }
          changing = false;
          return failure(errorText(error), null, { rolledBack: true, activeId });
        } catch (rollbackError) {
          try {
            live?.destroy();
          } catch (_) {
            /* Explicit recovery is returned below. */
          }
          live = null;
          activeId = null;
          changing = false;
          return failure(
            errorText(error) + ' Previous module recovery failed: ' + errorText(rollbackError),
            null,
            { rolledBack: false, recovery: beforePrevious }
          );
        }
      }
      changing = false;
      notify(target.id, replacement ? 'replace' : 'activate');
      return { valid: true, activeId };
    }
    function proxyFor(slot) {
      const available = () => !disposed && !changing && !blocked;
      return Object.freeze({
        get slug() {
          return slot.module.id;
        },
        slot: slot.id,
        pause() {
          if (disposed) return;
          if (activeId === slot.id && live) {
            live.pause();
            slot.viewState = viewFor(slot.module, live.getViewState());
          }
        },
        getParameters() {
          if (disposed) throw new Error('This workspace session is closed.');
          if (activeId === slot.id && live) return { ...live.getParameters() };
          return copy(slot.parameters);
        },
        getViewState() {
          if (disposed) throw new Error('This workspace session is closed.');
          if (activeId === slot.id && live)
            slot.viewState = viewFor(slot.module, live.getViewState());
          return copy(slot.viewState);
        },
        getBaseline() {
          return this.getViewState().baseline;
        },
        getExperimentState() {
          if (disposed) throw new Error('This workspace session is closed.');
          if (activeId === slot.id && live)
            slot.experimentState = copy(live.getExperimentState?.() ?? null);
          return copy(slot.experimentState);
        },
        openExperiments() {
          return !disposed && activeId === slot.id ? live?.openExperiments?.() || false : false;
        },
        restoreViewState(input) {
          if (!available()) return failure('This workspace session is closed or switching.');
          let state;
          try {
            state = viewFor(slot.module, input);
          } catch (error) {
            return failure(errorText(error));
          }
          if (activeId === slot.id && live) {
            const restored = live.restoreViewState(copy(state));
            if (!restored?.valid) return restored;
            slot.viewState = viewFor(slot.module, live.getViewState());
          } else slot.viewState = state;
          notify(slot.id, 'view');
          return { valid: true, errors: [] };
        },
        applyParameters(input, settings) {
          if (!available())
            return failure('This workspace session is closed or switching.', slot.parameters);
          let parameters;
          try {
            const patch = copy(input);
            if (!record(patch) || Object.keys(patch).some(key => !own(slot.parameters, key)))
              throw new TypeError('Unknown module parameter.');
            parameters = parametersFor(slot.module, { ...slot.parameters, ...patch });
          } catch (error) {
            return failure(errorText(error), slot.parameters);
          }
          if (activeId === slot.id && live) {
            const result = live.applyParameters(copy(input), settings);
            if (!result?.valid) return result;
            saveLive(slot);
          } else setParameters(slot, parameters);
          // This is only a UI notification. The caller must not echo an incoming
          // connection into another workspace-links refresh.
          notify(slot.id, 'parameters');
          return { valid: true, parameters: copy(slot.parameters), errors: [] };
        },
        redraw() {
          if (!disposed && activeId === slot.id) live?.redraw?.();
        },
        refresh() {
          if (!disposed && activeId === slot.id) live?.refresh?.();
        },
        selectQuantities(keys) {
          return !disposed && activeId === slot.id ? live?.selectQuantities?.(keys) || 0 : 0;
        }
      });
    }
    for (let index = 0; index < options.slots.length; index++) {
      const input = options.slots[index];
      if (!record(input) || input.id !== 'work-' + index || typeof input.module_id !== 'string')
        throw new TypeError('Workspace slots must be work-0 and work-1 in order.');
      const module = moduleFor(input.module_id),
        parameters = input.parameters === undefined ? copy(module.defaults()) : input.parameters;
      if (!record(parameters))
        throw new TypeError('Module parameters must be a mutable plain record.');
      if (
        !Object.isExtensible(parameters) ||
        Reflect.ownKeys(parameters).some(key => {
          const descriptor = Object.getOwnPropertyDescriptor(parameters, key);
          return (
            !descriptor.configurable ||
            !descriptor.writable ||
            !descriptor.enumerable ||
            !own(descriptor, 'value')
          );
        })
      )
        throw new TypeError('Module parameters must be a mutable plain record.');
      const checked = parametersFor(module, parameters);
      const slot = {
        id: input.id,
        module,
        parameters,
        viewState: initialView(module),
        experimentState: copy(input.experimentState ?? null),
        controller: null
      };
      const state = own(input, 'viewState')
        ? input.viewState
        : ['view', 'camera', 'baseline', 'inspector'].some(key => own(input, key))
          ? Object.fromEntries(
              ['view', 'camera', 'baseline', 'inspector'].map(key => [key, input[key]])
            )
          : null;
      if (state !== null) slot.viewState = viewFor(module, state);
      setParameters(slot, checked);
      slot.controller = proxyFor(slot);
      slots.push(slot);
    }
    const publicSlots = slots.map(slot =>
      Object.freeze({
        id: slot.id,
        get module_id() {
          return slot.module.id;
        },
        get module() {
          return slot.module;
        },
        parameters: slot.parameters,
        controller: slot.controller
      })
    );
    // No automatic mount: the caller installs its shared DOM first and then
    // activates one slot. State for the other module stays ordinary data.
    return Object.freeze({
      activate(id) {
        const slot = find(id);
        return slot ? transition(slot) : failure('Unknown workspace slot.');
      },
      getSlots() {
        return publicSlots.slice();
      },
      controller(id) {
        return find(id)?.controller || null;
      },
      getActiveId() {
        return activeId;
      },
      getActiveController() {
        return live;
      },
      replaceModule(id, moduleId) {
        if (disposed || changing || blocked)
          return failure(blocked || 'This workspace session is closed or switching.');
        const slot = find(id);
        if (!slot) return failure('Unknown workspace slot.');
        if (slot.module.id === moduleId) return { valid: true, unchanged: true, activeId };
        let replacement;
        try {
          const module = moduleFor(moduleId);
          replacement = {
            id,
            module_id: moduleId,
            parameters: parametersFor(module, module.defaults()),
            viewState: initialView(module)
          };
        } catch (error) {
          return failure(errorText(error));
        }
        if (activeId === id) return transition(slot, replacement);
        restoreRecord(slot, replacement);
        notify(id, 'replace');
        return { valid: true, activeId };
      },
      destroy() {
        if (disposed) return;
        disposed = true;
        try {
          (live || stranded)?.destroy();
        } finally {
          live = null;
          stranded = null;
          activeId = null;
        }
      }
    });
  }
  return Object.freeze({ create });
});
