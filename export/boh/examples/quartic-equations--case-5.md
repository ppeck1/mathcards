---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:quartic-equations:case-5", "id": "math:example:quartic-equations:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:quartic-equations", "example_id": "math:example:quartic-equations:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b9d3ea46c93d43c0c6b1d9177e9ba335c27cbbb887ac52a94d0021886ac6da31"}, "purpose": "When can a fourth-degree equation become a quadratic in a new variable?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b9d3ea46c93d43c0c6b1d9177e9ba335c27cbbb887ac52a94d0021886ac6da31", "status": "draft", "title": "A zero square", "topics": ["mathematics", "algebra", "quartic equations"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A zero square

Parent card: math:concept:quartic-equations; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:quartic-equations; revision 0.1.0-draft. Setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists. Expression: $x^4-5x^2+4=0\iff u^2-5u+4=0,\quad u=x^2\ge0$. Conditions required for a defined value (a case may test their violation): This substitution applies to the displayed even-power quartics, not every quartic. Real solutions require u to be nonnegative. Multiplicity must be checked in the original polynomial. Scope: This is a method for a special quartic family, not a derivation of the general quartic solution.

Case unit math:example:quartic-equations:case-5. Setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists. Inputs: {"description": "Solve x to the fourth - 4x squared = 0."}. Result: {"conclusion": "x=0\\text{ twice},\\quad x=\\pm2\\text{ once each}"}. Limits: This is a method for a special quartic family, not a derivation of the general quartic solution.

## Complete worked case

- id: math:example:quartic-equations:case-5
- title: A zero square
- role: original_guided_example
- question: A zero square
- setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists.
- assumptions:
  - Use exactly the stated case givens: Solve x to the fourth - 4x squared = 0.
- inputs:
  - description: Solve x to the fourth - 4x squared = 0.
- steps:
  - Item:
    - index: 1
    - expression: x^4-4x^2=x^2(x-2)(x+2)
    - reason: Inspect the original factors after substitution.
  - Item:
    - index: 2
    - expression: x=0\text{ twice},\quad x=\pm2\text{ once each}
    - reason: The zero u value lifts to one real value with multiplicity two.
- result:
  - conclusion: x=0\text{ twice},\quad x=\pm2\text{ once each}
- interpretation: The zero u value lifts to one real value with multiplicity two.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: x=0\text{ twice},\quad x=\pm2\text{ once each}
- limits: This is a method for a special quartic family, not a derivation of the general quartic solution.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - This substitution applies to the displayed even-power quartics, not every quartic.
  - Real solutions require u to be nonnegative.
  - Multiplicity must be checked in the original polynomial.

## Written exploration recipe

- component id: component:quartic-equations
- renderer id: quartic-equations-visual-model
- renderer version: 1
- model id: quartic-equations-visual-model
- model revision: 1
- expression id: ast:quartic-equations:expression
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
      - case-1: Four real values
      - case-2: Discard a negative square
      - case-3: No real zero
      - case-4: Repeated roots
      - case-5: A zero square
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
  - This is a method for a special quartic family, not a derivation of the general quartic solution.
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

- Source ID: source:local-completion:quartic-equations. [Original offline authoring: Quartic equations](). Locator: content/planning/local-math-completion.json · quartic-equations. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
