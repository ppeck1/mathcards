import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const Review = createRequire(import.meta.url)('../tools/review_browser.cjs');

test('host load is diagnostic only and tolerates missing or reset counters', () => {
  const start = { count: 4, idle: 10, total: 100 };
  const end = { count: 4, idle: 11, total: 180 };
  assert.equal(Review.hostBusyPercent(start, end), 98.8);
  for (const missing of [null, start, { ...end, count: 3 }, { ...end, idle: 1 }])
    assert.equal(Review.hostBusyPercent(start, missing), null);
  const trial = { route: '#workbench', trial: 1, framesMs: 1500, hostBusyPercent: 100 };
  const batch = Array(9).fill(trial);
  assert.equal(Review.startupSummary(batch).failed.length, 9);
  assert.ok(Review.startupSummary(batch.map(item => ({ ...item, framesMs: 1499 }))).passed);
});

test('browser review accepts only the bounded loopback preview root', () => {
  assert.equal(Review.localURL('http://127.0.0.1:58617/'), 'http://127.0.0.1:58617/');
  assert.equal(Review.localURL('http://127.0.0.1:58617/index.html'), 'http://127.0.0.1:58617/');
  for (const url of [
    'https://ppeck.me/mathcards/',
    'http://localhost:58617/',
    'file:///C:/example/START_HERE.html',
    'http://127.0.0.1:58617/src/app.js',
    'http://a:b@127.0.0.1:58617/',
    'http://127.0.0.1:58617/?x=1',
    'http://127.0.0.1:58617/#workbench'
  ])
    assert.throws(() => Review.localURL(url));
});
test('review options keep machine paths explicit and reject unknown or incomplete flags', () => {
  assert.equal(Review.parseArgs([], {}).startup, false);
  assert.equal(Review.parseArgs([], {}).stories, false);
  assert.equal(Review.parseArgs(['--stories'], {}).stories, true);
  assert.equal(Review.parseArgs([], {}).lessons, false);
  assert.equal(Review.parseArgs(['--lessons'], {}).lessons, true);
  const options = Review.parseArgs(
    ['--startup', '--url', 'http://127.0.0.1:1234/', '--playwright', 'C:/tools/playwright'],
    { MATHCARDS_BROWSER_PATH: 'C:/tools/chrome.exe' }
  );
  assert.equal(options.browserPath, 'C:/tools/chrome.exe');
  assert.equal(options.playwright, 'C:/tools/playwright');
  assert.equal(options.startup, true);
  for (const args of [['--unknown'], ['--url'], ['--browser-path', '--startup']])
    assert.throws(() => Review.parseArgs(args, {}));
});
test('delivery emulation stays separate from the native startup budget and other runs', () => {
  assert.equal(Review.parseArgs([], {}).delivery, false);
  assert.equal(Review.parseArgs(['--delivery'], {}).delivery, true);
  for (const args of [['--startup'], ['--stories'], ['--lessons'], ['--accessibility', 'webkit']])
    assert.throws(() => Review.parseArgs(['--delivery', ...args], {}), /separately/);
});
test('accessibility runs select only the supported isolated engines and keep startup separate', () => {
  assert.equal(Review.parseArgs([], {}).accessibility, null);
  for (const engine of ['chromium', 'webkit', 'firefox'])
    assert.equal(Review.parseArgs(['--accessibility', engine], {}).accessibility, engine);
  for (const engine of ['safari', 'constructor', ''])
    assert.throws(() => Review.parseArgs(['--accessibility', engine], {}));
  for (const flag of ['--startup', '--lessons', '--stories'])
    assert.throws(() => Review.parseArgs(['--accessibility', 'webkit', flag], {}));
});
test('a different local application or stale artifact cannot receive review actions', () => {
  const digest = 'b'.repeat(64),
    identity = { app: 'mathcards', loopbackOnly: true, sha256: digest };
  assert.doesNotThrow(() => Review.validateIdentity(identity, digest));
  for (const input of [
    { ...identity, app: 'other-app' },
    { ...identity, loopbackOnly: false },
    { ...identity, sha256: 'c'.repeat(64) },
    null
  ])
    assert.throws(() => Review.validateIdentity(input, digest));
});
test('all nine startup attempts are required and failures remain in the report', () => {
  const attempts = Array.from({ length: 9 }, (_, i) => ({
    route: 'route-' + Math.floor(i / 3),
    trial: (i % 3) + 1,
    framesMs: 800 + i
  }));
  assert.equal(Review.startupSummary(attempts).passed, true);
  assert.equal(Review.startupSummary(attempts.slice(1)).passed, false);
  const slow = attempts.map(item => ({ ...item }));
  slow[3].framesMs = 1500;
  assert.equal(Review.startupSummary(slow).passed, false);
  assert.equal(Review.startupSummary(slow).failed.length, 1);
  slow[7].error = 'Required asset failed';
  slow[7].framesMs = undefined;
  assert.equal(Review.startupSummary(slow).failed.length, 2);
  assert.equal(Review.startupSummary(slow).attempts, 9);
  assert.equal(Review.BUDGET_MS, 1500);
});
