---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:synaptic-decay", "id": "math:concept:synaptic-decay", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:synaptic-decay", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f8990a64ac94e6912f93b401ddf39c13a87c8df2b2348ee6877331721c7cc3c7"}, "purpose": "Why can a fading synaptic conductance carry current in either direction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f8990a64ac94e6912f93b401ddf39c13a87c8df2b2348ee6877331721c7cc3c7", "status": "draft", "title": "Synaptic decay: conductance and signed current", "topics": ["mathematics", "computational-neuroscience", "differential-equations", "synaptic decay"], "type": "reference", "updated": "2026-11-28T00:00:00Z", "version": "0.1.0-draft"}
---

# Synaptic decay: conductance and signed current

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:synaptic-decay; revision 0.1.0-draft. Setting: A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction. Expression: $q=\exp(-t/\tau),\qquad g(t)=g_0q,\qquad \Delta E=E_{\mathrm{rev}}-V_{\mathrm{held}},\qquad I(t)=g(t)\Delta E,\qquad 1\,\mathrm{nS}\cdot\mathrm{mV}=1\,\mathrm{pA}$. Conditions required for a defined value (a case may test their violation): This fixed-voltage-clamp model starts at a stipulated conductance peak and uses a single exponential decay, without a rising phase, plasticity, voltage feedback or firing prediction. Time is 0–30 ms, τ is 1–12 ms, g₀ is 0–10 nS and ΔE=Erev−Vheld is −40 to 80 mV. Current is inward-positive, I=gΔE, and 1 nS·mV=1 pA. A negative current is outward; zero conductance or zero driving difference gives exactly zero current. For a nonzero peak conductance, a positive elapsed-time ratio that underflows returns precision_failure; nonzero derived conductance/current below the normal floating range also returns precision_failure. The scenario is an original constructed teaching model, not a measured synapse. Scope: This fixed-voltage-clamp model starts at a stipulated conductance peak and uses a single exponential decay, without a rising phase, plasticity, voltage feedback or firing prediction. Time is 0–30 ms, τ is 1–12 ms, g₀ is 0–10 nS and ΔE=Erev−Vheld is −40 to 80 mV. Current is inward-positive, I=gΔE, and 1 nS·mV=1 pA. A negative current is outward; zero conductance or zero driving difference gives exactly zero current. For a nonzero peak conductance, a positive elapsed-time ratio that underflows returns precision_failure; nonzero derived conductance/current below the normal floating range also returns precision_failure. The scenario is an original constructed teaching model, not a measured synapse.

## Schema Version

0.1.0

## Id

math:concept:synaptic-decay

## Slug

synaptic-decay

## Type

concept

## Title

Synaptic decay: conductance and signed current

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

- synaptic decay

## Branches

- computational-neuroscience
- differential-equations

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Why can a fading synaptic conductance carry current in either direction?

## Meaning

An idealized single synaptic conductance decays exponentially after its stipulated peak. With membrane voltage held fixed, inward-positive current equals conductance times reversal potential minus held voltage. Conductance remains nonnegative; the driving difference sets current direction. The same nonzero conductance can therefore carry inward, outward or zero current.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:synapses
  - math:concept:exponential-change
- depth:
  []

## Definition

- setting: A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.
- formal latex: q=\exp(-t/\tau),\qquad g(t)=g_0q,\qquad \Delta E=E_{\mathrm{rev}}-V_{\mathrm{held}},\qquad I(t)=g(t)\Delta E,\qquad 1\,\mathrm{nS}\cdot\mathrm{mV}=1\,\mathrm{pA}
- signature:
  - t: Elapsed time after the conductance peak
  - τ: Positive synaptic decay time constant
  - g₀: Stipulated peak synaptic conductance
  - ΔE: Reversal potential minus fixed held membrane voltage
  - q: Fraction of peak conductance remaining
  - g(t): Remaining nonnegative synaptic conductance
  - I(t): Inward-positive synaptic current
