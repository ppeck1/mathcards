---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:sensorimotor-integration:case-2", "id": "math:example:sensorimotor-integration:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:sensorimotor-integration", "example_id": "math:example:sensorimotor-integration:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "feb15c541e6b9edb115d638b67c438481b6a7663859dcd8b83ff054a830f3c77"}, "purpose": "How can a predicted position and a sensed position guide one correction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "feb15c541e6b9edb115d638b67c438481b6a7663859dcd8b83ff054a830f3c77", "status": "draft", "title": "Trust only the measurement", "topics": ["mathematics", "computational-neuroscience", "sensorimotor integration"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Trust only the measurement

Parent card: math:concept:sensorimotor-integration; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:sensorimotor-integration; revision 0.1.0-draft. Setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both. Expression: $\hat x=wz+(1-w)p,\qquad u=K\cdot(r-\hat x)$. Conditions required for a defined value (a case may test their violation): Prediction and measurement refer to the same coordinate and moment. The illustrative blend is chosen, not inferred from sensor uncertainty. No delays, plant dynamics, saturation, or stability guarantee are included. Scope: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.

Case unit math:example:sensorimotor-integration:case-2. Setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both. Inputs: {"description": "Prediction p = 6, measurement z = 8, target r = 10 and gain K = 1. Give the measurement weight w = 1."}. Result: {"conclusion": "Correction 2."}. Limits: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.

## Complete worked case

- id: math:example:sensorimotor-integration:case-2
- title: Trust only the measurement
- role: original_guided_example
- question: Trust only the measurement
- setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both.
- assumptions:
  - Use exactly the stated case givens: Prediction p = 6, measurement z = 8, target r = 10 and gain K = 1. Give the measurement weight w = 1.
- inputs:
  - description: Prediction p = 6, measurement z = 8, target r = 10 and gain K = 1. Give the measurement weight w = 1.
- steps:
  - Item:
    - index: 1
    - expression: Estimate=1×8+0×6=8
    - reason: The prediction contributes nothing.
  - Item:
    - index: 2
    - expression: u=10−8=2
    - reason: The sensed position is closer to target.
- result:
  - conclusion: Correction 2.
- interpretation: Changing the weight changes the action without changing either input.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Correction 2.
- limits: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Prediction and measurement refer to the same coordinate and moment.
  - The illustrative blend is chosen, not inferred from sensor uncertainty.
  - No delays, plant dynamics, saturation, or stability guarantee are included.

## Written exploration recipe

- component id: component:sensorimotor-integration
- renderer id: sensorimotor-integration-visual-model
- renderer version: 1
- model id: sensorimotor-integration-visual-model
- model revision: 1
- expression id: ast:sensorimotor-integration:expression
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
      - case-1: Equal weighting
      - case-2: Trust only the measurement
      - case-3: Trust only prediction
      - case-4: Change control gain
      - case-5: A biased sensor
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
  - This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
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

- Source ID: source:local-completion:sensorimotor-integration. [Original offline authoring: Sensorimotor integration](). Locator: content/planning/local-systems-completion.json · sensorimotor-integration. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
