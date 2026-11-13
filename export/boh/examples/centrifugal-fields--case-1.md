---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:centrifugal-fields:case-1", "id": "math:example:centrifugal-fields:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:centrifugal-fields", "example_id": "math:example:centrifugal-fields:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "55898d2e588ae16006832b4728d25139cc83e41c93c3b58616de3fcb7e8b8448"}, "purpose": "Why is the rotating-frame effective potential lower farther from the axis?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "55898d2e588ae16006832b4728d25139cc83e41c93c3b58616de3fcb7e8b8448", "status": "draft", "title": "Rotating-frame radius 0.5 m", "topics": ["mathematics", "physics", "centrifugal fields"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Rotating-frame radius 0.5 m

Parent card: math:concept:centrifugal-fields; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:centrifugal-fields; revision 0.1.0-draft. Setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential. Expression: $a_{\mathrm{cf}}=\Omega^2r,\qquad \phi_{\mathrm{cf}}=-\tfrac12\Omega^2r^2$. Conditions required for a defined value (a case may test their violation): Uniform frame angular speed and a fixed rotation axis. The potential describes the centrifugal contribution only. Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential. Scope: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.

Case unit math:example:centrifugal-fields:case-1. Setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential. Inputs: {"description": "Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=0.5 m, effective centrifugal potential zero on axis."}. Result: {"conclusion": "Apparent outward acceleration 2 m/s²; effective potential -0.5 J/kg."}. Limits: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.

## Complete worked case

- id: math:example:centrifugal-fields:case-1
- title: Rotating-frame radius 0.5 m
- role: original_guided_example
- question: Rotating-frame radius 0.5 m
- setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential.
- assumptions:
  - Use exactly the stated case givens: Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=0.5 m, effective centrifugal potential zero on axis.
- inputs:
  - description: Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=0.5 m, effective centrifugal potential zero on axis.
- steps:
  - Item:
    - index: 1
    - expression: a_{\mathrm{cf}}=\Omega^2r=4(0.5)=2
    - reason: Calculate the apparent outward acceleration in the rotating frame.
  - Item:
    - index: 2
    - expression: \phi_{\mathrm{cf}}=-\tfrac12(4)(0.5)^2=-0.5
    - reason: Integrate the negative radial gradient to obtain potential per unit mass.
- result:
  - conclusion: Apparent outward acceleration 2 m/s²; effective potential -0.5 J/kg.
- interpretation: Centrifugal force is a frame-dependent apparent force. In an inertial frame, circular motion instead requires an inward centripetal acceleration supplied by interactions.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Apparent outward acceleration 2 m/s²; effective potential -0.5 J/kg.
- limits: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Uniform frame angular speed and a fixed rotation axis.
  - The potential describes the centrifugal contribution only.
  - Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.

## Written exploration recipe

- component id: component:centrifugal-fields
- renderer id: centrifugal-fields-visual-model
- renderer version: 1
- model id: centrifugal-fields-visual-model
- model revision: 1
- expression id: ast:centrifugal-fields:expression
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
      - case-1: Rotating-frame radius 0.5 m
      - case-2: Rotating-frame radius 1 m
      - case-3: Rotating-frame radius 1.5 m
      - case-4: Infer the angular speed
      - case-5: Check the potential gradient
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
  - The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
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

- Source ID: source:local-completion:centrifugal-fields. [Original offline authoring: Centrifugal fields](). Locator: content/planning/local-physical-completion.json · centrifugal-fields. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
