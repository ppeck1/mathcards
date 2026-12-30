"""Build a deterministic HTTP delivery beside the portable offline document.

Classic deferred scripts retain source order. Chunks stop at file boundaries;
an oversized data file stays intact. The manifest is written last. Individual
writes are atomic, but a multi-file build is not a filesystem transaction.
"""
from __future__ import annotations

import base64
import hashlib
import html
import json
from pathlib import Path
import re
import subprocess
from typing import Sequence

from generated_io import write_generated
from web_catalog import compact_formulas, search_details, split_catalog

_OWNED_ASSET = re.compile(r"assets/(?:styles-[0-9a-f]{64}\.css|runtime-[0-9]{3,}-[0-9a-f]{64}\.js)\Z")


def _digest(raw: bytes) -> str:
    return hashlib.sha256(raw).hexdigest()


def _integrity(record):
    return 'sha256-' + base64.b64encode(bytes.fromhex(record['sha256'])).decode('ascii')


def web_entry(template: str) -> str:
    """Keep download status and recovery exclusive to the HTTP entry."""
    loader = (Path(__file__).resolve().parents[1]/'src/web-loading.js').read_text(encoding='utf-8')
    if '</script' in loader.lower():
        raise ValueError('Unexpected closing script tag in the startup helper.')
    entry = template.replace('<main id="main" tabindex="-1"></main>',
                             '<main id="main" tabindex="-1"><p role="status">Opening the atlas…</p>'
                             '<noscript>Enable JavaScript to use the interactive lessons.</noscript></main>')
    entry = entry.replace(' Works offline</span>', ' Offline file available</span>')
    entry = entry.replace('</footer>', '<a class="offline-download" href="standalone.html" download="Mathcards.html">Download the offline atlas</a></footer>')
    return entry.replace('<!-- ATLAS_SCRIPTS -->', '<script>\n' + loader + '\n</script>\n<!-- ATLAS_SCRIPTS -->')


def _owned_record(record) -> bool:
    if not isinstance(record, dict) or not isinstance(record.get('path'), str):
        return False
    relative = record['path']
    if not _OWNED_ASSET.fullmatch(relative):
        return False
    expected = relative.rsplit('-', 1)[1].split('.')[0]
    return (record.get('sha256') == expected
            and record.get('kind') == ('style' if relative.endswith('.css') else 'script')
            and type(record.get('bytes')) is int and record['bytes'] >= 0
            and isinstance(record.get('sources'), list)
            and all(isinstance(source, str) for source in record['sources']))


def _records(manifest, key):
    value = manifest.get(key, []) if isinstance(manifest, dict) else []
    return value if isinstance(value, list) else []


def _target(root: Path, relative: str) -> Path:
    target = root / relative
    if not target.resolve().is_relative_to(root) or target.is_symlink():
        raise ValueError('Generated web files must stay inside the output directory.')
    return target


def _sources(paths: Sequence[Path | str], extension: str) -> list[tuple[str, bytes]]:
    if isinstance(paths, (str, bytes, Path)):
        raise TypeError('Pass an ordered sequence of source paths.')
    result, seen = [], set()
    for value in paths:
        path = Path(value)
        resolved = path.resolve()
        if path.suffix != extension or resolved in seen:
            raise ValueError('Source files need distinct paths and the expected extension.')
        seen.add(resolved)
        result.append((path.name, path.read_text(encoding='utf-8').encode('utf-8')))
    return result


def _chunks(sources: list[tuple[str, bytes]], budget: int):
    current, size = [], 0
    for source in sources:
        extra = len(source[1]) + (1 if current else 0)
        if current and size + extra > budget:
            yield current
            current, size = [], 0
        current.append(source)
        size += len(source[1]) + (1 if len(current) > 1 else 0)
    if current:
        yield current


def _web_providers(scripts, slugs):
    """Wrap installed families as static functions. No browser code generation."""
    files = [name for name, _ in scripts]
    if 'card-previews.js' not in files:
        return scripts
    here = Path(__file__).resolve().parent
    query = {'files': files[:files.index('card-previews.js')], 'slugs': slugs}
    raw = subprocess.check_output(['node', str(here/'web_providers.cjs')],
                                  input=json.dumps(query).encode('utf-8'))
    families = json.loads(raw)
    result = _sources([here.parent/'src/web-provider.js'], '.js')
    for name, code in scripts:
        if name in families:
            record = families[name]
            export = record['name']
            keys = json.dumps(record['keys'], separators=(',', ':'))
            members = json.dumps(record['members'], separators=(',', ':'))
            start = f'globalThis.{export}=globalThis.AtlasWebProvider({keys},{members},function(globalThis){{\n'
            end = f'\nreturn globalThis.{export};\n}});'
            code = start.encode('utf-8') + code + end.encode('utf-8')
        result.append((name, code))
    return result


