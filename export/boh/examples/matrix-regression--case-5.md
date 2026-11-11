---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:matrix-regression:case-5", "id": "math:example:matrix-regression:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:matrix-regression", "example_id": "math:example:matrix-regression:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1926eb12aedc71f96874549f6a7fa7b009618e3b805c02579bd9da3235b57985"}, "purpose": "How can one pair of coefficients fit several measurements at once?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1926eb12aedc71f96874549f6a7fa7b009618e3b805c02579bd9da3235b57985", "status": "draft", "title": "Duplicate predictors", "topics": ["mathematics", "algebra", "matrix regression"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Duplicate predictors

Parent card: math:concept:matrix-regression; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:matrix-regression; revision 0.1.0-draft. Setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses. Expression: $X^T(y-X\widehat\beta)=0,\qquad \widehat\beta=(X^TX)^{-1}X^Ty$. Conditions required for a defined value (a case may test their violation): The inverse formula requires full column rank. Residual squares weight these observations equally. A fitted association does not establish causation or justify statistical inference. Scope: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.

Case unit math:example:matrix-regression:case-5. Setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses. Inputs: {"description": "Three rows (1,1), loads (1,2,3)."}. Result: {"conclusion": "\\beta_0+\\beta_1=2"}. Limits: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.

## Complete worked case

- id: math:example:matrix-regression:case-5
- title: Duplicate predictors
- role: original_guided_example
- question: Duplicate predictors
- setting: A maker records three loads at centered settings -1, 0, and 1. Fit one baseline and one change per setting, then inspect which observations the fitted line misses.
- assumptions:
  - Use exactly the stated case givens: Three rows (1,1), loads (1,2,3).
- inputs:
  - description: Three rows (1,1), loads (1,2,3).
- steps:
  - Item:
    - index: 1
    - expression: X\beta=(\beta_0+\beta_1)(1,1,1)^T
    - reason: Only the sum of the two identical-column coefficients affects predictions.
  - Item:
    - index: 2
    - expression: \beta_0+\beta_1=2
    - reason: Every coefficient pair with this sum has the same best predictions; the inverse formula is unavailable.
- result:
  - conclusion: \beta_0+\beta_1=2
- interpretation: Every coefficient pair with this sum has the same best predictions; the inverse formula is unavailable.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \beta_0+\beta_1=2
- limits: This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The inverse formula requires full column rank.
  - Residual squares weight these observations equally.
  - A fitted association does not establish causation or justify statistical inference.

## Written exploration recipe

- component id: component:matrix-regression
- renderer id: matrix-regression-visual-model
- renderer version: 1
- model id: matrix-regression-visual-model
- model revision: 1
- expression id: ast:matrix-regression:expression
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
      - case-1: An exact incline
      - case-2: A level response
      - case-3: An imperfect middle
      - case-4: A descending response
      - case-5: Duplicate predictors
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
  - This is a finite least-squares calculation, not a proof of an error distribution, a confidence interval, or a causal model. The singular example deliberately has no unique coefficient vector.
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

- Source ID: source:local-completion:matrix-regression. [Original offline authoring: Matrix regression](). Locator: content/planning/local-math-completion.json · matrix-regression. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
