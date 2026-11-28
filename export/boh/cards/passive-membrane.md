---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:passive-membrane", "id": "math:concept:passive-membrane", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:passive-membrane", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8b331cded583ebe2e8bb0a136f103c687bbfa2bdbafa99dccf466065d3721b81"}, "purpose": "How does a displaced membrane voltage return toward rest?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8b331cded583ebe2e8bb0a136f103c687bbfa2bdbafa99dccf466065d3721b81", "status": "draft", "title": "Passive membrane: relaxation toward rest", "topics": ["mathematics", "computational-neuroscience", "differential-equations", "passive membrane"], "type": "reference", "updated": "2026-11-28T00:00:00Z", "version": "0.1.0-draft"}
---

# Passive membrane: relaxation toward rest

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:passive-membrane; revision 0.1.0-draft. Setting: A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining. Expression: $q=\exp(-t/\tau),\qquad \Delta V_0=V_0-E,\qquad \Delta V(t)=\Delta V_0q,\qquad V(t)=E+\Delta V(t)$. Conditions required for a defined value (a case may test their violation): This single passive compartment has fixed rest E, time constant τ and initial voltage V₀, with no forcing after time zero, active channels, spikes or spatial structure. Time is 0–80 ms, τ is 5–40 ms, V₀ is −80 to −40 mV and E is −80 to −50 mV. The voltage is a convex combination of its starting and resting values. A nonzero residual too small to remain distinguishable from the resting voltage returns precision_failure. For a nonzero initial displacement, a positive elapsed-time ratio that underflows returns precision_failure. The scenario is an original constructed teaching model, not a biological measurement or firing prediction. Scope: This single passive compartment has fixed rest E, time constant τ and initial voltage V₀, with no forcing after time zero, active channels, spikes or spatial structure. Time is 0–80 ms, τ is 5–40 ms, V₀ is −80 to −40 mV and E is −80 to −50 mV. The voltage is a convex combination of its starting and resting values. A nonzero residual too small to remain distinguishable from the resting voltage returns precision_failure. For a nonzero initial displacement, a positive elapsed-time ratio that underflows returns precision_failure. The scenario is an original constructed teaching model, not a biological measurement or firing prediction.

## Schema Version

0.1.0

## Id

math:concept:passive-membrane

## Slug

passive-membrane

## Type

concept

## Title

Passive membrane: relaxation toward rest

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-28T00:00:00Z

## Review

- mathematics: Author-derived with independent high-precision reference cases; independent mathematical and teaching review pending.
- history: Primary textbook equations checked for the stated passive and synaptic models; no historical priority or exact-edition book claim.
- interaction: Quantitative fixed-scale Geometry and Graph views; browser, device and assistive-technology review pending.

## Source Policy

Original constructed teaching scenarios, worked calculations and code-native diagrams. Linked textbook equations support the bounded model; they do not certify the lesson or an empirical prediction.

## Aliases

- passive membrane

## Branches

- computational-neuroscience
- differential-equations

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

How does a displaced membrane voltage return toward rest?

## Meaning

After an initial displacement, a single passive membrane voltage approaches its fixed resting value exponentially. The time constant sets the duration that leaves a fraction exp(−1) of the signed displacement. The voltage stays between its starting and resting values. A signed residual describes which side of rest the membrane remains on.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:exponential-change
  - math:concept:membrane-potentials
- depth:
  []

## Definition

- setting: A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.
- formal latex: q=\exp(-t/\tau),\qquad \Delta V_0=V_0-E,\qquad \Delta V(t)=\Delta V_0q,\qquad V(t)=E+\Delta V(t)
- signature:
  - t: Elapsed time since the initial displacement
  - τ: Positive membrane time constant
  - V₀: Initial membrane voltage
  - E: Fixed resting membrane voltage
  - q: Fraction of initial displacement remaining
  - ΔV₀: Signed initial voltage displacement from rest
  - ΔV(t): Signed voltage displacement remaining at time t
  - V(t): Membrane voltage at the chosen elapsed time
