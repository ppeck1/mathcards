# Phase 14 · Startup and local release snapshot

December 29, 2026 · **0.35.0-rc.1** · [All measurements](PHASE_14_RESULTS.json) · [Previous device review](PHASE_13_READINESS_MATRIX.md)

**Keep the public release on hold.** The isolated release copy has its own Git
history and no remote. The original working branch and index are separate.
No deployment or portfolio update was performed.

**The last 72 launches passed.** Across all 144 launches on the candidate,
135 passed. Earlier misses and a narrow margin on Workbench warrant a
repeat on target hardware. The browser checks preserved unsaved comparisons.

## Cold starts

The [browser review](BROWSER_REVIEW.md) opens a new Chrome process for each
launch at 1,365 × 900. Timing starts at navigation and ends on the second
native animation frame after readiness. The requested lesson control, starter
or graph must already be present at readiness. Every trial counts. A launch
at exactly 1,500 ms fails.

| Build and series | Below 1,500 ms | Median | 95th percentile | Slowest |
|---|---:|---:|---:|---:|
| Phase 13 | 35/36 | 914.2 ms | 1,404.9 ms | 1,562.9 ms |
| Intermediate lesson changes | 35/36 | 921.7 ms | 1,485.2 ms | 1,581.9 ms |
| Candidate 1 | 28/36 | 968.3 ms | 2,045.2 ms | 2,051.3 ms |
| Candidate 2 | 35/36 | 858.45 ms | 1,316.7 ms | 2,400.1 ms |
| Candidate 3 · instrumented | 36/36 | 855.9 ms | 1,117.2 ms | 1,159.9 ms |
| Candidate 4 · confirmation | 36/36 | 837.85 ms | 1,206.9 ms | 1,487.7 ms |
| All candidate launches | 135/144 | 876.45 ms | 1,578.8 ms | 2,400.1 ms |

### By page across the four candidate series

| Page | Below 1,500 ms | Median | 95th percentile | Slowest |
|---|---:|---:|---:|---:|
| Explore | 44/48 | 848.55 ms | 1,810.9 ms | 2,400.1 ms |
| Ratio & scale | 47/48 | 872.2 ms | 1,071.3 ms | 1,994.8 ms |
| Workbench | 44/48 | 937.35 ms | 1,753.5 ms | 2,051.3 ms |

The same candidate assets were used for all four series. The first two
series missed nine launches between them. Windows reported 100% CPU use
during the fourth batch. A partial set of 28 background readings during
the second series had a median of 99.8%. These samples include Chrome
itself and cannot identify the cause of a particular miss.

For the last two series, the review tool recorded host load per trial.
All 72 launches passed. Median startup was 855.9 ms and the 95th percentile
was 1,159.9 ms. Machine load ranged from 74.3% to 99.9%. The slowest
Workbench launch reported ready at 657.3 ms and reached the first frame
at 1,473.7 ms, then the second at 1,487.7 ms. That left 12.3 ms to spare.
The browser timing rule stayed the same across all series.
The earlier misses remain in the totals. The variation under load is
still worth monitoring.

These are loopback results. The local server prepared compressed assets in
434 ms before testing. Time on an actual phone, a public connection and a
hosted network remains unmeasured.

## Changes and safeguards

| Area | Change | Check |
|---|---|---|
| Lesson entry | Measure the story before adding the long reference sections. Insert reference sections in the same turn before navigation or readiness. | All six reference sections and a worked example remained reachable at 320 and 1,365 px. The 26 focus checks included keyboard jumps. Print media laid out every section at both widths. |
| Map links | One shared lookup selects a topic from region definitions without initializing the full Atlas search model on a direct lesson visit. | All 367 lesson destinations matched the prior mapping. |
| Rendering | Let the browser skip distant reference sections and workspace controls until they approach the viewport. | Keyboard focus reached the name field through Save pair. The graph and both modules remained available. |
| Guided content | Emit the generated records as JSON for the native parser. | Both generated datasets matched the earlier values. The canonical content hash still covers the same 367 lessons and 1,839 examples. |
| Settings and comparisons | No storage format, migration or reset changes. Browser checks ran in disposable profiles. | Offline at 320 px, a Notebook round trip retained the unfinished name, selected B, shared x = 4 and hidden overlay. A synthetic note survived reload. |
| Timing diagnostics | New browser receipts record aggregate host CPU use around each launch. Unavailable counters give a null reading. | Synthetic counter tests cover missing samples, resets, different processor counts and full load at the strict budget boundary. |

## Release checks

| Check | Evidence |
|---|---|
| Clean rebuild | Node 24.11.1 and Python 3.11.9. The formatter was installed from the offline npm cache. Rebuilding in the isolated copy reproduced both entry hashes and the canonical content hash. The strict generated-file check ran against the committed files. |
| Automated validation | All 2,114 JavaScript tests passed with no skips. The isolated bootstrap test took 880.3 ms. Source checks covered 333 files. SVG checks covered 741 views, 2,964 view fragments, 367 previews and 1,482 slot pairs. All 72 Python tests passed. The notation check covered 3,613 index entries with zero unresolved references. |
| Launch behavior | Each of 16 batches passed all 81 functional checks. Timing is evaluated separately. Every measured route had its expected content at readiness. |
| Accessibility | Chrome and Edge each passed 38 checks. Playwright Firefox and WebKit each passed 32. The 140 checks use isolated profiles and emulated touch, viewport and text settings. |
| Delivery | 49 checks passed, including local interruption and recovery. |
| Lessons and visuals | 86 checks passed. Story labels were checked at 320, 375, 390 and 430 CSS pixels. The sweep covered 175 quantitative stories and 2,880 stages across 960 examples in 192 guided lessons. |
| Release contents | Only the declared public sources, documentation, generated artifacts, workflow and offline entry belong in the snapshot. The release archives omit local QA receipts, dependencies, attachments, working Git metadata and private project folders. |

## Before a public release

- Check the startup distribution again on the target device and connection, keeping the same 1,500 ms threshold.
- Follow the [hands-on guide](REVIEW_GUIDE.md) on a physical phone and tablet, including Safari, rotation, touch, the software keyboard and resuming an edit.
- Listen with NVDA and VoiceOver. Verify navigation order, math, quantity units and save feedback.
- Obtain independent learner and mathematics review. The lesson examples remain teaching drafts.
- Run hosted CI on the approved revision before publishing. No hosted checks ran during this local pass.
