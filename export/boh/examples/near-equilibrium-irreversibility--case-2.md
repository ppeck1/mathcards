---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:near-equilibrium-irreversibility:case-2", "id": "math:example:near-equilibrium-irreversibility:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:near-equilibrium-irreversibility", "example_id": "math:example:near-equilibrium-irreversibility:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "347fc1d893de11656e79c62738edfc1f615c4f00d04430341372e3b6e9b278bd"}, "purpose": "Why can reversing a weak driving force still produce entropy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "347fc1d893de11656e79c62738edfc1f615c4f00d04430341372e3b6e9b278bd", "status": "draft", "title": "Normalized thermodynamic drive -0.1", "topics": ["mathematics", "thermodynamics", "near equilibrium irreversibility"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Normalized thermodynamic drive -0.1

Parent card: math:concept:near-equilibrium-irreversibility; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:near-equilibrium-irreversibility; revision 0.1.0-draft. Setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive. Expression: $J=LX,\qquad \sigma=JX=LX^2\geq0\quad(L\geq0)$. Conditions required for a defined value (a case may test their violation): One scalar near-equilibrium transport channel with conjugate variables. Normalization absorbs the compatible physical units into the declared scales. L is nonnegative and treated as constant over the small displayed drive range. Scope: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.

Case unit math:example:near-equilibrium-irreversibility:case-2. Setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive. Inputs: {"description": "One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=-0.1, flux J=LX; entropy-production scale is normalized consistently."}. Result: {"conclusion": "Normalized flux -0.2; normalized entropy production 0.02."}. Limits: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.

## Complete worked case

- id: math:example:near-equilibrium-irreversibility:case-2
- title: Normalized thermodynamic drive -0.1
- role: original_guided_example
- question: Normalized thermodynamic drive -0.1
- setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive.
- assumptions:
  - Use exactly the stated case givens: One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=-0.1, flux J=LX; entropy-production scale is normalized consistently.
- inputs:
  - description: One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=-0.1, flux J=LX; entropy-production scale is normalized consistently.
- steps:
  - Item:
    - index: 1
    - expression: J=2(-0.1)=-0.2
    - reason: Apply the positive linear response coefficient.
  - Item:
    - index: 2
    - expression: \sigma=JX=(-0.2)(-0.1)=0.02
    - reason: Multiply the conjugate flux and force in the same normalized convention.
- result:
  - conclusion: Normalized flux -0.2; normalized entropy production 0.02.
- interpretation: Changing the drive sign reverses the flux but keeps the quadratic production nonnegative. These normalized values must not be read as unscaled joules per kelvin per second.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Normalized flux -0.2; normalized entropy production 0.02.
- limits: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - One scalar near-equilibrium transport channel with conjugate variables.
  - Normalization absorbs the compatible physical units into the declared scales.
  - L is nonnegative and treated as constant over the small displayed drive range.

## Written exploration recipe

- component id: component:near-equilibrium-irreversibility
- renderer id: near-equilibrium-irreversibility-visual-model
- renderer version: 1
- model id: near-equilibrium-irreversibility-visual-model
- model revision: 1
- expression id: ast:near-equilibrium-irreversibility:expression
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
      - case-1: Normalized thermodynamic drive -0.2
      - case-2: Normalized thermodynamic drive -0.1
      - case-3: Normalized thermodynamic drive 0
      - case-4: Infer the response coefficient
      - case-5: A negative response fails this dissipative model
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
  - This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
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

- Source ID: source:local-completion:near-equilibrium-irreversibility. [Original offline authoring: Near-equilibrium irreversibility](). Locator: content/planning/local-physical-completion.json · near-equilibrium-irreversibility. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
