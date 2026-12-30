/* An explicit, temporary common input for matching graph modules. Only x is
   synchronized; the independent inputs return when the comparison is released.
   Saved workspaces capture the visible values and reopen independently. */
(function (root, factory) {
  'use strict';
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./workspace-links.js') : root.AtlasWorkspaceLinks);
  if (node) module.exports = api;
  root.AtlasWorkspaceSharedX = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Links) {
  'use strict';
  function inspect(slots) {
    const unavailable = reason => ({ available: false, reason });
    if (!Array.isArray(slots) || slots.length !== 2 || slots[0]?.id === slots[1]?.id)
      return unavailable('Choose two graph modules to share an input.');
    const [a, b] = slots;
    if (!a?.module?.id || a.module.id !== b?.module?.id || a.module.version !== b.module.version)
      return unavailable('Use the same idea in both modules to share x.');
    if (slots.some(slot => !slot.module.views?.some(view => view.id === 'graph')))
      return unavailable('Both modules need a graph view to share x.');
    const ports = slots.map(
      slot =>
        slot.module.ports?.filter(
          port => port.id === 'input:x' && port.key === 'x' && port.direction === 'input'
        ) || []
    );
    if (ports.some(list => list.length !== 1 || list[0].type !== 'scalar'))
      return unavailable('These modules do not declare a single scalar input x.');
    const agreement = Links.compatible(ports[0][0], ports[1][0]);
    if (!agreement.valid) return unavailable(agreement.reason);
    if (
      slots.some(
        slot =>
          typeof slot.module.validateParams !== 'function' ||
          typeof slot.module.evaluate !== 'function'
      )
    )
      return unavailable('Both modules must validate the shared input.');
    return {
      available: true,
      reason: 'Use the same x in both modules. Other settings stay independent.'
    };
  }
  function create(options) {
    if (typeof options?.getSlots !== 'function' || typeof options?.apply !== 'function')
      throw new TypeError('Shared x needs workspace slots and a synchronous parameter boundary.');
    let originals = null,
      sourceId = null,
      value = null,
      blocked = null,
      busy = false,
      disposed = false;
    const slots = () => options.getSlots();
    const same = (saved, slot) =>
      saved.id === slot?.id &&
      saved.module === slot.module &&
      saved.version === slot.module.version;
    function independentParameters(slot, x) {
      const checked = slot.module.validateParams({ ...slot.parameters, x });
      return checked?.valid && checked.parameters?.x === x ? { ...checked.parameters } : null;
    }
    function rememberIndependent(current) {
      for (const saved of originals || []) {
        const slot = current.find(item => same(saved, item));
        if (!slot) continue;
        try {
          const parameters = independentParameters(slot, saved.x);
          if (parameters) saved.parameters = parameters;
        } catch (_) {
          /* Keep the last validated independent setup for recovery. */
        }
      }
    }
    function recovery() {
      return (originals || []).map(saved => ({
        id: saved.id,
        module_id: saved.module.id,
        module_version: saved.version,
        parameters: { ...saved.parameters }
      }));
    }
    function getState() {
      const candidate = inspect(slots());
      return {
        ...candidate,
        enabled: originals !== null,
        phase: disposed ? 'closed' : originals ? (blocked ? 'blocked' : 'shared') : 'independent',
        reason:
          blocked ||
          (originals
            ? 'Shared x is on. Either module changes both inputs; turn it off to restore independent inputs.'
            : candidate.reason),
        sourceSlotId: sourceId,
        value
      };
    }
    const result = (valid, reason) => ({ ...getState(), valid, ...(reason ? { reason } : {}) });
    function apply(slot, x) {
      const applied = options.apply(slot.id, { x });
      if (applied && typeof applied.then === 'function')
        throw new TypeError('Shared x must update synchronously.');
      if (!applied?.valid)
        throw new Error(applied?.errors?.[0]?.message || 'This input could not be applied.');
      const current = slots().find(item => item.id === slot.id);
      if (!current || current.module !== slot.module || current.parameters.x !== x)
        throw new Error('The receiving input did not retain the requested x.');
    }
    function synchronize(id) {
      const current = slots(),
        source = current.find(slot => slot.id === id),
        target = current.find(slot => slot.id !== id);
      if (!source || !target) return result(false, 'Choose a module whose input should be shared.');
      const checked = Links.check({
        sourceModule: source.module,
        sourceParameters: source.parameters,
        sourcePortId: 'input:x',
        targetModule: target.module,
        targetParameters: target.parameters,
        targetPortId: 'input:x'
      });
      if (!checked.valid) {
        blocked = 'Shared x paused: ' + checked.reason + ' The other input is unchanged.';
        return result(false);
      }
      try {
        if (target.parameters.x !== checked.value) apply(target, checked.value);
        sourceId = id;
        value = checked.value;
        blocked = null;
        return result(true);
      } catch (error) {
        blocked = 'Shared x paused: ' + error.message;
        return result(false);
      }
    }
    function enable(id) {
      if (disposed || busy) return result(false, 'The common-input comparison is unavailable.');
      if (originals) return refresh(id);
      const current = slots(),
        candidate = inspect(current);
      if (!candidate.available) return result(false, candidate.reason);
      if (current.some(slot => !Number.isFinite(slot.parameters?.x)))
        return result(false, 'Enter finite inputs before sharing x.');
      busy = true;
      try {
        const saved = current.map(slot => ({
          id: slot.id,
          module: slot.module,
          version: slot.module.version,
          x: slot.parameters.x,
          parameters: independentParameters(slot, slot.parameters.x)
        }));
        if (saved.some(snapshot => !snapshot.parameters))
          return result(false, 'Enter valid independent settings before sharing x.');
        const synced = synchronize(id || current[0].id);
        if (!synced.valid) {
          blocked = null;
          return synced;
        }
        originals = saved;
        return result(true);
      } catch (error) {
        return result(false, 'The independent settings could not be checked: ' + error.message);
      } finally {
        busy = false;
      }
    }
    function disable() {
      if (disposed || busy) return result(false, 'The common-input comparison is unavailable.');
      if (!originals) return result(true);
      busy = true;
      const current = slots(),
        plan = [];
      try {
        rememberIndependent(current);
        // A replacement module must never receive a previous module's input.
        for (const saved of originals) {
          const slot = current.find(item => same(saved, item));
          if (!slot || slot.parameters.x === saved.x) continue;
          const checked = slot.module.validateParams({ ...slot.parameters, x: saved.x });
          if (!checked?.valid || checked.parameters?.x !== saved.x)
            throw new Error('An independent input no longer fits the current settings.');
          plan.push({ slot, x: saved.x, before: slot.parameters.x });
        }
        const applied = [];
        try {
          for (const step of plan) {
            apply(step.slot, step.x);
            applied.push(step);
          }
        } catch (error) {
          for (const step of applied.reverse()) apply(step.slot, step.before);
          throw error;
        }
        originals = null;
        sourceId = null;
        value = null;
        blocked = null;
        return result(true);
      } catch (error) {
        blocked = 'Independent inputs could not be restored: ' + error.message;
        return { ...result(false), recovery: recovery() };
      } finally {
        busy = false;
      }
    }
    function refresh(id) {
      if (disposed || busy) return result(false, 'The common-input comparison is unavailable.');
      if (!originals) return result(true);
      const current = slots();
      if (
        !inspect(current).available ||
        originals.some(saved => !current.some(slot => same(saved, slot)))
      )
        return disable();
      busy = true;
      try {
        rememberIndependent(current);
        return synchronize(id || sourceId || current[0].id);
      } finally {
        busy = false;
      }
    }
    return Object.freeze({
      inspect: () => inspect(slots()),
      enable,
      disable,
      refresh,
      getState,
      destroy() {
        if (disposed) return result(true);
        const restored = disable();
        if (restored.valid) disposed = true;
        return { ...restored, phase: disposed ? 'closed' : restored.phase };
      }
    });
  }
  return Object.freeze({ inspect, create });
});
