# Duel Lab matrix

Historical checkpoint: local commit `dc0b16c` (2026-11-13). Counts and
measurements below describe that build. The subsequent
[strategy expansion matrix](STRATEGY_EXPANSION_MATRIX.md) records the current
mixed-strategy and repeated-game extension.

Local review branch: `codex/local-roadmap-completion`. Date: 2026-11-13.
The live site is unchanged. This checkpoint adds one quantitative experiment
after the six lessons recorded in the [measurement checkpoint](MEASUREMENT_EXPANSION_MATRIX.md).

The existing [Game theory introduction](../START_HERE.html#card/game-theory)
already introduces payoffs, unilateral choices and Nash equilibrium. The new
[Duel Lab](../START_HERE.html#card/sponge-duel) makes one finite sequential game
playable. You can play both sides, ask for a best move, compare action values
and replay the same recorded trial.

| Part | Implemented behavior | Mathematical or design boundary | Review state |
|---|---|---|---|
| Arena | A and B occupy measured positions on one fixed board-step ruler. Step changes the gap and hands the next decision to the other player. Throw resolves the recorded trial. | Whole-number gaps remain discrete; avatar movement eases between legal positions. | Implemented; browser and phone interaction review open. |
| Accuracy controls | Separate half-hit distances alter the original curves `pᵢ(d) = rᵢ/(rᵢ + d)`. Rings and hit readings use those evaluated probabilities. | Continuous accuracy inputs do not change the definition of a board step. Immediate hit probabilities are separate possible throws, not shares of one total. | Exact model and declared boundary checks implemented. Independent subject review open. |
| Decision comparison | Throw and Step use separate bars on the same probability scale. Best move uses exact backward induction, including exact ties. | Step uses the opponent’s complete optimal continuation. It does not assume that the opponent immediately throws or claim a dominant action. Step is unavailable at contact. | Independent rational reference and contact/tie regressions implemented. |
| Main result | A’s optimal-continuation chance remains the primary reading. The complementary A/B strip names the same current decision. | A realized win or loss stays separate from that counterfactual probability, including after a throw. | Model and replay assertions implemented. Teaching review open. |
| Story and formula | The sandbox opens first. An optional guide connects an accuracy input to its formula, action comparison and arena reading. | The guide shares the current setup when opened; only the two accuracy inputs have story sliders. Operational actions belong to the lab. | Shared host and story-endpoint checks implemented; hands-on highlighting review open. |
| Graph | Throw and Step values appear at all thirteen possible decision gaps for the current mover. A readable table exposes the recurrence values and chosen actions. | These are alternative decision states, not a time-series history. Opposite-mover value functions are not stacked as complementary probabilities. | Static proofs and markup checks; browser table/layout review open. |
| Trial and replay | A saved Trial ID determines one reproducible draw. Step, Throw, Best move, Restart, New trial and Replay reuse shared controls and timing. | The first miss resolves the opponent’s certain eventual contact win. No second random throw is sampled. A saved result is hidden until its recorded throw is revealed. | Independent seed, bounded replay, pause, destruction and reduced-motion checks implemented. |
| Saved comparisons | Parameters, record cursor, Trial ID, first throw and probability pins use existing instance state and backup paths. | A pin compares A’s probability with A’s probability, preserving the player perspective. | Automated isolation and roundtrip contracts; browser storage review open. |
| Search and atlas | New terms and symbols link to this card through the prepared index. Duel Lab sits beside the earlier game-theory introduction. | The 295 book-subject identities and the earlier 192 guides retain their existing scope. | Prepared-index, notation and route checks; human findability review open. |
| Module boundary | Pure model, original SVG views, story provider, terms, previews and a registered scene tool remain separate. The shared host owns time and state. | No additional application, rendering engine, animation clock or random generator is introduced. | Integrated through the existing model and scene-tool registries. |

The rule inspiration is attributed to the [Yale duel handout](https://oyc.yale.edu/sites/default/files/discussion_of_duel_0.pdf)
and [course page](https://oyc.yale.edu/economics/econ-159/lecture-16).
The user’s [video pointer](https://www.youtube.com/watch?v=M3oWYHYoBvk) could not
be retrieved, so it is recorded as an unverified reference rather than a watched
source. The arena artwork, probability curves and worked cases are original;
the sponge-duel rules are adapted from the cited teaching example. This is a finite, perfect-information preemption model;
mixed strategies, repeated games, hidden information and empirical throwing
accuracy are outside its scope.

| Current local inventory | Count |
|---|---|
| Canonical draft cards | 357: 165 quantitative lessons and 192 unchanged guided introductions |
| Worked examples | 1,789, including five new duel examples |
| Numerical fixtures | 3,462, including forty full-key duel cases |
| Separate guide-navigation fixtures | 2,880; total numerical and navigation cases: 6,342 |
| Declared views | 721 |
| Continuation modules and families | 273 modules across 27 installed families |
| Searchable reference | 3,443 entries; 1,420 visible forms carrying 2,149 meanings |
| Written card and example exports | 2,146 |
| Supplied book subjects | 295 bounded introductions; no new book-source claims |

| Release gate | Current state | Still needed |
|---|---|---|
| Mathematical and host regressions | 1,452 distinct JavaScript checks covered by the broad run and targeted recovery; 34 Python tests pass. | Independent mathematical and teaching review. Exact run boundaries are recorded in validation. |
| Deterministic generation and notation | 6,342 cases pass; all 159,031 audited notation occurrences resolve. Final offline artifact and written exports generated. | Browser formula and assistive-technology review. |
| Static presentation | 408 duel fragments with zero glyph issues; all-module audit covers 3,241 fragments and isolated slots. | Actual CSS layout, focus and physical device review. |
| Startup budget | All three fixed attempts pass: maximum 1,349.4 ms against 1,500 ms. | Phone startup, delivery and memory review; observed headroom is 150.6 ms in this environment. |
| Browser, phone and accessibility | Open. No application UI was qualified in this checkpoint. | Review drag/step feedback, focus, touch targets, motion preferences, tables, saved work and number pacing on real devices. |
| Mathematical and teaching review | Open. | Independent review of the bounded model, explanation and learning sequence. |
| Publishing | Excluded. | An explicit future instruction before any push or deployment. |

The [validation record](DUEL_LAB_VALIDATION.md) carries measured results,
artifact identities and remaining qualification limits. Historical checkpoint
counts remain in their original matrices.
