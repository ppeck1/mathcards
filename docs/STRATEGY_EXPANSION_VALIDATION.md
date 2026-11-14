# Strategy expansion validation

Historical checkpoint: local commit `4f482d21` (2026-11-13). Counts, hashes and
measurements below describe that strategy build. The subsequent
[story-stage matrix](STORY_STAGE_MATRIX.md) records the current presentation
pilot and links its separate validation record.

Date: 2026-11-13. Local branch: `codex/local-roadmap-completion`.
This extension follows Duel Lab commit `dc0b16c`. All source, generated pages,
written exports and review records remain local; nothing is pushed or deployed.

## Scope

Two quantitative draft lessons, `mixed-strategies` and `repeated-games`, reuse
the installed module host, readable values, quantity links, pins and animation
clock. Models, Geometry/Graph views, stories, previews, terms and canonical
records remain separate. The earlier 192 guides and 295 supplied book-subject
identities retain their existing scope and evidence states.

The [matrix](STRATEGY_EXPANSION_MATRIX.md) records the connected stories,
mathematical quantities, visual encodings and remaining review. The catalog
contains 359 draft cards, 1,799 examples, 725 declared views and 2,158 written
exports. There are 3,510 numerical fixtures and 2,880 separately classified
guided navigation fixtures, totaling 6,390 cases. The prepared reference has
3,490 entries, including 47 new scoped readers, 1,449 visible symbol forms and
2,187 meanings.

The mixed model uses A's score matrix `[[0,L],[R,0]]`, with B receiving its
negative. A chooses Left with probability `p`, B with `q`, independently.
The expected score is `p(1−q)L+(1−p)qR`. Positive rewards give the interior
equilibrium `p*=R/(L+R)`, `q*=L/(L+R)` and value `LR/(L+R)`. Rectangle area
denotes probability, while a weighted score contribution includes the reward.
The current expected score and a worst-case guarantee answer different questions.

The equilibrium formulas are mathematical benchmarks; the evaluator returns
floating-point approximations. Its stated small tolerance affects the
"approximately indifferent" label and equilibrium diagnostic, while leaving
the numerical payoff values unrounded. It does not claim an exact equality
from two nearly equal machine readings.

The repeated model uses fixed scores `CC=(3,3)`, `CD=(0,5)`, `DC=(5,0)` and
`DD=(1,1)`. Both actions are chosen from the previous actual history before
either new action is appended. One declared mistake can flip A's action.
The primary quantity is A's cumulative discounted score,
`Σᵗ₌₁ᴺ δ^(t−1)u_A(t)`. The observed window reveals a prefix of fixed rules;
it does not announce the relationship's end or compute a repeated-game Nash
equilibrium. Discounting changes valuation, not the selected action history.

Tit for tat starts by cooperating and then copies the opponent's previous
action. The installed grim rule triggers on any earlier opposing defection;
it does not trigger merely because the same player made the inserted mistake.
This precise rule is retained in the story, model, oracle and trace checks.

## Automated verification

Results distinguish the broad run, targeted recovery and independent device
review. Exact startup observations and artifact identities follow below.

| Check | Final result | Scope |
|---|---|---|
| JavaScript regressions | Pass across broad run and targeted recovery: 1,478 distinct tests | Broad run passed 1,476/1,478; after correcting two δ-result fixtures, all 42 tests in the affected index/offline/runtime files pass with no skips |
| Python pipeline | Pass: 34 tests | Canonical schema, independent arithmetic and traces, fixtures, deterministic exports and projections |
| Numerical and navigation cases | Pass: 6,390 cases and nine negative contract mutations | 3,510 numerical cases and 2,880 separately classified guided navigation cases |
| Frozen guides | Pass: all 192 unchanged | Canonical fingerprints and prior evidence states |
| Prepared index and notation | Pass: all 161,026 audited occurrences resolve; zero unresolved or review items | Actual-use links, exact glossary ownership, selectable forms and native formula compilation |
| Source and formatting | Pass: 269 authored source files and declared Prettier scope | JavaScript/Python syntax and whitespace checks |
| Shared SVG markup | Pass: 3,259 fragments, 8,361 IDs and 7,810 references | All declared views and 1,450 isolated slot pairs |
| Static strategy proofs | Pass: 582 fragments, 14,570 labels, zero glyph issues | Actual model-derived previews, compact/desktop SVG and declared boundaries; 22 scalar story-template bindings |
| Artifact, links and package | Pass | Manifest/standalone parity, embedded resources, bundled provenance, local targets and package source parity |
| Startup budget | Pass: 3/3 fixed attempts; maximum 962.6 ms | Unchanged 1,500 ms Node/V8 proxy gate; every attempt retained |

The independent numerical reference calculates outcome-weighted expectations
and history-dependent discounted scores separately from the JavaScript model.
Focused checks cover boundary mixtures, indifference and minimax
guarantees; all strategy pairs; first/last/absent mistakes; simultaneous action
updates; discount zero; prefix stability; distinct payoff/probability units; and
caller-state preservation. Five real-host tests exercise following, integer
replay, pause/resume, reduced motion, cleanup, private pins and story endpoints.