- conditions:
  - This fixed-voltage-clamp model starts at a stipulated conductance peak and uses a single exponential decay, without a rising phase, plasticity, voltage feedback or firing prediction. Time is 0–30 ms, τ is 1–12 ms, g₀ is 0–10 nS and ΔE=Erev−Vheld is −40 to 80 mV. Current is inward-positive, I=gΔE, and 1 nS·mV=1 pA. A negative current is outward; zero conductance or zero driving difference gives exactly zero current. For a nonzero peak conductance, a positive elapsed-time ratio that underflows returns precision_failure; nonzero derived conductance/current below the normal floating range also returns precision_failure. The scenario is an original constructed teaching model, not a measured synapse.
- domain notes: This fixed-voltage-clamp model starts at a stipulated conductance peak and uses a single exponential decay, without a rising phase, plasticity, voltage feedback or firing prediction. Time is 0–30 ms, τ is 1–12 ms, g₀ is 0–10 nS and ΔE=Erev−Vheld is −40 to 80 mV. Current is inward-positive, I=gΔE, and 1 nS·mV=1 pA. A negative current is outward; zero conductance or zero driving difference gives exactly zero current. For a nonzero peak conductance, a positive elapsed-time ratio that underflows returns precision_failure; nonzero derived conductance/current below the normal floating range also returns precision_failure. The scenario is an original constructed teaching model, not a measured synapse.
- proof status: Exact exponential model solution with bounded numerical presentation; independent human review pending.
- source refs:
  - source:neural-dynamics:synaptic-decay
  - source:neural-dynamics:synaptic-reference

## Grammar

- pronunciation: Synaptic decay: conductance and signed current
- expression latex: q=\exp(-t/\tau),\qquad g(t)=g_0q,\qquad \Delta E=E_{\mathrm{rev}}-V_{\mathrm{held}},\qquad I(t)=g(t)\Delta E,\qquad 1\,\mathrm{nS}\cdot\mathrm{mV}=1\,\mathrm{pA}
- formation rule: An idealized single synaptic conductance decays exponentially after its stipulated peak. With membrane voltage held fixed, inward-positive current equals conductance times reversal potential minus held voltage. Conductance remains nonnegative; the driving difference sets current direction. The same nonzero conductance can therefore carry inward, outward or zero current.
- precedence: Form the dimensionless time ratio first, evaluate the exponential fraction, then apply the physical scale and offset.
- symbols:
  - Item:
    - token: t
    - role: Elapsed time after the conductance peak
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: τ
    - role: Positive synaptic decay time constant
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: g₀
    - role: Stipulated peak synaptic conductance
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: ΔE
    - role: Reversal potential minus fixed held membrane voltage
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: q
    - role: Fraction of peak conductance remaining
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: g(t)
    - role: Remaining nonnegative synaptic conductance
    - type: Declared physical quantity or dimensionless decay fraction
  - Item:
    - token: I(t)
    - role: Inward-positive synaptic current
    - type: Declared physical quantity or dimensionless decay fraction
