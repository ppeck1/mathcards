/* Domain actions use pure duel parameters. The playground owns clocks and storage. */
(function (root, factory) {
  const node = typeof module === 'object' && module.exports;
  const api = factory(node ? require('./sponge-duel.js') : root.AtlasSpongeDuel);
  if (node) module.exports = api;
  root.AtlasDuelTools = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Duel) {
  'use strict';
  const slug = 'sponge-duel';
  const supported = id => id === slug;
  const defaults = () => ({ kind: 'duel-tools', version: 1, showOdds: true, showLog: true });
  const invalid = message => ({
    valid: false,
    state: null,
    errors: [{ field: 'inspector', message }]
  });
  function validateState(id, state) {
    if (state === null) return { valid: true, state: null, errors: [] };
    if (!supported(id)) return invalid('This module has no duel presentation settings.');
    if (!state || typeof state !== 'object' || Array.isArray(state))
      return invalid('Duel presentation settings must be an ordinary record.');
    const prototype = Object.getPrototypeOf(state);
    if (prototype !== null && Object.getPrototypeOf(prototype) !== null)
      return invalid('Duel presentation settings must be a plain record.');
    const expected = ['kind', 'version', 'showOdds', 'showLog'],
      keys = Reflect.ownKeys(state);
    if (keys.length !== expected.length || keys.some(key => !expected.includes(key)))
      return invalid('Use exactly the declared duel presentation fields.');
    const values = {};
    for (const key of keys) {
      const property = Object.getOwnPropertyDescriptor(state, key);
      if (!Object.hasOwn(property, 'value') || !property.enumerable)
        return invalid('Duel presentation settings must contain ordinary data fields.');
      values[key] = property.value;
    }
    if (
      values.kind !== 'duel-tools' ||
      values.version !== 1 ||
      typeof values.showOdds !== 'boolean' ||
      typeof values.showLog !== 'boolean'
    )
      return invalid('Use duel presentation version one and explicit visibility choices.');
    return {
      valid: true,
      state: { kind: 'duel-tools', version: 1, showOdds: values.showOdds, showLog: values.showLog },
      errors: []
    };
  }
  function mount(host, options = {}) {
    if (!host || !supported(options.slug)) {
      if (host) host.hidden = true;
      return null;
    }
    const model = options.duelModel || Duel,
      Readable = options.readable || globalThis.AtlasReadableValues;
    if (
      !model ||
      !['evaluate', 'validateParams', 'action'].every(key => typeof model[key] === 'function')
    )
      throw new TypeError('Duel tools require the installed pure duel model.');
    if (
      !Readable ||
      !['writeText', 'format', 'createPacer'].every(key => typeof Readable[key] === 'function')
    )
      throw new TypeError('Duel tools require shared readable values.');
    const doc = host.ownerDocument || globalThis.document;
    if (!doc || typeof doc.createElement !== 'function')
      throw new TypeError('Duel tools require their supplied host document.');
    const cleanup = [],
      pacer = Readable.createPacer(),
      rows = [];
    let disposed = false,
      restoring = false,
      latest = null,
      result = null,
      presentation = defaults();
    const element = (tag, classes, text) => {
      const node = doc.createElement(tag);
      if (classes) node.className = classes;
      if (text !== undefined) node.textContent = text;
      return node;
    };
    const listen = (node, event, handler) => {
      node.addEventListener(event, handler);
      cleanup.push(() => node.removeEventListener(event, handler));
    };
    host.replaceChildren();
    host.hidden = false;
    host.classList.add('duel-tools');
    host.setAttribute('data-scene-tools', slug);
    const heading = element('h3', 'duel-heading', 'Choose a move in the sponge duel');
    const role = element('p', 'duel-role', 'Play both sides; Best move asks the model.');
    const instruction = element(
      'p',
      'duel-instructions',
      'Step closer or throw the current player’s one sponge. At contact, throwing is mandatory. A recorded throw locks the round; replay repeats the same recorded outcome.'
    );
    const status = element('p', 'duel-status', 'Waiting for valid duel settings.');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    const actions = element('div', 'duel-actions');
    actions.setAttribute('role', 'group');
    actions.setAttribute('aria-label', 'Duel actions');
    const actionButtons = {};
    function button(label, key, handler) {
      const node = element('button', 'button secondary duel-action', label);
      node.type = 'button';
      node.setAttribute('data-duel-action', key);
      listen(node, 'click', () => {
        if (disposed || restoring || node.disabled) return;
        handler();
      });
      return node;
    }
    function commit(action) {
      if (!latest) return;
      try {
        const next = model.action({ ...latest }, action),
          checked = model.validateParams(slug, next);
        if (!checked?.valid)
          throw new RangeError(checked?.errors?.[0]?.message || 'That move is unavailable.');
        if (typeof options.onParameters !== 'function')
          throw new RangeError('This duel is available for review only.');
        const accepted = options.onParameters({ ...checked.parameters });
        if (accepted?.valid === false)
          throw new RangeError(
            accepted.errors?.[0]?.message || 'The playground did not accept this move.'
          );
        update(checked.parameters, { settled: true, force: true });
      } catch (error) {
        Readable.writeText(
          status,
          error instanceof Error ? error.message : 'That move is unavailable.'
        );
      }
    }
    for (const [key, label] of [
      ['step', 'Step closer'],
      ['throw', 'Throw sponge'],
      ['best', 'Use best move'],
      ['restart', 'Restart round'],
      ['new-trial', 'New trial']
    ]) {
      actionButtons[key] = button(label, key, () => commit(key));
      actions.append(actionButtons[key]);
    }
    const replay = button('Replay record', 'replay', () => {
      if (!latest || !result || latest.shot === 'none' || !Number.isInteger(result.recordedEnd))
        return;
      options.onReplay?.({ key: 'cursor', from: 0, to: result.recordedEnd, mode: 'once' });
    });
    actions.append(replay);
    const toggles = element('div', 'duel-actions duel-view-actions');
    toggles.setAttribute('role', 'group');
    toggles.setAttribute('aria-label', 'Duel explanations');
    const oddsToggle = button('Show odds in arena', 'show-odds', () => {
      presentation.showOdds = !presentation.showOdds;
      syncPresentation();
      options.onViewChange?.();
    });
    const logToggle = button('Turn log', 'show-log', () => {
      presentation.showLog = !presentation.showLog;
      syncPresentation();
      options.onViewChange?.();
    });
    toggles.append(oddsToggle, logToggle);
    const why = element('section', 'duel-recommendation');
    const whyTitle = element('h4', '', 'Why this move?'),
      recommendation = element(
        'p',
        'duel-why',
        'Choose valid settings to read the model’s recommendation.'
      );
    recommendation.setAttribute('data-duel-why', '');
    const expectedNote = element(
      'p',
      'duel-note',
      'The odds toggle changes the arena overlay; Graph remains analytical. Expected winning chances and one realized outcome answer different questions.'
    );
    why.append(whyTitle, recommendation, expectedNote);
    const outcome = element('p', 'duel-outcome', 'No throw has been resolved.');
    outcome.setAttribute('data-duel-outcome', '');
    const logSection = element('section', 'duel-log');
    const logHeading = element('h4', '', 'Recorded turns'),
      logList = element('ol', 'duel-log-rows');
    logList.setAttribute('role', 'log');
    logList.setAttribute('aria-live', 'polite');
    logList.setAttribute('aria-relevant', 'additions text');
    logList.setAttribute('aria-atomic', 'false');
    const logNote = element(
      'p',
      'duel-note',
      'The log is derived from the saved settings, committed throw and trial ID. Seeking backward hides later turns; replay never draws again.'
    );
    logSection.append(logHeading, logList, logNote);
    host.append(heading, role, instruction, status, actions, toggles, why, outcome, logSection);
    function syncPresentation() {
      logSection.hidden = !presentation.showLog;
      oddsToggle.setAttribute('aria-pressed', String(presentation.showOdds));
      logToggle.setAttribute('aria-pressed', String(presentation.showLog));
    }
    function showLog(log) {
      const entries = Array.isArray(log) ? log : [];
      while (rows.length > entries.length) {
        const row = rows.pop();
        row.remove();
      }
      for (let i = 0; i < entries.length; i++) {
        if (!rows[i]) {
          rows[i] = element('li', 'duel-log-entry');
          rows[i].setAttribute('data-duel-log-index', String(i));
          logList.append(rows[i]);
        }
        const row = entries[i];
        const label =
          typeof row.text === 'string'
            ? row.text
            : 'Turn ' +
              row.turn +
              ': player ' +
              String(row.player).toUpperCase() +
              ' · ' +
              row.action +
              ' · gap ' +
              row.gap;
        Readable.writeText(rows[i], label);
      }
    }
    function paint(settings = {}) {
      const writable = !!latest && typeof options.onParameters === 'function',
        locked = !latest || latest.shot !== 'none',
        focused = [...Object.values(actionButtons), replay].find(
          button => doc.activeElement === button
        );
      actionButtons.step.disabled = !writable || locked || result?.canStep !== true;
      actionButtons.throw.disabled = !writable || locked || result?.canThrow !== true;
      actionButtons.best.disabled = !writable || locked || !(result?.canStep || result?.canThrow);
      actionButtons.restart.disabled = !writable;
      actionButtons['new-trial'].disabled = !writable;
      replay.disabled =
        !latest ||
        latest.shot === 'none' ||
        !Number.isInteger(result?.recordedEnd) ||
        typeof options.onReplay !== 'function';
      // An explicit move can make its own button unavailable. Keep keyboard
      // focus on the next available action rather than on a disabled control.
      if (focused?.disabled)
        [actionButtons.throw, replay, actionButtons.restart, oddsToggle]
          .find(button => !button.disabled && !button.hidden)
          ?.focus?.({ preventScroll: true });
      if (!result?.valid) {
        Readable.writeText(status, 'Choose valid duel settings to make a move.');
        Readable.writeText(outcome, 'The outcome is unavailable.');
        Readable.writeText(
          recommendation,
          'Choose valid settings to read the model’s recommendation.'
        );
        showLog([]);
        return;
      }
      if (pacer.take(settings)) {
        const player = String(result.turn).toUpperCase();
        Readable.writeText(
          status,
          result.terminal
            ? 'Round complete. Restart or replay the record.'
            : locked
              ? 'A throw is recorded. Replay it or restart before making another move.'
              : 'Player ' +
                player +
                ' chooses at gap ' +
                Readable.format(result.gap, { settled: true }) +
                '.' +
                (result.gap === 0 ? ' Throw at contact.' : '')
        );
        Readable.writeText(
          outcome,
          result.terminal
            ? result.outcomeText
            : latest.shot === 'none'
              ? 'No throw has been resolved.'
              : 'Recorded throw; advance the replay to reveal its unchanged result.'
        );
        Readable.writeText(
          recommendation,
          locked
            ? 'The recorded choice is fixed. Restart to compare another decision.'
            : result.gap === 0
              ? 'At contact the rules require a throw.'
              : result.bothOptimal
                ? 'Throwing and stepping have equal best-play value here; either move is optimal.'
                : 'The model recommends ' +
                  (result.bestAction === 'throw' ? 'throwing now' : 'stepping closer') +
                  '. It compares throwing now with continuing against optimal play.'
        );
      }
      showLog(result.roundLog);
    }
    function update(parameters = {}, settings = {}) {
      if (disposed) return;
      const checked = model.validateParams(slug, parameters);
      latest = checked?.valid ? { ...checked.parameters } : null;
      result = latest ? model.evaluate(slug, { ...latest }) : null;
      paint(settings);
    }
    function getState() {
      return {
        kind: 'duel-tools',
        version: 1,
        showOdds: presentation.showOdds,
        showLog: presentation.showLog
      };
    }
    function restoreState(state) {
      if (disposed) return invalid('These duel tools have been removed.');
      const checked = validateState(slug, state);
      if (!checked.valid) return checked;
      restoring = true;
      try {
        presentation = checked.state ? { ...checked.state } : defaults();
        syncPresentation();
        paint({ settled: true, force: true });
      } finally {
        restoring = false;
      }
      return checked;
    }
    syncPresentation();
    paint({ settled: true, force: true });
    return Object.freeze({
      update,
      getState,
      restoreState,
      viewOptions: () => ({
        duel: { showOdds: presentation.showOdds, showLog: presentation.showLog }
      }),
      settle() {
        if (!disposed) paint({ settled: true, force: true });
      },
      destroy() {
        if (disposed) return;
        disposed = true;
        cleanup.forEach(remove => remove());
        latest = null;
        result = null;
        rows.length = 0;
        host.replaceChildren();
        host.hidden = true;
      }
    });
  }
  return Object.freeze({ supported, validateState, mount });
});
