"""Functional delivery/containment checks on disposable generated files only."""
import base64
import gzip
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from types import SimpleNamespace
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
import build as pipeline
from asset_manifest import CSS_ASSETS, JS_ASSETS
from web_catalog import compact_formulas, search_details, split_catalog
from web_delivery import build_web

TEMPLATE = '<!doctype html><html><head><!-- ATLAS_STYLES --></head><body><main></main><!-- ATLAS_SCRIPTS --></body></html>\n'


class DevelopmentAssets(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.styles, self.scripts = [], []
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'data-development' in attrs:
            if tag == 'link':
                self.styles.append(attrs.get('href'))
            elif tag == 'script':
                self.scripts.append(attrs.get('src'))


class AssetManifestTests(unittest.TestCase):
    def test_canonical_asset_lists_match_the_source_entry_and_existing_files(self):
        root = Path(__file__).resolve().parents[1]
        development = DevelopmentAssets((root/'src/index.html').read_text(encoding='utf-8'))
        self.assertEqual([name.split('?', 1)[0] for name in development.styles], list(CSS_ASSETS))
        self.assertEqual([name.split('?', 1)[0] for name in development.scripts], list(JS_ASSETS))
        for names, suffix in [(CSS_ASSETS, '.css'), (JS_ASSETS, '.js')]:
            self.assertEqual(len(names), len(set(names)))
            for name in names:
                with self.subTest(name=name):
                    self.assertEqual(Path(name).name, name)
                    self.assertEqual(Path(name).suffix, suffix)
                    self.assertTrue((root/'src'/name).is_file())

    def test_synchronize_replaces_stale_tags_in_manifest_order_and_is_idempotent(self):
        source = TEMPLATE.replace('<!-- ATLAS_STYLES -->', '<link href="stale.css" data-development>\n<link href="duplicate.css" data-development>\n<!-- ATLAS_STYLES -->')
        source = source.replace('<!-- ATLAS_SCRIPTS -->', '<script src="stale.js" data-development></script>\n<script src="duplicate.js" data-development></script>\n<!-- ATLAS_SCRIPTS -->')
        source = source.replace('</head>', '<link rel="icon" href="keep.svg"></head>')
        synchronized = pipeline.synchronize_development_assets(source, '1.2.3')
        development = DevelopmentAssets(synchronized)
        self.assertEqual(development.styles, [name+'?v=1.2.3' for name in CSS_ASSETS])
        self.assertEqual(development.scripts, [name+'?v=1.2.3' for name in JS_ASSETS])
        self.assertEqual(pipeline.synchronize_development_assets(synchronized, '1.2.3'), synchronized)
        self.assertIn('<link rel="icon" href="keep.svg">', synchronized)
        self.assertEqual(synchronized.count('<!-- ATLAS_STYLES -->'), 1)
        self.assertEqual(synchronized.count('<!-- ATLAS_SCRIPTS -->'), 1)
        for marker in ['stale.css', 'duplicate.css', 'stale.js', 'duplicate.js']:
            self.assertNotIn(marker, synchronized)

    def test_build_uses_the_same_order_for_development_offline_and_web(self):
        # Execute delivery assembly against tiny disposable source fixtures.
        # Content compilers are outside this test and never run.
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root/'src'
            source.mkdir()
            template = TEMPLATE.replace('<!-- ATLAS_STYLES -->', '<link href="stale.css" data-development>\n<!-- ATLAS_STYLES -->')
            template = template.replace('<!-- ATLAS_SCRIPTS -->', '<script src="stale.js" data-development></script>\n<!-- ATLAS_SCRIPTS -->')
            (source/'index.html').write_text(template, encoding='utf-8')
            for name in [*CSS_ASSETS, *JS_ASSETS]:
                (source/name).write_text('/* '+name+' */\n', encoding='utf-8')
            catalog = {'cards': [], 'build_version': '1.2.3', 'schema_version': '0.1.0'}
            with patch.object(pipeline, 'ROOT', root), \
                    patch.object(pipeline, 'build_continuation_metadata'), \
                    patch.object(pipeline, 'load_catalog', return_value=catalog), \
                    patch.object(pipeline, 'build_export', return_value={'document_count': 0}), \
                    patch.object(pipeline.subprocess, 'run', return_value=SimpleNamespace(stdout='Route fixture\n')):
                pipeline.build()
            development = DevelopmentAssets((source/'index.html').read_text(encoding='utf-8'))
            self.assertEqual(development.styles, [name+'?v=1.2.3' for name in CSS_ASSETS])
            self.assertEqual(development.scripts, [name+'?v=1.2.3' for name in JS_ASSETS])
            offline = (root/'dist/index.html').read_bytes()
            self.assertEqual((root/'START_HERE.html').read_bytes(), offline)
            self.assertEqual((root/'dist/web/standalone.html').read_bytes(), offline)
            self.assertNotIn(b'data-development', offline)
            text = offline.decode('utf-8')
            self.assertEqual(re.search(r'<style>\n(.*?)\n</style>', text, re.DOTALL)[1], '\n'.join((source/name).read_text(encoding='utf-8') for name in CSS_ASSETS))
            self.assertEqual(re.search(r'<script>\n(.*?)\n</script>', text, re.DOTALL)[1], '\n'.join((source/name).read_text(encoding='utf-8') for name in JS_ASSETS))
            web = json.loads((root/'dist/web/build-manifest.json').read_text(encoding='utf-8'))
            self.assertEqual([name for asset in web['assets'] if asset['kind'] == 'style' for name in asset['sources']], list(CSS_ASSETS))
            self.assertEqual([name for asset in web['assets'] if asset['kind'] == 'script' for name in asset['sources']], list(JS_ASSETS))
            for asset in web['assets']:
                self.assertEqual((root/'dist/web'/asset['path']).read_bytes(), b'\n'.join((source/name).read_text(encoding='utf-8').encode('utf-8') for name in asset['sources']))


class WebCatalogTests(unittest.TestCase):
    def test_web_search_keeps_secondary_definition_fields(self):
        catalog = {'cards': [{
            'slug': 'example', 'title': 'Example', 'grammar': {}, 'examples': [],
            'review': {}, 'history': {}, 'interactive': {},
            'definition': {'setting': 'triangles', 'domain_notes': 'bounded',
                           'proof_status': 'established', 'source_refs': ['geometry']}
        }]}
        compact, _ = split_catalog(catalog)
        subprocess.run(['node', '-e', """
            const assert = require('node:assert/strict');
            const search = require('./src/atlas-search.js');
            let details;
            globalThis.AtlasWebData = {installSearch: data => {details = data}};
            require('node:vm').runInThisContext(require('node:fs').readFileSync(0, 'utf8'));
            const {cards} = globalThis.AtlasCatalog;
            const api = search.create({cards, index: {search: () => []},
                searchDetails: card => details[card.slug]});
            const hits = api.search('bounded triangles established geometry', {kind: 'card'});
            assert.deepEqual(hits.map(hit => hit.id), ['example']);
            assert.deepEqual(cards[0].definition, {setting: 'triangles'});
        """], input=compact + search_details(catalog), cwd=pipeline.ROOT, check=True, capture_output=True)

    def test_web_formulas_share_mathml_and_keep_both_lookups(self):
        catalog = pipeline.load_catalog()
        source = (pipeline.ROOT/'src/formula-data.js').read_bytes()
        compact = compact_formulas(source, catalog)
        self.assertLess(len(compact), len(source) * 0.65)
        self.assertLess(len(gzip.compress(compact, 1)), len(gzip.compress(source, 1)) * 0.75)
        # Exercise the emitted classic script against the actual web summaries.
        summary, _ = split_catalog(catalog)
        subprocess.run(['node', '-e', """
            const assert = require('node:assert/strict');
            require('./src/formula-data.js');
            const expected = globalThis.AtlasFormulaData;
            delete globalThis.AtlasFormulaData;
            require('node:vm').runInThisContext(require('node:fs').readFileSync(0, 'utf8'));
            assert.deepEqual(globalThis.AtlasFormulaData, expected);
        """], input=summary + compact, cwd=pipeline.ROOT, check=True, capture_output=True)

    def test_web_formula_projection_preserves_quoted_text_and_rejects_drift(self):
        catalog = {'cards': [{'slug': 'a', 'definition': {'formal_latex': 'x'}}]}
        markup = '<math>δ "</ScRiPt>\u2028\u2029</math>'
        data = {'formatVersion': 1, 'bySlug': {'a': markup}, 'byExpression': {'x': markup}}

        def project():
            return compact_formulas(('globalThis.AtlasFormulaData = ' + json.dumps(data) + ';').encode(), catalog)

        compact = project().decode()
        self.assertNotIn('</script', compact.lower())
        self.assertNotIn('\u2028', compact)
        self.assertNotIn('\u2029', compact)
        payload = compact.split('JSON.parse(', 1)[1].split(');\n', 1)[0]
        self.assertEqual(json.loads(json.loads(payload))['byExpression'], data['byExpression'])
        data['byExpression']['x'] = 'different'
        with self.assertRaisesRegex(ValueError, 'lookup mismatch'):
            project()
        data['bySlug']['extra'] = markup
        with self.assertRaisesRegex(ValueError, 'do not match the catalog'):
            project()
        with self.assertRaises(ValueError):
            compact_formulas(b'globalThis.AtlasFormulaData = execute();', catalog)

    def test_every_lesson_reassembles_exactly_and_learning_paths_start_without_a_pack(self):
        catalog = pipeline.load_catalog()
        original = pipeline.catalog_script(catalog)
        compact, packs = split_catalog(catalog)
        self.assertEqual(original, pipeline.catalog_script(catalog))
        self.assertLess(len(gzip.compress(compact, 1)), 480_000)
        search = search_details(catalog).decode().removeprefix('globalThis.AtlasWebData.installSearch(JSON.parse(')
        queries = json.loads(json.loads(search.removesuffix('));\n')))
        summary = json.loads(json.loads(compact.decode().split('JSON.parse(', 1)[1].removesuffix(');\n')))
        self.assertEqual([row['slug'] for row in summary['cards']], [row['slug'] for row in catalog['cards']])
        paths = subprocess.run(
            ['node', '-e', """const cards = JSON.parse(require('fs').readFileSync(0, 'utf8'));
                const {paths} = require('./src/learning-paths.js').create({cards});
                console.log(JSON.stringify(paths.map(path => path.steps[0].slug)));"""],
            input=json.dumps([{'slug': c['slug'], 'title': c['title']} for c in summary['cards']]),
            cwd=pipeline.ROOT, capture_output=True, text=True, check=True)
        immediate = {c['slug'] for c in summary['cards'] if 'webPack' not in c}
        self.assertEqual(immediate, set(json.loads(paths.stdout)))
        details = {}
        for key, (_, raw) in packs.items():
            self.assertLess(len(gzip.compress(raw, 1)), 160_000)
            prefix = f"globalThis.AtlasWebData.install('{key}', JSON.parse("
            for card in json.loads(json.loads(raw.decode().removeprefix(prefix).removesuffix('));\n'))):
                self.assertNotIn(card['slug'], details)
                details[card['slug']] = (key, card)
        for row, card in zip(summary['cards'], catalog['cards']):
            if 'webPack' not in row:
                self.assertEqual(row, card)
                continue
            self.assertEqual(details.pop(row['slug']), (row['webPack'], card))
            for key in ('id', 'slug', 'revision', 'connections', 'source_refs'):
                self.assertEqual(row[key], card[key])
            self.assertNotIn('grammar', row)
            query = queries.pop(row['slug'])
            extras = query['definitionExtras']
            self.assertEqual(extras, {key: card['definition'][key] for key in
                             ('domain_notes', 'proof_status', 'source_refs') if key in card['definition']})
            self.assertTrue(row['definition'].keys().isdisjoint(extras))
            self.assertEqual({**row['definition'], **extras}, card['definition'])
            self.assertEqual(query['grammar']['symbols'], card['grammar']['symbols'])
            self.assertEqual(query['examples'], [
                {k: example[k] for k in ('title', 'setting', 'interpretation') if k in example}
                for example in card['examples']])
            self.assertTrue(all(set(example) == {'id'} for example in row['examples']))
            self.assertNotIn('expected_cases', row['interactive'])
            self.assertEqual([e['id'] for e in row['examples']], [e['id'] for e in card['examples']])
        self.assertFalse(details)
        self.assertFalse(queries)


class WebDeliveryTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.root = Path(self.directory.name)
        self.source = self.root / 'source'
        self.source.mkdir()
        self.output = self.root / 'web'
        self.css = self.source / 'skin.css'
        self.css.write_text('body { color: teal; }\n', encoding='utf-8')
        self.scripts = []
        for number in range(3):
            path = self.source / f'step-{number}.js'
            path.write_text(f'window.steps.push({number});\n', encoding='utf-8')
            self.scripts.append(path)
        self.offline = '<html>δ · standalone\r\n</html>'.encode('utf-8')

    def build(self, **options):
        return build_web(self.output, TEMPLATE, [self.css], self.scripts, '0.34.0', self.offline, **options)

    def test_order_hashes_native_defer_and_exact_offline_download(self):
        manifest = self.build(chunk_bytes=40)
        index = (self.output / 'index.html').read_bytes()
        self.assertEqual(hashlib.sha256(index).hexdigest(), manifest['index_sha256'])
        self.assertEqual((self.output / 'standalone.html').read_bytes(), self.offline)
        self.assertEqual(hashlib.sha256(self.offline).hexdigest(), manifest['offline_sha256'])
        scripts = [asset for asset in manifest['assets'] if asset['kind'] == 'script']
        self.assertEqual([name for asset in scripts for name in asset['sources']], [p.name for p in self.scripts])
        self.assertEqual(re.findall(r'<script defer src="([^"]+)"', index.decode()), [a['path'] for a in scripts])
        for asset in manifest['assets']:
            raw = (self.output / asset['path']).read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), asset['sha256'])
            self.assertEqual(len(raw), asset['bytes'])
            self.assertIn(base64.b64encode(hashlib.sha256(raw).digest()).decode(), index.decode())
        self.assertNotIn(str(self.root), json.dumps(manifest))
        self.assertNotIn(b'window.steps', index)
        self.assertNotIn(b'ATLAS_SCRIPTS', index)

    def test_web_only_packs_are_discoverable_by_integrity_but_never_startup_tags(self):
        self.scripts = [self.source / name for name in ('catalog.js', 'math-index-data.js', 'app.js')]
        for path in self.scripts:
            path.write_bytes(path.name.encode())
        card = {'slug': 'detail', 'review': {}, 'history': {}, 'grammar': {}, 'examples': [],
                'interactive': {}, 'title': '</script> & \u2028'}
        manifest = self.build(catalog={'cards': [card]})
        html = (self.output/'index.html').read_text(encoding='utf-8')
        descriptors = json.loads(re.search(r'<script type="application/json" id="atlas-packs">(.*?)</script>', html)[1])
        eager = [a for a in manifest['assets'] if a['kind'] == 'script' and 'on_demand' not in a]
        self.assertEqual([name for a in eager for name in a['sources']], ['catalog.js', 'web-data.js', 'app.js'])
        self.assertEqual(re.findall(r'<script defer src="([^"]+)"', html), [a['path'] for a in eager])
        preloaded = re.findall(r'<link rel="preload" as="script" href=([^>]+)>', html)
        self.assertEqual(preloaded, re.findall(r'<script defer src=([^>]+)>', html))
        self.assertEqual(len(preloaded), len(eager))
        self.assertLess(html.rindex('rel="preload"'), html.index('id="atlas-packs"'))
        self.assertLess(html.index('id="atlas-packs"'), html.index('<script defer'))
        deferred = {a['on_demand']: a for a in manifest['assets'] if 'on_demand' in a}
        self.assertEqual(set(deferred), set(descriptors))
        self.assertEqual(len(deferred), 2)
        self.assertEqual((self.output/deferred['index']['path']).read_bytes(),
                         self.scripts[1].read_bytes() + b'\n' + search_details({'cards': [card]}))
        for key, asset in deferred.items():
            raw = (self.output/asset['path']).read_bytes()
            digest = base64.b64encode(hashlib.sha256(raw).digest()).decode()
            self.assertEqual(descriptors[key], {'src': asset['path'], 'integrity': 'sha256-' + digest})
            self.assertNotIn(b'</script>', raw)
        self.assertEqual((self.output/'standalone.html').read_bytes(), self.offline)

    def test_repeated_build_keeps_identical_bytes_and_mtimes(self):
        first = self.build(chunk_bytes=40)
        files = [self.output / name for name in ['index.html', 'standalone.html', 'build-manifest.json']] + [self.output / a['path'] for a in first['assets']]
        before = [(p.read_bytes(), p.stat().st_mtime_ns) for p in files]
        self.assertEqual(self.build(chunk_bytes=40), first)
        self.assertEqual([(p.read_bytes(), p.stat().st_mtime_ns) for p in files], before)

    def test_entry_only_edit_retains_assets_used_by_preceding_cached_page(self):
        first = self.build()
        self.scripts[0].write_text('window.updated=true;', encoding='utf-8')
        second = self.build()
        self.assertTrue(second['retained_assets'])
        edited = build_web(self.output, TEMPLATE.replace('<main>', '<main id="main">'),
                           [self.css], self.scripts, '0.35.0-rc.1', self.offline)
        self.assertNotEqual(edited['index_sha256'], second['index_sha256'])
        self.assertEqual(edited['retained_assets'], second['retained_assets'])
        for asset in first['assets']:
            raw = (self.output / asset['path']).read_bytes()
            self.assertEqual(hashlib.sha256(raw).hexdigest(), asset['sha256'])

    def test_oversized_file_remains_whole_and_later_scripts_stay_ordered(self):
        self.scripts[1].write_text('x' * 100, encoding='utf-8')
        manifest = self.build(chunk_bytes=40)
        scripts = [a for a in manifest['assets'] if a['kind'] == 'script']
        self.assertEqual([a['sources'] for a in scripts], [[p.name] for p in self.scripts])
        self.assertEqual(scripts[1]['bytes'], 100)
        self.assertEqual((self.output / scripts[1]['path']).read_bytes(), b'x' * 100)

    def test_source_line_endings_are_canonical_but_offline_bytes_are_not_rewritten(self):
        self.scripts[0].write_bytes('const name = "δ";\r\n'.encode('utf-8'))
        manifest = self.build()
        script = next(a for a in manifest['assets'] if a['kind'] == 'script')
        self.assertNotIn(b'\r\n', (self.output / script['path']).read_bytes())
        self.assertEqual((self.output / 'standalone.html').read_bytes(), self.offline)

    def test_incomplete_inputs_do_not_replace_a_previous_delivery(self):
        self.build()
        before = (self.output / 'index.html').read_bytes()
        self.scripts[1].unlink()
        with self.assertRaises(FileNotFoundError):
            self.build()
        self.assertEqual((self.output / 'index.html').read_bytes(), before)

    def test_invalid_templates_and_repeated_sources_are_rejected_before_writing(self):
        for template in [TEMPLATE.replace('<!-- ATLAS_STYLES -->', ''), TEMPLATE + '<!-- ATLAS_SCRIPTS -->', TEMPLATE + '<script data-development></script>']:
            with self.assertRaises(ValueError):
                build_web(self.output, template, [self.css], self.scripts, '0.34.0', self.offline)
        with self.assertRaises(ValueError):
            build_web(self.output, TEMPLATE, [self.css], self.scripts * 2, '0.34.0', self.offline)
        self.assertFalse(self.output.exists())

    def test_cached_previous_html_keeps_its_assets_until_another_different_build(self):
        first = self.build(chunk_bytes=40)
        old_index = (self.output / 'index.html').read_text(encoding='utf-8')
        outside = self.root / 'do-not-touch.js'
        outside.write_bytes(b'outside')
        unknown = self.output / 'assets' / 'author-owned.js'
        unknown.write_bytes(b'author')
        old = next(a['path'] for a in first['assets'] if a['kind'] == 'script')
        first['assets'].extend([{'path': '../do-not-touch.js'}, {'path': 'assets/author-owned.js'}])
        (self.output / 'build-manifest.json').write_text(json.dumps(first), encoding='utf-8')
        self.scripts[0].write_text('window.changed = true;\n', encoding='utf-8')
        second = self.build(chunk_bytes=40)
        self.assertTrue((self.output / old).exists())
        self.assertEqual([a['path'] for a in second['retained_assets']], [old])
        self.assertNotIn(old, (self.output / 'index.html').read_text(encoding='utf-8'))
        for retained in second['retained_assets']:
            self.assertEqual(hashlib.sha256((self.output / retained['path']).read_bytes()).hexdigest(), retained['sha256'])
        for relative in re.findall(r'(?:src|href)="(assets/[^"]+)"', old_index):
            self.assertTrue((self.output / relative).is_file(), relative)
        unchanged = self.build(chunk_bytes=40)
        self.assertEqual(unchanged, second, 'An identical build does not advance the retention generation')
        self.assertTrue((self.output / old).exists())
        new_previous = [a['path'] for a in second['assets'] if a['kind'] == 'script'][0]
        self.scripts[0].write_text('window.changedAgain = true;\n', encoding='utf-8')
        third = self.build(chunk_bytes=40)
        self.assertFalse((self.output / old).exists())
        self.assertTrue((self.output / new_previous).exists())
        self.assertIn(new_previous, [a['path'] for a in third['retained_assets']])
        self.assertFalse(set(a['path'] for a in third['assets']) & set(a['path'] for a in third['retained_assets']))
        self.assertEqual(outside.read_bytes(), b'outside')
        self.assertEqual(unknown.read_bytes(), b'author')

    def test_retained_manifest_paths_cannot_delete_outside_or_unknown_files(self):
        first = self.build(chunk_bytes=40)
        outside = self.root / 'outside.js'
        outside.write_bytes(b'outside')
        unknown = self.output / 'assets' / 'author-owned.js'
        unknown.write_bytes(b'author')
        first['retained_assets'] = [{'path': '../outside.js'}, {'path': 'assets/author-owned.js'}]
        (self.output / 'build-manifest.json').write_text(json.dumps(first), encoding='utf-8')
        self.scripts[0].write_text('window.updated = true;\n', encoding='utf-8')
        self.build(chunk_bytes=40)
        self.assertEqual(outside.read_bytes(), b'outside')
        self.assertEqual(unknown.read_bytes(), b'author')

    def test_redirected_assets_directory_cannot_write_outside_the_output(self):
        self.output.mkdir()
        outside = self.root / 'outside'
        outside.mkdir()
        try:
            (self.output / 'assets').symlink_to(outside, target_is_directory=True)
        except OSError:
            self.skipTest('Directory symlinks are unavailable for this process.')
        with self.assertRaises(ValueError):
            self.build()
        self.assertEqual(list(outside.iterdir()), [])


if __name__ == '__main__':
    unittest.main()