- ast:
  - id: ast:synaptic-decay:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:time
      - kind: variable
      - type: Real physical input
      - symbol: t
      - scope ref: scope:synaptic-decay
    - Item:
      - id: n:tau
      - kind: variable
      - type: Real physical input
      - symbol: τ
      - scope ref: scope:synaptic-decay
    - Item:
      - id: n:initialConductance
      - kind: variable
      - type: Real physical input
      - symbol: g₀
      - scope ref: scope:synaptic-decay
    - Item:
      - id: n:drivingDifference
      - kind: variable
      - type: Real physical input
      - symbol: ΔE
      - scope ref: scope:synaptic-decay
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded exponential decay rule
      - ref: q=\exp(-t/\tau),\qquad g(t)=g_0q,\qquad \Delta E=E_{\mathrm{rev}}-V_{\mathrm{held}},\qquad I(t)=g(t)\Delta E,\qquad 1\,\mathrm{nS}\cdot\mathrm{mV}=1\,\mathrm{pA}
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
      - id: n:bound-initialConductance
      - kind: apply
      - type: Partly specified physical rule
      - function: n:bound-tau
      - argument: n:initialConductance
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical output
      - function: n:bound-initialConductance
      - argument: n:drivingDifference
  - scopes:
    - Item:
      - id: scope:synaptic-decay
      - kind: modelExpression
      - free variables:
        - t
        - τ
        - g₀
        - ΔE
      - domain condition: This fixed-voltage-clamp model starts at a stipulated conductance peak and uses a single exponential decay, without a rising phase, plasticity, voltage feedback or firing prediction. Time is 0–30 ms, τ is 1–12 ms, g₀ is 0–10 nS and ΔE=Erev−Vheld is −40 to 80 mV. Current is inward-positive, I=gΔE, and 1 nS·mV=1 pA. A negative current is outward; zero conductance or zero driving difference gives exactly zero current. For a nonzero peak conductance, a positive elapsed-time ratio that underflows returns precision_failure; nonzero derived conductance/current below the normal floating range also returns precision_failure. The scenario is an original constructed teaching model, not a measured synapse.
- parse errors:
  - Item:
    - input: A nonpositive time constant or unsupported physical input
    - status: invalid_parameters
    - reason: Use a finite input inside every declared control bound.
- ast coverage: Typed curried application of the four actual physical controls; the pure evaluator implements the declared exponential rule.
- output symbol bindings:
  - t: time
  - τ: tau
  - g₀: initialConductance
  - ΔE: drivingDifference
  - q: remainingFraction
  - g(t): conductance
  - I(t): output

## Properties

- Item:
  - claim: Nonzero current has the sign of the driving difference
  - conditions: The declared fixed-parameter exponential model at elapsed times t≥0.
  - derivation: g(t)\ge0,\qquad I(t)=g(t)\Delta E
  - status: Original algebraic consequence of the stated model.
  - example ref: math:example:synaptic-decay:case-1
- Item:
  - claim: Reversal can give zero current with open conductance
  - conditions: The declared fixed-parameter exponential model at elapsed times t≥0.
  - derivation: \Delta E=0\implies I(t)=0
  - status: Original algebraic consequence of the stated model.
  - example ref: math:example:synaptic-decay:case-1
- Item:
  - claim: The stipulated peak is recovered at time zero
  - conditions: The declared fixed-parameter exponential model at elapsed times t≥0.
  - derivation: g(0)=g_0,\qquad I(0)=g_0\Delta E
  - status: Original algebraic consequence of the stated model.
  - example ref: math:example:synaptic-decay:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Independent review of teaching and exact-edition book alignment before additional claims.
- reader text: The linked primary textbook gives model equations; no origin or priority claim is made.

## Examples

- Item:
  - id: math:example:synaptic-decay:case-1
  - title: A clamped trace after one decay time
  - role: original_worked_derivation
  - question: A clamped trace after one decay time
  - setting: A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.
  - assumptions:
    - Voltage is held fixed; the reversal-minus-held difference remains 60 mV and the decay time constant remains 3 ms.
  - inputs:
    - time: 3
    - tau: 3
    - initialConductance: 5
    - drivingDifference: 60
  - steps:
    - Item:
      - index: 1
      - expression: g(3)=5\exp(-1)\,\mathrm{nS}
      - reason: Keep one exponential fraction of the peak conductance.
    - Item:
      - index: 2
      - expression: I(3)=300\exp(-1)\,\mathrm{pA}
      - reason: Multiply the remaining conductance by the fixed positive driving difference.
  - result:
    - exact: 300 exp(−1) pA
  - interpretation: The current is about 110.4 pA inward while conductance is about 1.839 nS.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: 110.36383235143269 pA
  - limits: Use the declared model setting.
  - preset:
    - time: 3
    - tau: 3
    - initialConductance: 5
    - drivingDifference: 60
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:synaptic-reference
  - conditions to check:
    - Time after the stipulated peak 3 ms is within 0–30 ms and the positive time constant 3 ms is within 1–12 ms.
    - Peak conductance 5 nS is within 0–10 nS and the inward-positive driving difference 60 mV is within −40 to 80 mV.
