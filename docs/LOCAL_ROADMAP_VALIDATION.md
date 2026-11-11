# Local eight-book completion validation

This is the validation record for the eight-book completion at `dce7404`.
The subsequent [atlas/reference pass](ATLAS_ROUTE_VALIDATION.md) records its
own artifact and observations without replacing this checkpoint's evidence.

Validation date: 2026-11-11. Branch: `codex/local-roadmap-completion`.
Application: unreleased 0.34.0. This record qualifies a local draft artifact,
not a published release. No network, browser, desktop or phone was used.
No remote Git operation, pull-request update or deployment was performed.

## Content and contract boundaries

The frozen plan contains 134 previously planned subjects and 58 subjects
previously covered only by preparation. Its 192 new cards provide 960 original
worked examples through one shared guide provider. Each guide has five case
choices, three connected reading stages, native mathematical expressions,
a worked-path scene and a separate relationship map.

The complete local catalog contains 340 cards, 1,704 examples, 2,044 written
BOH exports and 687 declared views. The 148 existing quantitative lessons
retain their model revisions and saved-state contracts. Guide stage controls
and `lesson-progress` ports are navigation, not mathematical inputs or
physical quantities. A case selector chooses an authored worked example;
it does not compute a new case from arbitrary variables.

All 295 stable eight-book subjects now have a bounded draft introduction.
Original book-evidence states remain intact. This does not certify a whole
subject or verify its association with a particular edition or page.

## Automated evidence

| Check | Result | Scope |
|---|---|---|
| Full Python pipeline | Pass: 34 tests | Schema, references, deterministic exports, notation and pipeline regressions |
| Full JavaScript suite | Pass: 1,336 tests; no skips | Model, player, reference, storage, integration and startup regressions |
| Fixture separation | 2,879 numerical; 2,880 navigation | Navigation fixtures check selected case/stage behavior, not the mathematics of the authored examples |
| Source and formatting | Pass | 226 authored source files checked; generated/vendor files excluded from source formatting |
| Default scene markup | Pass | 3,088 fragments, 3,092 strict SVGs, 7,385 references and 1,374 two-slot pairs |
| Public notation | Pass | 146,260 resolved occurrences; zero unresolved tokens or syntax-review items |
| Prepared reference | 3,211 entries | 3,168 authored entries plus 43 contextual entries; explicit scoped meanings and card links |
| Offline build integrity | Pass | Manifest SHA-256, LF bytes and standalone/build parity |
| Fixed three-attempt startup proxy | Pass: 3/3 | 875.5, 799.0 and 778.5 ms; unchanged 1,500 ms budget; all attempts retained |

The source-scene check parses declared default views in desktop/compact
contexts. It checks owned SVG IDs, references and separate slot namespaces;
it does not qualify CSS layout, text bounds, native MathML rendering or a
browser accessibility tree.

The guide-player regressions use the real shared player, motion and formula
flow modules with a controlled DOM fixture. They cover case selection,
formula/story synchronization, manual stepping, playback, restart, reduced
motion, independent instances and cleanup. They do not replace device review.

## Static visual evidence

These boards rasterize actual local SVG source without opening a browser:

- [Nine guide previews](presentation-local-roadmap/guide-previews.png).
- [Selected cases and their changing worked paths](presentation-local-roadmap/selected-case-scenes.png).

The individual SVG sources are retained beside the boards. Static proofs
do not qualify story layout, native MathML, touch interaction or live timing.

## Artifact and performance

The [fixed three-attempt report](STARTUP_LOCAL_ROADMAP.json) records a median
of 799.0 ms and a maximum of 875.5 ms, leaving 624.5 ms below the unchanged
1,500 ms gate. Every predeclared attempt passed. Source identity remained
stable throughout the run. The separate built-script profile reached a
744.753 ms median and 760.319 ms maximum; it does not replace the gate.

The measurement is a Node/V8 bootstrap proxy, not a browser or phone load
time. It excludes delivery, HTML/CSS parsing, layout, paint, storage
restoration and native mathematical rendering. The artifact is 22,552,583
bytes uncompressed; its local gzip estimate is 2,862,383 bytes. Actual
transfer compression, first render and device memory remain unqualified.

| Artifact identity | SHA-256 |
|---|---|
| `dist/index.html` and `START_HERE.html` | `d99942b76ff851b920541f4c37e7ca1f1590a230547a2de0c25e644d6cec4977` |
| Canonical catalog content | `e1a4155e6271b58ddd3f7039fcfd7eabb6ff7611f4fe9f5a0e561ff7496f48e7` |
| Measured source scripts | `849f0ab2fde127938e62d132ebc9c9edca4922f30e0657f3333aa4b156ed3089` |
| Measured qualification inputs | `a209538b89efa7068a06e446fdfd571551485d2befa99ed1163202dfc8d8504a` |

The manifest and standalone page share canonical LF bytes. Package auditing
also checks offline resource references, current source parity, bundled
provenance, private-path exclusions and ZIP CRC before the local commit.

## Work still open

| Work | State |
|---|---|
| Independent mathematical and teaching review | Open: authored finite examples and structural checks do not establish the general results |
| Original sources and exact book editions/pages | Open: new offline authoring is explicitly unverified; no invented source URLs |
| Browser, real phone, keyboard and assistive technology | Open: no user-device interaction was performed |
| Actual offline storage/recovery and multi-tab behavior | Existing automated checks retained; real-device review remains open |
| Broader quantitative experiments | Future extension: dedicated adapters can share the existing host without turning navigation into a fake model |
| Older atlas inventory | 51 legacy placeholders outside the completed eight-book crosswalk need scope/alias reconciliation or future lessons |
| Online publication | Outside this task: local Git only; published 0.33.0 unchanged |

See the [completion matrix](LOCAL_ROADMAP_COMPLETION_MATRIX.md) and
[full eight-book matrix](ROADMAP_PROGRESS.md) for coverage and boundaries.
