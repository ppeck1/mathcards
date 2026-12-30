# Suggested-path lesson consistency review

Internal review on 2026-12-23 of the **25 existing lessons on the six suggested
learning paths**. This is implementation-team verification, not independent
mathematical review, a learner study or screen-reader speech qualification.
The live site is unchanged.

The review compared each story's givens, question, worked formulas and conclusion
with its canonical definition and executable quantities. It also checked units,
declared input ranges and the distinction between a Story's settings and the
separate Playground. No new lessons or mathematical models were added.

| Suggested path | Lessons reviewed | Checkable quantities |
|---|---|---|
| From portions to growth | Ratio & scale; Linear models; Exponential change; Real logarithm | Six portions use 450g; the tank holds 40L after five minutes; three resize passes leave 614.4px before final rounding; light ratio 8 is three doubling stops |
| Follow an input | Function; Functional composition; Inverse function; Derivative at a point | The calibrated display reads 5; the Story's 2m border gives 25m²; inverse calibration recovers 2cm from a 5cm reading; the cubic cart's instantaneous speed is 12m/s while its next 0.1s average is 12.61m/s |
| Measure a changing shape | Triangle measurement; Similar triangles; Pythagorean theorem; Sphere measurement | Sideways triangle shear keeps area 4m²; doubling corresponding triangle lengths gives four times the area; a 3–4 garden diagonal is 5m; doubling sphere radius gives four times the surface area and eight times the volume |
| Describe uncertainty | Probability distribution; Expected value; Entropy; Conditional probability; Bayes' theorem | The masses (1/4,1/2,1/4) total one; the planning mean is 1.25 books; equal thirds have entropy log₂3 bits; the inked window probability is 24/40; equally sized true/false flag streams give posterior 1/2 |
| Move from arrows to maps | Vector; Linear combination; Matrix linear map; Determinant | Displacement (3,4) has length 5m; the weighted guide offsets sum to (2,3.5)cm; unit shear maps (1,1) to (2,1) while keeping area one; signed vertical factor 2 gives determinant and physical area 2 |
| Say precisely what you mean | Set; Logical connectives; Quantifier; Proof | The qualifying peg set is {4,5,6,7}; both panel requirements pass; all six strips pass at the 2cm threshold; the five-line chain cites valid premises and modus ponens independently of a selected world's truth values |

## Finding and correction

The shade-sail question asks whether shape can change while area stays constant,
but Play previously raised height from 0.5m to 4m. At its fixed 4m base that
changed area from 1m² to 8m², demonstrating a different relationship.

Play now slides the upper anchor from shift **s=0m to s=2m**, retaining base
**b=4m** and perpendicular height **h=2m**. The triangle changes shape while
its measured area remains **4m²**. Its perimeter increases from approximately
**9.656854m to 10.472136m**. The input cue names the apex shift, and the
"Slide the upper anchor" action makes the demonstration explicit. An exploration
goal avoids treating the original zero-shift setting as a hidden numerical answer.

The general model, domain, default parameters, saved-state shape and renderer
are unchanged. Height and base remain available for separate comparisons.
Implementation: [story provider](../src/plane-geometry-stories.js).

The new [regression test](../tests/plane-geometry.test.mjs) drives the actual
Story player through 11 frames, evaluates each model state, and measures the
rendered desktop and compact polygons on their declared coordinate scale. It
checks constant area, fixed base/height, changing apex/perimeter/geometry and
the exploration goal. **23 focused geometry, story-completion and learning-path
tests pass.**

The shared host integration also requires the primary Story variable to lead
the variable list. Apex shift now leads, followed by height and base, matching
the playback key and symbol cue. All **25** focused integration, geometry and
completion checks pass after this alignment.

No further arithmetic or unit discrepancy was identified in the other 24 path
lessons. Numerical questions retain their original target settings even when
their playback range explores beyond that target; the player labels this
distinction. For example, the inverse-calibration sweep ending at a 6cm reading
does not change the original 5cm example's answer to 2.5cm.

## Sampled connections and limits

The [sample receipt](LESSON_CONSISTENCY_SAMPLES.json) records 11 playback frames
per lesson plus individual variable boundary/midpoint probes. **360 valid
sampled states** expose **7,851 visible template substitutions** with defined,
finite values. Their compact scenes contain no missing or nonfinite output text.
The two rejected probes are declared invalid inputs: zero inverse gain and a
fractional proof-line count. Their explicit model diagnostics are retained.

This sampling supplements the existing model/reference tests. It does not prove
every possible input, inspect all 367 lessons, certify visual comprehension or
replace independent mathematical and learner review. Physical-device and
assistive-technology reviews remain in the
[release readiness matrix](RELEASE_READINESS_MATRIX.md).
