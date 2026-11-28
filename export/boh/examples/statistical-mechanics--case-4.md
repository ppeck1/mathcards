---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:statistical-mechanics:case-4", "id": "math:example:statistical-mechanics:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:statistical-mechanics", "example_id": "math:example:statistical-mechanics:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2495636490db112cf0750ee915c47d3ab1fe8e45d23df16e2310694231f61f64"}, "purpose": "How do microscopic energy choices produce an average thermal energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2495636490db112cf0750ee915c47d3ab1fe8e45d23df16e2310694231f61f64", "status": "draft", "title": "Recover the thermal energy ratio", "topics": ["mathematics", "physics", "statistical mechanics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Recover the thermal energy ratio

Parent card: math:concept:statistical-mechanics; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:statistical-mechanics; revision 0.1.0-draft. Setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption. Expression: $\beta=(k_BT)^{-1},\quad Z=1+e^{-\beta\varepsilon},\quad p_{\mathrm{exc}}=e^{-\beta\varepsilon}/Z,\quad U=\varepsilon p_{\mathrm{exc}}$. Conditions required for a defined value (a case may test their violation): Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir. Positive temperature; βε=0 is used only as an infinite-temperature limit. No interactions or additional energy levels are included. Scope: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.

Case unit math:example:statistical-mechanics:case-4. Setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption. Inputs: {"description": "A supplied canonical two-level model has excited probability pexc=0.2 and positive level gap ε."}. Result: {"conclusion": "Dimensionless gap-to-thermal-energy ratio approximately 1.38629."}. Limits: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.

## Complete worked case

- id: math:example:statistical-mechanics:case-4
- title: Recover the thermal energy ratio
- role: original_guided_example
- question: Recover the thermal energy ratio
- setting: A fictional unit has two nondegenerate energy levels, zero and ε. A fixed-temperature reservoir supplies the canonical weighting assumption.
- assumptions:
  - Use exactly the stated case givens: A supplied canonical two-level model has excited probability pexc=0.2 and positive level gap ε.
- inputs:
  - description: A supplied canonical two-level model has excited probability pexc=0.2 and positive level gap ε.
- steps:
  - Item:
    - index: 1
    - expression: p_{\mathrm{exc}}=1/(1+e^{\beta\varepsilon})\ \Rightarrow\ e^{\beta\varepsilon}=1/0.2-1=4
    - reason: Invert the normalized excited probability.
  - Item:
    - index: 2
    - expression: \beta\varepsilon=\ln4\approx1.38629
    - reason: Take the logarithm of the positive ratio.
- result:
  - conclusion: Dimensionless gap-to-thermal-energy ratio approximately 1.38629.
- interpretation: The probability determines βε in this declared model, not ε and temperature separately.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Dimensionless gap-to-thermal-energy ratio approximately 1.38629.
- limits: The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Two nondegenerate fixed energy levels, thermal equilibrium and a canonical reservoir.
  - Positive temperature; βε=0 is used only as an infinite-temperature limit.
  - No interactions or additional energy levels are included.

## Written exploration recipe

- component id: component:statistical-mechanics
- renderer id: statistical-mechanics-visual-model
- renderer version: 1
- model id: statistical-mechanics-visual-model
- model revision: 1
- expression id: ast:statistical-mechanics:expression
- interaction status: implemented
- mode: guided
- description: Guided explanation and relationship map. Choose one of five worked examples and a reasoning stage. These controls do not numerically vary a mathematical quantity.
- controls:
  - Item:
    - id: stage
    - type: number
    - default: 1
    - min: 1
    - max: 3
    - step: 1
  - Item:
    - id: example
    - type: enum
    - default: case-1
    - values:
      - case-1
      - case-2
      - case-3
      - case-4
      - case-5
    - value labels:
      - case-1: Thermal energy ratio βε=0
      - case-2: Thermal energy ratio βε=0.5
      - case-3: Thermal energy ratio βε=1
      - case-4: Recover the thermal energy ratio
      - case-5: Shift the energy origin
- expected cases:
  - Item:
    - input:
      - stage: 1
      - example: case-1
    - status: valid
    - output: 1
  - Item:
    - input:
      - stage: 2
      - example: case-1
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 3
      - example: case-1
    - status: valid
    - output: 3
  - Item:
    - input:
      - stage: 2
      - example: case-2
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-3
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-4
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 2
      - example: case-5
    - status: valid
    - output: 2
  - Item:
    - input:
      - stage: 0
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 4
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1.5
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: true
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: null
      - example: case-1
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: case-0
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: null
    - status: invalid_parameters
  - Item:
    - input:
      - stage: 1
      - example: true
    - status: invalid_parameters
- invariants:
  - The three stages change emphasis without changing the mathematical claim.
  - Output is lesson progress, not a mathematical result.
- limits:
  - The toy microscopic spectrum is not a real-material model. Shannon entropy is dimensionless or measured in information units, whereas thermodynamic entropy includes a physical entropy scale.
  - Navigation fixtures do not independently verify the mathematics of worked examples.
- fallback: Read the story, formulas, five worked examples and labeled relationship list without animation.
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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:statistical-mechanics. [Original offline authoring: Statistical mechanics](). Locator: content/planning/local-physical-completion.json · statistical-mechanics. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