The first full notation pass found 36 unresolved occurrences of the player
labels A and B in the new scenes. Two scoped participant readers and exact
glossary links now distinguish these labels from areas, events and matrices.
The fix adds actual meanings to the reference; no token was excluded and no
audit rule was relaxed. The affected six content checks pass again.

The broad JavaScript run's two failures were exact search-result fixtures
that predated the discount-factor meaning of δ. Both expectations now include
the precise new reader ID. The index test additionally checks that this
meaning is used only by the repeated-game card; uppercase Δ and partial ∂
remain separately asserted. The editable offline-entry test now also checks
that the strategy model and story providers load before their registries.
The affected complete test files and prepared-runtime checks are rerun as a
separate targeted recovery (42/42 pass, no skips), rather than claiming a
second full-suite run. No production arithmetic, assertion strictness or
symbol-case distinction was changed to satisfy those fixtures.

## Startup and artifact identity

The [initial three-attempt report](STARTUP_STRATEGY_EXPANSION_INITIAL.json)
is retained for the preceding artifact. A final provider hint was then changed
to name the actual sliders, rather than advertise a nonexistent glowing drag
handle. The 19 model/host/encoded-visual checks pass again after that text-only
change. The final artifact receives its own complete three-attempt set below;
the earlier measurements are not discarded or substituted for it.

The retained [startup report](STARTUP_STRATEGY_EXPANSION.json) records 962.6, 891.6, 878.5 ms.
Median: 891.6 ms; maximum: 962.6 ms, leaving
537.4 ms below the unchanged 1,500 ms gate. All three predeclared
attempts passed with stable source and artifact identities and no retries.
The separate built-inline-script diagnostic records an 817.9 ms median
and 819.547 ms maximum; it does not replace the acceptance gate.
Differences from earlier checkpoints are observations in this environment,
not evidence of a causal speedup.

| Artifact identity | SHA-256 |
|---|---|
| `dist/index.html` and `START_HERE.html` | `df03879867e45bd6b13c699f5f65539106e97868968a351198736b7de79dec46` |
| Canonical catalog content | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured source scripts | `7dc82ae2fc80e11f611228f14dae2d34cfa5d85bc36cc31a9766e4ab8ff6fe65` |
| Measured qualification inputs | `922cdbed17ab79a00b9d0995c0c9760043e68e75ee66753178a294ccab17ec95` |

The proxy excludes delivery, HTML/CSS parsing, layout, paint, storage restore,
main-view mounting, native MathML, physical touch and assistive technology.
Source strings are read before its timer; operating-system caches are not
flushed. The result qualifies that bounded Node/V8 gate, not phone startup or
a causal comparison with a different checkpoint.

The standalone page contains 24,733,343 bytes. Its local level-six gzip
estimate is 3,146,998 bytes. Transfer compression and phone memory remain
unqualified.

## Static presentation evidence

The [preview proof](presentation-strategy/strategy-previews.png) and
[compact scene proof](presentation-strategy/strategy-compact-scenes.png) are
rendered from the actual models and SVG providers. The compact board was
visually inspected. The declared source audit covers 64 boundary previews and
512 boundary scenes, plus default previews and scenes: 582 fragments,
14,570 measured labels and 22 scalar story-template bindings, with zero glyph
issues. Font outlines and SVG coordinates do not establish actual CSS layout,
touch usability or physical-device legibility.

The retained [glyph audit](presentation-strategy/glyph-audit.json) records the
default and boundary checks. The separate
[shared markup audit](presentation-strategy/shared-markup-audit.json) covers
all installed cards and independently namespaced slots.

Separate desktop proofs are retained for the mixed-strategy
[geometry](presentation-strategy/mixed-strategies-desktop-geometry.png) and
[graph](presentation-strategy/mixed-strategies-desktop-graph.png), and repeated-game
[geometry](presentation-strategy/repeated-games-desktop-geometry.png) and
[graph](presentation-strategy/repeated-games-desktop-graph.png).
All four desktop boards were visually inspected. Labels explicitly identify
the area matrix's directions and distinguish rounded point readings from the
full-precision model values retained in saved parameters and quantities.

## Sources and remaining review

Primary definitions were checked in the
[Yale mixed-strategy handout](https://oyc.yale.edu/sites/default/files/mixed_strategies_handout_0_0.pdf),
the [MIT repeated-games lecture](https://ocw.mit.edu/courses/14-15-networks-spring-2022/mit14_15s22_lec19.pdf),
the [Axelrod–Hamilton paper](https://websites.umich.edu/~axe/research/Axelrod%20and%20Hamilton%20EC%201981.pdf),
and the [Powers–Shoham–Vu paper](https://ai.stanford.edu/~shoham/www%20papers/Criteria_Journal_20060407.pdf).
They support the general mathematical definitions and declared history rules.
The shootout/garden stories, payoff choices, worked cases, code and artwork are
original. No source footage, transcript or diagram is reproduced.

Both lessons are bounded experiments. This checkpoint does not cover arbitrary
matrix games, correlated strategies, learning or tournament rankings, general
repeated-game equilibria, unknown payoffs or empirical behavior predictions.
Independent mathematical and teaching review remains open.

Browser, phone, accessibility and storage review remain open. A prior local-file
opening was rejected by the browser URL security policy; it was not retried
through a different surface. Static SVG evidence does not establish application
CSS layout, touch usability, browser persistence or screen-reader behavior.
