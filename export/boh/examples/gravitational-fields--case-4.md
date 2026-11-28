---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:gravitational-fields:case-4", "id": "math:example:gravitational-fields:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:gravitational-fields", "example_id": "math:example:gravitational-fields:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7c2b40cd10016fa318cb3d3dc9da5bdf74a2e98bb0e987f51fc1bbb2263e01d4"}, "purpose": "How does a height coordinate become energy and force?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7c2b40cd10016fa318cb3d3dc9da5bdf74a2e98bb0e987f51fc1bbb2263e01d4", "status": "draft", "title": "Recover mass from an energy difference", "topics": ["mathematics", "physics", "gravitational fields"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Recover mass from an energy difference

Parent card: math:concept:gravitational-fields; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:gravitational-fields; revision 0.1.0-draft. Setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope. Expression: $\phi(z)=gz,\qquad U=m\phi,\qquad F_z=-mg$. Conditions required for a defined value (a case may test their violation): Local uniform field with a declared potential zero and upward z coordinate. The object is modeled as a point mass for this energy comparison. Changes of g with position are neglected. Scope: This local model is not a global inverse-square orbit or planetary-gravity calculation.

Case unit math:example:gravitational-fields:case-4. Setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope. Inputs: {"description": "Local assigned g=10 m/s²; lifting a point object by 3 m changes its potential energy by 60 J."}. Result: {"conclusion": "Object mass 2 kg in this local model."}. Limits: This local model is not a global inverse-square orbit or planetary-gravity calculation.

## Complete worked case

- id: math:example:gravitational-fields:case-4
- title: Recover mass from an energy difference
- role: original_guided_example
- question: Recover mass from an energy difference
- setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope.
- assumptions:
  - Use exactly the stated case givens: Local assigned g=10 m/s²; lifting a point object by 3 m changes its potential energy by 60 J.
- inputs:
  - description: Local assigned g=10 m/s²; lifting a point object by 3 m changes its potential energy by 60 J.
- steps:
  - Item:
    - index: 1
    - expression: \Delta\phi=g\Delta z=10(3)=30\ \mathrm{J/kg}
    - reason: Compute potential difference independent of object mass.
  - Item:
    - index: 2
    - expression: m=\Delta U/\Delta\phi=60/30=2\ \mathrm{kg}
    - reason: Invert the energy-per-mass relation.
- result:
  - conclusion: Object mass 2 kg in this local model.
- interpretation: The calculation uses potential differences, so an additive potential zero does not matter.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Object mass 2 kg in this local model.
- limits: This local model is not a global inverse-square orbit or planetary-gravity calculation.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Local uniform field with a declared potential zero and upward z coordinate.
  - The object is modeled as a point mass for this energy comparison.
  - Changes of g with position are neglected.

## Written exploration recipe

- component id: component:gravitational-fields
- renderer id: gravitational-fields-visual-model
- renderer version: 1
- model id: gravitational-fields-visual-model
- model revision: 1
- expression id: ast:gravitational-fields:expression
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
      - case-1: Height 1 m
      - case-2: Height 2 m
      - case-3: Height 3 m
      - case-4: Recover mass from an energy difference
      - case-5: Change the potential zero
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
  - This local model is not a global inverse-square orbit or planetary-gravity calculation.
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

- Source ID: source:local-completion:gravitational-fields. [Original offline authoring: Gravitational fields](). Locator: content/planning/local-physical-completion.json · gravitational-fields. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
