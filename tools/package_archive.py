"""Package declared public source and validated offline/web artifacts.

Private folders are pruned before entry. Filesystem links are never followed.
The ZIP replaces its destination only after integrity verification.
"""
from __future__ import annotations

import argparse
import os
from pathlib import Path
import stat
import tempfile
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

from check_generated import artifact_errors
from release import application_version

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_FILES = (
    '.editorconfig', '.gitattributes', '.gitignore', '.prettierignore',
    '.prettierrc.json', 'CHANGELOG.md', 'README.md', 'LICENSE', 'LICENSE.md',
    'package-lock.json', 'package.json', 'requirements-checks.txt',
)
PUBLIC_DIRECTORIES = (
    '.github', 'content', 'schemas', 'src', 'tools', 'tests', 'docs',
    'dist', 'export', 'examples', 'math_expression_atlas_handoff',
)
PRIVATE_DIRECTORIES = frozenset({
    '.git', '.local', 'node_modules', '__pycache__', '.venv', 'venv',
    '.pytest_cache', '.mypy_cache', '.ruff_cache', '.cache', '.openai',
    '.codex', '.codex-remote-attachments', '.agents', '.aws',
})
PRIVATE_SUFFIXES = frozenset({
    '.pyc', '.pyo', '.zip', '.log', '.tmp', '.temp', '.bak',
    '.pem', '.key', '.p12', '.pfx',
})
PRIVATE_FILES = frozenset({'.env', '.ds_store', 'thumbs.db', 'desktop.ini', 'id_rsa', 'id_ed25519'})
STAMP = (2026, 10, 27, 0, 0, 0)


def allowed_directory(relative: Path) -> bool:
    parts = relative.parts
    return (not any(part.lower() in PRIVATE_DIRECTORIES or part.lower().startswith('qa-')
                    or (part.startswith('.') and not (index == 0 and part == '.github'))
                    for index, part in enumerate(parts))
            and tuple(part.lower() for part in parts[:2]) != ('docs', 'publishing'))


def allowed_file(relative: Path) -> bool:
    name = relative.name.lower()
    return (allowed_directory(relative.parent)
            and name not in PRIVATE_FILES and not name.startswith(('.', 'qa-', '~'))
            and relative.suffix.lower() not in PRIVATE_SUFFIXES)


def link_like(path: Path) -> bool:
    info = path.lstat()
    return (stat.S_ISLNK(info.st_mode)
            or bool(getattr(info, 'st_file_attributes', 0) & getattr(stat, 'FILE_ATTRIBUTE_REPARSE_POINT', 0x400)))


def public_files(root: Path) -> list[Path]:
    """Visit declared public trees; prune private names before inspecting them."""
    root = root.resolve()
    files = []

    def visit(folder: Path) -> None:
        with os.scandir(folder) as entries:
            names = sorted(entry.name for entry in entries)
        for name in names:
            candidate = folder/name
            relative = candidate.relative_to(root)
            if not allowed_directory(relative) or not allowed_file(relative):
                continue
            if link_like(candidate):
                raise ValueError('Public archive inputs cannot be filesystem links: ' + relative.as_posix())
            info = candidate.lstat()
            if stat.S_ISDIR(info.st_mode):
                visit(candidate)
            elif stat.S_ISREG(info.st_mode):
                files.append(candidate)

    for name in PUBLIC_FILES:
        candidate = root/name
        try:
            info = candidate.lstat()
        except FileNotFoundError:
            continue
        if link_like(candidate):
            raise ValueError('Public archive inputs cannot be filesystem links: ' + name)
        if stat.S_ISREG(info.st_mode):
            files.append(candidate)
    for name in PUBLIC_DIRECTORIES:
        folder = root/name
        try:
            info = folder.lstat()
        except FileNotFoundError:
            continue
        if link_like(folder):
            raise ValueError('Public archive roots cannot be filesystem links: ' + name)
        if not stat.S_ISDIR(info.st_mode):
            continue
        visit(folder)
    return sorted(files, key=lambda path: path.relative_to(root).as_posix())


def archive_entry(name: str) -> ZipInfo:
    info = ZipInfo('math-cards/' + name, date_time=STAMP)
    info.compress_type = ZIP_DEFLATED
    info.create_system = 3
    info.external_attr = 0o100644 << 16
    return info


def build_application():
    # Import the compiler only after public inputs have passed their boundary.
    from build import build
    return build()


def package_archive(output: Path | None = None, *, root: Path = ROOT, rebuild: bool = True) -> dict:
    root = root.resolve()
    files = public_files(root)
    if output is None:
        output = root/('math_cards_v' + application_version(root).replace('.', '_') + '.zip')
    output = output.absolute()
    if output.suffix.lower() != '.zip':
        raise ValueError('Choose a .zip archive destination.')
    if any(part.lower() in PRIVATE_DIRECTORIES for part in output.parts):
        raise ValueError('Keep generated archives outside private state folders.')
    if output.is_symlink():
        raise ValueError('The archive destination cannot be a filesystem link.')
    if rebuild:
        if root != ROOT:
            raise ValueError('Rebuild the application from its own workspace.')
        build_application()
        files = public_files(root)
    errors = artifact_errors(root)
    if errors:
        raise ValueError('Build artifacts are not valid: ' + '; '.join(errors))
    offline = (root/'dist/index.html').read_bytes()
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(prefix=output.name + '.', suffix='.tmp', dir=output.parent, delete=False) as handle:
        staged = Path(handle.name)
    try:
        with ZipFile(staged, 'w', compression=ZIP_DEFLATED, compresslevel=9) as archive:
            for item in files:
                archive.writestr(archive_entry(item.relative_to(root).as_posix()), item.read_bytes())
            archive.writestr(archive_entry('START_HERE.html'), offline)
        with ZipFile(staged) as archive:
            if archive.testzip() is not None or archive.read('math-cards/START_HERE.html') != offline:
                raise ValueError('The completed archive did not pass integrity verification.')
        os.replace(staged, output)
    finally:
        if staged.exists():
            staged.unlink()
    return {'output': str(output), 'files': len(files) + 1, 'bytes': output.stat().st_size}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', nargs='?', type=Path)
    args = parser.parse_args()
    result = package_archive(args.output)
    print(f"{result['output']}\n{result['files']} files; {result['bytes']:,} bytes")
