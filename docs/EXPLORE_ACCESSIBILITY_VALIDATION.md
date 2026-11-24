# Explore keyboard and accessibility validation

Date: 2026-11-24. Local branch: `codex/local-roadmap-completion`.
This checkpoint follows `e7cade3b`; nothing is pushed or deployed.

The [matrix](EXPLORE_ACCESSIBILITY_MATRIX.md) records behavior and remaining
review. The catalog retains 359 cards, 1,799 examples, 725 declared views and
192 guided introductions. No mathematical models, terms or notation meanings
change. The eight atlas sections and 24 topics remain the classification.

## Contracts

The pure card renderer names each article by its unique heading and each story
link by its lesson title while preserving the visible action text. Authored text
is escaped; previews remain trusted markup from the existing renderer. The pure
lesson-navigation renderer selects one native outline link from the route,
worked-example identity or playground-first profile. Explicit story handoffs
update that same marker. This is selected navigation, not scroll tracking.

Explore keeps a persistent native Jump to results button. It focuses the results
heading without rerendering, querying again or changing collection state/history.
Search descriptions include section and topic, with a concise topic placeholder.
Visual results remain immediate. A single owned 300 ms timeout coalesces typing
announcements; nonempty messages are deduplicated independently of clearing the
live region. Actions and teardown cancel stale callbacks.

Focus styling is scoped to navigation handoffs, and tile actions have a 44 px
minimum height. The shared lesson focus helper uses preventScroll, leaving
existing route/story scrolling in charge. Browser checks exposed the old
story-to-playground handoff retaining focus in the story. The correction focuses
the opened playground and updates its sidebar marker.

## Verification

| Check | Result | Scope |
|---|---|---|
| Final focused checks | Pass: 59 tests | All-card identity/escaping, scope, cancellation/deduplication, jump invariants, history, lesson sections, focus handoff, real test-stage selection and inert data projections |
| Full JavaScript regression run | Pass: 1,562 cases (1,561 functional + one serial startup); zero failures or reported skips; serial gate 920.2 ms | Functional tests followed by the unchanged startup-budget case in a serial stage; both must pass |
| Python pipeline and notation | Pass: 36 tests; 161,112 resolved notation occurrences, zero unresolved/review items | Mathematical references, content/index identity, generation and private boundaries |
| Authored source and formatting | Pass: 282 authored files, CJS syntax and declared formatting scope | Authored syntax and declared formatting scope |
| Offline build and ZIP | Pass: standalone parity, embedded resources, final CRC/source-byte parity/private exclusions | Standalone identity, source-byte parity, CRC and private exclusions |
| Startup | Pass: three of three; median 853 ms, maximum 989.8 ms | Three fixed attempts against the existing 1,500 ms Node/V8 proxy gate |
| Browser checks | Pass: bounded desktop and narrow flow | Topic/query search, keyboard results jump, named Fractal geometry link, Playground/Examples/deep-example markers and corrected Enter handoff to #lab |
| Physical phone, screen reader and full keyboard order | Open | Real touch/fonts, announcement queues, full tab sequence and motion preferences; no certification is claimed |

Startup checks initially failed at 1,849.9 ms. The first isolation attempt then
revealed a runner-filter bug: the timed case still ran with functional workers
(2,921.1 ms), and the separate serial stage also failed at 1,757.6 ms.
The [failure record](STARTUP_TEST_ISOLATION.json) retains both observations.
Three fixed [pre-optimization measurements](STARTUP_EXPLORE_ACCESSIBILITY_BEFORE.json)
also failed, with a 2,025 ms median and 2,231.6 ms maximum. Scheduling alone was
insufficient.

The corrected runner uses the explicit Node `--test-skip-pattern` flag for
functional cases, then selects the original timed case once in a serial stage.
A real CLI fixture verifies execution selection. Both stages run once and either
failure fails the command. The [Node CLI documentation](https://nodejs.org/api/cli.html#--test-skip-pattern)
sets the minimum for that flag at Node 22.1.0. The timed case body and 1,500 ms
threshold remain unchanged. The functional stage excludes the timing case from
execution; the serial stage must actually run and pass it. The observed CLI
reports zero skipped cases in both stages.

The [data-format comparison](STARTUP_DATA_PROJECTION_EXPERIMENT.json) retains
all fixed paired component observations. JSON.parse of quoted JSON text reduced
large-object parsing while preserving every value, including negative zero.
The batched-descriptor registry alternative was slower and was rejected. A
registry primitive guard left its hotspot unchanged and was also rejected.
Only the simple reference deep-freeze guard was retained. Component timings do
not qualify full startup.

## Browser evidence

The review instance is `http://127.0.0.1:57141/`, preserved on the Fractals and
spaces query with Jump to results focused. Temporary viewport sizing was reset.
Its loopback identity endpoint matches the tested artifact SHA-256 below.

- [Topic-scoped search and results jump](presentation-explore-accessibility/topic-search.jpg)
- [Results heading focus](presentation-explore-accessibility/results-focus.jpg)
- [Corrected playground focus and sidebar](presentation-explore-accessibility/playground-focus.jpg)
- [Narrow search layout](presentation-explore-accessibility/narrow-search.jpg)

The narrow capture is 375 pixels wide. DOM observation confirmed exactly one
aria-current="location" mark: Story initially, Playground after the story action,
and Examples after both its outline and worked-example links. Native keyboard
activation focused the results heading and opened playground. The final rebuilt
artifact was reloaded and checked again at desktop and narrow widths, and all
four JPEG proofs were refreshed. These bounded checks do not establish physical
phone usability, actual speech output or complete keyboard order.

## Startup identity and limits

Report: [STARTUP_EXPLORE_ACCESSIBILITY.json](STARTUP_EXPLORE_ACCESSIBILITY.json).

| Identity | SHA-256 |
|---|---|
| Standalone artifact | `d975200b641fb048f9a2974a9909097076764b56d52022d13b114ec1888aca08` |
| Canonical catalog | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured runtime scripts | `7c465a125e0399059ea400520eabef10bef20e397401af86371cc3800a6bc169` |
| Measured qualification inputs | `23dba7e17fea8566af917afbf66178fd1a88e4d07b3f1cc385ef6609889bc487` |

All fixed attempts are retained. Gate times: 989.8, 846.6, 853 ms.
The separate built-inline diagnostic measured median 775.023 ms and maximum 805.301 ms; it does not replace the gate.
Standalone bytes: 26,304,869; local gzip-level-6 estimate: 3,230,940 bytes, not a production-transfer measurement.


The gate is a Node/V8 proxy. It excludes disk/network delivery, HTML/CSS parsing,
layout, paint, storage restoration, main-view mounting, native MathML, physical
input and assistive technology. Source strings are read before timing and OS
caches are not flushed. Every predeclared attempt is retained. A separate built
inline diagnostic does not replace the gate. Earlier reports qualify their own
recorded artifacts.

The prepared JSON.parse projection increases the standalone by 1,437,063 bytes
and its local gzip estimate by 50,285 bytes compared with the initial artifact.
This trades a small compressed-size increase for less object-literal parsing.
These measurements do not isolate every effect of external machine load; the
paired component comparisons support the data-format choice. Canonical records,
compiler parity and eager module validation stay in place.

The pre-existing untracked `.local/` directory remains untouched and excluded
from the ZIP. The loopback preview serves only the built app and identity route.
