# Local roadmap completion

This record preserves the eight-book guide checkpoint and its subsequent
350-card extension. The later [measurement matrix](MEASUREMENT_EXPANSION_MATRIX.md)
records the current catalog; its six experiments leave the frozen guide scope
and book-source evidence intact.

Local branch: `codex/local-roadmap-completion`. This checkpoint adds the 134 previously unstarted subjects and 58 preparation-only subjects
frozen in `content/planning/local-completion-plan.json`. It does not
push to GitHub, update PR #13 or publish the live site. The application remains
an unreleased 0.34.0 draft; the last published 0.33.0 site is unchanged.

The subsequent [essential-lessons extension](ESSENTIAL_LESSONS_MATRIX.md) adds
ten dedicated quantitative cards outside that frozen guide-authoring scope.
That checkpoint has 350 cards; the 192-guide checkpoint
and all 295 supplied book-subject mappings retain their original boundaries.

| Content area | New guided drafts | New worked examples | State |
|---|---:|---:|---|
| Language, numbers, algebra, geometry, analysis, discrete mathematics, logic, order and dynamics | 66 | 330 | Authored and integrated |
| Computation, neuroscience, information and history/philosophy | 57 | 285 | Authored and integrated |
| Statistics, experimental design, thermodynamics and physics | 69 | 345 | Authored and integrated |
| **Added locally** | **192** | **960** | **Draft introductions** |
| **Catalog at the 192-guide checkpoint** | **340** | **1,704** | **148 quantitative lessons plus 192 guided introductions** |
| **350-card essential-lessons checkpoint** | **350** | **1,754** | **158 quantitative lessons plus 192 guided introductions** |

The guides have five selectable worked examples, three connected explanation stages,
prebuilt mathematical notation, a worked path and a distinct labeled
relationship map. Reading-stage controls select an explanation; they are
explicitly not mathematical inputs. Navigation ports cannot masquerade as
physical quantities. Existing quantitative model revisions and saved-state
contracts are preserved.

| Eight-book coverage | Before | This local checkpoint | Meaning |
|---|---:|---:|---|
| Bounded draft introductions | 103 | 295 | A scoped introduction exists; independent qualification remains open |
| Preparation only | 58 | 0 | Each former preparation-only row now links to its own scoped introduction |
| Unstarted planned subjects | 134 | 0 | Every explicitly planned row now links to its new guided card |
| Stable supplied subjects | 295 | 295 | Source evidence and book mappings retain their original attributed status |

All 295 subject mappings remain visible in the full
[roadmap matrix](ROADMAP_PROGRESS.md) and [subject CSV](EIGHT_BOOK_SUBJECT_MATRIX.csv).
A bounded introduction must not be counted as completion of an entire subject. The earlier overlapping
214-topic matrix is a separate historical planning document.

| Release check | State | Evidence or remaining work |
|---|---|---|
| Exact 192-guide scope, five examples and declared glossary per card | Implemented | Frozen-plan and authoring-projection gates |
| Atlas placement and learner sequence | Pass | 350-card checkpoint: 350 direct cards; every new card has an explicit neighborhood and browse position |
| Searchable terms and symbols | Pass | 350-card checkpoint cache: 3,351 entries across 350 cards; scoped readers and canonical glossary links |
| Shared player and module isolation | Pass | 1,390 JavaScript tests; the current automated scope is recorded in the essential-lesson validation |
| Schema, numeric and export contracts | Pass | 350-card checkpoint inventory: 3,247 numerical fixtures, 2,880 separate navigation fixtures and 2,104 written exports |
| Startup budget | Pass: 3/3 Node proxy attempts | Maximum 809.2 ms; unchanged 1,500 ms gate. Actual browser/phone timing remains open. |
| SVG references and static proofs | Pass within finite static scope | [Essential-lesson proof boards](ESSENTIAL_LESSONS_MATRIX.md#validation-and-remaining-review) are generated from local source; browser and device layout remain open |
| Browser, real phone and assistive technology | **Open** | No device or browser control was authorized for this work |
| Independent mathematical and teaching review | **Open** | Offline finite-example checks do not certify the general theories |
| Primary sources, historical claims and exact-edition book pages | **Open** | No online verification performed in this checkpoint |
| Legacy atlas placeholders | Reconciled; **zero related-only gaps in the reviewed scope** | 10 dedicated quantitative cards and 41 bounded introductory routes retain the original 51 identities; see the [route matrix](ATLAS_ROUTE_MATRIX.md). Routes add no canonical cards or duplicate terrain counts. |
| Dedicated quantitative experiments for the guided topics | **Future extension** | The current guides animate authored worked cases; their navigation controls do not simulate mathematical variables |
| Remote branch, PR and publication | **Unchanged** | Local Git only |

Historical validation results and artifact identifiers for the 192-guide
checkpoint remain in [LOCAL_ROADMAP_VALIDATION.md](LOCAL_ROADMAP_VALIDATION.md).
The subsequent [atlas/reference validation](ATLAS_ROUTE_VALIDATION.md) records
its own earlier route-reconciliation artifact. Current extension checks and
artifact identifiers belong in [ESSENTIAL_LESSONS_VALIDATION.md](ESSENTIAL_LESSONS_VALIDATION.md);
automated release checks pass within the documented scope; independent and device review remain open.

To edit these guides, change the six authored `local-*-completion.json`
datasets or the shared `local-notation-readers.json`, then run:

```sh
python tools/build_local_completion.py
python tools/build.py
python tools/check.py
```

The authoring compiler updates only the frozen local scope in the shared
crosswalk, coverage and source records. The mathematical runtime, narrative
host, scene renderer and searchable reference retain separate contracts.
