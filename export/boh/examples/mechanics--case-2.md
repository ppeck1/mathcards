---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:mechanics:case-2", "id": "math:example:mechanics:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:mechanics", "example_id": "math:example:mechanics:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2942ffc0030f1a92df2447c4a1f34cf942a7384d32471a77c32dbab1ea1be4d2"}, "purpose": "How do force, motion and energy describe the same simple trajectory?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2942ffc0030f1a92df2447c4a1f34cf942a7384d32471a77c32dbab1ea1be4d2", "status": "draft", "title": "A braking net force", "topics": ["mathematics", "physics", "mechanics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A braking net force

Parent card: math:concept:mechanics; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:mechanics; revision 0.1.0-draft. Setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check. Expression: $F=ma,\quad v_f=v_i+a\Delta t,\quad W_{\mathrm{net}}=\Delta K=\tfrac12m(v_f^2-v_i^2)$. Conditions required for a defined value (a case may test their violation): One-dimensional point model, inertial frame and constant positive mass. The numeric paths assume constant net force and nonrelativistic speeds. Only modeled mechanical kinetic energy and net work are compared. Scope: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.

Case unit math:example:mechanics:case-2. Setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check. Inputs: {"description": "One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=-4 N, initial velocity vi=6 m/s, interval Δt=2 s."}. Result: {"conclusion": "Acceleration -2 m/s²; final velocity 2 m/s; net work -32 J = kinetic-energy change -32 J."}. Limits: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.

## Complete worked case

- id: math:example:mechanics:case-2
- title: A braking net force
- role: original_guided_example
- question: A braking net force
- setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check.
- assumptions:
  - Use exactly the stated case givens: One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=-4 N, initial velocity vi=6 m/s, interval Δt=2 s.
- inputs:
  - description: One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=-4 N, initial velocity vi=6 m/s, interval Δt=2 s.
- steps:
  - Item:
    - index: 1
    - expression: a=-4/2=-2,\quad v_f=6+(-2)(2)=2
    - reason: Apply net force over mass and the constant-acceleration velocity relation.
  - Item:
    - index: 2
    - expression: \Delta x=6(2)+\tfrac12(-2)(2)^2=8,\quad W=F\Delta x=-32
    - reason: Compute signed displacement in meters and net work in joules.
- result:
  - conclusion: Acceleration -2 m/s²; final velocity 2 m/s; net work -32 J = kinetic-energy change -32 J.
- interpretation: The force is the net modeled force; no individual drive, drag or device structure is inferred.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Acceleration -2 m/s²; final velocity 2 m/s; net work -32 J = kinetic-energy change -32 J.
- limits: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - One-dimensional point model, inertial frame and constant positive mass.
  - The numeric paths assume constant net force and nonrelativistic speeds.
  - Only modeled mechanical kinetic energy and net work are compared.

## Written exploration recipe

- component id: component:mechanics
- renderer id: mechanics-visual-model
- renderer version: 1
- model id: mechanics-visual-model
- model revision: 1
- expression id: ast:mechanics:expression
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
      - case-1: Accelerate from rest
      - case-2: A braking net force
      - case-3: Zero net force
      - case-4: Recover a constant net force
      - case-5: An inconsistent force-free claim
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
  - This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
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

- Source ID: source:local-completion:mechanics. [Original offline authoring: Mechanics](). Locator: content/planning/local-physical-preparation-completion.json · mechanics. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
