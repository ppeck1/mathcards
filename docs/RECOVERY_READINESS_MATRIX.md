# Recovery, routing and public packaging

The [Phase 1 follow-up](PHASE_1_READINESS_MATRIX.md) covers lesson goals,
search, full-size backup restores and prediction ordering. The results below
describe the earlier recovery build.

Local follow-up on 2026-12-24 to the
[lesson-tools readiness checkpoint](LESSON_TOOLS_READINESS_MATRIX.md).
The 367-card library, canonical definitions and storage formats are unchanged.
The live site and portfolio remain unchanged.

| Finding or review | Result | Evidence |
|---|---|---|
| Notebook corruption discovered after initial load lacked a recovery download | Exact acquired raw data remains downloadable beside baseline and pending memory notes. Failed Reload retains the readable copy; successful repaired Reload clears obsolete recovery. Read failures do not invent data | [Notebook recovery](NOTEBOOK_RECOVERY_BROWSER.json), [before](NOTEBOOK_RECOVERY_BEFORE.json); 17 native checks and 42 focused store/view tests |
| Invalid Index links silently selected an unrelated definition | Unknown/malformed addresses show an unavailable-link panel. The URL and valid query remain intact until user action; search and selection recover a real definition | [Index recovery](INDEX_RECOVERY_BROWSER.json); 40 native checks, including long-ID wrapping at 390px |
| Route and capture edge cases | Malformed lesson links, missing-card roundtrips, unfinished inputs, rapid history, Observe preference and pending save disposal retain their intended state/focus | [Route review](ROUTE_EDGE_BROWSER.json); 29 native checks |
| Workspace import/recovery edge cases | Preserved versions, identity conflicts, invalid backups, quota fallback, exact raw recovery, shared-x/typed links and cancelled file/lock operations retain records and settings | [Workspace recovery](WORKSPACE_RECOVERY_BROWSER.json); nine native groups, zero app or network errors |
| ZIP selection walked the workspace before excluding private directories | Packaging now visits only declared public trees and prunes private names before entry. Filesystem links are rejected; output is validated and replaced atomically | [Packaging contract](PACKAGING.md), nine pipeline regressions; no private state directory is traversed |

## Validation

The complete JavaScript run passes **1,989 tests**: 1,988 functional checks plus
the unchanged 1,500ms startup test. Bootstrap CPU is **492.0ms**.
The complete pipeline passes **65 tests**, including deterministic rebuilds and
all nine packaging checks. All 6,861 numeric/navigation contracts pass, and all
167,030 public notation occurrences resolve.

The repository browser harness passes **31 checks** plus all nine predetermined
cold starts. Native second-frame timings are **737–905ms** on the recorded local
host, including loopback delivery and parsing. This is not a phone or
slow-network guarantee. Each attempt is retained; no failing attempt is discarded.

The [browser harness receipt](RECOVERY_BROWSER_HARNESS.json) records all 31
checks and nine cold launches. Source syntax/whitespace checks pass across
**321 authored files**; scoped formatting and generated-artifact parity pass.

The public source ZIP contains **3,867 files** and is **49,563,221 bytes**.
It was extracted into a new task-owned QA directory and rebuilt without a
`node_modules` tree. Both the offline and web entry hashes match this candidate
exactly: [source round-trip receipt](PUBLIC_ARCHIVE_ROUNDTRIP.json).
The local source snapshot is `qa-package-review/mathcards-local-review.zip`;
no archive or code was uploaded.

Source ZIP SHA-256:
`e52fa60ca062b77ab74d2fb17f0f6960b9cab947790754c1439c4d088d81f23e`.

Offline/standalone SHA-256:
`b17ef761f657aa5a701ea65f99802402c9c6d48d16a1d62b1a042261fc23c5f9`.

Web entry SHA-256:
`4be30af8ab6425d0206485cb118e208061aaf55ad6118c73fde7a79d5d8a42a1`.

The [asset manifest](RECOVERY_ARTIFACT.json) records current and retained assets.
Canonical content retains the baseline hash. Earlier checkpoint receipts retain
their original artifact scope.

## Remaining reviews

Physical phone/Safari use, actual screen-reader speech, real OS visibility
transitions and independent mathematical/learner review remain open. Use the
[hands-on guide](REVIEW_GUIDE.md). Publication is intentionally not performed;
everything remains local.
