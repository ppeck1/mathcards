# Phase 18 · Local review build

December 30, 2026 · 0.35.0 · [Launch measurements](PHASE_18_RESULTS.json) · [RC3 history](PHASE_17_READINESS_MATRIX.md) · [Hands-on guide](REVIEW_GUIDE.md)

This is the local validation record. The [public beta release plan](RELEASE_0_35_0.md) supersedes the original local hold. Device, speech and independent reviews continue on the published beta.

## Corrections in this build

- Real Logarithm now keeps legal bases that would round to 1 distinct in the formula, SVG and caption. The regression covers values on both sides of 1, including 1.00004. Entering exactly 1 remains invalid.
- Playing the last step of a Story now reads its conclusion or hint. Intermediate steps still offer Next. Normal and reduced-motion playback share the same code.
- A persistent status region carries save feedback while the visual message is visible. Inline confirmations can suppress the extra announcement. The interaction that dismisses the message is still delivered.
- The targeted mathematical check covered the 25 suggested learning-path endpoints and five derivative boundary cases. This was an AI-assisted spot check. Independent human review is pending.

## Local cold starts

Each run contains 12 sequential batches of nine fresh Chrome processes with no concurrent build or other release tests. [The runner](../tools/qualify_startup.py) calls the existing browser review unchanged, checks the build identity and routes, and retains all observations. The deadline is strictly below 1,500 ms from navigation to the second animation frame after application readiness. No slow runs or launch attempts were discarded. Initial and subsequent runs used the same files. CPU utilization describes the entire host including Chrome.

| Run | Strict passes | Median | 95th percentile | Slowest | Mean host CPU |
|---|---:|---:|---:|---:|---:|
| Initial | 102/108 | 920.6 ms | 1,582.7 ms | 2,671.6 ms | 99.3% |
| Confirmation | 107/108 | 656.8 ms | 942.2 ms | 1,907.5 ms | 76.7% |
| Lower, steadier load | **108/108** | 668.0 ms | 763.5 ms | 788.1 ms | 75.0% |

The third run met the full target. Across all three runs 317/324 launches passed. The initial six misses occurred at 100% machine utilization. The confirmation miss was Workbench at 98.5%. Its graph was present at 1,372.4 ms and the second frame arrived at 1,907.5 ms. Five of seven misses across all runs had content ready before the deadline. The observations support an association with heavy load. They cannot attribute the delay to a particular process or guarantee performance on a phone.

| Page | Initial | Confirmation | Lower load | Slowest at lower load |
|---|---:|---:|---:|---:|
| Explore | 33/36 | 36/36 | 36/36 | 760.3 ms |
| Ratio & scale | 35/36 | 36/36 | 36/36 | 788.1 ms |
| Workbench | 34/36 | 35/36 | 36/36 | 782.9 ms |

## Validation

| Area | Findings |
|---|---|
| Browser interaction | All 81 functional checks passed in each of 36 batches. Synthetic saves, backups, linked inputs, independent values, selected module, pin, retained name and unsaved comparisons were exercised. |
| Accessibility automation | Chrome 40, Edge 40, Firefox 33 and WebKit 33 passed. A screen reader listening check remains open. |
| Offline replay | In Chrome at 390 px, the calculation displayed bases 1.00004 and 0.999996, rejected 1 and recovered at base 2. The final recipe status gave 450 g with and without reduced motion. |
| Review kit | The independent worksheet and lesson opened with network disabled. The form retained entries across a lesson visit. It exported 10 results with the matching offline digest. No horizontal overflow at 320, 390, 768 or 1,365 px at default and doubled root text. |
| Index | 166,610 occurrences across 3,613 entries resolved with zero gaps. |
| JavaScript | 2,121 functional tests passed. The separate startup check measured 473.3 ms. |
| Source and content | Formatting and 335 authored files passed. 3,331 fragments included 367 previews and 1,482 slot pairs. All 73 Python tests passed. |
| Lessons | 98 checks passed. At 320 px, 175 quantitative stories and 2,880 stages in 960 guided examples passed. Label checks covered all 367 lessons at 320 and 390 px and 53 at both 375 and 430 px. |
| Delivery | 49 checks passed, including interrupted downloads and recovery. The 390 px simulation at 10 Mbps down, 2 Mbps up and 80 ms latency measured Explore 1,925 ms, Ratio 1,925 ms, Workbench 1,942 ms, Stereo vision 2,105 ms and Index 3,172 ms. These are individual observations under the transfer budget, separate from loopback timing. |
| Rebuild | The independent build reproduced both entries, manifests and the active and retained assets. Offline and web checksums identify the tested bytes below. |

### What still needs a listener

An initial Chromium check expected the accessibility tree's value text to say “12 portions” and failed in both Chrome and Edge. The same standalone native range test outside the app also returned “12”, even with an explicit role and value. The revised check requires the name “Portions to make”, numeric value 12, HTML value text “12 portions” and the exposed value text “12” or “12 portions”. Both browsers returned “12”. Their reports preserve the separate fields. Only someone listening can confirm how the name, value and units are combined.

### Candidate identity

- Web entry SHA-256 `75f5ef9d87e9d414fca4ec52c45d6ee0bd1c22b25faa5b81947246dc6ea555c6`
- Offline document SHA-256 `f956e61ae4578450f9d8a07af7de68dd91f50d95e63806952086665fb0d0c649`

## Hands-on sign-off

Use a fresh browser profile and invented notes. Leave existing tabs with unsaved comparisons open. Download the completed local review sheet before closing it. Record each environment, exact inputs, observations, any problems and the reviewer’s judgement. A blocked or untested task stays open.

| Remaining review | What to record | State |
|---|---|---|
| Physical phone and tablet | Touch accuracy, larger text, zoom, landscape keyboard, rotation and resuming a comparison | Open |
| Safari on Apple hardware | Open the matching build, save a connected note, follow its link and return | Open |
| NVDA on Windows and VoiceOver with Safari | Listen for the exact portion count and unit, formula grouping, final-step feedback, focus and a single save announcement | Open |
| Independent learner | Have a new learner predict, test, save and reopen a lesson without coaching | Open |
| Independent mathematics | Check the near-one logarithm, both function orders, signed secants, geometry and probability cases in the guide. Record the scope and method | Open |
| Hosted checks | Run Node 22 CI and confirm the reviewed artifact hashes before deployment | Release gate |
| Rollback | Keep the compatible reader and original backup. The earlier 0.34 reader cannot restore newer mixed Graph and Story notes | Required before deployment |

The offline document tests local interaction. It cannot establish real network startup on a phone. A file preview without JavaScript is insufficient. The existing preview binds to the PC's loopback address. No externally reachable server has been opened.