def build_web(output: Path | str, source_template: str,
              css_files: Sequence[Path | str], js_files: Sequence[Path | str],
              version: str, offline_html: bytes | str, *, chunk_bytes: int = 512 * 1024,
              catalog: dict | None = None) -> dict:
    """Write web/index, ordered hashed assets and an identical offline download.

    The caller supplies the stamped template after removing development tags.
    Inputs are read and checked before any output is changed. Cleanup can remove
    only manifest-owned generated asset names within this output's assets
    directory. One prior different build's assets remain available for cached
    HTML; repeated identical builds do not consume this retention generation.
    Unknown files and paths outside that directory are untouched.
    """
    if not isinstance(source_template, str):
        raise TypeError('The web template must be text.')
    if any(source_template.count(marker) != 1 for marker in ('<!-- ATLAS_STYLES -->', '<!-- ATLAS_SCRIPTS -->')):
        raise ValueError('The web template needs one styles and one scripts placeholder.')
    if 'data-development' in source_template:
        raise ValueError('Remove development asset tags before building the web page.')
    if not isinstance(version, str) or not re.fullmatch(r'[0-9A-Za-z][0-9A-Za-z._+\-]{0,63}', version):
        raise ValueError('Use a plain application version.')
    if isinstance(chunk_bytes, bool) or not isinstance(chunk_bytes, int) or chunk_bytes < 1:
        raise ValueError('The chunk budget must be a positive byte count.')
    offline = offline_html.encode('utf-8') if isinstance(offline_html, str) else offline_html
    if not isinstance(offline, bytes):
        raise TypeError('The offline document must be UTF-8 text or exact bytes.')
    styles, scripts = _sources(css_files, '.css'), _sources(js_files, '.js')
    if not scripts:
        raise ValueError('A web application needs at least one script source.')
    packs = {}
    if catalog and catalog['cards']:
        names = [name for name, _ in scripts]
        compact, packs = split_catalog(catalog)
        scripts[names.index('catalog.js')] = ('catalog.js', compact)
        if 'formula-data.js' in names:
            index = names.index('formula-data.js')
            name, raw = scripts[index]
            scripts[index] = (name, compact_formulas(raw, catalog))
        position = names.index('math-index-data.js')
        name, raw = scripts[position]
        packs['index'] = (name, raw + b'\n' + search_details(catalog))
        helper = Path(__file__).resolve().parents[1]/'src/web-data.js'
        scripts[position] = (helper.name, helper.read_text(encoding='utf-8').encode('utf-8'))
        scripts = _web_providers(scripts, [card['slug'] for card in catalog['cards']])
    root = Path(output).resolve()
    if (root / 'assets').resolve().parent != root:
        raise ValueError('The assets directory must not redirect outside the web output.')
    manifest_target = _target(root, 'build-manifest.json')
    try:
        previous = json.loads(manifest_target.read_text(encoding='utf-8'))
    except (OSError, ValueError):
        previous = {}
    assets, payloads = [], {}

    def asset(kind: str, sources: list[tuple[str, bytes]], number: int | None = None):
        raw = b'\n'.join(source[1] for source in sources)
        digest = _digest(raw)
        relative = ('assets/styles-' + digest + '.css') if kind == 'style' else (
            'assets/runtime-' + str(number).zfill(3) + '-' + digest + '.js')
        assets.append({'path': relative, 'kind': kind, 'sha256': digest,
                       'bytes': len(raw), 'sources': [source[0] for source in sources]})
        payloads[relative] = raw

    if styles:
        asset('style', styles)
    for number, chunk in enumerate(_chunks(scripts, chunk_bytes)):
        asset('script', chunk, number)
    descriptors = {}
    for key, source in packs.items():
        asset('script', [source], len(assets))
        record = assets[-1]
        record['on_demand'] = key
        descriptors[key] = {'src': record['path'], 'integrity': _integrity(record)}

    def tag(record, *, preload=False):
        common = ' integrity="' + _integrity(record) + '" crossorigin="anonymous"'
        path = html.escape(record['path'], quote=True)
        if preload:
            return '<link rel="preload" as="script" href="' + path + '"' + common + '>'
        return '<link rel="stylesheet" href="' + path + '"' + common + '>' if record['kind'] == 'style' else (
            '<script defer src="' + path + '"' + common + '></script>')

    # Start the runtime alongside CSS, before the stylesheet-blocked recovery
    # helper. Matching URL, integrity and credentials lets defer reuse each fetch.
    eager = [item for item in assets if item['kind'] == 'script' and 'on_demand' not in item]
    head = [tag(item) for item in assets if item['kind'] == 'style']
    head.extend(tag(item, preload=True) for item in eager)
    index = source_template.replace('<!-- ATLAS_STYLES -->', '\n'.join(head))
    tags = [tag(item) for item in eager]
    if descriptors:
        data = json.dumps(descriptors, sort_keys=True, separators=(',', ':'))
        tags.insert(0, '<script type="application/json" id="atlas-packs">' + data + '</script>')
    index = index.replace('<!-- ATLAS_SCRIPTS -->', '\n'.join(tags)).encode('utf-8')
    current = set(payloads)
    # Editing only the entry page must not discard the last distinct asset set.
    same_assets = {record.get('path') for record in _records(previous, 'assets')
                   if isinstance(record, dict)} == current
    prior = _records(previous, 'retained_assets' if same_assets else 'assets')
    retained = {}
    for record in prior:
        if _owned_record(record) and record['path'] not in current:
            retained.setdefault(record['path'], record)
    manifest = {'format_version': 1, 'application_version': version,
                'delivery': 'ordered-external-assets', 'chunk_target_bytes': chunk_bytes,
                'index_sha256': _digest(index), 'offline_path': 'standalone.html',
                'offline_sha256': _digest(offline), 'assets': assets,
                'retained_assets': list(retained.values())}
    # Validate every path before replacing the first generated file.
    for relative in [*payloads, 'index.html', 'standalone.html']:
        _target(root, relative)
    for relative, raw in payloads.items():
        write_generated(_target(root, relative), raw)
    write_generated(_target(root, 'standalone.html'), offline)
    write_generated(_target(root, 'index.html'), index)
    write_generated(manifest_target, json.dumps(manifest, indent=2, sort_keys=True) + '\n')
    kept = current | retained.keys()
    for record in _records(previous, 'retained_assets'):
        relative = record.get('path') if isinstance(record, dict) else None
        if not _owned_record(record) or relative in kept:
            continue
        candidate = root / relative
        if candidate.resolve().parent != (root / 'assets').resolve() or candidate.is_symlink():
            continue
        try:
            candidate.unlink()
        except FileNotFoundError:
            pass
    return manifest
