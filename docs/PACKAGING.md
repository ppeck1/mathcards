# Public source archive

Run `python tools/package.py` to rebuild and create the versioned ZIP, or supply
a `.zip` destination. The CLI delegates to the importable
[archive module](../tools/package_archive.py).

Run `python tools/check_archive.py` after building to check a clean rebuild.
It creates a temporary archive, unpacks its source without the existing app,
generated catalog, reference index, formulas or exports, and builds again.
It compares the version, current asset records and web and offline hashes.
The scratch directory is removed at the end. A clean build has no earlier
deployment to retain.

Packaging validates offline parity and web-asset hashes before creating the
archive. `START_HERE.html` inside the ZIP is copied from the verified
`dist/index.html`. File order, timestamps and permissions are fixed for repeated
archives of unchanged inputs.

Only declared public roots are considered: source, content, schemas, tools,
tests, documentation, built artifacts, exports, examples, the original handoff
and the public workflow. Root metadata files are listed explicitly. Add a new
public root deliberately if the project acquires one; an arbitrary workspace
folder is not automatically a release input.

Private/hidden state, local QA runs, dependency caches, publishing drafts,
credential-like files and temporary/archive files are excluded before entering
their directories. Public input links and Windows reparse points are refused
without following their targets. The compiler is imported only after that
public-input preflight passes. Files placed in declared public trees are treated
as public project material; personal exports belong outside those trees.

The archive is staged beside its destination, verified, then atomically replaces
the destination. A source-read or artifact-validation failure retains an existing
archive. Generated archives cannot target private state folders.

Nine regressions exercise public-root selection, virtual private-directory
pruning, link/reparse refusal, destination checks, deterministic bytes, exact
offline content, and preservation of previous archives on failures. They run in
the content/export pipeline through `python tools/check.py`.

This archive contains no browser profile. Personal Notebook and Workbench data
stay in their browser origin and use their separate explicit export controls.
