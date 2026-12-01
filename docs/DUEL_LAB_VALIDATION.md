# Duel Lab validation

Historical checkpoint: local commit `dc0b16c` (2026-11-13). Counts, hashes and
measurements below describe that build. The subsequent
[strategy expansion validation](STRATEGY_EXPANSION_VALIDATION.md) records the
current extension.

Date: 2026-11-13. Local branch: `codex/local-roadmap-completion`.
This extension follows measurement commit `b1bb38b`. All code, generated
artifacts and review records remain local; nothing is pushed or deployed.

## Scope and model

One new card, `sponge-duel`, adds a numerical sandbox beside the unchanged
`game-theory` introduction. The original sponge arena and Graph view share the
existing host, readable-number pacing, story/calculation bindings, saved
parameters and comparison pins. A separate registered scene tool supplies
game actions while the host retains the only animation clock.

Each player has one sponge. At a positive whole-number gap, the mover can
throw or step closer and give the other player the next decision. At contact,
a throw succeeds. The first miss is resolved as the other player’s eventual
certain contact win, without a second random draw. The original accuracy
family is `pᵢ(d) = rᵢ/(rᵢ + d)`, with positive half-hit distance `rᵢ`.

The pure model compares `Tᵢ(d) = pᵢ(d)` with `Sᵢ(d) = 1 − Vⱼ(d − 1)` and
takes their maximum, starting from `Vᵢ(0) = 1`. The JavaScript solver uses exact
rational comparisons for the declared decimal inputs. The independent Python
reference instead solves from a fixed Player A perspective with alternating
maximization and minimization. Action ties remain exact and both choices are
optimal; the suggested policy chooses Throw at a tie.

The primary output always means A’s optimal-continuation chance at the current
or retained last decision. A seeded outcome is separately identified and never
replaces that counterfactual value. Replay reveals only the valid recorded
prefix and stops at the recorded first throw. Trial ID is a dimensionless
identifier, not a count of experiments. Contact has no Step value.

The [matrix](DUEL_LAB_MATRIX.md) records the mechanics, encodings and remaining
review. The canonical record declares five worked examples and forty full-key
numerical fixtures, with valid and invalid cases. The catalog now contains
357 cards, 1,789 examples, 721 views and 2,146 written exports. The prepared
reference contains 3,443 entries, 1,420 visible symbol forms and 2,149 meanings.
All 192 earlier guides and the 295 book-subject identities retain their scope.

## Automated verification

Results below distinguish the broad regression run, targeted recovery and
device review.

| Check | Final result | Scope |
|---|---|---|
| JavaScript regressions | Pass across broad run and targeted recovery: 1,452 distinct tests | 1,448-test broad run plus four disclosure regressions; 49 targeted tests pass after the provenance correction described below |
| Python pipeline | Pass: 34 tests | Canonical schema, independent references, fixtures, deterministic exports and projections |
| Numerical and navigation cases | Pass: 6,342 cases; nine negative contract mutations | 3,462 numerical cases and 2,880 separately classified guide-navigation cases |
| Frozen guides | Pass: all 192 unchanged | Exact fingerprints and original presentation for all 192 canonical guides |
| Prepared index and notation | Pass: 159,031 resolved notation occurrences, zero unresolved or review records | Actual card-use links, glossary ownership, selectable forms and strict native formula compilation |
| Source and formatting | Pass: 262 authored source files and declared formatting scope | JavaScript/Python syntax, whitespace and incremental Prettier checks |
| Shared SVG markup | Pass: 3,241 fragments, 8,321 IDs and 7,772 references | All declared views; 1,442 isolated slot pairs |
| Static duel proofs | Pass: 408 fragments, 9,010 labels, zero glyph issues | Default and boundary SVG fragments; ten scalar story-template bindings; final compact and desktop scene boards inspected |
| Artifact, local links and package | Pass | Manifest/standalone parity, embedded assets, bundled provenance, local targets and ZIP source parity |
| Startup budget | Pass: 3/3 fixed attempts; maximum 1,349.4 ms | Unchanged 1,500 ms Node/V8 proxy gate; every attempt retained |

Focused regressions cover exact adjacent decimal ties, contact, both starting
players, matched seeded hit/miss cases and all decision-table rows. Controller
checks use the real shared host with controlled animation frames to test
bounded replay, pause/resume, destruction, reduced motion and instance
isolation. The optional story is checked at changed and endpoint accuracy
settings so its target matches the current lab setup.

