---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:multiple-regression:case-3", "id": "math:example:multiple-regression:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multiple-regression", "example_id": "math:example:multiple-regression:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f5586fdab3e7c12d642ab7f83ef91619259e305ddaf88cb570700e38164711b7"}, "purpose": "How do two measured inputs contribute to one prediction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f5586fdab3e7c12d642ab7f83ef91619259e305ddaf88cb570700e38164711b7", "status": "draft", "title": "Inputs (0, 1)", "topics": ["mathematics", "experimental-design", "multiple regression"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Inputs (0, 1)

Parent card: math:concept:multiple-regression; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:multiple-regression; revision 0.1.0-draft. Setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time. Expression: $\hat y=b_0+b_1x_1+b_2x_2$. Conditions required for a defined value (a case may test their violation): Coefficients are assigned only to illustrate the additive model. The input range and outcome units are declared. An estimated model needs a full-rank design and independent error assumptions appropriate to its inference. Scope: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.

Case unit math:example:multiple-regression:case-3. Setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time. Inputs: {"description": "Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=0, x₂=1."}. Result: {"conclusion": "Predicted duration 8 minutes."}. Limits: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.

## Complete worked case

- id: math:example:multiple-regression:case-3
- title: Inputs (0, 1)
- role: original_guided_example
- question: Inputs (0, 1)
- setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time.
- assumptions:
  - Use exactly the stated case givens: Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=0, x₂=1.
- inputs:
  - description: Assigned model: predicted fictional assembly minutes = 5 + 2×panel count + 3×joint count; x₁=0, x₂=1.
- steps:
  - Item:
    - index: 1
    - expression: 2x_1+3x_2=2(0)+3(1)=3
    - reason: Compute each input contribution while retaining its own coefficient.
  - Item:
    - index: 2
    - expression: \hat y=5+3=8
    - reason: Add the intercept once.
- result:
  - conclusion: Predicted duration 8 minutes.
- interpretation: One extra panel changes this model prediction by 2 minutes when joint count stays fixed. Coefficients here are assigned illustrations, not estimated causal effects.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Predicted duration 8 minutes.
- limits: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Coefficients are assigned only to illustrate the additive model.
  - The input range and outcome units are declared.
  - An estimated model needs a full-rank design and independent error assumptions appropriate to its inference.

## Written exploration recipe

- component id: component:multiple-regression
- renderer id: multiple-regression-visual-model
- renderer version: 1
- model id: multiple-regression-visual-model
- model revision: 1
- expression id: ast:multiple-regression:expression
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
      - case-1: Inputs (0, 0)
      - case-2: Inputs (1, 0)
      - case-3: Inputs (0, 1)
      - case-4: Infer an input from a target prediction
      - case-5: A coefficient cannot be separated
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
  - This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.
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

- Source ID: source:local-completion:multiple-regression. [Original offline authoring: Multiple regression](). Locator: content/planning/local-physical-completion.json · multiple-regression. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
