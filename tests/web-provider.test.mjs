import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('web family lookup skips unrelated providers and initializes each used family once', () => {
  const page = vm.createContext({});
  vm.runInContext(read('src/web-provider.js'), page);
  let calls = 0;
  const family = page.AtlasWebProvider(
    ['has', 'forSlug', 'linksFor', 'evaluate'],
    ['demo'],
    root => {
      calls++;
      root.privateExport = true;
      return {
        forSlug: () => root.dependency,
        linksFor: () => 'links',
        evaluate: value => value + 1
      };
    }
  );
  assert.ok(Object.isFrozen(family));
  assert.equal(family.has('demo'), true);
  assert.equal(family.has('constructor'), false);
  assert.equal(family.forSlug('other'), null);
  assert.equal(family.linksFor('other'), null);
  assert.equal(calls, 0);
  page.dependency = 'late adapter';
  assert.equal(family.forSlug('demo'), 'late adapter');
  assert.equal(family.linksFor('demo'), 'links');
  assert.equal(family.evaluate(4), 5);
  assert.equal(page.privateExport, undefined);
  assert.equal(calls, 1);
});

test('all web models, stories and previews agree with the full source application', () => {
  const source = vm.createContext({});
  const web = vm.createContext({ document: { getElementById: () => ({ textContent: '{}' }) } });
  const manifest = JSON.parse(read('dist/web/build-manifest.json'));
  const files = manifest.assets.filter(asset => asset.kind === 'script' && !asset.on_demand);
  for (const asset of files) {
    let script = read('dist/web/' + asset.path);
    // Stop before the DOM host, leaving all packaged modules in their real order.
    if (asset.sources.includes('app.js')) {
      const host = read('src/app.js');
      assert.ok(script.endsWith(host));
      script = script.slice(0, -host.length);
    }
    vm.runInContext(script, web);
    for (const name of asset.sources) {
      if (name === 'web-provider.js' || name === 'app.js' || name === 'web-data.js') continue;
      vm.runInContext(read('src/' + name), source, { filename: name });
    }
  }
  assert.equal(typeof web.AtlasWebProvider, 'function');
  const equal = (a, b, message) => assert.equal(JSON.stringify(a), JSON.stringify(b), message);
  equal(web.AtlasModules.choices(), source.AtlasModules.choices(), 'module order and titles');
  for (const { slug } of source.AtlasCatalog.cards) {
    const outputs = page => {
      const model = page.AtlasModels;
      const inputs = model.defaults(slug);
      return [
        inputs,
        model.evaluate(slug, inputs),
        page.AtlasStoryLibrary.forSlug(slug),
        page.AtlasStoryLibrary.linksFor(slug),
        page.AtlasCardPreviews.render(slug)
      ];
    };
    equal(outputs(web), outputs(source), slug);
  }
  equal(
    web.AtlasStoryLibrary.all().map(s => s.id),
    source.AtlasStoryLibrary.all().map(s => s.id),
    'story order'
  );
});
