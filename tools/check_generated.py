#!/usr/bin/env python3
"""Verify offline artifact bytes and reject generated changes after a CI build."""
from pathlib import Path
import argparse
import hashlib
import json
import subprocess
import sys
import re

ROOT = Path(__file__).resolve().parents[1]
GENERATED = ['src/catalog.js', 'src/math-index-data.js', 'src/formula-data.js', 'src/continuation-metadata.js', 'src/local-completion-data.js', 'src/local-completion-terms.js', 'src/subject-inventory-data.js', 'docs/EIGHT_BOOK_SUBJECT_MATRIX.csv', 'docs/ROADMAP_PROGRESS.md', 'docs/ATLAS_ROUTE_MATRIX.md', 'src/index.html',
             'dist', 'START_HERE.html', 'export', 'docs/NOTATION_COVERAGE_*.json']


def artifact_errors(root=ROOT):
    root = Path(root)
    try:
        manifest = json.loads((root / 'dist/build-manifest.json').read_text(encoding='utf-8'))
        html = (root / 'dist/index.html').read_bytes()
        standalone = (root / 'START_HERE.html').read_bytes()
    except (OSError, ValueError) as error:
        return ['Missing or invalid offline artifacts: ' + str(error)]
    errors = []
    if hashlib.sha256(html).hexdigest() != manifest.get('index_sha256'):
        errors.append('dist/index.html does not match its manifest SHA-256.')
    if standalone != html:
        errors.append('START_HERE.html differs from dist/index.html.')
    if b'\r\n' in html:
        errors.append('Generated HTML must use canonical LF line endings.')
    web = root / 'dist/web'
    if (web / 'build-manifest.json').is_file():
        errors.extend(web_artifact_errors(web, html))
    return errors


def web_artifact_errors(web, offline):
    """Only the explicitly built public package may be uploaded or previewed."""
    errors = []
    try:
        manifest = json.loads((web/'build-manifest.json').read_text(encoding='utf-8'))
        allowed = {'index.html', 'standalone.html', 'build-manifest.json', 'assets'}
        expected_assets = set()
        for item in [*manifest['assets'], *manifest.get('retained_assets', [])]:
            name = item['path']
            if not re.fullmatch(r'assets/(?:styles|runtime-\d+)-[0-9a-f]{64}\.(?:css|js)', name):
                errors.append('Unsafe or unknown web asset path.')
                continue
            target = web/name
            if not target.resolve().is_relative_to(web.resolve()):
                errors.append('A web asset escapes its package.')
                continue
            raw = target.read_bytes()
            if len(raw) != item['bytes'] or hashlib.sha256(raw).hexdigest() != item['sha256']:
                errors.append('Web asset hash/size mismatch: '+name)
            expected_assets.add(target.name)
        for item in web.iterdir():
            if item.name not in allowed:
                errors.append('Unexpected web package entry: '+item.name)
        for item in (web/'assets').iterdir():
            if item.name not in expected_assets or not item.is_file():
                errors.append('Unexpected web asset entry: '+item.name)
        if hashlib.sha256((web/'index.html').read_bytes()).hexdigest() != manifest['index_sha256']:
            errors.append('Web entry does not match its manifest.')
        standalone = (web/'standalone.html').read_bytes()
        if standalone != offline or hashlib.sha256(standalone).hexdigest() != manifest['offline_sha256']:
            errors.append('Web offline download differs from the standalone atlas.')
    except (OSError, ValueError, KeyError, TypeError) as error:
        errors.append('Invalid web package: '+str(error))
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--integrity-only', action='store_true')
    args = parser.parse_args()
    errors = artifact_errors()
    if not (ROOT/'dist/web/build-manifest.json').is_file():
        errors.append('The web package is missing. Run the complete build.')
    if not args.integrity_only:
        status = subprocess.run(['git', 'status', '--porcelain', '--untracked-files=all',
                                 '--', *GENERATED], cwd=ROOT, capture_output=True, text=True)
        if status.returncode:
            errors.append('Cannot inspect generated paths: ' + status.stderr.strip())
        elif status.stdout.strip():
            errors.append('Generated files differ from the committed build. Rebuild and commit:\n' + status.stdout.strip())
    if errors:
        print('\n'.join(errors), file=sys.stderr)
        return 1
    print('Offline artifact hashes and standalone parity match.' if args.integrity_only
          else 'Offline artifact hashes, standalone parity and generated-file state match.')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