- Item:
  - id: math:example:synaptic-decay:case-2
  - title: The maximum stipulated inward peak
  - role: original_worked_derivation
  - question: The maximum stipulated inward peak
  - setting: A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.
  - assumptions:
    - Voltage is held fixed; the reversal-minus-held difference remains 80 mV and the decay time constant remains 12 ms.
  - inputs:
    - time: 0
    - tau: 12
    - initialConductance: 10
    - drivingDifference: 80
  - steps:
    - Item:
      - index: 1
      - expression: g(0)=10\,\mathrm{nS}
      - reason: At the peak, the remaining fraction is one.
    - Item:
      - index: 2
      - expression: I(0)=10\times80=800\,\mathrm{pA}
      - reason: Use the exact nS times mV to pA conversion.
  - result:
    - exact: 800 pA
  - interpretation: The largest allowed peak and driving difference reach the fixed positive current-ruler bound.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: 800.0 pA
  - limits: Use the declared model setting.
  - preset:
    - time: 0
    - tau: 12
    - initialConductance: 10
    - drivingDifference: 80
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:synaptic-reference
  - conditions to check:
    - Time after the stipulated peak 0 ms is within 0–30 ms and the positive time constant 12 ms is within 1–12 ms.
    - Peak conductance 10 nS is within 0–10 nS and the inward-positive driving difference 80 mV is within −40 to 80 mV.
- Item:
  - id: math:example:synaptic-decay:case-3
  - title: Reverse the current direction
  - role: original_worked_derivation
  - question: Reverse the current direction
  - setting: A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.
  - assumptions:
    - Voltage is held fixed; the reversal-minus-held difference remains -40 mV and the decay time constant remains 2 ms.
  - inputs:
    - time: 2
    - tau: 2
    - initialConductance: 4
    - drivingDifference: -40
  - steps:
    - Item:
      - index: 1
      - expression: g(2)=4\exp(-1)\,\mathrm{nS}
      - reason: Conductance remains positive after decay.
    - Item:
      - index: 2
      - expression: I(2)=-160\exp(-1)\,\mathrm{pA}
      - reason: The negative driving difference produces outward current under the inward-positive convention.
  - result:
    - exact: −160 exp(−1) pA
  - interpretation: The current arrow points left, while the conductance bar remains positive.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: -58.86071058743077 pA
  - limits: Use the declared model setting.
  - preset:
    - time: 2
    - tau: 2
    - initialConductance: 4
    - drivingDifference: -40
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:synaptic-reference
  - conditions to check:
    - Time after the stipulated peak 2 ms is within 0–30 ms and the positive time constant 2 ms is within 1–12 ms.
    - Peak conductance 4 nS is within 0–10 nS and the inward-positive driving difference -40 mV is within −40 to 80 mV.
- Item:
  - id: math:example:synaptic-decay:case-4
  - title: At reversal with conductance remaining
  - role: original_worked_derivation
  - question: At reversal with conductance remaining
  - setting: A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.
  - assumptions:
    - Voltage is held fixed; the reversal-minus-held difference remains 0 mV and the decay time constant remains 12 ms.
  - inputs:
    - time: 30
    - tau: 12
    - initialConductance: 10
    - drivingDifference: 0
  - steps:
    - Item:
      - index: 1
      - expression: g(30)=10\exp(-2.5)\,\mathrm{nS}>0
      - reason: The allowed trace retains a nonzero conductance.
    - Item:
      - index: 2
      - expression: I(30)=g(30)\times0=0\,\mathrm{pA}
      - reason: Reversal cancels the driving difference rather than the conductance.
  - result:
    - exact: 0 pA
  - interpretation: The conductance bar is visible while the current mark sits exactly at zero.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: 0.0 pA
  - limits: Use the declared model setting.
  - preset:
    - time: 30
    - tau: 12
    - initialConductance: 10
    - drivingDifference: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:synaptic-reference
  - conditions to check:
    - Time after the stipulated peak 30 ms is within 0–30 ms and the positive time constant 12 ms is within 1–12 ms.
    - Peak conductance 10 nS is within 0–10 nS and the inward-positive driving difference 0 mV is within −40 to 80 mV.
