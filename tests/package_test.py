import hashlib
from contextlib import nullcontext
import json
from pathlib import Path
import sys
import tempfile
import unittest
from types import SimpleNamespace
from unittest.mock import patch
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'tools'))
import package_archive as Pack


class PublicPackage(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)
        (self.root/'src').mkdir()
        (self.root/'src/app.js').write_text('globalThis.fixture=true;\n', encoding='utf-8')
        (self.root/'README.md').write_text('Public fixture\n', encoding='utf-8')
        (self.root/'dist').mkdir()
        self.offline = b'<!doctype html><main>Public offline fixture</main>'
        (self.root/'dist/index.html').write_bytes(self.offline)
        (self.root/'START_HERE.html').write_bytes(self.offline)
        (self.root/'dist/build-manifest.json').write_text(json.dumps({'index_sha256': hashlib.sha256(self.offline).hexdigest()}), encoding='utf-8')

    def test_declared_roots_and_private_file_types_bound_the_archive(self):
        (self.root/'private-notes').mkdir()
        (self.root/'private-notes/observation.json').write_text('private', encoding='utf-8')
        (self.root/'src/qa-review').mkdir()
        (self.root/'src/qa-review/observation.json').write_text('private', encoding='utf-8')
        (self.root/'src/.env.production').write_text('private', encoding='utf-8')
        (self.root/'src/.npmrc').write_text('private', encoding='utf-8')
        (self.root/'src/identity.pem').write_text('private', encoding='utf-8')
        (self.root/'docs/publishing').mkdir(parents=True)
        (self.root/'docs/publishing/draft.md').write_text('private', encoding='utf-8')
        (self.root/'docs/public.md').write_text('public', encoding='utf-8')
        names = [path.relative_to(self.root).as_posix() for path in Pack.public_files(self.root)]
        self.assertEqual(names, ['README.md', 'dist/build-manifest.json', 'dist/index.html', 'docs/public.md', 'src/app.js'])
        for path in ['.local', 'src/.local', 'docs/publishing', 'docs/Publishing', 'tools/node_modules', 'src/qa-private', 'src/.ssh']:
            self.assertFalse(Pack.allowed_directory(Path(path)))

    def test_private_directories_are_pruned_before_metadata_or_descent(self):
        original_scan, original_link = Pack.os.scandir, Pack.link_like
        inspected = []

        def guarded_link(path):
            inspected.append(path.name)
            self.assertNotIn(path.name, ['.local', 'qa-review'])
            return original_link(path)

        def guarded_scan(folder):
            self.assertNotIn(Path(folder).name, ['.local', 'qa-review'])
            if Path(folder) == self.root/'src':
                return nullcontext([SimpleNamespace(name=name) for name in ['.local', 'qa-review', 'app.js']])
            return original_scan(folder)

        with patch.object(Pack.os, 'scandir', guarded_scan), patch.object(Pack, 'link_like', guarded_link):
            names = Pack.public_files(self.root)
        self.assertIn(self.root/'src/app.js', names)
        self.assertNotIn('.local', inspected)

    def test_private_archive_destination_is_rejected_before_stat_or_build(self):
        with patch.object(Pack, 'build_application', side_effect=AssertionError('Do not build.')), patch.object(Path, 'is_symlink', side_effect=AssertionError('Do not stat private output.')):
            with self.assertRaisesRegex(ValueError, 'private state folders'):
                Pack.package_archive(self.root/'.local/release.zip', root=self.root)

    def test_missing_or_linked_inputs_are_inspected_without_following_exists(self):
        with patch.object(Path, 'exists', side_effect=AssertionError('Do not follow links to check existence.')):
            self.assertIn(self.root/'src/app.js', Pack.public_files(self.root))

    def test_linked_public_inputs_are_refused_without_following_the_target(self):
        (self.root/'src/linked').mkdir()
        original = Pack.link_like
        with patch.object(Pack, 'link_like', lambda path: path.name == 'linked' or original(path)):
            with self.assertRaisesRegex(ValueError, 'filesystem links'):
                Pack.public_files(self.root)

    def test_linked_artifact_root_is_rejected_before_artifact_reads_or_compiler_import(self):
        original = Pack.link_like
        with patch.object(Pack, 'link_like', lambda path: path == self.root/'dist' or original(path)), patch.object(Pack, 'artifact_errors', side_effect=AssertionError('Do not read linked artifacts.')), patch.object(Pack, 'build_application', side_effect=AssertionError('Do not import the compiler.')):
            with self.assertRaisesRegex(ValueError, 'filesystem links'):
                Pack.package_archive(self.root/'release.zip', root=self.root)

    def test_fixed_inputs_produce_identical_archives_and_the_exact_offline_entry(self):
        first, second = self.root/'first.zip', self.root/'second.zip'
        Pack.package_archive(first, root=self.root, rebuild=False)
        Pack.package_archive(second, root=self.root, rebuild=False)
        self.assertEqual(first.read_bytes(), second.read_bytes())
        with ZipFile(first) as archive:
            self.assertEqual(archive.read('math-cards/START_HERE.html'), self.offline)
            self.assertEqual(archive.read('math-cards/dist/index.html'), self.offline)
            self.assertEqual(len(archive.namelist()), len(set(archive.namelist())))
            self.assertIsNone(archive.testzip())

    def test_invalid_artifacts_leave_an_existing_archive_untouched(self):
        output = self.root/'release.zip'
        output.write_bytes(b'previous archive')
        (self.root/'START_HERE.html').write_bytes(b'changed offline file')
        with self.assertRaisesRegex(ValueError, 'Build artifacts'):
            Pack.package_archive(output, root=self.root, rebuild=False)
        self.assertEqual(output.read_bytes(), b'previous archive')
        self.assertEqual(list(self.root.glob('*.tmp')), [])

    def test_source_read_failure_does_not_replace_the_previous_archive(self):
        output = self.root/'release.zip'
        output.write_bytes(b'previous archive')
        original = Path.read_bytes

        def failed_read(path):
            if path == self.root/'README.md':
                raise OSError('Synthetic source read failure')
            return original(path)

        with patch.object(Path, 'read_bytes', failed_read):
            with self.assertRaisesRegex(OSError, 'Synthetic source'):
                Pack.package_archive(output, root=self.root, rebuild=False)
        self.assertEqual(output.read_bytes(), b'previous archive')
        self.assertEqual(list(self.root.glob('*.tmp')), [])


if __name__ == '__main__':
    unittest.main()