The broad JavaScript run passed 1,447 of 1,448 tests. Its one failure caught the
duel reference's original-source descriptor using a different provenance
format. The source now uses the existing `original-offline`,
`unverified-offline` and canonical-card locator contract. The complete index
test file, duel content and four new disclosure tests then pass together
(49/49, no skips). The broad suite was not rerun after that metadata-only fix;
the final offline build was regenerated. No assertion or source rule was
relaxed.

## Startup and artifact identity

The retained [startup report](STARTUP_DUEL_LAB.json) records 1,349.4, 1,319.2
and 1,190.3 ms. Median: 1,319.2 ms; maximum: 1,349.4 ms, leaving 150.6 ms
below the unchanged 1,500 ms gate. All three predeclared attempts passed with
stable source and artifact identities; there were no retries. The separate
built-inline-script diagnostic has a 1,202.625 ms median and 1,208.2 ms maximum.
It does not replace the acceptance gate.

| Artifact identity | SHA-256 |
|---|---|
| `dist/index.html` and `START_HERE.html` | `7c96724cb44376001f87f06d923c0f95336e062fdbaa4c88a2352435fc18169f` |
| Canonical catalog content | `8e0171f0c92ab0f4b39c9bd578fa13ba7f38f0dab73de64d11c95c96c760a6b0` |
| Measured source scripts | `2c4fa7825145cfac39bbc6f90c02f490728464d64dba98a998a2291fb8856cf5` |
| Measured qualification inputs | `998350860ce93238ef24c5fce60e507d0e4893ea1b5e39221e9524f53dd04f54` |

The Node/V8 proxy excludes delivery, HTML/CSS parsing, layout, paint, storage
restoration, native MathML and touch. It reads source strings before timing and
does not flush operating-system caches. These samples qualify that bounded
startup gate, not phone load time or a causal comparison with another session.

The standalone page contains 24,475,963 bytes. Its local level-six gzip estimate
is 3,106,162 bytes; transfer headers and phone memory remain unqualified. The
startup headroom is a measurement of this environment, not a large guaranteed
margin on other hardware.

## Static presentation evidence

The [preview proof](presentation-duel/duel-previews.png) and
[compact scene proof](presentation-duel/duel-compact-scenes.png) come from the
actual numerical model and its code-native SVG views. Separate desktop
[arena](presentation-duel/duel-desktop-geometry.png) and
[graph](presentation-duel/duel-desktop-graph.png) proofs were also inspected.
The retained [glyph audit](presentation-duel/glyph-audit.json) includes the
default scenes, preview and declared valid boundary states, in both view sizes
with and without comparison pins. Font
outlines and SVG coordinates do not establish CSS layout, touch usability or
physical device legibility.
The [shared markup audit](presentation-duel/shared-markup-audit.json) retains
the separate all-module SVG reference and namespace checks.

Read-only review caught a clipped compact sponge and a native calculation-table
disclosure that would close during parameter repaint. The artwork now faces
the players inward, and a generic opt-in preserves the user's open or closed
disclosure state. Four real reconciliation regressions cover both states,
normal unmarked behavior and the HTML/SVG boundary. A missing space in the
declared whole-number gap was also corrected before final generation.

## Sources and remaining review

The primary [Yale handout](https://oyc.yale.edu/sites/default/files/discussion_of_duel_0.pdf),
[course page](https://oyc.yale.edu/economics/econ-159/lecture-16) and
[exam solution](https://oyc.yale.edu/sites/default/files/final_exam_2007_solutions_0.pdf#page=2)
were checked for the alternating-duel inspiration and the distinction between
an immediate opposing throw and a complete strategic continuation. The
user-provided [video](https://www.youtube.com/watch?v=M3oWYHYoBvk) was not retrieved
or watched; no claim about its identity or contents is made. No footage,
transcript or source diagram is used. Probability curves, worked stories,
artwork and code are original constructions, not measured accuracy data.

This is one finite, perfect-information game. It does not qualify a general
game-theory curriculum, mixed strategies, repeated play, hidden information or
empirical predictions. Independent mathematical and teaching review remains
open.

Browser, phone, assistive-technology and storage review remain open. A prior
attempt to open this project’s local file was rejected by the browser URL
security policy, which does not permit the file protocol. It was not retried
through another surface. No local application UI was rendered or interaction
qualified in this checkpoint. The completed standalone file is available for
direct user review through the [Duel Lab entry](../START_HERE.html#card/sponge-duel).
