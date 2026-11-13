---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:absolute-value:case-5", "id": "math:example:absolute-value:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:absolute-value", "example_id": "math:example:absolute-value:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "de80415be88f9942d593b730707ddc6ad1b4a3dd4668bcdfcae4e585f321c59c"}, "purpose": "How can a number describe distance without keeping direction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "de80415be88f9942d593b730707ddc6ad1b4a3dd4668bcdfcae4e585f321c59c", "status": "draft", "title": "A permitted parking zone", "topics": ["mathematics", "mathematical-language", "absolute value"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A permitted parking zone

Parent card: math:concept:absolute-value; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:absolute-value; revision 0.1.0-draft. Setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative. Expression: $|x|=\begin{cases}x&x\ge0\\-x&x<0\end{cases},\qquad d(a,b)=|a-b|$. Conditions required for a defined value (a case may test their violation): All inputs are real numbers. Distances use the same units as the positions. An absolute-value bound includes its endpoints exactly when the comparison is non-strict. Scope: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.

Case unit math:example:absolute-value:case-5. Setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative. Inputs: {"description": "Require the cart to stay within two metres of position 3."}. Result: {"conclusion": "1\\le x\\le5"}. Limits: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.

## Complete worked case

- id: math:example:absolute-value:case-5
- title: A permitted parking zone
- role: original_guided_example
- question: A permitted parking zone
- setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative.
- assumptions:
  - Use exactly the stated case givens: Require the cart to stay within two metres of position 3.
- inputs:
  - description: Require the cart to stay within two metres of position 3.
- steps:
  - Item:
    - index: 1
    - expression: |x-3|\le2\iff-2\le x-3\le2
    - reason: Translate both bounds by three.
  - Item:
    - index: 2
    - expression: 1\le x\le5
    - reason: Both boundary positions are allowed.
- result:
  - conclusion: 1\le x\le5
- interpretation: Both boundary positions are allowed.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 1\le x\le5
- limits: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All inputs are real numbers.
  - Distances use the same units as the positions.
  - An absolute-value bound includes its endpoints exactly when the comparison is non-strict.

## Written exploration recipe

- component id: component:absolute-value
- renderer id: absolute-value-visual-model
- renderer version: 1
- model id: absolute-value-visual-model
- model revision: 1
- expression id: ast:absolute-value:expression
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
      - case-1: Left of the marker
      - case-2: Right of the marker
      - case-3: At the marker
      - case-4: Two signed positions
      - case-5: A permitted parking zone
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
  - The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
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

- Source ID: source:local-completion:absolute-value. [Original offline authoring: Absolute value](). Locator: content/planning/local-math-preparation-completion.json · absolute-value. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
