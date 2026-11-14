# Mixed strategies and repeated games matrix

Historical checkpoint: local commit `4f482d21` (2026-11-13). Counts and results
below describe that strategy build. The subsequent
[story-stage matrix](STORY_STAGE_MATRIX.md) records the current presentation
pilot and its separate verification scope.

Local review branch: `codex/local-roadmap-completion`. Date: 2026-11-13.
The live site is unchanged. This checkpoint extends the earlier
[Duel Lab](DUEL_LAB_MATRIX.md) with two separate quantitative modules.

| Module | Connected story and calculation | Geometry and Graph must encode | Conditions and limits | Review state |
|---|---|---|---|---|
| [Mixed strategies](../START_HERE.html#card/mixed-strategies) | In a training shootout, A and B independently choose Left or Right. Match the four joint probabilities to stipulated score rewards, then compare the expected score with each player's best response. | Rectangle areas equal the four joint probabilities. Weighted contributions use the declared rewards. The Graph compares action values and the selected mixture on fixed axes, with the current decision marked. | The matrix is `[[0,L],[R,0]]` for A and its negative for B, with positive rewards. Scores are points, not empirical goal probabilities. The equilibrium formulas describe this family of games. | Implemented; automated checks pass. Browser, phone and teaching review open. |
| [Repeated games](../START_HERE.html#card/repeated-games) | Two neighbors choose how to handle shared garden work. Their chosen rules react to previous actual actions. Follow an explicit one-round mistake through later decisions, then weight and add each payoff. | The action history distinguishes both neighbors and each simultaneous round. Weighted contributions and the Graph use the same discounted cumulative scores. Increasing the observed window reveals a prefix without supplying future actions to either rule. | Fixed scores are `CC=(3,3)`, `CD=(0,5)`, `DC=(5,0)`, `DD=(1,1)`. The observed window is not an announced end game or an equilibrium calculation. The mistake flips only A's action at the selected round. | Implemented; automated checks pass. Browser, phone and teaching review open. |

| Shared principle | Implemented design | Verification or remaining review |
|---|---|---|
| One host | Pure models, SVG representations, stories, terms and previews remain separate. The existing playground owns input, readable-value pacing, pins, animation time and teardown. | Five real-host checks pass. No second simulation engine or timer. |
| Story → formula → visual | Declared quantity keys connect the active input, arithmetic and measured mark. Generic indexed functions and the bound round index remain text-only. | All 31 grammar bindings and 22 template bindings pass; human teaching review open. |
| Continuous versus discrete change | Mixture probabilities, rewards and discount weights vary continuously. Strategy choices, observed round counts and the mistake round remain discrete. | Model and real-host following, replay and reduced-motion checks pass. |
| Readable values | The host settles numbers at control release and paces changing text. The visual still updates as the mathematical state changes. | Actual device pacing and focus review open. |
| Honest comparisons | Mixed-strategy expected score, worst-case guarantee and equilibrium value are distinct. Repeated-game discounted score, raw score and cooperation fraction are distinct. | Independent-reference, boundary and encoded-area checks pass. |
| Prefix ownership | Repeated actions are chosen simultaneously from the previous actual history. Later actions do not alter an earlier prefix. | Manual trace, no-future and simultaneous-update regressions pass. |
| Contextual notation | New terms and symbols receive scoped meanings and exact card-use links in the prebuilt searchable index. | Prepared reference has 3,490 entries, 1,449 visible forms and 2,187 meanings; all 161,026 audited occurrences resolve. |
| Saved work | Inputs and comparison pins use the existing module-instance and backup paths. Each slot remains independent. | Shared roundtrip contracts and explicit browser storage review. |
| Atlas placement | Both lessons extend the existing game-theory neighborhood. The frozen guides and supplied book-subject identities retain their scope. | 359 available cards; 40 bounded legacy introductions; zero related-only planned gaps. Change territory now has 37 cards. |
| Local delivery | Source, generated standalone page, exports and review records stay on this branch. | Nothing pushed or deployed. |

The mixed equilibrium is obtained directly by making the other player
indifferent: `p*=R/(L+R)`, `q*=L/(L+R)`, and `v=LR/(L+R)`.
An expected score above `v` against a particular opponent does not raise the
worst-case guarantee. These formulas are original derivations for the declared
matrix, using the indifference principle taught in the
[Yale mixed-strategy handout](https://oyc.yale.edu/sites/default/files/mixed_strategies_handout_0_0.pdf).

The repeated sandbox compares four stipulated rules: always cooperate, always
defect, tit for tat, and an opponent-triggered grim rule. Tit for tat copies the
opponent's preceding action after an initial cooperation; the grim rule keeps
defecting after an observed opposing defection. Its trigger is explicitly about
the opponent's actions, including when the model inserts A's own mistake.
See the [original Axelrod–Hamilton paper](https://websites.umich.edu/~axe/research/Axelrod%20and%20Hamilton%20EC%201981.pdf)
and the [Powers–Shoham–Vu paper](https://ai.stanford.edu/~shoham/www%20papers/Criteria_Journal_20060407.pdf).
The [MIT repeated-games lecture](https://ocw.mit.edu/courses/14-15-networks-spring-2022/mit14_15s22_lec19.pdf)
supplies the simultaneous-history and discounted-sum background. The original
garden story and chosen scores are illustrative; no tournament or human-behavior
claim is inferred from a short simulation.

| Try locally | Expected observation | What it demonstrates |
|---|---|---|
| Mixed: `L=3`, `R=1`, `p=0.25`, `q=0.75` | A's expected score, worst-case guarantee and game value are all 0.75 points; both best-response gains are zero. | Unequal rewards call for unequal mixtures. |
| Repeated defaults: both tit for tat, A's flip in round 3 | A changes first; the response appears in B's next round, followed by alternating responses. | Both players use completed history, rather than seeing this round's opposing move. |
| Keep those repeated rules and rounds; set `δ=0` | The action history stays unchanged, while both discounted totals become the first round's 3 points. | Discounting values a fixed history; it does not choose the strategy or introduce random stopping. |

| Current local inventory | Count |
|---|---|
| Canonical draft cards | 359: 167 quantitative lessons and 192 unchanged guided introductions |
| Worked examples | 1,799, including ten new strategy examples |
| Numerical fixtures | 3,510, including 48 new strategy cases |
| Separate guide-navigation fixtures | 2,880; total numerical and navigation cases: 6,390 |
| Declared views | 725 |
| Continuation modules and families | 275 modules across 28 installed families |
| Searchable reference | 3,490 entries, including 47 new scoped readers; 1,449 visible forms carrying 2,187 meanings |
| Written card and example exports | 2,158 |
| Supplied book subjects | 295 bounded introductions; source-evidence states unchanged |

| Release gate | Current state | Still needed |
|---|---|---|
| Model, content and host checks | 1,478 JavaScript checks covered across the broad run and targeted recovery; 34 Python tests pass. | Independent mathematical and teaching review; validation records exact run boundaries. |
| Deterministic generation and notation | All 6,390 cases pass; 161,026 notation occurrences resolve. | Browser formula and assistive-technology review. |
| Static presentation | 582 strategy fragments pass with zero glyph issues; the all-module audit covers 3,259 fragments and isolated slot namespaces. | Actual CSS layout, focus and physical device review. |
| Startup budget | All three fixed attempts pass: maximum 962.6 ms against the unchanged 1,500 ms gate. | Phone startup, delivery and memory review; measured headroom is 537.4 ms in this environment. |
| Browser, phone and accessibility | Open. | Touch, keyboard, highlights, motion preferences, tables, saved work and pacing on real devices. |
| Mathematical and teaching review | Open. | Independent review of the bounded games, explanation and learning sequence. |
| Publishing | Excluded. | Explicit future authorization before a push or deployment. |

The [validation record](STRATEGY_EXPANSION_VALIDATION.md) carries final measured
results, artifact identities and qualification limits. Earlier checkpoint
counts and timings remain in their historical records.
