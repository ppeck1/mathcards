/* In-memory handoffs only. The saved-workspace schema never receives editor drafts. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasWorkspaceContinuity = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function storyView(module, story, state) {
    const requested = story?.presentation?.stage === 'spatial' ? 'spatial' : story?.view;
    const view = module.views.some(item => item.id === requested) ? requested : module.defaultView;
    const inspection = module.validateInspectorState?.(state?.inspector ?? null);
    return {
      view,
      camera: Number.isFinite(state?.camera) ? Math.max(0.15, Math.min(1, state.camera)) : 0.65,
      baseline: null,
      inspector: inspection?.valid ? inspection.state : null
    };
  }

  function fromLesson(module, current, controller, story) {
    const slug = module.id,
      state = controller.getViewState();
    const viewState = current.kind === 'story' ? storyView(module, story, state) : state;
    const parameters = { ...current.parameters };
    const experimentState = current.kind === 'lab' && controller.getExperimentState?.();
    const a = { slug, parameters, viewState, ...(experimentState ? { experimentState } : {}) };
    const b = { slug, parameters: { ...parameters }, viewState: { ...viewState, baseline: null } };
    if (slug === 'function-composition')
      b.parameters.order = parameters.order === 'f_after_g' ? 'g_after_f' : 'f_after_g';
    return { slots: [a, b], activeSlot: 'work-0', overlay: true, selectedId: null };
  }

  // On exit capture independent inputs, then replay a temporary shared x only
  // after both slots exist. Turning it off still brings back both original x's.
  function restoreSharing(snapshot, sharedX, session, linker) {
    if (snapshot.connection) {
      const link = linker.restoreConnection(snapshot.connection);
      if (!link.restored) return link.error?.reason || 'Reconnect the two quantities to continue.';
    } else if (snapshot.shared) {
      const { sourceSlotId, value } = snapshot.shared;
      const enabled = sharedX.enable(sourceSlotId);
      if (!enabled.valid) return enabled.reason;
      if (enabled.value === value) return;
      const applied = session.controller(sourceSlotId).applyParameters({ x: value });
      if (!applied.valid || !sharedX.refresh(sourceSlotId).valid) {
        const released = sharedX.disable();
        return released.valid
          ? 'Shared x could not resume. Both independent inputs are back.'
          : released.reason;
      }
    }
  }

  function create() {
    let parked = null;
    const previous = [];
    function archive() {
      if (parked) previous.unshift(parked);
      parked = null;
    }
    return Object.freeze({
      // A saved workspace may need several mounts to roll back a failed restore.
      // Keep the original until the replacement is known to have succeeded.
      park(snapshot) {
        if (!parked) parked = structuredClone(snapshot);
      },
      take() {
        const snapshot = parked;
        parked = null;
        return snapshot;
      },
      start(snapshot) {
        archive();
        parked = structuredClone(snapshot);
      },
      archive,
      list: () => structuredClone(previous),
      resume(index) {
        if (!Number.isInteger(index) || !previous[index]) return false;
        const [chosen] = previous.splice(index, 1);
        archive();
        parked = chosen;
        return true;
      }
    });
  }
  return Object.freeze({ create, fromLesson, restoreSharing });
});
