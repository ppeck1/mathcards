# Phase 17 · Web startup and local release checks

December 29, 2026 · **0.35.0-rc.3** · [Every timing and the entry hashes](PHASE_17_RESULTS.json) · [Previous candidate](PHASE_16_READINESS_MATRIX.md)

**Keep this release local.** The 108-launch goal remains open. The release
copy passed **106/108** and the independent rebuild passed **98/108**.
The two complete runs used identical web entry and asset bytes. Together
they passed 204/216. The preliminary nine-launch packaging test is separate.
No deployment, remote change or portfolio update took place.

## What changed

| Area | Change | Trade-off or check |
|---|---|---|
| Initial work | The web build records which lessons each model, story and preview family supports. The browser initializes a family on first use. | An instrumented development pass opened 7 of 133 families for Ratio & scale and Workbench, and 9 for Explore. All remain available synchronously. [Parity tests](../tests/web-provider.test.mjs) compare default calculations, stories, links, previews and ordering against the original modules. |
| Delivery | One integrity-checked script replaces three startup requests. The stylesheet, 20 lesson packs and Index remain separate. | Startup transfer dropped from 1,830,495 bytes in RC2 to 1,822,309 bytes. A change to one startup module invalidates the combined script in the browser cache. |
| Search | Secondary definition fields travel with the existing Index request. The six path starters stay complete and comparison metadata is available at launch. | The smaller catalog saves about 16 KB compressed. The deferred reference data grows by about 40 KB compressed. Tests reassemble the definitions and check search ordering. |
| Settings | Notebook and saved Workbench pairs open browser storage only when used. | Keys, stored formats and comparison state are unchanged. A guarded read still handles unavailable storage. |
| Rendering | Flat scenes skip redraws when a resize leaves the layout unchanged. Spatial scenes keep responding to camera and width changes. | Tests cover both directions of the compact layout boundary at 480 px. |

## Browser starts

Each batch runs the unchanged [browser review](BROWSER_REVIEW.md) with
three fresh Chrome processes per route, a 1,365 × 900 viewport and a
loopback server. The timer starts at navigation and ends at the second
native animation frame after readiness. The expected starter, servings
control or shared graph must already be present. A result of 1,500 ms
fails. No timed launch was dropped or substituted.

| Build and run | Below 1,500 ms | Median | 95th percentile | Slowest |
|---|---:|---:|---:|---:|
| RC2 | 104/108 | 915.2 ms | 1,176.5 ms | 1,943 ms |
| RC3 development · three scripts | 97/108 | 945.5 ms | 1,701.2 ms | 2,214.1 ms |
| RC3 packaging trial · one script | 9/9 | 839.3 ms | 1,188 ms | 1,188 ms |
| RC3 release copy · one script | 106/108 | 926.1 ms | 1,259.3 ms | 1,706.5 ms |
| RC3 independent rebuild · one script | 98/108 | 993.35 ms | 1,979.4 ms | 3,100.6 ms |

The three-script experiment had 11 misses. All reported host CPU activity
of at least 99.8%. One script removed two requests, but machine load also
varied. The measurements do not establish how much of the timing difference
came from packaging.

The release copy passed 35/36, 35/36 and 36/36. Explore was ready at
1,051.1 ms and reached its second frame at 1,625.5 ms. Workbench was ready
at 1,105.8 ms and reached its second frame at 1,706.5 ms. Host load was
99.3% and 98.7% respectively. Both misses count. The slowest Ratio & scale
launch took 1,329 ms.

For the confirmation, the independently built version ran the same
12 batches with a fixed ten-second break between batches. The three series
passed 33/36, 34/36 and 31/36. All ten misses occurred with at least 97.5%
host CPU use. The slowest Workbench navigation took 1,596.9 ms to receive
the document. The app script request began at 1,766.8 ms, already beyond
the budget. Eight of the ten misses had the requested content ready before
the deadline and missed it during the remaining frame wait.

| Page | Release copy | Independent rebuild | Slowest release copy | Slowest rebuild |
|---|---:|---:|---:|---:|
| Explore | 35/36 | 34/36 | 1,625.5 ms | 2,062.8 ms |
| Ratio & scale | 36/36 | 34/36 | 1,329 ms | 2,023.2 ms |
| Workbench | 35/36 | 30/36 | 1,706.5 ms | 3,100.6 ms |

| Median by build | Host CPU | Last asset finished | Last asset to ready | Ready to second frame |
|---|---:|---:|---:|---:|
| RC2 | 95.8% | 239.1 ms | 348.9 ms | 274 ms |
| RC3 release copy | 97.9% | 329.9 ms | 302.6 ms | 265.4 ms |
| RC3 independent rebuild | 99.3% | 357.5 ms | 315.6 ms | 280.1 ms |

