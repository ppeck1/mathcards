import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { quoteJSONText } = require('../tools/quoted_data.cjs');
const root = fileURLToPath(new URL('../', import.meta.url));

test('prepared-data quoting preserves the original JSON text and inert values in a classic script', () => {
  const fixture = JSON.parse('{"__proto__":{"polluted":true}}');
  Object.assign(fixture, {
    negativeZero: -0,
    positiveZero: 0,
    tiny: 5e-324,
    large: 1e300,
    unicode: 'δ before\u2028middle\u2029after',
    literalEscapes: '\\u2028\\u2029',
    html: '</ScRiPt><script>globalThis.executed=true</script> & <img src=x>',
    syntax: '");globalThis.executed=true;//',
    values: [null, true, false, [], {}, '"quotes" and \'apostrophes\'']
  });
  const text = JSON.stringify(fixture).replace('"negativeZero":0', '"negativeZero":-0.0'),
    quoted = quoteJSONText(text),
    source = 'globalThis.Prepared = JSON.parse(' + quoted + ');',
    context = vm.createContext({});
  assert.equal(JSON.parse(quoted), text, 'The inner JSON text is not parsed and reserialized.');
  assert.ok(JSON.parse(quoted).includes('"negativeZero":-0.0'));
  assert.doesNotMatch(source, /[&<>\u2028\u2029]/);
  assert.doesNotMatch(source, /eval\s*\(|new\s+Function\s*\(/);
  vm.runInContext(source, context, { timeout: 1000 });
  assert.deepEqual(Object.keys(context), ['Prepared']);
  assert.equal(context.executed, undefined);
  assert.equal(Object.is(context.Prepared.negativeZero, -0), true);
  assert.equal(Object.is(context.Prepared.positiveZero, 0), true);
  assert.equal(context.Prepared.polluted, undefined);
  assert.equal(Object.hasOwn(context.Prepared, '__proto__'), true);
  assert.equal(context.Prepared.unicode, fixture.unicode);
  assert.equal(context.Prepared.literalEscapes, fixture.literalEscapes);
  assert.deepEqual(
    JSON.parse(JSON.stringify(context.Prepared)),
    JSON.parse(JSON.stringify(fixture))
  );
  assert.equal(quoteJSONText(text), quoted, 'Projection quoting is deterministic.');
  for (const invalid of [null, undefined, {}, [], 3])
    assert.throws(() => quoteJSONText(invalid), /needs JSON text/);
});

test('the reference build still validates and compiles eagerly before writing a quoted JSON projection', () => {
  const catalog = { cards: [{ slug: 'example', title: '</script> δ' }], sources: [], coverage: [] },
    stories = [{ id: 'story-example' }],
    terms = { fixture: true },
    data = {
      formatVersion: 1,
      entries: [{ id: 'example', definition: 'a\u2028b & </script>' }],
      cardSlugs: ['example']
    },
    events = [],
    original = JSON.stringify(catalog);
  let context, written;
  const lookup = name => {
    if (name === './generated_io.cjs')
      return {
        writeGenerated(target, source) {
          events.push('write');
          written = { target, source };
        }
      };
    if (name === './quoted_data.cjs') return { quoteJSONText };
    if (name === 'node:path') return path;
    if (name === path.join(root, 'src/catalog.js')) {
      events.push('catalog');
      context.AtlasCatalog = catalog;
      return {};
    }
    if (name === path.join(root, 'src/math-index.js'))
      return {
        compile(input) {
          events.push('compile');
          assert.deepEqual(input.cards, catalog.cards);
          assert.equal(input.stories, stories);
          return data;
        }
      };
    if (name === path.join(root, 'src/story-library.js')) return { all: () => stories };
    if (name === path.join(root, 'src/math-terms.js')) return terms;
    if (name === './reference_authoring.cjs')
      return {
        validateReferenceAuthoring(input) {
          assert.equal(input, terms);
          events.push('validate');
        }
      };
    throw new Error('Unexpected reference-build dependency: ' + name);
  };
  context = vm.createContext({
    require: lookup,
    __dirname: path.join(root, 'tools'),
    process: { argv: ['node', 'build_math_index.cjs', 'fixture-output.js'] }
  });
  vm.runInContext(
    fs.readFileSync(new URL('../tools/build_math_index.cjs', import.meta.url), 'utf8'),
    context,
    { timeout: 1000 }
  );
  assert.deepEqual(events, ['catalog', 'validate', 'compile', 'write']);
  assert.equal(written.target, 'fixture-output.js');
  assert.match(written.source, /globalThis\.AtlasMathIndexData = JSON\.parse\(/);
  assert.doesNotMatch(written.source, /[&<>\u2028\u2029]/);
  const literal = written.source
    .split('globalThis.AtlasMathIndexData = JSON.parse(')[1]
    .trim()
    .replace(/\);$/, '');
  assert.equal(JSON.parse(literal), JSON.stringify(data));
  const runtime = vm.createContext({});
  vm.runInContext(written.source, runtime, { timeout: 1000 });
  assert.deepEqual(Object.keys(runtime), ['AtlasMathIndexData']);
  assert.deepEqual(JSON.parse(JSON.stringify(runtime.AtlasMathIndexData)), data);
  assert.equal(JSON.stringify(catalog), original);
});
