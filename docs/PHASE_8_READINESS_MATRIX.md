# Phase 8 · Startup on slower connections

December 28, 2026 · **0.35.0-rc.1** · [Phase 7 baseline](PHASE_7_READINESS_MATRIX.md) · [Local measurements](PHASE_8_RESULTS.json)

See [Phase 9](PHASE_9_READINESS_MATRIX.md) for the newer startup and recovery checks.

**Local candidate.** The live demo and portfolio are unchanged. Use a new
tab for this build. Keep a tab containing unfinished work open. Navigation
within a session preserves drafts, while closing or refreshing a tab can
discard them.

## What opens first

The web entry starts with 16 assets. It includes all 367 lesson summaries,
the comparison tools and the complete opening lesson for each of the six
learning paths. The other 361 full lessons are spread across 20 small
groups. A direct link to one of those lessons downloads its group and opens
the lesson.
Index, search and lesson vocabulary share a single reference download.
Once loaded, that data stays available in the tab. The Workbench menus use
catalog titles so listing the choices no longer sets up 367 module definitions.

On the same simulated connection as Phase 7, the common first load fell from
**4,608,233 to 2,601,910 compressed asset bytes**, a **43.5% reduction**.
The latest entry adds 6,992 compressed HTML bytes. The 3.1 MB regression
limit includes the HTML. The savings apply to first use. Reading through the
whole collection also downloads the full lesson groups and the reference.

### Cold delivery on a simulated connection

Isolated Chrome at 390 × 844, 10 Mbps down, 2 Mbps up, 80 ms latency,
local preview with gzip level 1. Each trial starts in a fresh browser
context. The timer includes the requested content and two browser frames.
An opening message alone cannot pass the check.

Phase 7 has a single observation per route. Phase 8 shows three runs.

| Entry | Phase 7 | Phase 8 median | Phase 8 range | Bytes with HTML |
|---|---:|---:|---:|---:|
| Explore | 4,476 ms | 2,936 ms | 2,756–3,145 ms | 2,608,902 |
| Ratio & scale | 4,403 ms | 3,146 ms | 2,810–3,716 ms | 2,608,902 |
| Workbench | 4,678 ms | 3,043 ms | 2,787–3,527 ms | 2,608,902 |
| Stereo vision | — | 3,155 ms | 2,892–3,192 ms | 2,665,885 |
| Absolute value | — | 4,132 ms | 4,049–4,295 ms | 3,577,378 |

The first reference lookup adds 968,476 compressed bytes. On this profile
those bytes alone take about 0.77 seconds. The app shows progress while
waiting. A transfer failure offers **Try again** within the current document.
The full [standalone file](../START_HERE.html) can be used without a network.

## Local checks

| Area | Result | Evidence |
|---|---|---|
| Content and structure | Passed | The canonical content digest matches Phase 7. All 367 lessons reassemble exactly. The six full starters match the learning paths. The web package lists 37 current and two retained assets with verified hashes. |
| Download failures | Passed | Interrupted stylesheet and application script, offline recovery download, interrupted lesson and reference, keyboard retry and a delayed response after switching pages. Each measured route requested exactly its declared assets. |
| Settings and comparison | Passed | Returning to Workbench before Index finished kept the working title, active B, x = 4, linked A and hidden overlay. Search retry kept the edited lesson at 12 portions. No storage or backup schema changes. |
| Discovery | Passed | Header and Explore shared one request. Escape kept suggestions closed, a newer query won and returning from Stereo vision restored the filtered list. Keyboard retry returned focus to the search field, Explore query, vocabulary disclosure or main content. |
| Final Workbench picker | Passed | Six registry tests covered installation, declaration order and replacements. Both rendered menus match all 367 registered choices in order. |
| Final browser review | 71 functional checks passed | Each of the three delivery runs also passed 47 checks. The separate elapsed startup check is below. |
| Content parity | 21 Python checks passed | The web delivery and preview suites include full-card reconstruction, integrity, retention, download parity and the path starter list. |
| Interaction and routing | 369 focused Node tests passed | Before the picker change, checks covered Search, Explore, lesson tools, keyboard routes, Notebook, backups, comparison settings, learning paths and startup resources. |
| Browser coverage | 76 checks passed | All 367 lessons at 320 and 390 px and 53 compact drawings at four widths. Playback covered 175 quantitative stories and 2,880 stages in 192 guides. The sweep preceded the picker change. |
| Offline | Passed | At 320 px with the network disabled, a synthetic saved note survived reload. The unfinished B value survived visiting Explore. Stereo vision and Absolute value opened with no requests for additional data. |
| Source and packaging | Passed | Syntax and whitespace across 333 files before the picker change. The changed helper and review files passed formatting. Artifact hashes and standalone parity were rechecked on the final package. |
| Wider qualification | Earlier evidence | [Phase 7](PHASE_7_READINESS_MATRIX.md) covers the full suite, engines and clean archive rebuild on the earlier package. Run the full release workflow against the selected candidate before publishing. |

## Local startup budget

The local limit is **1,500 ms**. On the final build **4 of 9** cold
launches met it (827–2,197 ms). This check remains open.
Two runs before the picker change each missed five launches. One additional
trace put the last Ratio & scale download at 956 ms and lesson readiness
at 2,048 ms. The gap warrants a closer look at rendering on slower devices.
The transfer savings are repeatable. Timing varies between runs.

| Local route | Trial 1 | Trial 2 | Trial 3 |
|---|---:|---:|---:|
| Explore | 1,151 ms | 1,493 ms | 827 ms |
| Ratio & scale | 1,278 ms | 2,074 ms | 1,677 ms |
| Workbench | 2,197 ms | 1,685 ms | 1,999 ms |

## Before publication

**Hold publication for now.** First, profile the work between delivery and
the first usable frame in Ratio & scale and Workbench. Repeat all nine cold
launches against the unchanged budget. No further lessons are needed for
this release.

The following four hands-on reviews are still open. The [review guide](REVIEW_GUIDE.md)
describes how to run them using invented examples and a separate profile.

| Review | What would close it |
|---|---|
| Phone, tablet and Safari | Check cold opening on a real connection, touch, rotation, browser controls, software keyboard and switching away during a download. |
| Spoken feedback | Listen in NVDA and VoiceOver for loading and retry, a formula, changing quantities and save confirmation. |
| Independent learner | Observe a new reader find the first lesson, explain 150 g extra versus 450 g total, then distinguish saving a note from saving the comparison. |
| Independent mathematics | Review the assumptions, sources and edge cases. Keep the draft designation for material awaiting individual review. |

**Publication remains separate.** Review the local diff and generated files,
then obtain authorization to commit and publish. Run the full clean-source
checks and CI before deployment. After publication, smoke-test the actual
hosted path, a cold lesson link, Index, the offline download and a comparison
on the target network. Keep a current backup. The [older reader compatibility
check](PHASE_7_READINESS_MATRIX.md#rollback-and-remaining-review) found that
the older Notebook reader rejects backups containing named Graph or Story views.
