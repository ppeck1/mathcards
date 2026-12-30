/* Notebook presentation and focus lifecycle. Saved records and replay checks
   remain owned by notebook.js and the application host. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AtlasNotebookView = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const MAX_BYTES = 8 * 1024 * 1024;
  const PAGE_SIZE = 30;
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
  let dateFormat;
  function dateMarkup(value) {
    const time = Date.parse(value);
    if (!Number.isFinite(time)) return escape(value);
    dateFormat ||= new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
    return '<time datetime="' + escape(value) + '">' + escape(dateFormat.format(time)) + '</time>';
  }

  const connectionFields = [
    ['role_mapping', 'Which roles correspond?'],
    ['preserved_features', 'What seems to be preserved?'],
    ['counterexample_attempt', 'A counterexample to try'],
    ['unresolved_conditions', 'Conditions still unresolved']
  ];
  function connectionMarkup(connection, cards) {
    if (!connection) return '';
    // Only installed cards supply routes. Imported IDs can refer to older editions.
    const id = connection.target_card_id;
    const target = id && cards.find(card => card.id === id);
    const fields = connectionFields
      .filter(([key]) => connection[key]?.trim())
      .map(
        ([key, label]) =>
          '<dt>' + label + '</dt><dd class="note-text">' + escape(connection[key]) + '</dd>'
      )
      .join('');
    if (!id && !fields) return '';
    const destination = target
      ? '<a data-notebook-connection href="#card/' +
        encodeURIComponent(target.slug) +
        '">' +
        escape(target.title) +
        ' <span aria-hidden="true">→</span></a>'
      : '<span>This lesson is unavailable in this edition. <code>' + escape(id) + '</code></span>';
    return (
      '<div class="note-connection">' +
      (id
        ? '<div class="note-connection-target">Possible connection ' + destination + '</div>'
        : '') +
      (fields
        ? '<details><summary>' +
          (id ? 'Connection notes' : 'Possible connection') +
          '</summary><dl>' +
          fields +
          '</dl></details>'
        : '') +
      '</div>'
    );
  }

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
    const viewport = snapshot?.viewport;
    const savedView =
      viewport?.presentation === 'story'
        ? 'Story · step ' + (viewport.step + 1)
        : typeof viewport?.view === 'string'
          ? { geometry: 'Geometry', graph: 'Graph', spatial: 'Spatial', table: 'Table' }[
              viewport.view
            ] || viewport.view
          : '';
    return (
      '<article class="note" data-notebook-note="' +
      escape(note.id) +
      '" aria-labelledby="' +
      escape(heading) +
      '">' +
      '<div class="note-meta"><span class="badge">' +
      escape(note.status.replace(/_/g, ' ').toUpperCase()) +
      '</span>' +
      dateMarkup(note.created_at || note.created) +
      '</div>' +
      '<h2 id="' +
      escape(heading) +
      '" tabindex="-1" data-notebook-note-heading>' +
      escape(title) +
      '</h2>' +
      '<p class="note-text">' +
      escape(observation) +
      '</p>' +
      (savedView
        ? '<p class="note-visual">Saved view: ' +
          escape(savedView) +
          (viewport.baseline != null ? ' · comparison pinned' : '') +
          (viewport.inspector?.kind === 'fractal'
            ? ' · zoom ' + escape(viewport.inspector.zoom) + '×'
            : '') +
          '</p>'
        : '') +
      (!compatibility.replayable
        ? '<p class="note-compatibility" id="' +
          escape(reason) +
          '">' +
          escape(compatibility.reason) +
          '</p>'
        : '') +
      '<div class="actions"><button class="button secondary small" data-reopen="' +
      escape(note.id) +
      '"' +
      (compatibility.replayable
        ? ' aria-label="' + escape('Reopen experiment: ' + context) + '">Reopen experiment'
        : ' disabled aria-describedby="' + escape(reason) + '">Saved revision unavailable') +
      '</button><button class="button danger small" data-delete="' +
      escape(note.id) +
      '" aria-label="' +
      escape('Delete entry: ' + context) +
      '">Delete entry</button></div>' +
      connectionMarkup(note.connection, cards) +
      '<details><summary class="fine">Preserved experiment state</summary><p class="fine">Saved ' +
      escape(note.created_at || note.created) +
      '</p><pre class="formal-tex">' +
      escape(JSON.stringify(snapshot, null, 2)) +
      '</pre></details></article>'
    );
  }

  function markup() {
    return `<section data-notebook-view aria-labelledby="notebook-title">
      <div class="page-head"><div>
        <p class="eyebrow">Field notes</p>
        <h1 id="notebook-title" tabindex="-1">Your notebook.</h1>
        <p>Notes stay in this browser. Back up work you want to keep.</p>
      </div></div>
      <p class="notebook-warning error" data-notebook-warning hidden></p>
      <div class="actions">
        <button class="button secondary" id="reload-notebook" hidden>Reload saved notes</button>
        <button class="button secondary" id="recover-notebook" hidden>Download original stored data</button>
        <button class="button secondary" id="undo-notebook-delete" hidden>Undo deletion</button>
      </div>
      <p class="fine notebook-feedback" id="notebook-status" role="status" aria-live="polite" aria-atomic="true"></p>
      <p class="notebook-feedback" id="notebook-error" role="alert" aria-atomic="true"></p>
      <div class="empty" data-notebook-empty hidden>
        <div class="symbol" aria-hidden="true">∴</div>
        <h2>Keep your first idea.</h2>
        <p>Try changing a recipe from four portions to six. Save the result and write down what stayed the same.</p>
        <a class="button" href="#card/ratio-scale">Try Ratio &amp; scale <span aria-hidden="true">→</span></a>
      </div>
      <div class="notes-toolbar" role="group" aria-label="Notebook backups">
        <button id="restore">Import a backup <span aria-hidden="true">↗</span></button>
        <label class="sr-only" for="import-file">Choose a notebook JSON backup</label>
        <input class="sr-only" type="file" tabindex="-1" id="import-file" accept=".json,application/json">
        <details data-notebook-exports>
          <summary>Backup and export options</summary>
          <p class="fine">Import a JSON backup to merge saved notes with this notebook. Export Markdown for a readable copy.</p>
          <div class="actions">
            <button class="button secondary" id="backup">Export JSON backup</button>
            <button class="button secondary" id="markdown">Export Markdown</button>
          </div>
        </details>
      </div>
      <div data-notebook-notes></div>
      <div class="notebook-pagination" data-notebook-pagination role="group" aria-label="Notebook pages" hidden>
        <button type="button" class="button secondary" id="notebook-prev">Previous entries</button>
        <p class="fine" id="notebook-page-count"></p>
        <button type="button" class="button secondary" id="notebook-next">Next entries</button>
      </div>
    </section>`;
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
      writing = false,
      writeController = null,
      importWriteTicket = null,
      page = 0;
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
        status = notebook.status();
      page = Math.min(page, Math.max(0, Math.ceil(notes.length / PAGE_SIZE) - 1));
      const visible = notes.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
        ids = new Set(visible.map(note => note.id));
      // Unchanged notes keep their actual nodes, disclosure state and focus.
      // The notebook admits immutable IDs; importing a conflicting note fails
      // in notebook.js before presentation changes.
      for (const [id, entry] of rendered)
        if (!ids.has(id)) {
          entry.node.remove();
          rendered.delete(id);
        }
      find('[data-notebook-empty]').hidden = notes.length > 0;
      for (const note of visible) {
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
      const warning = find('[data-notebook-warning]');
      warning.hidden = !status.warning;
      warning.textContent = status.warning || '';
      find('#recover-notebook').hidden = !status.recoveryAvailable;
      find('#reload-notebook').hidden = !status.externalChanged || status.persistence !== 'local';
      undo.hidden = !undoBackup;
      element.setAttribute?.('aria-busy', String(writing));
      importButton.disabled = writing;
      undo.disabled = writing;
      find('#reload-notebook').disabled = writing;
      for (const entry of rendered.values())
        entry.node.querySelector('[data-delete]').disabled = writing;
      find('[data-notebook-pagination]').hidden = notes.length <= PAGE_SIZE;
      find('#notebook-prev').disabled = writing || page === 0;
      find('#notebook-next').disabled = writing || (page + 1) * PAGE_SIZE >= notes.length;
      find('#notebook-page-count').textContent = notes.length
        ? page * PAGE_SIZE +
          1 +
          '–' +
          Math.min((page + 1) * PAGE_SIZE, notes.length) +
          ' of ' +
          notes.length +
          ' entries'
        : 'No entries';
    }
    function showNote(id) {
      const index = notebook.list().findIndex(note => note.id === id);
      if (index >= 0) page = Math.floor(index / PAGE_SIZE);
      refresh();
    }
    function write(operation, completed) {
      if (disposed || writing) return;
      writing = true;
      writeController = new AbortController();
      refresh();
      const finish = result => {
        writing = false;
        writeController = null;
        if (!disposed) {
          refresh();
          completed(result);
        }
        return result;
      };
      try {
        const result = operation(writeController.signal);
        return result && typeof result.then === 'function'
          ? result.then(finish, error => finish({ ok: false, error: error.message }))
          : finish(result);
      } catch (error) {
        return finish({ ok: false, error: error.message });
      }
    }
    function clearUndo() {
      undoBackup = null;
      deletedId = null;
      undo.hidden = true;
    }
    function removeNote(button) {
      if (disposed || writing) return;
      const ownsFocus = doc.activeElement === button;
      const backup = JSON.parse(notebook.exportBackup());
      // Undo owns only this deletion. Other notes may be removed in another
      // tab while the cooperative async writer is waiting for its lock.
      backup.notes = backup.notes.filter(note => note.id === button.dataset.delete);
      return write(
        signal =>
          notebook.removeAsync
            ? notebook.removeAsync(button.dataset.delete, { signal })
            : notebook.remove(button.dataset.delete),
        result => {
          if (!result.ok) {
            report(result.error || 'The entry could not be deleted.', true);
            return;
          }
          undoBackup = JSON.stringify(backup);
          deletedId = button.dataset.delete;
          refresh();
          options.onChange?.();
          report(
            result.warning ||
              'Entry removed. Undo deletion is available until another import or you leave the notebook.'
          );
          if (ownsFocus && (doc.activeElement === button || doc.activeElement === doc.body))
            focus(undo);
        }
      );
    }
    function undoDeletion() {
      if (disposed || writing || !undoBackup) return;
      const ownsFocus = doc.activeElement === undo;
      return write(
        signal =>
          notebook.importBackupAsync
            ? notebook.importBackupAsync(undoBackup, { signal })
            : notebook.importBackup(undoBackup),
        result => {
          // Merge restores the deleted immutable record without replacing notes
          // added since the deletion. The storage layer rejects ID conflicts.
          if (!result.ok) {
            report(result.error || 'Deletion could not be undone.', true);
            return;
          }
          const id = deletedId;
          clearUndo();
          showNote(id);
          options.onChange?.();
          report(result.warning || 'Deletion undone.');
          if (ownsFocus && (doc.activeElement === undo || doc.activeElement === doc.body))
            focus(noteHeading(id) || firstHeading());
        }
      );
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
      if (disposed || writing) return;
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
      if (importWriteTicket !== null) writeController?.abort();
      const wanted = importFocusPending || doc.activeElement === picker;
      importFocusPending = false;
      picker.value = '';
      returnImportFocus(wanted, importButton);
    };
    async function importSelected() {
      if (disposed || writing) return;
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
        const previousIds = new Set(notebook.list().map(note => note.id));
        if (writing) {
          report('Wait for the current save before importing another backup.', true);
          return;
        }
        importWriteTicket = ticket;
        const result = await write(
          signal =>
            notebook.importBackupAsync
              ? notebook.importBackupAsync(raw, { signal })
              : notebook.importBackup(raw),
          () => {}
        );
        importWriteTicket = null;
        if (disposed || ticket !== generation) return;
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
        if (importedId) showNote(importedId);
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
    events.push([
      find('#reload-notebook'),
      'click',
      () => {
        if (disposed || writing) return;
        const result = notebook.reload?.();
        if (!result?.ok) {
          report(result?.error || 'Saved notes could not be reloaded.', true);
          return;
        }
        clearUndo();
        refresh();
        options.onChange?.();
        report('Saved notes reloaded.');
        focus(firstHeading());
      }
    ]);
    for (const [id, delta] of [
      ['#notebook-prev', -1],
      ['#notebook-next', 1]
    ])
      events.push([
        find(id),
        'click',
        () => {
          if (disposed || writing || find(id).disabled) return;
          page = Math.max(0, page + delta);
          refresh();
          report(find('#notebook-page-count').textContent);
          focus(firstHeading());
        }
      ]);
    for (const [node, event, handler] of events) node.addEventListener(event, handler);
    refresh();
    const unsubscribe = notebook.subscribe?.(refresh);
    return Object.freeze({
      refresh,
      destroy() {
        if (disposed) return;
        disposed = true;
        writeController?.abort();
        unsubscribe?.();
        generation++;
        rendered.clear();
        for (const [node, event, handler] of events) node.removeEventListener(event, handler);
      }
    });
  }
  return Object.freeze({ markup, noteMarkup, mount });
});
