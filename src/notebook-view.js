/* Notebook presentation and focus lifecycle. Saved records and replay checks
   remain owned by notebook.js and the application host. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasNotebookView = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const MAX_BYTES = 8 * 1024 * 1024;
  const escape = value =>
    String(value ?? '').replace(
      /[&<>"']/g,
      character =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        })[character]
    );
  const emptyMarkup =
    '<div class="empty"><div class="symbol" aria-hidden="true">∴</div><h2>A place for what you notice.</h2><p>Open a card, vary a condition, then choose “Keep experiment”.<br>Your first observation can be a question.</p><a class="button secondary" href="#explore">Explore an idea →</a></div>';

  function noteMarkup(note, { cards, notebook }) {
    const snapshot = note.snapshot,
      card = cards.find(item => item.id === snapshot?.card_id);
    const title = card?.title || 'Saved experiment',
      compatibility = notebook.compatibility(note);
    const heading = 'notebook-note-' + encodeURIComponent(note.id),
      reason = heading + '-compatibility';
    const observation =
      note.text || note.observation || 'Experiment saved without a written observation.';
    const context = title + (observation ? ' · ' + observation.slice(0, 80) : '');
    return (
      '<article class="note" data-notebook-note="' +
      escape(note.id) +
      '" aria-labelledby="' +
      escape(heading) +
      '">' +
      '<span class="badge">' +
      escape(note.status.replace(/_/g, ' ').toUpperCase()) +
      '</span>' +
      '<h2 id="' +
      escape(heading) +
      '" tabindex="-1" data-notebook-note-heading>' +
      escape(title) +
      '</h2>' +
      '<p class="note-text">' +
      escape(observation) +
      '</p>' +
      '<p class="note-meta">' +
      escape(note.created_at || note.created) +
      ' · ' +
      escape(snapshot?.content_revision) +
      ' · model ' +
      escape(snapshot?.model_version) +
      '</p>' +
      (!compatibility.replayable
        ? '<p class="note-compatibility" id="' +
          escape(reason) +
          '">' +
          escape(compatibility.reason) +
          '</p>'
        : '') +
      (note.connection
        ? '<details><summary class="fine">Possible connection</summary><p class="note-text">' +
          [
            note.connection.role_mapping,
            note.connection.preserved_features,
            note.connection.counterexample_attempt,
            note.connection.unresolved_conditions
          ]
            .map(escape)
            .join('<br>') +
          '</p></details>'
        : '') +
      '<details><summary class="fine">Preserved experiment state</summary><pre class="formal-tex">' +
      escape(JSON.stringify(snapshot, null, 2)) +
      '</pre></details>' +
      '<div class="actions" style="margin-top:15px"><button class="button secondary small" data-reopen="' +
      escape(note.id) +
      '"' +
      (compatibility.replayable
        ? ' aria-label="' + escape('Reopen experiment: ' + context) + '">Reopen experiment'
        : ' disabled aria-describedby="' + escape(reason) + '">Saved revision unavailable') +
      '</button><button class="button danger small" data-delete="' +
      escape(note.id) +
      '" aria-label="' +
      escape('Delete entry: ' + context) +
      '">Delete entry</button></div></article>'
    );
  }

  function markup() {
    return (
      '<section data-notebook-view aria-labelledby="notebook-title"><div class="page-head"><div><p class="eyebrow">Your observations, in your own words</p><h1 id="notebook-title" tabindex="-1">The field notebook.</h1><p>Keep experiments and possible connections with the conditions that produced them. Personal notes remain separate from the mathematical cards.</p></div></div>' +
      '<p class="notebook-warning error" data-notebook-warning hidden></p>' +
      '<div class="notes-toolbar" role="group" aria-label="Notebook backups"><button class="button" id="backup">Export JSON backup</button><button class="button secondary" id="restore">Import backup</button><button class="button secondary" id="markdown">Export Markdown</button><button class="button secondary" id="recover-notebook" hidden>Download original stored data</button><button class="button secondary" id="undo-notebook-delete" hidden>Undo deletion</button>' +
      '<label class="sr-only" for="import-file">Choose a notebook JSON backup</label><input class="sr-only" type="file" tabindex="-1" id="import-file" accept=".json,application/json"></div>' +
      '<p class="fine">Browser storage can be cleared. Export a backup after important work. Import merges by stable entry ID; it never changes the curated corpus.</p>' +
      '<p class="fine notebook-feedback" id="notebook-status" role="status" aria-live="polite" aria-atomic="true"></p><p class="notebook-feedback" id="notebook-error" role="alert" aria-atomic="true"></p>' +
      '<div data-notebook-notes></div></section>'
    );
  }

  function mount(host, options) {
    const { notebook, cards, download } = options;
    if (!notebook || !Array.isArray(cards) || typeof download !== 'function')
      throw new TypeError('Notebook presentation needs records, cards and a download callback.');
    host.innerHTML = markup();
    const element = host.querySelector('[data-notebook-view]'),
      find = selector => element.querySelector(selector);
    const doc = element.ownerDocument,
      list = find('[data-notebook-notes]'),
      picker = find('#import-file'),
      importButton = find('#restore'),
      undo = find('#undo-notebook-delete');
    const rendered = new Map();
    let disposed = false,
      undoBackup = null,
      deletedId = null,
      generation = 0,
      importFocusPending = false,
      showingEmpty = false;
    const focus = target => {
      if (!disposed && target && !target.hidden && !target.disabled)
        target.focus({ preventScroll: false });
    };
    const noteHeading = id => rendered.get(id)?.node.querySelector('[data-notebook-note-heading]');
    const firstHeading = () =>
      rendered.values().next().value?.node.querySelector('[data-notebook-note-heading]') ||
      find('#notebook-title');
    function report(text, error = false) {
      if (disposed) return;
      find('#notebook-status').textContent = error ? '' : text;
      find('#notebook-error').textContent = error ? text : '';
      find('#notebook-error').className = 'notebook-feedback' + (error ? ' error' : '');
      options.onMessage?.(text);
    }
    function refresh() {
      if (disposed) return;
      const notes = notebook.list(),
        ids = new Set(notes.map(note => note.id)),
        status = notebook.status();
      // Unchanged notes keep their actual nodes, disclosure state and focus.
      // The notebook admits immutable IDs; importing a conflicting note fails
      // in notebook.js before presentation changes.
      for (const [id, entry] of rendered)
        if (!ids.has(id)) {
          entry.node.remove();
          rendered.delete(id);
        }
      if (!notes.length) {
        if (!showingEmpty) list.innerHTML = emptyMarkup;
        showingEmpty = true;
        rendered.clear();
      } else {
        if (showingEmpty) list.replaceChildren();
        showingEmpty = false;
        for (const note of notes) {
          const html = noteMarkup(note, { cards, notebook }),
            previous = rendered.get(note.id);
          if (previous?.html === html) continue;
          const wrapper = doc.createElement('div');
          wrapper.innerHTML = html;
          const node = wrapper.firstElementChild;
          if (previous) previous.node.replaceWith(node);
          else list.append(node);
          rendered.set(note.id, { html, node });
        }
      }
      const warning = find('[data-notebook-warning]');
      warning.hidden = !status.warning;
      warning.textContent = status.warning || '';
      find('#recover-notebook').hidden = !status.recoveryAvailable;
      undo.hidden = !undoBackup;
    }
    function clearUndo() {
      undoBackup = null;
      deletedId = null;
      undo.hidden = true;
    }
    function removeNote(button) {
      const ownsFocus = doc.activeElement === button;
      try {
        const backup = notebook.exportBackup(),
          result = notebook.remove(button.dataset.delete);
        if (!result.ok) {
          report(result.error || 'The entry could not be deleted.', true);
          return;
        }
        undoBackup = backup;
        deletedId = button.dataset.delete;
        refresh();
        options.onChange?.();
        report(
          result.warning ||
            'Entry removed. Undo deletion is available until another import or you leave the notebook.'
        );
        if (ownsFocus) focus(undo);
      } catch (error) {
        report(error.message || 'The entry could not be deleted.', true);
      }
    }
    function undoDeletion() {
      if (disposed || !undoBackup) return;
      const ownsFocus = doc.activeElement === undo;
      try {
        // Merge restores the deleted immutable record without replacing notes
        // added since the deletion. The storage layer rejects ID conflicts.
        const result = notebook.importBackup(undoBackup);
        if (!result.ok) {
          report(result.error || 'Deletion could not be undone.', true);
          return;
        }
        const id = deletedId;
        clearUndo();
        refresh();
        options.onChange?.();
        report(result.warning || 'Deletion undone.');
        if (ownsFocus) focus(noteHeading(id) || firstHeading());
      } catch (error) {
        report(error.message || 'Deletion could not be undone.', true);
      }
    }
    function returnImportFocus(wanted, target) {
      const active = doc.activeElement;
      if (
        wanted &&
        !disposed &&
        (active === importButton || active === picker || active === doc.body)
      )
        focus(target);
    }
    const openImport = () => {
      if (disposed) return;
      generation++;
      importFocusPending = doc.activeElement === importButton;
      try {
        picker.click();
      } catch (error) {
        report(error.message || 'The file picker could not open.', true);
        importFocusPending = false;
      }
    };
    const cancelImport = () => {
      if (disposed) return;
      generation++;
      const wanted = importFocusPending || doc.activeElement === picker;
      importFocusPending = false;
      picker.value = '';
      returnImportFocus(wanted, importButton);
    };
    async function importSelected() {
      if (disposed) return;
      const file = picker.files?.[0],
        wanted = importFocusPending || doc.activeElement === picker,
        ticket = ++generation;
      importFocusPending = false;
      if (!file) {
        returnImportFocus(wanted, importButton);
        return;
      }
      if (file.size > MAX_BYTES) {
        report('Backup exceeds the 8 MB import limit.', true);
        picker.value = '';
        returnImportFocus(wanted, importButton);
        return;
      }
      let imported = false,
        importedId = null;
      try {
        const raw = await file.text();
        if (disposed || ticket !== generation) return;
        let backup;
        try {
          backup = JSON.parse(raw);
        } catch (_) {
          report('Choose a valid notebook JSON backup. No entries were changed.', true);
          return;
        }
        const previousIds = new Set(notebook.list().map(note => note.id));
        const result = notebook.importBackup(backup);
        if (disposed) return;
        if (!result.ok) {
          report(
            result.error ||
              result.errors?.join('; ') ||
              'The backup did not pass validation. No entries were changed.',
            true
          );
          return;
        }
        clearUndo();
        refresh();
        importedId = notebook.list().find(note => !previousIds.has(note.id))?.id;
        options.onChange?.();
        report(result.warning || 'Backup imported.');
        imported = true;
      } catch (_) {
        if (!disposed && ticket === generation)
          report('The backup could not be read. Choose an accessible JSON file.', true);
      } finally {
        if (!disposed && ticket === generation) {
          picker.value = '';
          returnImportFocus(
            wanted,
            imported ? noteHeading(importedId) || firstHeading() : importButton
          );
        }
      }
    }
    function exportFile(kind) {
      if (disposed) return;
      try {
        if (kind === 'json')
          download('expression-atlas-notebook.json', notebook.exportBackup(), 'application/json');
        else if (kind === 'recovery') {
          const raw = notebook.exportRecovery();
          if (raw === null) return;
          download('expression-atlas-recovery.json', raw, 'application/json');
        } else
          download(
            'expression-atlas-notebook.md',
            '# Expression Atlas — personal notebook\n\n' +
              notebook
                .list()
                .map(
                  note =>
                    '## ' + (note.text || 'Experiment') + '\n\n' + JSON.stringify(note, null, 2)
                )
                .join('\n\n'),
            'text/markdown'
          );
        report(
          kind === 'recovery'
            ? 'Original stored notebook data downloaded.'
            : kind === 'json'
              ? 'JSON backup exported.'
              : 'Markdown exported.'
        );
      } catch (error) {
        report(error.message || 'The notebook could not be exported.', true);
      }
    }
    const activateNote = event => {
      if (disposed) return;
      const button = event.target.closest?.('[data-delete],[data-reopen]');
      if (!button || !list.contains(button) || button.disabled) return;
      if (Object.hasOwn(button.dataset, 'delete')) removeNote(button);
      else {
        const compatibility = notebook.compatibility(button.dataset.reopen);
        if (!compatibility.replayable)
          report(
            compatibility.reason || 'This saved experiment cannot reopen in the installed release.',
            true
          );
        else options.onReopen?.(button.dataset.reopen);
      }
    };
    const events = [
      [list, 'click', activateNote],
      [undo, 'click', undoDeletion],
      [importButton, 'click', openImport],
      [picker, 'change', importSelected],
      [picker, 'cancel', cancelImport],
      [find('#backup'), 'click', () => exportFile('json')],
      [find('#markdown'), 'click', () => exportFile('markdown')],
      [find('#recover-notebook'), 'click', () => exportFile('recovery')]
    ];
    for (const [node, event, handler] of events) node.addEventListener(event, handler);
    refresh();
    return Object.freeze({
      refresh,
      destroy() {
        if (disposed) return;
        disposed = true;
        generation++;
        rendered.clear();
        for (const [node, event, handler] of events) node.removeEventListener(event, handler);
      }
    });
  }
  return Object.freeze({ markup, noteMarkup, mount });
});
