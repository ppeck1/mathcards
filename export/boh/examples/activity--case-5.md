---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:activity:case-5", "id": "math:example:activity:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:activity", "example_id": "math:example:activity:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5a9096959aa1d871410a28fec807d5f463b02a32adde005d1290b1fe4bbaea6e"}, "purpose": "Why is a composition fraction sometimes insufficient for free energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5a9096959aa1d871410a28fec807d5f463b02a32adde005d1290b1fe4bbaea6e", "status": "draft", "title": "Change the standard-state reference consistently", "topics": ["mathematics", "thermodynamics", "activity"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Change the standard-state reference consistently

Parent card: math:concept:activity; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:activity; revision 0.1.0-draft. Setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change. Expression: $a=\gamma x,\qquad \mu-\mu^\circ=RT\ln a$. Conditions required for a defined value (a case may test their violation): The standard state and composition scale are fixed. Activity is positive wherever its logarithm is evaluated. Coefficients are assigned state data, not inferred from composition alone. Scope: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.

Case unit math:example:activity:case-5. Setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change. Inputs: {"description": "Original a=0.4 and μ=μ°+RT ln a; choose a new reference μ°′=μ°+RT ln 2."}. Result: {"conclusion": "New activity 0.2 represents the same chemical potential with the new reference."}. Limits: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.

## Complete worked case

- id: math:example:activity:case-5
- title: Change the standard-state reference consistently
- role: original_guided_example
- question: Change the standard-state reference consistently
- setting: A fictional solution ledger pairs each component fraction with a supplied coefficient, then follows the resulting activity into a chemical-potential change.
- assumptions:
  - Use exactly the stated case givens: Original a=0.4 and μ=μ°+RT ln a; choose a new reference μ°′=μ°+RT ln 2.
- inputs:
  - description: Original a=0.4 and μ=μ°+RT ln a; choose a new reference μ°′=μ°+RT ln 2.
- steps:
  - Item:
    - index: 1
    - expression: a^\prime=a/2=0.2
    - reason: Changing reference divides the numerical activity by the matching factor.
  - Item:
    - index: 2
    - expression: \mu^{\circ\prime}+RT\ln a^\prime=\mu^\circ+RT\ln2+RT\ln0.2=\mu^\circ+RT\ln0.4
    - reason: Verify that the physical chemical potential stays the same.
- result:
  - conclusion: New activity 0.2 represents the same chemical potential with the new reference.
- interpretation: Activity values cannot be compared across standard-state conventions without translating the references.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: New activity 0.2 represents the same chemical potential with the new reference.
- limits: Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The standard state and composition scale are fixed.
  - Activity is positive wherever its logarithm is evaluated.
  - Coefficients are assigned state data, not inferred from composition alone.

## Written exploration recipe

- component id: component:activity
- renderer id: activity-visual-model
- renderer version: 1
- model id: activity-visual-model
- model revision: 1
- expression id: ast:activity:expression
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
      - case-1: x=0.1, γ=1
      - case-2: x=0.1, γ=2
      - case-3: x=0.2, γ=0.5
      - case-4: Recover a coefficient from zero potential shift
      - case-5: Change the standard-state reference consistently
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
  - Activity is not a probability. Converting between concentration conventions or predicting coefficients needs additional thermodynamic information.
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

- Source ID: source:local-completion:activity. [Original offline authoring: Activity](). Locator: content/planning/local-physical-completion.json · activity. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
