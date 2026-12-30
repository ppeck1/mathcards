# Phase 1 · Local readiness matrix

Reviewed December 28, 2026 on the local 0.34.0 candidate. This follows the
[recovery checkpoint](RECOVERY_READINESS_MATRIX.md). The library still has 367
cards and 3,613 index entries. Stored settings and backup schema versions stay
unchanged. No deployment, push or portfolio changes were made.

## Findings and retests

| Area | What changed | Retest |
|---|---|---|
| Lesson goals | The story provider identifies open explorations. Named targets can depend on a subset of inputs. Invalid cases display the model’s explanation. | All 175 quantitative stories now have a conclusion. At the authored settings, playback reaches the named answer in 72 stories. The other 103 explicitly explore a relationship. The 192 guided introductions retain their stage controls. |
| Ideal Mixing Entropy | Play ends at equal fractions. The original 25% example and full 0–100% control range remain available. | At 2 mol and 300 K, 25% gives 9.351 J/K and 50% reaches the maximum of 11.53 J/K. It remains a maximum at 3 mol and 495 K. Zero moles gives zero change for every fraction and explains the tie. |
| Linear Momentum | Play doubles mass from 2 to 4 kg. The formula and scene follow the mass and current momentum components. | Both velocity components stayed fixed at −1.25 and 1.75 m/s. Tests also cover a stationary cart and signed velocity components. |
| Search | Text and notation matches can coexist. Lessons share Explore’s reading order for equal title scores. Group previews show counts and lead to 25 results per page. | All 367 full titles rank first. The Lessons filter finds all 4 titles containing “point”, 6 containing “area” and 4 containing “real”. “Ratio” surfaces Ratio & Scale. Back restores results 26–50 of 157 after opening a lesson by keyboard. |
| Notebook restore | File imports validate the backup separately from nested view data. Notebook and workspace exports omit indentation when it would put an otherwise valid backup over 8 MiB. | The browser exported and reimported 1,000, 1,001 and 2,000 synthetic notes into fresh profiles. Records matched and each reopened at six portions. Automated tests also cover near-limit UTF-8 data, 200 workspaces, invalid input and cancellation. |
| Predictions | The catalog balances answer positions once per content provider. Each choice keeps its ID and explanation during an attempt. | The correct answer appears first, second and third 12 times each across the 36 rendered panels. All 108 answers retain their individual feedback through selection and replay. |

The previous review flagged 92 timelines ending away from their default
parameters. Those included open questions that benefited from an explicit
exploration and one entropy question with the wrong target. The fix also
supplies the 28 missing conclusions. These structural checks leave independent
assessment of the mathematics and teaching quality open.

## Validation

The complete JavaScript run passed 2,001 tests, including a 585.1 ms bootstrap
CPU measurement against the 1,500 ms budget. All 65 Python pipeline tests
passed. The pipeline checked 6,861 numeric and navigation cases and resolved
all 167,026 notation occurrences. After the final search ordering adjustment,
63 focused tests passed. Source, formatting and generated-artifact checks passed.

Both local Chrome runs passed all 36 interaction checks. **17 of 18 cold starts**
met the 1,500 ms second-frame budget. Workbench took 1,787 ms on the second
attempt in the first run. All nine launches in the repeat run met the budget
at 933–1,352 ms. Startup consistency remains open. These are loopback timings
on a desktop, measured separately from bootstrap CPU time.

The [browser evidence](PHASE_1_BROWSER.json) records the actual inputs, result
orders, restored sizes, local browser version, startup attempts and artifact
hashes. The [repeatable browser checks](BROWSER_REVIEW.md) use fresh profiles
and synthetic notes. The standalone file passed the title search and lesson
checks without outside requests.

## Boundaries and next work

The [Phase 2 matrix](PHASE_2_READINESS_MATRIX.md) records both completed phone
passes covering 32 lessons flagged at 390 px and another 21 flagged at 320 px.

| Priority | Review status and remaining work |
|---|---|
| 2 · Phone labels | All 53 passed the local browser checks. Physical phone review remains open. |
| 3–4 · Lesson quality | See the [Phase 3 matrix](PHASE_3_READINESS_MATRIX.md) for question, playback and conclusion checks. |
| 5 · Continuity | Carry the selected graph and prior unsaved pair through Compare. Show the selected connection in Notebook. Test rollback to older readers before publication. |
| 6 · Discovery | Simplify first use in Explore and Subjects. |
| 7 · Delivery | Reduce cold-load costs, check the web edition under network constraints and assign a distinct release version. |
| 8 · Human review | Real phone and Safari use, tab switching, NVDA and VoiceOver speech, independent learner and mathematical reviews remain open. |

The 8 MiB input cap remains in place. For an older, already oversized export,
keep the original and remove only insignificant JSON whitespace from a copy
locally before importing it. The compact file must fit the limit. The current
exporters handle this automatically. No personal data was used for testing.
