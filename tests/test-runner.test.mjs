import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const Runner = require('../tools/run_tests.cjs');
const root = fileURLToPath(new URL('../', import.meta.url));
const registration = name => 'test(' + JSON.stringify(name) + ', () => {});';
const realSource = fs.readFileSync(new URL('./startup-index.test.mjs', import.meta.url), 'utf8');

function runFixture(results = [{ status: 0 }, { status: 0 }], source = realSource) {
  const calls = [],
    messages = [];
  const exitCode = Runner.run({
    readStartup: () => source,
    report: message => messages.push(message),
    spawn(executable, args, options) {
      const index = calls.length;
      calls.push({ executable, args: [...args], options });
      if (results[index] instanceof Error) throw results[index];
      return results[index];
    }
  });
  return { calls, messages, exitCode };
}

test('the fixed two-stage plan excludes only the exact startup case, then runs it alone', () => {
  const [functional, startup] = Runner.plans();
  assert.deepEqual(functional, {
    name: 'functional',
    args: [
      '--test',
      '--test-concurrency=2',
      '--test-skip-pattern',
      '^' + Runner.STARTUP_TEST + '$',
      'tests/*.test.mjs'
    ]
  });
  assert.deepEqual(startup, {
    name: 'startup',
    args: [
      '--test',
      '--test-name-pattern',
      '^' + Runner.STARTUP_TEST + '$',
      'tests/startup-index.test.mjs'
    ]
  });
  const skipped = new RegExp(functional.args[3]),
    included = new RegExp(startup.args[2]);
  assert.equal(skipped.test(Runner.STARTUP_TEST), true);
  assert.equal(included.test(Runner.STARTUP_TEST), true);
  for (const name of [
    'an ordinary functional contract',
    Runner.STARTUP_TEST + ' extra',
    'prefix ' + Runner.STARTUP_TEST
  ]) {
    assert.equal(skipped.test(name), false, name);
    assert.equal(included.test(name), false, name);
  }
  const result = runFixture();
  assert.equal(result.exitCode, 0);
  assert.equal(result.calls.length, 2);
  assert.deepEqual(
    result.calls.map(call => call.args),
    Runner.plans().map(stage => stage.args)
  );
  for (const call of result.calls) {
    assert.equal(call.executable, process.execPath);
    assert.deepEqual(call.options, { cwd: path.resolve(root), stdio: 'inherit' });
  }
  assert.deepEqual(result.messages, []);
});

test('real Node CLI stages execute the ordinary cases first and only the startup-named case second', t => {
  const base = path.resolve(os.tmpdir()),
    directory = fs.mkdtempSync(path.join(base, 'mathcards-test-runner-')),
    fixture = path.join(directory, 'selection.test.mjs'),
    marker = path.join(directory, 'executed.txt');
  const safeDirectory = () => {
    const resolved = path.resolve(directory);
    assert.equal(path.dirname(resolved), base);
    assert.ok(path.basename(resolved).startsWith('mathcards-test-runner-'));
    return resolved;
  };
  t.after(() => fs.rmSync(safeDirectory(), { recursive: true, force: true }));
  fs.writeFileSync(
    fixture,
    [
      "import test from 'node:test';",
      "import fs from 'node:fs';",
      "const record = name => fs.appendFileSync(new URL('./executed.txt', import.meta.url), name + '\\n');",
      "test('ordinary functional contract', () => record('ordinary'));",
      'test(' + JSON.stringify(Runner.STARTUP_TEST) + ", () => record('startup'));",
      'test(' + JSON.stringify(Runner.STARTUP_TEST + ' extra') + ", () => record('near-match'));"
    ].join('\n'),
    'utf8'
  );
  // Launch an independent CLI, not a recursive child of this test worker.
  const childEnvironment = { ...process.env };
  delete childEnvironment.NODE_TEST_CONTEXT;
  const actual = [];
  for (const stage of Runner.plans()) {
    const result = spawnSync(process.execPath, [...stage.args.slice(0, -1), fixture], {
      cwd: path.resolve(root),
      encoding: 'utf8',
      env: childEnvironment,
      timeout: 15000
    });
    assert.equal(result.error, undefined, result.error?.message);
    assert.equal(result.signal, null, result.stdout + '\n' + result.stderr);
    assert.equal(result.status, 0, result.stdout + '\n' + result.stderr);
    assert.ok(
      fs.existsSync(marker),
      stage.name + ' produced no case marker:\n' + result.stdout + '\n' + result.stderr
    );
    actual.push(fs.readFileSync(marker, 'utf8').trim().split('\n'));
    fs.unlinkSync(marker);
  }
  assert.deepEqual(actual, [['ordinary', 'near-match'], ['startup']]);
});

