# Lesson-state and edge-case validation

Date: 2026-12-01. Parent: `542bd0ab`.
Local branch: `codex/local-roadmap-completion`.

The [matrix](LESSON_STATE_MATRIX.md) records this bounded pass. All changes stay
local. Canonical content, index entries, module defaults and saved-data schemas
remain unchanged. The app is still unreleased 0.34.0 with 367 draft cards.

| Check | Result / receipt |
|---|---|
| Functional regressions | 588 tests across 64 files pass, including 12 new editor/lifecycle regressions; six existing small-fixture/lazy/header search contracts also pass: 594 total |
| Source and format | 308 authored JavaScript/CSS/Python files pass syntax/whitespace checks; pinned formatter and diff checks pass |
| Full build | Complete build regenerates prepared data, native MathML, subject/export projections and standalone HTML; canonical mathematics is unchanged |
| Final built browser | [27 cases / 172 checks pass](BROWSER_LESSON_STATES.json), bound to exact served bytes with fresh isolated Chrome contexts; external HTTP/WebSockets and service workers blocked |
| Editor recovery and teardown | 4 cases / 34 checks at 1365/390/320 plus normal animation: blank, typed `1e`, out-of-range input, exact recovery, guards, undefined outputs, presets/reset, saved pin/view/camera/peer, stale controls, queued drag cancellation and inspector settling |
| Lesson and story lifecycle | 13 cases / 40 checks: composition leaves for Index and returns through actual browser history with exact valid state and blank/order draft; all three lazy companion stories retain controller, DOM and edited values through keyboard collapse, sections and Back. Normal playback pauses on collapse; no persistence writes |
| Guided and game browser | 4 cases / 32 checks: guided cases/stages, mixed signed payoff, repeated one/24 rounds and zero discount, duel contact/empty log/seed wrap/restart/replay, typed Notebook capture and actual workspace JSON download; exact fractal peer/pin/lens retained |
| Workbench continuity regression | 3 cases / 15 grouped checks: exact fractal and chaos records, active module, overlay preference and explicit save/restore across Subjects, search and lessons |
| Existing Workbench keyboard regression | 3 cases / 51 checks replayed on the same artifact; native names, overlays, independent settings, dialogs/focus and route cleanup |
| Broad source boundary census | [Inventory](LESSON_BOUNDARY_INVENTORY.json): all 367 modules / 741 views / 862 controls. 5,054 unique parameter partitions: 5,033 accepted and 21 expected rejections. Of the accepted partitions, 17 intentionally yield undefined mathematics. 20,384 ordinary plus 20,384 pinned/reference/peer renders = 40,768 render contexts; no detected state mutation, render exception or invalid actual numeric geometry |
| Malformed edits | 4,229 module-patch cases rejected atomically. These checks are separate from valid renders and do not enlarge the 5,054 partition count |
| Guided/game source census | [Inventory](GUIDED_GAME_STATE_INVENTORY.json): all 192 guided modules × five cases × three stages = 2,880 states / 5,760 declared-view renders; 1,728 invalid edits rejected. Separate 244 bounded game partitions: 36 mixed, 192 repeated, 16 duel |
| Source census identity | All 125 actually loaded boundary-census dependencies and six guided/game inputs match final source bytes. Public summaries retain hashes, scope and provenance |
| Mobile visual review | Selected [proofs](lesson-state-proofs), including complete 320 px duel equation; narrative wraps, numerical readings remain unbroken. An additional duplicate 320 px replay is not counted again |
| Startup | [Final fixed three-run record](STARTUP_LESSON_STATES.json): 774.1 / 604.8 / 677.1 ms, 3/3 pass; max 774.1 ms, median 677.1 ms. Unchanged 1,500 ms limit leaves 725.9 ms of proxy headroom; source stable |
| Offline artifact | [Audit](ARTIFACT_LESSON_STATES.json): standalone parity, embedded resources, version/count/hash identity, current local document links and bundled license/provenance checks pass. Tracked-public-file ZIP audit checks CRC, current bytes and private exclusions |
| Publication | No push, PR update or deployment |

Standalone SHA-256:
`f79fb492617c5a7cb343ae6f692fa2eee96ed439adee57b231aa7d464c9e7f40`.
Canonical content SHA-256:
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

The broad inventories are source-level module/markup checks, separate from the
trusted browser cases. Ordinary and pinned runs replay the same parameter
partitions; the 2,880 guided combinations are a subset of that inventory. Numeric
corners are enumerated only for modules with up to four numeric controls; the
census does not exhaust mixed numeric/select products or arbitrary continuous
values. These checks establish consistency of declared contracts and renderers,
not independent proof of every authored explanation.

The app keeps last-valid parameters separate from private in-memory editor
drafts. Draft restoration goes through normal input handlers, restoring select
and finite values before unfinished fields. Saved workspaces and Notebook
snapshots still require validated data. A supported finite input that produces
undefined mathematics remains a legitimate experiment. Explicit saved-note
reopening discards an older transient draft. No private user records are read by
these fixture-based checks.

The first built probes could not connect because the prior local preview server
had stopped. Restarting the allowlisted loopback preview resolved this without a
source change. A pointer helper was corrected to target the actual handle hit
area. These setup probes are not counted as accepted app cases. After the full
build and all browser/test jobs stopped, the
[first fixed startup series](STARTUP_LESSON_STATES_PRE_PACKAGE_NEWLINES.json)
passed at 803.2 / 692.5 / 630.3 ms. Packaging then detected CRLF in package.json,
which Git would normalize to LF. The actual file was normalized and a second
fixed series measured the final committed input bytes. Both complete passing
series are retained; no elapsed attempt was discarded or retried to obtain a
pass. Machine load varies, so these results do not establish a speedup over
earlier checkpoints.

Physical devices, Safari, actual screen-reader speech and native browser/OS
accelerators remain manual. The startup gate is a Node/V8 proxy and excludes
network/disk delivery, layout, paint and storage restoration. Browser continuity
is qualified for the named representative lessons and states; the full library
still needs independent learner and mathematical review. Story reading position
is retained while mounted, not serialized across unrelated-page navigation.
