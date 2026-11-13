---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:electric-and-magnetic-fields:case-4", "id": "math:example:electric-and-magnetic-fields:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electric-and-magnetic-fields", "example_id": "math:example:electric-and-magnetic-fields:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "519df6bbb4b7698fd42195925b52f66db1e9edf260ff9cf6022affcfa05bdb0a"}, "purpose": "Where do charge sign and motion enter an electromagnetic force?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "519df6bbb4b7698fd42195925b52f66db1e9edf260ff9cf6022affcfa05bdb0a", "status": "draft", "title": "Choose a speed for force cancellation", "topics": ["mathematics", "physics", "electric and magnetic fields"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Choose a speed for force cancellation

Parent card: math:concept:electric-and-magnetic-fields; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:electric-and-magnetic-fields; revision 0.1.0-draft. Setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable. Expression: $\mathbf F=q\cdot(\mathbf E+\mathbf v\times\mathbf B)$. Conditions required for a defined value (a case may test their violation): Pointlike test charge in assigned classical fields using a right-handed coordinate system. The test particle does not appreciably alter the supplied fields. Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled. Scope: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.

Case unit math:example:electric-and-magnetic-fields:case-4. Setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable. Inputs: {"description": "Positive test charge; E=(100,0,0) V/m and B=(0,0,0.5) T; constrain velocity to v=(0,vy,0)."}. Result: {"conclusion": "Instantaneous net force is zero for this assigned velocity."}. Limits: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.

## Complete worked case

- id: math:example:electric-and-magnetic-fields:case-4
- title: Choose a speed for force cancellation
- role: original_guided_example
- question: Choose a speed for force cancellation
- setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable.
- assumptions:
  - Use exactly the stated case givens: Positive test charge; E=(100,0,0) V/m and B=(0,0,0.5) T; constrain velocity to v=(0,vy,0).
- inputs:
  - description: Positive test charge; E=(100,0,0) V/m and B=(0,0,0.5) T; constrain velocity to v=(0,vy,0).
- steps:
  - Item:
    - index: 1
    - expression: E_x+v_yB_z=0\ \Rightarrow\ v_y=-E_x/B_z
    - reason: Set the x component of the Lorentz force to zero.
  - Item:
    - index: 2
    - expression: v_y=-100/0.5=-200\ \mathrm{m/s}
    - reason: The required velocity points in the negative y direction.
- result:
  - conclusion: Instantaneous net force is zero for this assigned velocity.
- interpretation: Cancellation is a vector relation for these supplied fields; it does not claim stability against other positions or velocity changes.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Instantaneous net force is zero for this assigned velocity.
- limits: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Pointlike test charge in assigned classical fields using a right-handed coordinate system.
  - The test particle does not appreciably alter the supplied fields.
  - Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.

## Written exploration recipe

- component id: component:electric-and-magnetic-fields
- renderer id: electric-and-magnetic-fields-visual-model
- renderer version: 1
- model id: electric-and-magnetic-fields-visual-model
- model revision: 1
- expression id: ast:electric-and-magnetic-fields:expression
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
      - case-1: Aligned cross product
      - case-2: Negative charge
      - case-3: Reversed velocity
      - case-4: Choose a speed for force cancellation
      - case-5: Check magnetic work directly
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
  - These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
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

- Source ID: source:local-completion:electric-and-magnetic-fields. [Original offline authoring: Electric and magnetic fields](). Locator: content/planning/local-physical-completion.json · electric-and-magnetic-fields. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
