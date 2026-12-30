# Phase 12 · Startup after the UI pass

See [Phase 13](PHASE_13_READINESS_MATRIX.md) for the accessibility build and its separate timing results.

December 29, 2026 · **0.35.0-rc.1** · [Phase 11](PHASE_11_READINESS_MATRIX.md) · [Local measurements](PHASE_12_RESULTS.json)

**All 36 cold starts finished below 1,500 ms.** The previous build passed
35 of 36. The slowest start was Ratio & scale at 1,463.3 ms, with 36.7 ms
to spare. The limit is still worth monitoring.

## First use

| Area | Work avoided at launch | Behavior checked |
|---|---|---|
| Direct lesson links | Creating Explore navigation no longer selects all 367 cards to build a second list of slugs. | A link without Explore history skips the collection. Return links still validate the selected card against the actual filtered results. |
| Atlas | Lesson links use the card title and territories. The connection graph is built once when a reader uses it. | Map links, old concept URLs and keyboard navigation retain their destinations. |
| Guided stories | Each guided definition is built and frozen on first request. | All 192 guides remain in order. Players share the definition and keep their own settings. |
| Card previews | Provider pairs are registered once. A preview only requests the title from the model when the caller has omitted it. | Both custom titles and built-in titles work. |

## Cold starts

The [browser check](BROWSER_REVIEW.md) launches fresh Chrome processes at
1,365 × 900 on a loopback server. Each observation runs from navigation
through the second native animation frame after the requested page is ready.
The recipe, servings control or shared graph must already be present at
readiness. The budget is strictly below 1,500 ms. No timing code, threshold
or ready signal changed in this pass.

| Page | Under 1,500 ms | Median | Slowest |
|---|---:|---:|---:|
| Explore | 12/12 | 876.85 ms | 1,041.8 ms |
| Ratio & scale | 12/12 | 893.65 ms | 1,463.3 ms |
| Workbench | 12/12 | 970.9 ms | 1,109.2 ms |
| All three | **36/36** | **904.6 ms** | **1,463.3 ms** |

All four batches passed on the first run of this build. Every observation
is included in the results file. The median improved from 957.3 ms to
904.6 ms. The 95th percentile rose from 1,276.5 ms to 1,355.1 ms.
System load and frame timing vary between runs. On the slowest launch the
lesson was ready at 1,054.2 ms and its first frame arrived at 1,060.9 ms.

These changes avoid unnecessary initialization. The initial transfer was
1,825,324 bytes, 319 more than Phase 11, with the same number of requests.
As before, the server prepared its compressed files before the first
navigation. Preparation took 1,908 ms once.

## Continuity and validation

| Check | Result |
|---|---|
| Browser | Each batch passed 81 interaction checks with a fresh profile. No runtime errors, failed requests or outside requests were recorded. |
| Atlas on first use | At 390 px, the Ratio & scale map link opened the correct territory. Opening Connections, switching back to Map, reopening Connections and following a direct concept link all worked. |
| Library | All 82 checks passed on the full lesson run at 320 px. The sweep covered 175 quantitative lessons and 2,880 stages across 960 examples in 192 guides. The canonical content hash for the 367 cards and 1,839 examples matches Phase 11. |
| Settings and comparisons | The 320 px offline check preserved the unfinished name, selected B, shared x = 4 and hidden overlay during a Notebook visit. A separately saved observation survived reload with networking disabled. |
| Delivery | 49 checks passed, including delayed content, retry and package recovery. The standalone copy matched the manifest. |
| Code | 246 focused Node checks passed. The separate JavaScript bootstrap took 913.1 ms. Source and formatting checks passed. |

## Remaining review

These timings describe this computer and its local preview. Test the
published delivery conditions separately. The [hands-on guide](REVIEW_GUIDE.md)
covers phone, tablet, Safari, spoken screen reader, learner and independent
mathematics checks. The complete clean-source release workflow also remains.
The live app and portfolio are unchanged.