- Item:
  - id: math:example:synaptic-decay:case-5
  - title: No conductance at the longest fastest trace
  - role: original_worked_derivation
  - question: No conductance at the longest fastest trace
  - setting: A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.
  - assumptions:
    - Voltage is held fixed; the reversal-minus-held difference remains -40 mV and the decay time constant remains 1 ms.
  - inputs:
    - time: 30
    - tau: 1
    - initialConductance: 0
    - drivingDifference: -40
  - steps:
    - Item:
      - index: 1
      - expression: g(30)=0\exp(-30)=0\,\mathrm{nS}
      - reason: A zero peak gives zero conductance at every time.
    - Item:
      - index: 2
      - expression: I(30)=0\times(-40)=0\,\mathrm{pA}
      - reason: Zero conductance leaves zero current even with a nonzero driving difference.
  - result:
    - exact: 0 pA
  - interpretation: The trace is identically zero; a driving difference alone does not create current in this model.
  - independent check:
    - method: Independent 400-digit Decimal exponential and arithmetic in the Python reference, evaluated from the represented inputs.
    - expected: Reference primary output: -0.0 pA
  - limits: Use the declared model setting.
  - preset:
    - time: 30
    - tau: 1
    - initialConductance: 0
    - drivingDifference: -40
  - provenance:
    - kind: original worked derivation
    - mathematical review: Author-derived with a separate high-precision calculation; independent human teaching review pending.
    - external source refs:
      - source:neural-dynamics:synaptic-reference
  - conditions to check:
    - Time after the stipulated peak 30 ms is within 0–30 ms and the positive time constant 1 ms is within 1–12 ms.
    - Peak conductance 0 nS is within 0–10 nS and the inward-positive driving difference -40 mV is within −40 to 80 mV.

## Glossary

- Item:
  - id: neural-dynamics-synaptic-decay-conductance-decay
  - title: Single-exponential conductance decay
  - definition: A stipulated peak conductance multiplied by exp(−t/τ) for elapsed time t at or after the peak.
  - example: After one decay time constant, about 36.79 percent of peak conductance remains.
  - symbols:
    []
- Item:
  - id: neural-dynamics-synaptic-decay-voltage-clamp
  - title: Fixed voltage clamp
  - definition: The model condition that the membrane voltage is held fixed during the conductance trace, so the driving difference does not change with time.
  - example: A fixed held voltage and reversal potential give a constant driving difference.
  - symbols:
    []
- Item:
  - id: neural-dynamics-synaptic-decay-driving-difference
  - title: Synaptic driving difference
  - definition: Reversal potential minus held voltage, ΔE=Erev−Vheld, under the declared inward-positive current convention.
  - example: A driving difference of −20 mV makes positive conductance carry outward current.
  - symbols:
    []
- Item:
  - id: neural-dynamics-synaptic-decay-inward-positive-current
  - title: Inward-positive synaptic current
  - definition: A current sign convention in which I=g(Erev−Vheld) is positive for the inward direction and negative for outward current. It is the negative of the cited textbook’s outward-positive expression.
  - example: At 2 nS and a 30 mV driving difference, the inward-positive current is 60 pA.
  - symbols:
    []
- Item:
  - id: neural-dynamics-synaptic-decay-reversal-state
  - title: Zero current at synaptic reversal
  - definition: The condition that reversal and held membrane voltages agree, making the driving difference zero and the current zero even when conductance is positive.
  - example: A conductance of 5 nS times a zero driving difference gives zero current.
  - symbols:
    []
