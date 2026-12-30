"""Rebuild a freshly packaged local candidate without reusing its delivery files."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
from zipfile import ZipFile

from check_generated import artifact_errors
from package_archive import ROOT, package_archive


def check_archive():
    expected = json.loads((ROOT / 'dist/web/build-manifest.json').read_text(encoding='utf-8'))
    with tempfile.TemporaryDirectory(prefix='qa-rebuild-', dir=ROOT) as scratch:
        folder = Path(scratch)
        archive = folder / 'candidate.zip'
        summary = package_archive(archive, rebuild=False)
        # Only unpack our own freshly generated ZIP. Leave out the application
        # and its generated projections so old output cannot mask a failed build.
        generated = {'START_HERE.html', 'src/catalog.js', 'src/math-index-data.js',
                     'src/formula-data.js', 'src/continuation-metadata.js',
                     'src/subject-inventory-data.js'}
        project = folder / 'math-cards'
        with ZipFile(archive) as bundle:
            for item in bundle.infolist():
                relative = Path(item.filename).relative_to('math-cards')
                if not (project / relative).resolve().is_relative_to(project):
                    raise ValueError('Unexpected archive entry')
                if relative.parts[0] in ('dist', 'export') or relative.as_posix() in generated:
                    continue
                bundle.extract(item, folder)
        result = subprocess.run([sys.executable, 'tools/build.py'], cwd=project,
                                check=True, stdout=subprocess.PIPE, text=True)
        build = json.loads(result.stdout)
        errors = artifact_errors(project)
        if errors:
            raise ValueError('\n'.join(errors))
        actual = json.loads((project / 'dist/web/build-manifest.json').read_text(encoding='utf-8'))
        # An empty output tree has no previous deployment to retain.
        for key in ('application_version', 'index_sha256', 'offline_sha256', 'assets'):
            if actual[key] != expected[key]:
                raise ValueError('Rebuilt archive differs in ' + key)
        return {'version': build['application_version'], 'files': summary['files'],
                'current_assets': len(actual['assets']), 'cards': build['cards'],
                'web': actual['index_sha256'], 'offline': actual['offline_sha256']}


if __name__ == '__main__':
    print(json.dumps(check_archive(), indent=2))
