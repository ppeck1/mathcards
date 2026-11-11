---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:infinity-notation:case-5", "id": "math:example:infinity-notation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:infinity-notation", "example_id": "math:example:infinity-notation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0614ec4b65234dcea8ce6da5b9b8ad9547a690f881e43d52983d8263e3a7baae"}, "purpose": "What does infinity communicate when it is not an ordinary real number?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0614ec4b65234dcea8ce6da5b9b8ad9547a690f881e43d52983d8263e3a7baae", "status": "draft", "title": "Two growing terms do not cancel", "topics": ["mathematics", "mathematical-language", "infinity notation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Two growing terms do not cancel

Parent card: math:concept:infinity-notation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:infinity-notation; revision 0.1.0-draft. Setting: A counter keeps receiving one new bead at a time. Compare the count with a fraction of one bead per count and with differences of two growing counts. Expression: $n\to\infty,\qquad1/n\to0$. Conditions required for a defined value (a case may test their violation): All sequence terms here are finite real numbers. The real line has no largest real number. Expressions such as infinity minus infinity do not determine a real limit. Scope: Extended-real arithmetic and infinite cardinalities need separately defined rules; this lesson uses finite real terms and their limits.

Case unit math:example:infinity-notation:case-5. Setting: A counter keeps receiving one new bead at a time. Compare the count with a fraction of one bead per count and with differences of two growing counts. Inputs: {"description": "Subtract n from 2n."}. Result: {"conclusion": "2n-n\\to\\infty"}. Limits: Extended-real arithmetic and infinite cardinalities need separately defined rules; this lesson uses finite real terms and their limits.

## Complete worked case

- id: math:example:infinity-notation:case-5
- title: Two growing terms do not cancel
- role: original_guided_example
- question: Two growing terms do not cancel
- setting: A counter keeps receiving one new bead at a time. Compare the count with a fraction of one bead per count and with differences of two growing counts.
- assumptions:
  - Use exactly the stated case givens: Subtract n from 2n.
- inputs:
  - description: Subtract n from 2n.
- steps:
  - Item:
    - index: 1
    - expression: 2n-n=n
    - reason: Keep the growth formulas rather than replacing terms by a symbol.
  - Item:
    - index: 2
    - expression: 2n-n\to\infty
    - reason: The same informal infinity-minus-infinity description now has a different result.
- result:
  - conclusion: 2n-n\to\infty
- interpretation: The same informal infinity-minus-infinity description now has a different result.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 2n-n\to\infty
- limits: Extended-real arithmetic and infinite cardinalities need separately defined rules; this lesson uses finite real terms and their limits.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All sequence terms here are finite real numbers.
  - The real line has no largest real number.
  - Expressions such as infinity minus infinity do not determine a real limit.

## Written exploration recipe

- component id: component:infinity-notation
- renderer id: infinity-notation-visual-model
- renderer version: 1
- model id: infinity-notation-visual-model
- model revision: 1
- expression id: ast:infinity-notation:expression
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
      - case-1: An unbounded count
      - case-2: A shrinking share
      - case-3: No largest real
      - case-4: Two growing terms cancel
      - case-5: Two growing terms do not cancel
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
  - Extended-real arithmetic and infinite cardinalities need separately defined rules; this lesson uses finite real terms and their limits.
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

- Source ID: source:local-completion:infinity-notation. [Original offline authoring: Infinity notation](). Locator: content/planning/local-math-completion.json · infinity-notation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
