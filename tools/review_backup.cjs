/* Run after review_continuity in the same disposable, loopback-only context.
   Read browser downloads in memory. Never open a file from the user's disk. */
'use strict';
const { isDeepStrictEqual } = require('node:util');

async function download(page, selector) {
  if (selector === '#backup' || selector === '#markdown') {
    const exports = page.locator('[data-notebook-exports]');
    if (!(await exports.evaluate(element => element.open)))
      await exports.locator('summary').press('Enter');
  }
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.locator(selector).press('Enter')
  ]);
  try {
    const chunks = [];
    for await (const chunk of await file.createReadStream()) chunks.push(chunk);
    return Buffer.concat(chunks);
  } finally {
    await file.delete();
  }
}

async function upload(page, selector, buffer) {
  const [picker] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.locator(selector).press('Enter')
  ]);
  await picker.setFiles({ name: 'synthetic.json', mimeType: 'application/json', buffer });
}

module.exports = async function reviewBackup(page, go, check) {
  const field = page.locator('input[type=number][data-param=x]');
  const b = page.locator('[data-work-active=work-1]');
  const title = page.locator('[data-workspace-name]');
  await page.locator('[data-work-active=work-0]').click();
  await field.fill('4');
  await b.click();
  const unfinished = async () =>
    (await field.inputValue()) === '4' &&
    (await b.getAttribute('aria-pressed')) === 'true' &&
    (await title.inputValue()) === 'Unfinished comparison' &&
    !(await page.locator('[data-work-overlay]').isChecked());

  await go('#notebook', '[data-notebook-note]');
  const raw = await download(page, '#backup');
  const original = JSON.parse(raw);
  const label = 'Synthetic comparison replay';
  const connected = original.notes.find(note => note.text === label);
  check(
    'Notebook JSON contains both synthetic snapshots and the saved connection',
    original.notes.length === 2 &&
      original.notes.some(note => note.text === 'Synthetic repository browser review') &&
      connected?.connection?.role_mapping === 'Synthetic connection' &&
      connected.snapshot.parameters.x === -3
  );
  check(
    'Markdown includes the saved observation',
    (await download(page, '#markdown')).includes(label)
  );

  const peer = await page.context().newPage();
  try {
    await peer.goto(page.url());
    const note = page.locator('[data-notebook-note]').filter({ hasText: label });
    const reload = peer.locator('#reload-notebook');
    await peer.locator('[data-notebook-note]').first().waitFor();
    await note.locator('[data-delete]').press('Enter');
    await reload.waitFor();
    check(
      'A second Notebook tab warns about a change and can export its prior copy',
      (await peer.locator('[data-notebook-warning]').isVisible()) &&
        isDeepStrictEqual(JSON.parse(await download(peer, '#backup')), original)
    );
    await reload.press('Enter');
    check(
      'Explicit reload refreshes the second tab without discarding the other note',
      (await peer.locator('[data-notebook-note]').count()) === 1 &&
        (await peer.locator('.note-text').innerText()) === 'Synthetic repository browser review'
    );
    await upload(page, '#restore', raw);
    await note.waitFor();
    await reload.waitFor();
    await reload.press('Enter');
    check(
      'Import merges the missing entry, restores focus and survives a second-tab reload',
      (await peer.locator('[data-notebook-note]').count()) === 2 &&
        (await note
          .locator('[data-notebook-note-heading]')
          .evaluate(n => document.activeElement === n))
    );
  } finally {
    await peer.close();
  }

  const conflict = JSON.parse(raw);
  conflict.notes[0].text = 'Conflicting synthetic copy';
  await upload(page, '#restore', Buffer.from(JSON.stringify(conflict)));
  await page
    .locator('#notebook-error')
    .filter({ hasText: 'conflicts with an existing note. Nothing changed.' })
    .waitFor();
  check(
    'Conflicting imports leave every observation and snapshot unchanged',
    (await page.locator('#restore').evaluate(n => document.activeElement === n)) &&
      isDeepStrictEqual(JSON.parse(await download(page, '#backup')), original)
  );

  await go('#workbench', '[data-work-active]');
  check(
    'Notebook recovery keeps the edited linked pair and overlay preference',
    await unfinished()
  );
  const details = page.locator('[data-workspace-details]');
  if (!(await details.evaluate(node => node.open)))
    await page.locator('[data-workspace-summary]').press('Enter');
  const saved = await download(page, '[data-workspace-export]');
  const { workspaces } = JSON.parse(saved);
  check(
    'Workspace JSON contains the saved pair separately from the unfinished edit',
    workspaces.length === 1 && workspaces[0].title === 'Synthetic linked pair'
  );
  await page.locator('[data-workspace-delete]').press('Enter');
  await page.locator('[data-workspace-undo]').waitFor();
  await upload(page, '[data-workspace-import]', saved);
  await page
    .locator('[data-workspace-status]')
    .filter({ hasText: 'Workspace backup imported' })
    .waitFor();
  check(
    'Workspace import restores the saved record without activating it',
    (await unfinished()) &&
      (await page.locator('[data-workspace-select]').inputValue()) === workspaces[0].id &&
      isDeepStrictEqual(
        JSON.parse(await download(page, '[data-workspace-export]')),
        JSON.parse(saved)
      )
  );
  await page.locator('[data-work-active=work-0]').click();
  await field.fill('3');
  await b.click();
  check(
    'The unfinished quantity link still responds after both imports',
    (await field.inputValue()) === '3'
  );
};