- Item:
  - id: neural-dynamics-reversal-potential
  - title: Fixed synaptic reversal potential
  - definition: Fixed synaptic reversal potential. Its difference with the other fixed potential is supplied as ΔE; the two absolute potentials are not independently adjustable in this model.
  - example: A reversal of 0 mV and held voltage of −60 mV give ΔE=60 mV.
  - symbols:
    - Erev
- Item:
  - id: neural-dynamics-held-voltage
  - title: Fixed held membrane voltage
  - definition: Fixed held membrane voltage. Its difference with the other fixed potential is supplied as ΔE; the two absolute potentials are not independently adjustable in this model.
  - example: A reversal of 0 mV and held voltage of −60 mV give ΔE=60 mV.
  - symbols:
    - Vheld

## Representations

- Item:
  - kind: geometry
  - description: Fixed physical rulers, decay fraction and signed quantities share actual story marks.
- Item:
  - kind: graph
  - description: Physical output against elapsed milliseconds, with fixed axes and an optional independently evaluated pinned family.

## Connections

- Item:
  - target: math:concept:synapses
  - type: uses
  - conditions: Use each linked lesson under its own model assumptions.
  - reason: Connect exponential decay to the underlying neural quantity.
  - target status: available
  - evidence status: editorial mathematical connection
  - source refs:
    []
- Item:
  - target: math:concept:exponential-change
  - type: uses
  - conditions: Use each linked lesson under its own model assumptions.
  - reason: Connect exponential decay to the underlying neural quantity.
  - target status: available
  - evidence status: editorial mathematical connection
  - source refs:
    []

## Interactive

- component id: component:synaptic-decay
- renderer id: synaptic-decay-visual-model
- renderer version: 1
- model id: synaptic-decay-visual-model
- model revision: 1
- expression id: ast:synaptic-decay:expression
- interaction status: implemented
- description: A teaching laboratory holds a membrane voltage fixed while a stipulated synaptic conductance decays after its peak. The remaining conductance determines the current magnitude; the signed reversal-minus-held voltage sets its direction.
- controls:
  - Item:
    - id: time
    - type: number
    - default: 3
    - min: 0
    - max: 30
    - step: 0.1
  - Item:
    - id: tau
    - type: number
    - default: 3
    - min: 1
    - max: 12
    - step: 0.1
  - Item:
    - id: initialConductance
    - type: number
    - default: 5
    - min: 0
    - max: 10
    - step: 0.1
  - Item:
    - id: drivingDifference
    - type: number
    - default: 60
    - min: -40
    - max: 80
    - step: 1
- expected cases:
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 60
    - status: valid
    - output: 110.36383235143269
  - Item:
    - input:
      - time: 0
      - tau: 12
      - initialConductance: 10
      - drivingDifference: 80
    - status: valid
    - output: 800.0
  - Item:
    - input:
      - time: 2
      - tau: 2
      - initialConductance: 4
      - drivingDifference: -40
    - status: valid
    - output: -58.86071058743077
  - Item:
    - input:
      - time: 30
      - tau: 12
      - initialConductance: 10
      - drivingDifference: 0
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - time: 30
      - tau: 1
      - initialConductance: 0
      - drivingDifference: -40
    - status: valid
    - output: -0.0
  - Item:
    - input:
      - time: 0
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 60
    - status: valid
    - output: 300.0
  - Item:
    - input:
      - time: 30
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 60
    - status: valid
    - output: 0.013619978928745455
  - Item:
    - input:
      - time: -1
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 31
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: true
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 2
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: null
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 1
      - initialConductance: 5
      - drivingDifference: 60
    - status: valid
    - output: 14.936120510359183
  - Item:
    - input:
      - time: 3
      - tau: 12
      - initialConductance: 5
      - drivingDifference: 60
    - status: valid
    - output: 233.64023492142147
  - Item:
    - input:
      - time: 3
      - tau: 0
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 13
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: true
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 2
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: null
      - initialConductance: 5
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 0
      - drivingDifference: 60
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 10
      - drivingDifference: 60
    - status: valid
    - output: 220.72766470286538
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: -1
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 11
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: true
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 2
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: null
      - drivingDifference: 60
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 5
      - drivingDifference: -40
    - status: valid
    - output: -73.57588823428847
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 80
    - status: valid
    - output: 147.15177646857694
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 5
      - drivingDifference: -41
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 81
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 5
      - drivingDifference: true
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 5
      - drivingDifference: 2
    - status: invalid_parameters
  - Item:
    - input:
      - time: 3
      - tau: 3
      - initialConductance: 5
      - drivingDifference: null
    - status: invalid_parameters
  - Item:
    - input:
      - time: 30
      - tau: 1
      - initialConductance: 1e-300
      - drivingDifference: 60
    - status: precision_failure
  - Item:
    - input:
      - time: 1
      - tau: 1
      - initialConductance: 1
      - drivingDifference: 5e-324
    - status: precision_failure
  - Item:
    - input:
      - time: 5e-324
      - tau: 12
      - initialConductance: 1
      - drivingDifference: 60
    - status: precision_failure
  - Item:
    - input:
      - time: 30
      - tau: 1
      - initialConductance: 0
      - drivingDifference: 5e-324
    - status: valid
    - output: 0.0