test('both stages run exactly once and a later pass cannot mask an earlier failure', () => {
  for (const results of [
    [{ status: 7 }, { status: 0 }],
    [{ status: 0 }, { status: 9 }],
    [{ status: 7 }, { status: 9 }],
    [{ status: null, signal: 'SIGTERM' }, { status: 0 }],
    [{ status: 0, signal: 'SIGINT' }, { status: 0 }],
    [{ status: null, error: new Error('cannot spawn') }, { status: 0 }],
    [new Error('spawn threw'), { status: 0 }],
    [{ status: 0 }, undefined]
  ]) {
    const result = runFixture(results);
    assert.equal(result.exitCode, 1);
    assert.equal(result.calls.length, 2, 'No short-circuit or retry.');
    assert.ok(result.messages.length >= 1);
  }
  const both = runFixture([{ status: 3 }, { status: null, signal: 'SIGTERM' }]);
  assert.equal(both.messages.length, 2);
  assert.match(both.messages[0], /^functional stage failed:/);
  assert.match(both.messages[1], /^startup stage failed:/);
});

test('the registration guard rejects renamed, commented, quoted, member and duplicate lookalikes', () => {
  assert.equal(Runner.hasStartupTest(realSource), true);
  const exact = registration(Runner.STARTUP_TEST);
  assert.equal(Runner.hasStartupTest(exact), true);
  assert.equal(Runner.hasStartupTest('/* heading */\n' + exact), true);
  for (const source of [
    registration('renamed startup test'),
    '// ' + exact,
    '/*\n' + exact + '\n*/',
    'const example = ' + JSON.stringify(exact) + ';',
    'const example = `' + exact + '`;',
    'object.' + exact,
    'function neverCalled() { ' + exact + ' }',
    exact + '\n' + exact
  ]) {
    assert.equal(Runner.hasStartupTest(source), false, source);
    const result = runFixture(undefined, source);
    assert.equal(result.exitCode, 1);
    assert.equal(result.calls.length, 0, 'Missing case cannot become a zero-tests success.');
    assert.match(result.messages[0], /^Test-runner setup failed:/);
  }
  const renamed = realSource.replace(Runner.STARTUP_TEST, 'renamed budget test');
  assert.equal(Runner.hasStartupTest(renamed), false);
  const messages = [],
    calls = [];
  assert.equal(
    Runner.run({
      readStartup() {
        throw new Error('missing file');
      },
      spawn() {
        calls.push(true);
      },
      report: message => messages.push(message)
    }),
    1
  );
  assert.deepEqual(calls, []);
  assert.match(messages[0], /missing file/);
});

test('importing the runner reads no fixtures and launches no child processes', () => {
  let reads = 0,
    spawns = 0;
  const module = { exports: {} };
  const fakeRequire = name => {
    if (name === 'node:fs')
      return {
        readFileSync() {
          reads++;
          throw new Error('unexpected read');
        }
      };
    if (name === 'node:path') return path;
    if (name === 'node:child_process')
      return {
        spawnSync() {
          spawns++;
          throw new Error('unexpected launch');
        }
      };
    throw new Error('Unexpected dependency: ' + name);
  };
  fakeRequire.main = {};
  vm.runInNewContext(fs.readFileSync(new URL('../tools/run_tests.cjs', import.meta.url), 'utf8'), {
    require: fakeRequire,
    module,
    __dirname: path.join(root, 'tools')
  });
  assert.equal(typeof module.exports.run, 'function');
  assert.equal(typeof module.exports.plans, 'function');
  assert.equal(reads, 0);
  assert.equal(spawns, 0);
});