- conditions:
  - This single passive compartment has fixed rest E, time constant τ and initial voltage V₀, with no forcing after time zero, active channels, spikes or spatial structure. Time is 0–80 ms, τ is 5–40 ms, V₀ is −80 to −40 mV and E is −80 to −50 mV. The voltage is a convex combination of its starting and resting values. A nonzero residual too small to remain distinguishable from the resting voltage returns precision_failure. For a nonzero initial displacement, a positive elapsed-time ratio that underflows returns precision_failure. The scenario is an original constructed teaching model, not a biological measurement or firing prediction.
- domain notes: This single passive compartment has fixed rest E, time constant τ and initial voltage V₀, with no forcing after time zero, active channels, spikes or spatial structure. Time is 0–80 ms, τ is 5–40 ms, V₀ is −80 to −40 mV and E is −80 to −50 mV. The voltage is a convex combination of its starting and resting values. A nonzero residual too small to remain distinguishable from the resting voltage returns precision_failure. For a nonzero initial displacement, a positive elapsed-time ratio that underflows returns precision_failure. The scenario is an original constructed teaching model, not a biological measurement or firing prediction.
- proof status: Exact exponential model solution with bounded numerical presentation; independent human review pending.
- source refs:
  - source:neural-dynamics:passive-membrane
  - source:neural-dynamics:passive-reference

## Grammar

- pronunciation: Passive membrane: relaxation toward rest
- expression latex: q=\exp(-t/\tau),\qquad \Delta V_0=V_0-E,\qquad \Delta V(t)=\Delta V_0q,\qquad V(t)=E+\Delta V(t)
- formation rule: After an initial displacement, a single passive membrane voltage approaches its fixed resting value exponentially. The time constant sets the duration that leaves a fraction exp(−1) of the signed displacement. The voltage stays between its starting and resting values. A signed residual describes which side of rest the membrane remains on.
- precedence: Form the dimensionless time ratio first, evaluate the exponential fraction, then apply the physical scale and offset.
- symbols:
  - Item:
    - token: t
    - role: Elapsed time since the initial displacement
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: τ
    - role: Positive membrane time constant
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: V₀
    - role: Initial membrane voltage
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: E
    - role: Fixed resting membrane voltage
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: q
    - role: Fraction of initial displacement remaining
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: ΔV₀
    - role: Signed initial voltage displacement from rest
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: ΔV(t)
    - role: Signed voltage displacement remaining at time t
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: V(t)
    - role: Membrane voltage at the chosen elapsed time
    - type: Declared physical quantity or dimensionless decay fraction
- ast:
  - id: ast:passive-membrane:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:time
      - kind: variable
      - type: Real physical input
      - symbol: t
      - scope ref: scope:passive-membrane
    - Item:
      - id: n:tau
      - kind: variable
      - type: Real physical input
      - symbol: τ
      - scope ref: scope:passive-membrane
    - Item:
      - id: n:initial
      - kind: variable
      - type: Real physical input
      - symbol: V₀
      - scope ref: scope:passive-membrane
    - Item:
      - id: n:rest
      - kind: variable
      - type: Real physical input
      - symbol: E
      - scope ref: scope:passive-membrane
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded exponential decay rule
      - ref: q=\exp(-t/\tau),\qquad \Delta V_0=V_0-E,\qquad \Delta V(t)=\Delta V_0q,\qquad V(t)=E+\Delta V(t)
    - Item:
      - id: n:bound-time
      - kind: apply
      - type: Partly specified physical rule
      - function: n:rule
      - argument: n:time
    - Item:
      - id: n:bound-tau
      - kind: apply
      - type: Partly specified physical rule
      - function: n:bound-time
      - argument: n:tau
    - Item:
      - id: n:bound-initial
      - kind: apply
      - type: Partly specified physical rule
      - function: n:bound-tau
      - argument: n:initial
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical output
      - function: n:bound-initial
      - argument: n:rest
  - scopes:
    - Item:
      - id: scope:passive-membrane
      - kind: modelExpression
      - free variables:
        - t
        - τ
        - V₀
        - E
      - domain condition: This single passive compartment has fixed rest E, time constant τ and initial voltage V₀, with no forcing after time zero, active channels, spikes or spatial structure. Time is 0–80 ms, τ is 5–40 ms, V₀ is −80 to −40 mV and E is −80 to −50 mV. The voltage is a convex combination of its starting and resting values. A nonzero residual too small to remain distinguishable from the resting voltage returns precision_failure. For a nonzero initial displacement, a positive elapsed-time ratio that underflows returns precision_failure. The scenario is an original constructed teaching model, not a biological measurement or firing prediction.
