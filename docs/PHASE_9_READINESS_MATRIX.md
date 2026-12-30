# Phase 9 · Cold startup

See [Phase 10](PHASE_10_READINESS_MATRIX.md) for the follow-up on the five misses.

December 28, 2026 · **0.35.0-rc.1** · [Earlier matrix](PHASE_8_READINESS_MATRIX.md) · [Measurements](PHASE_9_RESULTS.json)

**31 of 36 cold starts finished below 1,500 ms** on the optimized local
preview, with a median of **886 ms**. Phase 8 passed four of nine.
One of the four runs passed every launch. The consistency target stays open.
The live app and portfolio are unchanged.

## Cold launches on loopback

A separate local preview served the build to fresh Chrome processes at
1365 × 900. The browser profile and browser cache started empty on every
trial. The 1,500 ms limit still measures navigation through the second
animation frame after the requested page is ready. Every launch must
finish below the limit to pass a run.

| Run | Explore (ms) | Ratio & scale (ms) | Workbench (ms) | Passes |
|---|---:|---:|---:|---:|
| 1 | 2,084.0 / 845.0 / 1,054.6 | 912.2 / 963.5 / 800.1 | 947.1 / 988.3 / 1,058.4 | 8/9 |
| 2 | 734.6 / 785.2 / 792.7 | 873.6 / 864.7 / 776.2 | 898.3 / 920.9 / 2,134.6 | 8/9 |
| 3 | 691.6 / 813.6 / 541.0 | 635.6 / 741.6 / 783.7 | 854.2 / 769.0 / 842.5 | 9/9 |
| 4 | 792.5 / 948.6 / 900.9 | 1,798.0 / 1,517.2 / 948.1 | 1,116.0 / 1,073.9 / 1,953.4 | 6/9 |

The first two runs passed 16 of 18. In both misses the last asset arrived
after the deadline. Runs 3 and 4 repeated the same check with an additional
server timing header. All four used the same web application bytes.
Explore passed 11 of 12 starts. Ratio & scale and Workbench each passed
10 of 12. Every passing launch finished within 1,116 ms.

| Miss | Last asset | App ready | First frame | Second frame |
|---|---:|---:|---:|---:|
| Run 1, Explore, trial 1 | 1,647 ms | 1,847 ms | 2,051 ms | 2,084 ms |
| Run 2, Workbench, trial 3 | 1,587 ms | 1,906 ms | 2,115 ms | 2,135 ms |
| Run 4, Ratio & scale, trial 1 | 1,028 ms | 1,547 ms | 1,551 ms | 1,798 ms |
| Run 4, Ratio & scale, trial 2 | 493 ms | 1,199 ms | 1,216 ms | 1,517 ms |
| Run 4, Workbench, trial 3 | 880 ms | 1,337 ms | 1,656 ms | 1,953 ms |

In the last Workbench miss, the browser issued the last asset request at
276 ms and received its first byte at 859 ms. The server measured 8 ms
preparing that response. A further 616 ms elapsed from app readiness to
the second frame. The measurements identify delays in both delivery and
rendering. They do not establish why the browser waited.

The [measurement file](PHASE_9_RESULTS.json) records all launches and the
earlier local builds.

### What changed

| Area | Change | Validation |
|---|---|---|
| Network | The initial web package uses five scripts and one stylesheet, down from 16 assets. A compiled formula is stored once and reused for its lesson. | The build compares all 367 formula lookups with the offline table. The canonical content hash is unchanged. |
| Local preview | The server prepares compressed copies of the six initial assets once. The server checks each file’s hash at preparation. Each request rechecks the manifest, path, file identity, size and timestamps. | Setup took 232 ms for runs 1–2 and 333 ms for runs 3–4. Tests exercised replacement, removal and unlisting. Browser timing excludes starting the server. |
| Lessons | Source links reuse a single serialization of the card. Story drawing reuses the measured width until resize. | Tests cover resize, width changes, the fallback when ResizeObserver is unavailable and the one-pixel threshold. |
| Workbench | Paint the selected graph once, score each scale candidate once and build the module menus when someone reaches Change modules. | Both menus match all 367 definitions in order. A preliminary trace counted 519 DOM elements at startup, down from 1,267. |
| State and recovery | Keep the existing settings, Notebook and comparison storage. Release the picker handlers when leaving the page. | Keyboard navigation, interrupted downloads and late responses preserved the unsaved title, selected B, linked x = 4 and hidden overlay. |