- invariants:
  - The current and pinned scenes retain the same fixed physical axes.
  - The time-zero value equals the stipulated initial value.
  - The primary output agrees with the high-precision reference within the declared floating presentation.
- limits:
  - This fixed-voltage-clamp model starts at a stipulated conductance peak and uses a single exponential decay, without a rising phase, plasticity, voltage feedback or firing prediction. Time is 0–30 ms, τ is 1–12 ms, g₀ is 0–10 nS and ΔE=Erev−Vheld is −40 to 80 mV. Current is inward-positive, I=gΔE, and 1 nS·mV=1 pA. A negative current is outward; zero conductance or zero driving difference gives exactly zero current. For a nonzero peak conductance, a positive elapsed-time ratio that underflows returns precision_failure; nonzero derived conductance/current below the normal floating range also returns precision_failure. The scenario is an original constructed teaching model, not a measured synapse.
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
  - prompt: Why can a fading synaptic conductance carry current in either direction?
  - answer: Follow time into the remaining conductance, then use reversal minus held voltage to find inward-positive current.

## Applications

- Item:
  - context: A clamped trace after one decay time
  - mapping: The current is about 110.4 pA inward while conductance is about 1.839 nS.
  - limitations: Use the declared formal model.
  - evidence kind: constructed_example
  - example ref: math:example:synaptic-decay:case-1
- Item:
  - context: The maximum stipulated inward peak
  - mapping: The largest allowed peak and driving difference reach the fixed positive current-ruler bound.
  - limitations: Use the declared formal model.
  - evidence kind: constructed_example
  - example ref: math:example:synaptic-decay:case-2

## Source Refs

- source:neural-dynamics:synaptic-decay
- source:neural-dynamics:synaptic-reference

## Review Gaps

- Independent human mathematical and teaching review.
- Browser, phone and assistive-technology qualification.

## Change Log

- Two local quantitative neural decay lessons with connected stories, independent references, scoped notation and physical fixed-scale views.

## Referenced source registry

- Source ID: source:neural-dynamics:synaptic-reference. [Neuronal Dynamics, §3.1: synaptic input](https://neuronaldynamics.epfl.ch/online/Ch3.S1.html). Locator: https://neuronaldynamics.epfl.ch/online/Ch3.S1.html. Verification: checked-online 2026-11-28 for the stated equations and sign convention only; not independent lesson review. Rights: Linked primary textbook reference; no source exercise, illustration or passage reproduced.

- Source ID: source:neural-dynamics:synaptic-decay. [Original lesson: Synaptic decay: conductance and signed current](). Locator: content/cards/synaptic-decay.json. Verification: unverified-offline. Rights: Original constructed laboratory scenarios, calculations and code-native diagrams. No textbook exercise, figure or chapter text reproduced.
