# Phase 10 · Startup consistency

For the newer layout and saving changes, see the [Phase 11 matrix](PHASE_11_READINESS_MATRIX.md).

December 28, 2026 · **0.35.0-rc.1** · [Previous matrix](PHASE_9_READINESS_MATRIX.md) · [All timings and hashes](PHASE_10_RESULTS.json)

**All 36 local cold launches finished under 1,500 ms**, up from 31 of 36
in Phase 9. The median was **699.6 ms**, the 95th percentile was **846.6 ms**
and the slowest launch took **875.4 ms**. This closes the local target for
this build on this machine. The separate simulated connection was slower.

## Local cold starts

| Page | Under 1,500 ms | Median | Slowest |
|---|---:|---:|---:|
| Explore | 12/12 | 658.1 ms | 846.6 ms |
| Ratio & scale | 12/12 | 733.85 ms | 875.4 ms |
| Workbench | 12/12 | 699.6 ms | 810.3 ms |

| Batch | Explore (ms) | Ratio & scale (ms) | Workbench (ms) | Passed |
|---|---:|---:|---:|---:|
| 1 | 745.4 / 693.7 / 846.6 | 875.4 / 718.3 / 833.9 | 794.9 / 810.3 / 695.1 | 9/9 |
| 2 | 622.5 / 621.0 / 836.5 | 757.3 / 824.3 / 777.4 | 719.5 / 704.1 / 658.0 | 9/9 |
| 3 | 622.3 / 751.3 / 710.3 | 749.4 / 626.9 / 625.8 | 628.4 / 758.6 / 608.7 | 9/9 |
| 4 | 569.8 / 585.3 / 607.7 | 630.2 / 613.7 / 607.2 | 790.5 / 571.7 / 543.3 | 9/9 |

The four consecutive [startup runs](BROWSER_REVIEW.md) used one loopback
server and 36 fresh Chrome processes at 1365 × 900, with empty browser
profiles and caches. Timing starts at navigation and ends on the second
native animation frame after the requested page reports ready. Each launch
must finish strictly below 1,500 ms. The check also requires the starter,
servings control or shared graph to be present at readiness. The server's
one-time preparation took 1,016 ms before browsing began.

## What changed

| Area | Result |
|---|---|
| Initial download | The entry, stylesheet and three scripts total 1,821,115 compressed bytes on the preview. Phase 9 needed 2,478,442 bytes and five scripts. This cuts the transfer by 26.5%. |
| Search | The six starting lessons stay complete. The other 361 keep their example IDs and comparison fields at startup. Searchable symbols and example text arrive with the existing Index request. Tests compare the fields with the original lessons and check ranking. |
| Local server | The preview prepares gzip level 6 copies of startup assets. It reuses connections, closes idle ones after ten seconds and rechecks the allowed paths and file metadata on every request. The tests cover replacement, removal and unlisting, including unlisting on a reused connection. |
| Slow loads | The first build passed all 36 starts. A separate simulated connection opened Explore in 1,963 ms without showing progress. The timer now includes the wait for styles. The next build passed 33 of 36. All three misses reached readiness within 1,301 ms and exceeded the budget while waiting for frames. |
| Browser requests | The final entry preloads its three scripts alongside CSS with matching integrity and credentials. They execute in order. Each downloads once. The receipt includes both earlier builds. |

System load varied during the checks. The timing differences cannot be
attributed to preload alone. No trials were discarded or replaced.

## Simulated slower connection

The separate delivery check used 390 × 844 CSS pixels, 10 Mbps down,
2 Mbps up and 80 ms latency. These results describe one run per page.

| Page | Compressed bytes | Progress (ms) | Second frame (ms) |
|---|---:|---:|---:|
| Explore | 1,821,115 | 1,508 | 2,319 |
| Ratio & scale | 1,821,115 | 1,505 | 2,304 |
| Workbench | 1,821,115 | 1,501 | 2,174 |
| Stereo vision | 1,878,098 | 1,503 | 2,315 |
| Absolute value definition | 2,977,292 | 1,508 | 3,437 |

These timings exceed 1.5 seconds. The local budget applies to unthrottled launches. Hosted caching,
compression and real phone performance need their own measurements.

## Release checks

| Check | Status |
|---|---|
| Build and tests | 278 focused Node checks and 26 Python checks passed. The package passed integrity checks, and the canonical content hash matches Phase 9. |
| Browser | Each startup batch also passed 71 functional checks. The separate delivery run passed 49 checks and the full lesson run passed 76. No unexpected runtime errors, failed requests or outside requests were recorded. |
| Search parity | The browser and full catalog agreed on the symbols for all 367 lessons and the titles, settings and interpretations for 1,839 examples. First search fetched one additional file. |
| Lessons | All 367 openings passed at 320 and 390 px. The sweep checked 53 compact diagrams at four widths, playback for 175 quantitative lessons and 2,880 stages in 192 guides. |
| Settings and comparisons | The delayed Index check preserved the unsaved title, active B, shared x = 4 and hidden overlay. A search retry preserved the recipe edit. |
| Offline | At 320 px without networking, a synthetic note survived reload. A separate unfinished comparison retained its edited input after returning from Explore. Both module lists matched all 367 definitions. The offline download matched the local file. |

Keep the original tab open if it holds unsaved work. Browser storage is
specific to the preview port. A reload can discard an unfinished comparison.
All browser checks used separate profiles and synthetic data.

### Remaining review

Follow the [hands-on guide](REVIEW_GUIDE.md) for physical phone, tablet and
Safari checks, spoken NVDA and VoiceOver feedback, a first-time learner and
an independent mathematics review. Review the local diff and generated
files, then run the complete clean-source workflow before publishing.
The live app and portfolio remain unchanged.
