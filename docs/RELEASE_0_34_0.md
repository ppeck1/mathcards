# Mathcards 0.34.0

> Deployment follow-up: the [ready comparison matrix](READY_COMPARISON_MATRIX.md)
> records the newer Workbench/portfolio entry-point build. The hashes and counts
> below describe the initial 0.34.0 release checkpoint.

Release date: 2026-12-01.

[Live atlas](https://ppeck.me/mathcards/) ·
[Portfolio project](https://ppeck.me/projects/mathematical-expression-atlas/) ·
[Release pull request](https://github.com/ppeck1/mathcards/pull/13)

The release expands the previous 61-card collection to **367 draft cards**:
175 quantitative lessons and 192 guided worked-case introductions, with 1,839
examples, 741 declared views and 3,613 searchable reference entries. All 295
subjects in the eight-book inventory have bounded draft introductions. This
describes editorial coverage; it does not claim complete treatment of a subject.

The Workbench uses one shared playground. Compatible graphs share axes, while
each module retains its inputs, selected view, camera, comparison pin and
inspector. Declared quantity connections, saved workspaces and private Notebook
experiments continue to use their existing data formats.

The expanded library includes number theory, geometry, probability and
information, inference and design, neural and physical models, lattices, a duel
sandbox, mixed strategies and repeated games. Stories, calculations and visual
adapters remain separate modules using the same hosts and readable-number pacing.
Explore segments the library by atlas territory and topic. The searchable index
links terms and symbols to actual card uses.

Recent fixes improve keyboard navigation, mobile labels, invalid-input recovery
and animation teardown. Unfinished numeric edits stay correctable after leaving
a page; folding a companion story pauses its existing controller. A settled
pause also settles a pending fractal lens. Detached controls cannot continue
editing the inactive module.

| Evidence | Recorded scope |
|---|---|
| Latest functional checks | 594 focused tests; [state validation](LESSON_STATE_VALIDATION.md) |
| Final built browser checks | 172 checks / 27 cases at desktop and phone-sized widths, including reduced and normal motion; [receipt](BROWSER_LESSON_STATES.json) |
| Broad module census | All 367 modules, 5,054 parameter partitions, 40,768 render contexts and 4,229 malformed patch checks; [inventory](LESSON_BOUNDARY_INVENTORY.json) |
| Guided/game coverage | All 2,880 guided case/stage combinations plus 244 bounded game partitions; [inventory](GUIDED_GAME_STATE_INVENTORY.json). Guided cases overlap the broad census |
| Startup proxy | Final fixed series 774.1 / 604.8 / 677.1 ms under the unchanged 1,500 ms limit; [record](STARTUP_LESSON_STATES.json). This excludes delivery, layout and paint |
| Offline artifact | One embedded application script, no external runtime resources, matching standalone and manifest; [release audit](ARTIFACT_RELEASE_0_34_0.json) |
| Release pipeline | The [workflow](../.github/workflows/pages.yml) requires formatting, a full canonical build, source checks, scene checks, the complete application tests, content/export checks and generated-file parity before Pages upload/deployment. [PR checks](https://github.com/ppeck1/mathcards/pull/13/checks) retain the release run |

Application source checkpoint: `5f57f939`.
Standalone SHA-256:
`f79fb492617c5a7cb343ae6f692fa2eee96ed439adee57b231aa7d464c9e7f40`.
Canonical content SHA-256:
`62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.
Release documentation does not change those application bytes.

The user authorized publication after the local review. Earlier matrices retain
their original local-only status and artifact identity as historical evidence.
The [current matrix](LESSON_STATE_MATRIX.md) tracks remaining work: physical
phone/Safari interaction, actual screen-reader speech, independent mathematical
and learner review, broader parameter/theme/zoom combinations and real-device
startup. Story reading position is retained while mounted, rather than serialized
across unrelated-page navigation. The lessons remain teaching drafts.

A provider-level follow-up remains for callers supplying a custom interaction
range that excludes the current value: the local-change Geometry/Spatial rail
can expose an ARIA value outside that range. Installed stories keep their
parameters within their declared ranges, and the Workbench does not supply this
custom bound. The Graph view correctly omits an out-of-frame drag target. This
synthetic API combination is recorded separately from the qualified host paths.

The portfolio and embedded demo both point to the repository-backed deployment.
Future validated changes to main rebuild and update the live atlas automatically;
there is no separate collection to maintain on the portfolio.
