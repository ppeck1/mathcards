# Atlas depth validation

Date: 2026-11-30. Parent: `b6e0b78a`.
Local branch: `codex/local-roadmap-completion`. Nothing is published.

The [matrix](ATLAS_DEPTH_MATRIX.md) records the four-card scope. This batch adds
original quantitative examples to existing atlas neighborhoods and book-subject
introductions. Existing guided cards and attributed book evidence remain intact.

## Mathematical boundaries

The order examples use exactly the twelve positive divisors of 72. Prime
exponents determine divisibility; coordinatewise minimum and maximum produce
gcd and lcm. Hasse height counts prime factors with multiplicity, not the
numerical magnitude of a divisor. The projection keeps the power of two and
forgets the power of three. Its target has top 8; the ambient divisor lattice
has top 72. Inclusion of that target back into the larger lattice is a separate
map and does not preserve the larger lattice's top.

Boltzmann group probability includes degeneracy and is distinct from the
probability of each upper state. The gap scale is energy divided by Boltzmann's
constant, expressed in kelvin; it is not a second bath temperature. Probabilities
are expectations under the declared equilibrium model, not sampled headcounts.

Mixing entropy is an extensive quantity in J/K. Temperature changes the Gibbs
free-energy value while leaving this ideal mixing entropy unchanged at fixed
composition and amount. The endpoint convention extends x ln x continuously;
it does not define ln 0. At zero amount the chosen ratio describes proposed
composition, not a measured zero-over-zero mole fraction.

## Verification

| Check | Result |
|---|---|
| Family mathematics and independent oracles | 13 order and 15 physics checks pass; 288 exhaustive divisor pairs and high-precision statistical-physics reference |
| Schema, fixtures, written exports and frozen guide projection | 367 schemas; 3,981 numerical and 2,880 navigation cases; 2,206 deterministic written exports; 192 guided records unchanged |
| Shared module/story/preview integration | Seven new integration cases and 77 shared fixture cases pass; independent slot state, exact quantity bindings, both views, pins and citation records |
| Index, literal symbols, physical units and scoped meanings | 3,613 definitions, 1,475 forms and 2,270 meanings; local semantic regressions pass; all 167,469 audited occurrences resolve, with zero review flags |
| Source, format and generated-data checks | 302 authored files pass syntax/whitespace; pinned formatting passes; offline hashes and standalone parity match |
| Browser and static visual review | [Current browser record](BROWSER_ATLAS_DEPTH.json): 734 initial mounts and 275 new interaction checks pass; isolated Chrome at 1365, 390 and 320 px, with retained screenshots |
| Fixed three-attempt startup qualification | [3/3 pass](STARTUP_ATLAS_DEPTH.json): 1092.6 / 1029.3 / 920.1 ms; unchanged 1,500 ms Node/V8 proxy, stable source/artifact |
| Offline artifact and ZIP | [Artifact audit](ARTIFACT_ATLAS_DEPTH.json) passes; 3,649-entry local archive passes CRC, current-byte, privacy and standalone parity checks |
| Physical-phone/speech/complete keyboard review | Open |
| Independent teaching and exact-edition source verification | Open |

Primary equation/definition checks support the stated bounded constructions.
They do not qualify an entire theory or verify exact pages in the eight supplied
book editions. New book links are explicit editorial extensions and preserve
the original subject identity, guide scope and source-evidence state.

The new source registry distinguishes original offline stories from inspected primary
references: [Pixley §2.2](https://math.hmc.edu/pixley/wp-content/uploads/sites/16/2019/10/Topics_in_Discrete_Math.pdf),
[Mathlib product projection](https://leanprover-community.github.io/mathlib4_docs/Mathlib/Order/Hom/Lattice.html#LatticeHom.fst),
[Tong §1.3](https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/S1.html),
[Kiel §1.4](https://www.tf.uni-kiel.de/matwis/amat/td_kin_ii/kap_1/backbone/r_se4.html),
and [NIST constants](https://physics.nist.gov/cuu/Constants/Table/allascii.txt).
These support the stated equations and definitions, without claiming exact pages
in the eight supplied editions.

The broad functional run exercised 1,667 cases. It found three old test
expectations to update: the two new gcd uses, the new joule use, and the deliberate
text-only bound divisor d. All 22 cases in those three test files passed on rerun. The Python suite's other 36 cases passed; its two old inventory-count
assertions were updated and both affected tests passed on a focused rerun. No
mathematical acceptance condition was removed.

The functional coverage is therefore **1,667 passing cases** across the initial
run and the corrected file reruns. The startup test is run separately, three
times after all heavy functional and Python jobs finish; its 1,500 ms threshold
and timeout guards are unchanged. No retry was used to obtain a passing timing.
Its maximum is **1,092.6 ms**, median **1,029.3 ms**. This is a Node/V8 bootstrap
proxy, not a physical-phone measurement or a browser delivery guarantee.

Offline artifact SHA-256: `2a897e00f764b0586a1f2e2c8870a6c0a5a4a463492956f69873e5c8abfe3e7b`.
Canonical content SHA-256: `62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723`.

[Browser observations](BROWSER_ATLAS_DEPTH.json),
[startup observations](STARTUP_ATLAS_DEPTH.json), and
[offline resource audit](ARTIFACT_ATLAS_DEPTH.json) refer to this same artifact.
The prior release reports remain historical checkpoints.

The browser preflight found one real desktop divisor-legend overlap; its four
rows now have separate baselines, with a regression test. The final proof checks
painted text bounds and real active-step keyboard targets. It retains the
readability and exact quantity-highlight assertions.

Retained visual evidence:
[desktop divisor story](atlas-depth-proofs/1365-divisibility-lattice-story-baseline.png),
[phone-width Boltzmann story](atlas-depth-proofs/390-boltzmann-populations-story-baseline.png),
[narrow projection story](atlas-depth-proofs/320-lattice-projection-story-baseline.png),
[mixing story](atlas-depth-proofs/390-ideal-mixing-entropy-story-baseline.png),
and [mixing graph](atlas-depth-proofs/390-ideal-mixing-entropy-graph-pinned.png).

The local archive is `math_cards_v0_34_0.zip` (3,649 entries). Its final byte/CRC
check is rerun after this record is included; archive digests remain in ignored
local QA output to avoid a self-referential package hash. Private working files,
credentials, `.local`, QA captures and publication working copies are excluded.
Nothing is pushed or deployed.