These are separate medians. The time from the last asset to readiness fell
in both RC3 runs. End-to-end median startup rose. Host CPU includes all
processes and is diagnostic only. No load threshold filtered observations.

A separate delivery simulation at 10 Mbps down, 2 Mbps up and 80 ms
latency reached the second frame at 2,212 ms on Explore, 2,277 ms on
Ratio & scale and 2,267 ms on Workbench. The Stereo vision deep link took
2,324 ms and the Index took 3,606 ms. Each is one observation at 390 px.
These runs include simulated network delay and are separate from the local
cold-start series.

## Validation matrix

| Area | Result | Evidence |
|---|---|---|
| Startup budget | **Open** | Both complete 108-launch runs missed the strict limit. |
| Source and scenes | Pass | 334 source files, formatting, 3,331 scene fragments including 367 previews, and 1,482 slot pairs. |
| JavaScript | **Startup failed in the final full run** | 2,119 functional tests passed with no skips. The isolated Node startup stage measured 1,730.3 ms, above 1,500 ms. Three later diagnostics passed. |
| Build and content | Pass | 73 Python tests, 6,861 model and navigation cases, metadata for 2,206 exports and [166,610 notation occurrences](NOTATION_COVERAGE_0_35_0-rc_3.json) across 3,613 entries with zero unresolved. |
| Browser functions | Pass | All 81 functional checks passed in each of the 24 batches across both full one-script runs. All routes had their expected content at readiness. The timing failures above remain in the browser reports. |
| Lessons and visuals | Pass | 98 checks. The 320 px sweep covered 175 quantitative stories and 2,880 stages in 960 guided examples. Label checks covered all 367 lessons at 320 and 390 px and 53 each at 375 and 430 px. |
| Delivery and recovery | Pass | 49 checks including missing scripts, interrupted styles, offline download, delayed search and recovery with an unsaved comparison. |
| Accessibility automation | Pass | Chrome and Edge passed 38 checks each. Firefox and WebKit passed 32 each. All 26 keyboard and direct-link destinations came into view at 320 and 1,365 px. |
| Saved and unsaved state | Pass | A synthetic 0.34.0 note and pair reopened without rewriting storage. The older tab retained its draft and B = 7. A second draft survived Atlas. An emulated rotation and Notebook visit preserved B, its pin, shared x = 2 and the draft name. Unsharing restored A = 3 and B = 5. |
| Story replay | Pass | 3,206 valid samples across all cards were accepted and five incompatible settings were excluded. All three custom game setups survived export, import, reopen and recapture. A mismatched Graph record opened in the Playground with its data intact. |
| Rebuild and archives | Pass | Both entry files and manifests matched the independent build. The web ZIP contains the two entries, manifest, 23 active and 24 retained assets. The ZIP was tested under `/mathcards/`. The offline file was opened with networking disabled. |
| Rollback | Caution | RC2 and RC3 round-tripped the same two Graph and Story notes. The older 0.34.0 reader could import neither. Keep a compatible reader and the original backup. Save a comparison before closing or refreshing its tab. |

### Validation history

The old Node startup diagnostic looked for a storage declaration that the
deferred setup removed. It stopped before measuring. The corrected diagnostic
includes both storage factories and asserts zero reads during initialization.
It measured 1,067.9 ms in a focused test, 2,055.3 ms during the Python suite
and 596.1 ms when rerun alone. The final sequential suite measured
1,730.3 ms and exited with a timing failure. A separate three-run
`node tools/measure_startup.cjs --profile --runs=3` check returned
962.6, 1,270.6 and 587.4 ms. The 1,500 ms limit applies to every measured
attempt. These are separate Node measurements. They do not replace browser
timings. The first Python pass found a minimal test card without a definition.
The catalog compiler now preserves that case. Reprojecting the library
reproduced the web entry and all 23 active assets byte for byte.

## Before going live

- Repeat the full Node suite without competing work. Qualify the same 108 launches on an otherwise idle host and the intended device.
  Keep browser isolation, the original readiness signal, the two-frame deadline
  and every observation. Separate the browser run from other builds and tests.
- Follow the [hands-on review guide](REVIEW_GUIDE.md) on physical phones and tablets, including Safari, native zoom, touch, rotation, software keyboards and resuming work.
- Listen with NVDA and VoiceOver. Check units, formula grouping, focus and save feedback. Chrome exposed the value 12 while the HTML specified “12 portions”. Spoken output is still unverified.
- Obtain independent learner and mathematics reviews. Preserve a compatible Notebook reader for rollback.
- Run the hosted Node 22 workflow on the approved revision. Local checks used Node 24.11.1 and Python 3.11.9. GitHub, the portfolio and the live site remain unchanged.