### What the development runs caught

Before the server change, the intermediate build passed eight of nine launches.
The slowest Workbench run took 1,643 ms. Two runs on the revised server
passed all 18, then an interruption test found a cleanup error after opening
the module menus. After that fix, one set passed five launches and one
passed nine. The final changes defer the map, Subjects and navigation
indexes until needed and move a new drawing into its host without cloning
the entire drawing. The [measurement file](PHASE_9_RESULTS.json) keeps the earlier observations
separate from the final runs.

### Same app, earlier local server

Before the final preview change the server read all six files and rechecked
their hashes on every visit. The same web build passed **26 of 36** cold
starts in four runs (5/9, 9/9, 5/9 and 7/9). The last asset finished between
179 and 1,244 ms in the two instrumented runs. Seven of the ten misses reached
app readiness within budget but took longer to reach the second frame.
These results show why the preview implementation matters. The local server
change does not carry over to the hosting provider.

## Slower connections

The delivery check uses a separate 390 × 844 Chrome profile for each route,
with 10 Mbps down, 2 Mbps up and 80 ms latency. Phase 8 shows three-run
medians. Phase 9 shows a single check per route. These times include the
requested content and both browser frames.

| Entry | Phase 8 | Phase 9 | Assets |
|---|---:|---:|---:|
| Explore | 2,936 ms | 2,668 ms | 6 |
| Ratio & scale | 3,146 ms | 2,761 ms | 6 |
| Workbench | 3,043 ms | 2,709 ms | 6 |
| Stereo vision | 3,155 ms | 2,862 ms | 7 |
| Absolute value | 4,132 ms | 3,799 ms | 7 |

The common load transferred 2,478,442 compressed asset bytes and 6,088
bytes of HTML. At this speed the data alone takes about 1.99 seconds.
The local startup budget does not describe cellular performance. Preview
compression is local to the server. Hosted caching and speed need their own
measurement.

## Verification and publication

| Check | Result |
|---|---|
| Focused tests | 209 Node tests and 25 Python delivery and preview tests passed. |
| Browser | 49 delivery and recovery checks and 76 browser checks passed. No unexpected runtime errors, failed requests or outside requests appeared in the final runs. |
| Content | The sweep opened all 367 lessons at 320 and 390 px and examined 53 compact diagrams at four widths. All 175 quantitative lessons and 2,880 guided stages passed playback and answer checks. |
| Offline | At 320 px with networking disabled, a synthetic note survived reload. A separate unfinished comparison survived a trip to Explore. Stereo vision and Absolute value opened offline. The download matched the standalone file. |
| Prior release evidence | [Phase 7](PHASE_7_READINESS_MATRIX.md) records the wider suite and cross-engine checks on an earlier package. Rerun the complete clean-source workflow for the release candidate. |

Keep an existing tab with unsaved work open. Reloading can discard an unfinished
comparison. A different preview port has separate browser storage. All tests
used isolated profiles. No changes were made to the published app or portfolio.

### Remaining review

Use the last-asset request time, first byte and server processing time to
locate stalls. Compare on another machine before making further changes to
lesson rendering. Keep the current 1,500 ms limit.

The [hands-on review guide](REVIEW_GUIDE.md) covers the four outstanding
reviews. Check physical phones, tablets and Safari, listen with NVDA and
VoiceOver, observe an independent first-time learner and review the mathematics
with a subject specialist. Before publishing, review the local diff and
generated files, run the complete release checks and obtain authorization.
Verify the hosted app and download after deployment.
