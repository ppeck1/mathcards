/* Exercise real controls in the isolated local review profile. */
'use strict';
module.exports = async function reviewContinuity(page, go, check) {
  const field = page.locator('input[type=number][data-param=x]');
  const a = page.locator('[data-work-active=work-0]');
  const b = page.locator('[data-work-active=work-1]');
  const shared = page.locator('[data-work-shared-x]');
  const overlay = page.locator('[data-work-overlay]');
  const pin = page.locator('.pin-toggle');
  const graph = page.locator('[data-view=graph]');
  const camera = page.locator('.camera-control input');
  const pressed = async locator => (await locator.getAttribute('aria-pressed')) === 'true';
  const compare = async () => {
    await page.locator('.card-options > summary').click();
    await page.locator('#compare-card').click();
    await a.waitFor();
  };
  const resume = async () => {
    await page.locator('.work-history summary').click();
    await page.locator('[data-resume-comparison]').first().press('Enter');
    check(
      'Resuming focuses the selected module in one playground',
      await page.evaluate(
        () =>
          document.activeElement?.matches('[data-work-current]') &&
          document.querySelectorAll('#workspace-playground .lab').length === 1
      )
    );
  };

  await go('#workbench', '[data-work-active]');
  await b.click();
  await field.fill('5');
  await overlay.uncheck();
  await shared.check();
  await field.fill('2');
  const pairName = page.locator('[data-workspace-name]');
  await pairName.fill('Draft pair');
  await page.locator('[data-save-pair]').press('Enter');
  check(
    'Save pair reaches the existing name field with the linked B draft intact',
    (await pairName.evaluate(n => document.activeElement === n)) &&
      (await pairName.inputValue()) === 'Draft pair' &&
      (await pressed(b)) &&
      (await shared.isChecked()) &&
      (await field.inputValue()) === '2'
  );
  await pairName.fill('');
  await go('#card/function-composition/section/lab', '#lab [data-view]');
  await page.locator('[data-view=spatial]').click();
  await camera.press('Home');
  const angle = await camera.inputValue();
  await graph.click();
  await pin.click();
  await field.fill('-2');
  await compare();
  check(
    'Compare carries the graph, pin and camera to A',
    (await pressed(a)) &&
      (await pressed(graph)) &&
      (await pressed(pin)) &&
      (await camera.inputValue()) === angle &&
      (await field.inputValue()) === '-2'
  );
  await b.click();
  await field.fill('-3');
  await page.locator('[data-capture]').click();
  const status = page.locator('#note-status');
  check(
    'A module note is distinguished from a saved pair',
    (await page.locator('#capture-title').innerText()) === 'Save B to Notebook' &&
      (await page.locator('#capture-context').innerText()).includes('Save pair')
  );
  await status.selectOption('rejected');
  await page.locator('#cancel-capture').click();
  await page.locator('[data-capture]').click();
  check(
    'A cancelled category stays out of the next note',
    (await status.inputValue()) === 'observation'
  );
  await status.selectOption('conjecture');
  const label = 'Synthetic comparison replay';
  await page.locator('#note-text').fill(label);
  await page.locator('.connection-fields summary').click();
  await page.locator('#connection-target').selectOption({ label: 'Stereo vision' });
  await page.locator('#connection-mapping').fill('Synthetic connection');
  await page.locator('#capture-form button[type=submit]').click();
  await page.waitForFunction(() => !document.getElementById('capture-dialog').open);
  await page.locator('[data-capture]').click();
  check(
    'The next note after a save starts as an observation',
    (await status.inputValue()) === 'observation'
  );
  await page.locator('#cancel-capture').click();
  await field.fill('-1');
  await go('#notebook', '[data-notebook-connection]');
  const note = page.locator('[data-notebook-note]').filter({ hasText: label });
  await note.locator('.note-connection summary').click();
  check(
    'Notebook identifies the chosen lesson and connection',
    (await note.locator('[data-notebook-connection]').getAttribute('href')) ===
      '#card/stereo-vision' &&
      (await note.locator('.note-connection').innerText()).includes('Synthetic connection')
  );
  await note.locator('[data-reopen]').click();
  await graph.waitFor();
  check(
    'The note reopens the recorded order and graph independently of later edits',
    (await pressed(graph)) &&
      (await field.inputValue()) === '-3' &&
      (await page.locator('select[data-param=order]').inputValue()) === 'g_after_f'
  );
  await page.locator('[data-previous-lesson=lab]').press('Enter');
  check(
    'Earlier lesson settings survive Notebook replay',
    (await pressed(pin)) && (await field.inputValue()) === '-2'
  );
  await go('#workbench', '[data-work-active]');
  check(
    'Notebook leaves the current unsaved B intact',
    (await pressed(b)) && (await field.inputValue()) === '-1'
  );
  await resume();
  check(
    'Resuming restores shared x, active B and the overlay preference',
    (await pressed(b)) &&
      (await shared.isChecked()) &&
      !(await overlay.isChecked()) &&
      (await field.inputValue()) === '2'
  );
  await field.fill('');
  await go('#notebook', '[data-notebook-note]');
  await go('#workbench', '[data-work-active]');
  check(
    'A paused shared input remains editable',
    (await shared.isChecked()) && (await field.inputValue()) === ''
  );
  await field.fill('1');
  await a.click();
  check('Correcting the blank updates the peer again', (await field.inputValue()) === '1');
  await shared.uncheck();
  const originalA = await field.inputValue();
  await b.click();
  check(
    'Releasing shared x recovers both independent inputs',
    originalA === '3' && (await field.inputValue()) === '5'
  );

  await page.locator('[data-link-source]').selectOption('input:x');
  await page.locator('[data-link-target]').selectOption('input:x');
  await page.locator('[data-connect]').click();
  await page.locator('[data-workspace-name]').fill('Synthetic linked pair');
  await page.locator('[data-workspace-save]').click();
  await page.locator('[data-workspace-restore]').waitFor();
  await a.click();
  await field.fill('4');
  await page.locator('[data-workspace-name]').fill('Unfinished comparison');
  await page.locator('[data-workspace-restore]').click();
  await page.waitForFunction(() => document.activeElement?.matches('[data-work-current]'));
  check('A saved workspace opens at its saved input', (await field.inputValue()) === '3');
  await resume();
  check(
    'The unsaved pair retains its latest edit and working title',
    (await field.inputValue()) === '4' &&
      (await page.locator('[data-workspace-name]').inputValue()) === 'Unfinished comparison'
  );
  await field.fill('2');
  await b.click();
  check('The previous pair still has a working quantity link', (await field.inputValue()) === '2');
  await go('#explore', '[data-first-lesson]');
  await page.locator('#demo-x').press('End');
  await page.locator('[data-choose-path]').press('Enter');
  await page.locator('[data-explore-paths][open] .learning-path > a').first().press('Enter');
  await page.locator('#story [data-story-param=servings]').waitFor();
  await go('#workbench', '[data-work-active]');
  check(
    'Trying a first lesson preserves the unsaved comparison, title and active module',
    (await field.inputValue()) === '2' &&
      (await page.locator('[data-workspace-name]').inputValue()) === 'Unfinished comparison' &&
      (await pressed(b))
  );
  await a.click();
  await field.fill('3');
  await b.click();
  check('The quantity link survives discovery', (await field.inputValue()) === '3');
};
