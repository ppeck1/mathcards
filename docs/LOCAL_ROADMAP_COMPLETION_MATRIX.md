# Local roadmap completion

Local branch: `codex/local-roadmap-completion`. This checkpoint adds the 134 previously unstarted subjects and 58 preparation-only subjects
frozen in `content/planning/local-completion-plan.json`. It does not
push to GitHub, update PR #13 or publish the live site. The application remains
an unreleased 0.34.0 draft; the last published 0.33.0 site is unchanged.

| Content area | New guided drafts | New worked examples | State |
|---|---:|---:|---|
| Language, numbers, algebra, geometry, analysis, discrete mathematics, logic, order and dynamics | 66 | 330 | Authored and integrated |
| Computation, neuroscience, information and history/philosophy | 57 | 285 | Authored and integrated |
| Statistics, experimental design, thermodynamics and physics | 69 | 345 | Authored and integrated |
| **Added locally** | **192** | **960** | **Draft introductions** |
| **Complete local catalog** | **340** | **1,704** | **148 quantitative lessons plus 192 guided introductions** |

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
| Atlas placement and learner sequence | Implemented | Every new card has an explicit neighborhood and browse position |
| Searchable terms and symbols | Pass | 3,226 entries; scoped readers and canonical glossary links; all 146,275 audited notation occurrences resolved |
| Shared player and module isolation | Pass | Full 1,351-test JavaScript suite, including controller, stage, port, view, route and private-state checks |
| Schema, numeric and export contracts | Pass | Full 34-test Python pipeline; 2,879 numerical fixtures and 2,880 separate navigation fixtures; 2,044 exports |
| Startup budget | Pass for Node proxy | Three fixed attempts: 821.5, 766.3 and 756.0 ms; maximum 821.5 ms under the unchanged 1,500 ms gate |
| SVG references and static proofs | Pass within stated scope | 3,088 scene/preview fragments and 1,374 two-slot pairs; raster boards inspected; CSS and device layout remain open |
| Browser, real phone and assistive technology | **Open** | No device or browser control was authorized for this work |
| Independent mathematical and teaching review | **Open** | Offline finite-example checks do not certify the general theories |
| Primary sources, historical claims and exact-edition book pages | **Open** | No online verification performed in this checkpoint |
| Legacy atlas placeholders | Reconciled; **10 dedicated gaps open** | 41 bounded introductory paths and 10 related starting points across the original 51 labels; see the [route matrix](ATLAS_ROUTE_MATRIX.md). Routes add no canonical cards. |
| Dedicated quantitative experiments for the guided topics | **Future extension** | The current guides animate authored worked cases; their navigation controls do not simulate mathematical variables |
| Remote branch, PR and publication | **Unchanged** | Local Git only |

Final validation results and artifact identifiers are recorded in
[LOCAL_ROADMAP_VALIDATION.md](LOCAL_ROADMAP_VALIDATION.md).
The subsequent [atlas/reference validation](ATLAS_ROUTE_VALIDATION.md) records
the route reconciliation against its own current artifact.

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