- parse errors:
  - Item:
    - input: A nonpositive time constant or unsupported physical input
    - status: invalid_parameters
    - reason: Use a finite input inside every declared control bound.
- ast coverage: Typed curried application of the four actual physical controls; the pure evaluator implements the declared exponential rule.
- output symbol bindings:
  - t: time
  - τ: tau
  - V₀: initial
  - E: rest
  - q: remainingFraction
  - ΔV₀: initialOffset
  - ΔV(t): residual
  - V(t): output

## Properties

- Item:
  - claim: One time constant retains the same fraction
  - conditions: The declared fixed-parameter exponential model at elapsed times t≥0.
  - derivation: \Delta V(\tau)=\Delta V_0\exp(-1)
  - status: Original algebraic consequence of the stated model.
  - example ref: math:example:passive-membrane:case-1
- Item:
  - claim: The initial value is recovered at time zero
  - conditions: The declared fixed-parameter exponential model at elapsed times t≥0.
  - derivation: V(0)=E+(V_0-E)=V_0
  - status: Original algebraic consequence of the stated model.
  - example ref: math:example:passive-membrane:case-1
- Item:
  - claim: Rest is a stationary solution
  - conditions: The declared fixed-parameter exponential model at elapsed times t≥0.
  - derivation: V_0=E\implies V(t)=E
  - status: Original algebraic consequence of the stated model.
  - example ref: math:example:passive-membrane:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Independent review of teaching and exact-edition book alignment before additional claims.
- reader text: The linked primary textbook gives model equations; no origin or priority claim is made.

## Examples

- Item:
  - id: math:example:passive-membrane:case-1
  - title: A displaced patch after one time constant
  - role: original_worked_derivation
  - question: A displaced patch after one time constant
  - setting: A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.
  - assumptions:
    - After the initial displacement there is no continuing input; rest remains -70 mV and the time constant remains 10 ms.
  - inputs:
    - time: 10
    - tau: 10
    - initial: -50
    - rest: -70
  - steps:
    - Item:
      - index: 1
      - expression: q=\exp(-10/10)=\exp(-1)
      - reason: Express time in units of the time constant.
    - Item:
      - index: 2
      - expression: V(10)=-70+20\exp(-1)
      - reason: Keep the surviving displacement above rest.
  - result:
    - exact: −70 + 20 exp(−1) mV
  - interpretation: The membrane is about −62.64 mV, still above its fixed rest.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: -62.64241117657115 mV
  - limits: Use the declared model setting.
  - preset:
    - time: 10
    - tau: 10
    - initial: -50
    - rest: -70
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:passive-reference
  - conditions to check:
    - Elapsed time 10 ms is within 0–80 ms and the positive time constant 10 ms is within 5–40 ms.
    - Initial voltage -50 mV is within −80 to −40 mV and rest -70 mV is within −80 to −50 mV.
- Item:
  - id: math:example:passive-membrane:case-2
  - title: The instant the observation starts
  - role: original_worked_derivation
  - question: The instant the observation starts
  - setting: A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.
  - assumptions:
    - After the initial displacement there is no continuing input; rest remains -80 mV and the time constant remains 20 ms.
  - inputs:
    - time: 0
    - tau: 20
    - initial: -40
    - rest: -80
  - steps:
    - Item:
      - index: 1
      - expression: q=\exp(0)=1
      - reason: No decay has elapsed.
    - Item:
      - index: 2
      - expression: V(0)=-80+40=-40
      - reason: Recover the stipulated initial voltage exactly.
  - result:
    - exact: −40 mV
  - interpretation: The time-zero mark coincides with the initial marker.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: -40.0 mV
  - limits: Use the declared model setting.
  - preset:
    - time: 0
    - tau: 20
    - initial: -40
    - rest: -80
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:passive-reference
  - conditions to check:
    - Elapsed time 0 ms is within 0–80 ms and the positive time constant 20 ms is within 5–40 ms.
    - Initial voltage -40 mV is within −80 to −40 mV and rest -80 mV is within −80 to −50 mV.
