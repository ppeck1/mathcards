/* Functional contracts finish before the unchanged elapsed startup-budget test. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const ROOT = path.resolve(__dirname, '..');
const STARTUP_TEST =
  'browser bootstrap hydrates without a source scan and stays within its CPU budget';
const STARTUP_FILE = 'tests/startup-index.test.mjs';
const escaped = STARTUP_TEST.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Inspect a top-level literal registration without executing the test module.
// Comments and complete strings/templates remain single tokens, not fake calls.
function hasStartupTest(source) {
  const tokens =
    String(source).match(
      /\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|"(?:\\.|[^"\\\r\n])*"|'(?:\\.|[^'\\\r\n])*'|`(?:\\.|[^`\\])*`|[A-Za-z_$][\w$]*|[^\s]/g
    ) || [];
  const code = tokens.filter(token => !token.startsWith('//') && !token.startsWith('/*'));
  let depth = 0,
    registrations = 0;
  for (let i = 0; i < code.length; i++) {
    const token = code[i];
    if (
      depth === 0 &&
      token === 'test' &&
      (i === 0 || [';', '}'].includes(code[i - 1])) &&
      code[i + 1] === '(' &&
      ["'" + STARTUP_TEST + "'", '"' + STARTUP_TEST + '"'].includes(code[i + 2]) &&
      code[i + 3] === ','
    )
      registrations++;
    if (token === '{') depth++;
    else if (token === '}') depth--;
  }
  return registrations === 1;
}

function plans() {
  return [
    {
      name: 'functional',
      args: [
        '--test',
        '--test-concurrency=2',
        '--test-skip-pattern',
        '^' + escaped + '$',
        'tests/*.test.mjs'
      ]
    },
    { name: 'startup', args: ['--test', '--test-name-pattern', '^' + escaped + '$', STARTUP_FILE] }
  ];
}

function run({
  spawn = spawnSync,
  readStartup = () => fs.readFileSync(path.join(ROOT, STARTUP_FILE), 'utf8'),
  report = message => process.stderr.write(message + '\n')
} = {}) {
  try {
    if (!hasStartupTest(readStartup()))
      throw new Error('The exact startup test registration is missing or duplicated.');
  } catch (error) {
    report('Test-runner setup failed: ' + (error?.message || String(error)));
    return 1;
  }
  let failed = false;
  for (const stage of plans()) {
    try {
      const result = spawn(process.execPath, stage.args, { cwd: ROOT, stdio: 'inherit' });
      if (result?.status !== 0 || result?.signal || result?.error) {
        failed = true;
        report(
          stage.name +
            ' stage failed: ' +
            (result?.error?.message || result?.signal || 'exit ' + result?.status)
        );
      }
    } catch (error) {
      failed = true;
      report(stage.name + ' stage failed: ' + (error?.message || String(error)));
    }
  }
  return failed ? 1 : 0;
}

if (require.main === module) process.exitCode = run();
else module.exports = Object.freeze({ STARTUP_TEST, hasStartupTest, plans, run });