- Item:
  - id: math:example:passive-membrane:case-3
  - title: Begin below rest
  - role: original_worked_derivation
  - question: Begin below rest
  - setting: A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.
  - assumptions:
    - After the initial displacement there is no continuing input; rest remains -60 mV and the time constant remains 20 ms.
  - inputs:
    - time: 20
    - tau: 20
    - initial: -80
    - rest: -60
  - steps:
    - Item:
      - index: 1
      - expression: \Delta V_0=-80-(-60)=-20
      - reason: The initial displacement is negative.
    - Item:
      - index: 2
      - expression: V(20)=-60-20\exp(-1)
      - reason: The surviving negative displacement places the voltage below rest.
  - result:
    - exact: −60 − 20 exp(−1) mV
  - interpretation: The voltage rises toward rest while its negative residual shrinks in magnitude.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: -67.35758882342884 mV
  - limits: Use the declared model setting.
  - preset:
    - time: 20
    - tau: 20
    - initial: -80
    - rest: -60
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:passive-reference
  - conditions to check:
    - Elapsed time 20 ms is within 0–80 ms and the positive time constant 20 ms is within 5–40 ms.
    - Initial voltage -80 mV is within −80 to −40 mV and rest -60 mV is within −80 to −50 mV.
- Item:
  - id: math:example:passive-membrane:case-4
  - title: A patch already at rest
  - role: original_worked_derivation
  - question: A patch already at rest
  - setting: A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.
  - assumptions:
    - After the initial displacement there is no continuing input; rest remains -70 mV and the time constant remains 5 ms.
  - inputs:
    - time: 80
    - tau: 5
    - initial: -70
    - rest: -70
  - steps:
    - Item:
      - index: 1
      - expression: \Delta V_0=-70-(-70)=0
      - reason: The initial and resting voltages agree.
    - Item:
      - index: 2
      - expression: V(80)=-70+0\exp(-16)=-70
      - reason: The stationary solution remains at rest.
  - result:
    - exact: −70 mV
  - interpretation: Time changes the decay factor, but multiplying zero leaves the voltage unchanged.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: -70.0 mV
  - limits: Use the declared model setting.
  - preset:
    - time: 80
    - tau: 5
    - initial: -70
    - rest: -70
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:passive-reference
  - conditions to check:
    - Elapsed time 80 ms is within 0–80 ms and the positive time constant 5 ms is within 5–40 ms.
    - Initial voltage -70 mV is within −80 to −40 mV and rest -70 mV is within −80 to −50 mV.
- Item:
  - id: math:example:passive-membrane:case-5
  - title: The end of the fastest allowed trace
  - role: original_worked_derivation
  - question: The end of the fastest allowed trace
  - setting: A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.
  - assumptions:
    - After the initial displacement there is no continuing input; rest remains -80 mV and the time constant remains 5 ms.
  - inputs:
    - time: 80
    - tau: 5
    - initial: -40
    - rest: -80
  - steps:
    - Item:
      - index: 1
      - expression: t/\tau=80/5=16
      - reason: Use the upper time bound and lower time-constant bound.
    - Item:
      - index: 2
      - expression: V(80)=-80+40\exp(-16)
      - reason: Keep the small surviving displacement rather than claiming exact arrival.
  - result:
    - exact: −80 + 40 exp(−16) mV
  - interpretation: The remaining displacement is about 0.000004501 mV; the voltage is still distinguishable from rest in this input state.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: -79.99999549859301 mV
  - limits: Use the declared model setting.
  - preset:
    - time: 80
    - tau: 5
    - initial: -40
    - rest: -80
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:passive-reference
  - conditions to check:
    - Elapsed time 80 ms is within 0–80 ms and the positive time constant 5 ms is within 5–40 ms.
    - Initial voltage -40 mV is within −80 to −40 mV and rest -80 mV is within −80 to −50 mV.

## Glossary

- Item:
  - id: neural-dynamics-passive-membrane-passive-relaxation
  - title: Passive membrane relaxation
  - definition: Exponential return of a single passive membrane voltage toward a fixed rest after the initial displacement, under the declared zero continuing-input model.
  - example: A voltage starting above rest approaches it from above.
  - symbols:
    []
- Item:
  - id: neural-dynamics-passive-membrane-membrane-time-constant
  - title: Membrane time constant
  - definition: The positive duration τ that leaves exp(−1), about 0.3679, of an initial voltage displacement. It sets the time scale rather than a finite arrival time.
  - example: With τ=10 ms, a displacement of 20 mV becomes about 7.358 mV after 10 ms.
  - symbols:
    []
- Item:
  - id: neural-dynamics-passive-membrane-signed-residual
  - title: Signed membrane-voltage residual
  - definition: The voltage relative to rest, V(t)−E, retaining its sign while its magnitude decays.
  - example: A residual of −5 mV places the membrane five millivolts below rest.
  - symbols:
    []

## Representations

- Item:
  - kind: geometry
  - description: Fixed physical rulers, decay fraction and signed quantities share actual story marks.
- Item:
  - kind: graph
  - description: Physical output against elapsed milliseconds, with fixed axes and an optional independently evaluated pinned family.

## Connections

- Item:
  - target: math:concept:exponential-change
  - type: uses
  - conditions: Use each linked lesson under its own model assumptions.
  - reason: Connect exponential decay to the underlying neural quantity.
  - target status: available
  - evidence status: editorial mathematical connection
  - source refs:
    []
- Item:
  - target: math:concept:membrane-potentials
  - type: uses
  - conditions: Use each linked lesson under its own model assumptions.
  - reason: Connect exponential decay to the underlying neural quantity.
  - target status: available
  - evidence status: editorial mathematical connection
  - source refs:
    []

## Interactive

- component id: component:passive-membrane
- renderer id: passive-membrane-visual-model
- renderer version: 1
- model id: passive-membrane-visual-model
- model revision: 1
- expression id: ast:passive-membrane:expression
- interaction status: implemented
- description: A teaching laboratory watches an ideal passive membrane after an initial voltage displacement. Time moves the voltage marker toward a fixed resting value; a second mark measures the signed displacement still remaining.
- controls:
  - Item:
    - id: time
    - type: number
    - default: 10
    - min: 0
    - max: 80
    - step: 0.25
  - Item:
    - id: tau
    - type: number
    - default: 10
    - min: 5
    - max: 40
    - step: 0.25
  - Item:
    - id: initial
    - type: number
    - default: -50
    - min: -80
    - max: -40
    - step: 0.5
  - Item:
    - id: rest
    - type: number
    - default: -70
    - min: -80
    - max: -50
    - step: 0.5
- expected cases:
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -50
      - rest: -70
    - status: valid
    - output: -62.64241117657115
  - Item:
    - input:
      - time: 0
      - tau: 20
      - initial: -40
      - rest: -80
    - status: valid
    - output: -40.0
  - Item:
    - input:
      - time: 20
      - tau: 20
      - initial: -80
      - rest: -60
    - status: valid
    - output: -67.35758882342884
  - Item:
    - input:
      - time: 80
      - tau: 5
      - initial: -70
      - rest: -70
    - status: valid
    - output: -70.0
  - Item:
    - input:
      - time: 80
      - tau: 5
      - initial: -40
      - rest: -80
    - status: valid
    - output: -79.99999549859301
  - Item:
    - input:
      - time: 0
      - tau: 10
      - initial: -50
      - rest: -70
    - status: valid
    - output: -50.0
  - Item:
    - input:
      - time: 80
      - tau: 10
      - initial: -50
      - rest: -70
    - status: valid
    - output: -69.99329074744195
  - Item:
    - input:
      - time: -1
      - tau: 10
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 81
      - tau: 10
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: true
      - tau: 10
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 2
      - tau: 10
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: null
      - tau: 10
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 5
      - initial: -50
      - rest: -70
    - status: valid
    - output: -67.29329433526775
  - Item:
    - input:
      - time: 10
      - tau: 40
      - initial: -50
      - rest: -70
    - status: valid
    - output: -54.423984338571906
  - Item:
    - input:
      - time: 10
      - tau: 4
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 41
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: true
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 2
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: null
      - initial: -50
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -80
      - rest: -70
    - status: valid
    - output: -73.67879441171442
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -40
      - rest: -70
    - status: valid
    - output: -58.96361676485673
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -81
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -39
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: true
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: 2
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: null
      - rest: -70
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -50
      - rest: -80
    - status: valid
    - output: -68.96361676485672
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -50
      - rest: -50
    - status: valid
    - output: -50.0
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -50
      - rest: -81
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -50
      - rest: -49
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -50
      - rest: true
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -50
      - rest: 2
    - status: invalid_parameters
  - Item:
    - input:
      - time: 10
      - tau: 10
      - initial: -50
      - rest: null
    - status: invalid_parameters
  - Item:
    - input:
      - time: 80
      - tau: 5
      - initial: -69.99999999999999
      - rest: -70
    - status: precision_failure
  - Item:
    - input:
      - time: 5e-324
      - tau: 10
      - initial: -50
      - rest: -70
    - status: precision_failure
  - Item:
    - input:
      - time: 5e-324
      - tau: 10
      - initial: -70
      - rest: -70
    - status: valid
    - output: -70.0
- invariants:
  - The current and pinned scenes retain the same fixed physical axes.
  - The time-zero value equals the stipulated initial value.
  - The primary output agrees with the high-precision reference within the declared floating presentation.
- limits:
  - This single passive compartment has fixed rest E, time constant τ and initial voltage V₀, with no forcing after time zero, active channels, spikes or spatial structure. Time is 0–80 ms, τ is 5–40 ms, V₀ is −80 to −40 mV and E is −80 to −50 mV. The voltage is a convex combination of its starting and resting values. A nonzero residual too small to remain distinguishable from the resting voltage returns precision_failure. For a nonzero initial displacement, a positive elapsed-time ratio that underflows returns precision_failure. The scenario is an original constructed teaching model, not a biological measurement or firing prediction.
- fallback: Read the physical quantities, formulas and five worked examples without animation.
- snapshot fields:
  - card_id
  - card_revision
  - component_id
  - model_revision
  - renderer_version
  - parameters
  - result_status
  - result
  - note

## Prompts

- Item:
  - prompt: How does a displaced membrane voltage return toward rest?
  - answer: Follow elapsed time into a decay fraction, then multiply the initial displacement to find the residual and voltage.

## Applications

- Item:
  - context: A displaced patch after one time constant
  - mapping: The membrane is about −62.64 mV, still above its fixed rest.
  - limitations: Use the declared formal model.
  - evidence kind: constructed_example
  - example ref: math:example:passive-membrane:case-1
- Item:
  - context: The instant the observation starts
  - mapping: The time-zero mark coincides with the initial marker.
  - limitations: Use the declared formal model.
  - evidence kind: constructed_example
  - example ref: math:example:passive-membrane:case-2

## Source Refs

- source:neural-dynamics:passive-membrane
- source:neural-dynamics:passive-reference

## Review Gaps

- Independent human mathematical and teaching review.
- Browser, phone and assistive-technology qualification.

## Change Log

- Two local quantitative neural decay lessons with connected stories, independent references, scoped notation and physical fixed-scale views.

## Referenced source registry

- Source ID: source:neural-dynamics:passive-reference. [Neuronal Dynamics, §1.3.1: passive membrane](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html). Locator: https://neuronaldynamics.epfl.ch/online/Ch1.S3.html. Verification: checked-online 2026-11-28 for the stated equations and sign convention only; not independent lesson review. Rights: Linked primary textbook reference; no source exercise, illustration or passage reproduced.

- Source ID: source:neural-dynamics:passive-membrane. [Original lesson: Passive membrane: relaxation toward rest](). Locator: content/cards/passive-membrane.json. Verification: unverified-offline. Rights: Original constructed laboratory scenarios, calculations and code-native diagrams. No textbook exercise, figure or chapter text reproduced.
