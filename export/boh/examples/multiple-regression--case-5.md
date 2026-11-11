---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:multiple-regression:case-5", "id": "math:example:multiple-regression:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multiple-regression", "example_id": "math:example:multiple-regression:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f5586fdab3e7c12d642ab7f83ef91619259e305ddaf88cb570700e38164711b7"}, "purpose": "How do two measured inputs contribute to one prediction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f5586fdab3e7c12d642ab7f83ef91619259e305ddaf88cb570700e38164711b7", "status": "draft", "title": "A coefficient cannot be separated", "topics": ["mathematics", "experimental-design", "multiple regression"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A coefficient cannot be separated

Parent card: math:concept:multiple-regression; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:multiple-regression; revision 0.1.0-draft. Setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time. Expression: $\hat y=b_0+b_1x_1+b_2x_2$. Conditions required for a defined value (a case may test their violation): Coefficients are assigned only to illustrate the additive model. The input range and outcome units are declared. An estimated model needs a full-rank design and independent error assumptions appropriate to its inference. Scope: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.

Case unit math:example:multiple-regression:case-5. Setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time. Inputs: {"description": "A proposed fitted model includes an intercept plus x₂=2x₁ for every observed row."}. Result: {"conclusion": "Separate b₁ and b₂ are not identifiable from these rows."}. Limits: This arithmetic introduction does not fit coefficients, measure prediction error, diagnose collinearity, or establish causal effects.

## Complete worked case

- id: math:example:multiple-regression:case-5
- title: A coefficient cannot be separated
- role: original_guided_example
- question: A coefficient cannot be separated
- setting: A fictional assembly ledger uses a toy prediction based on panel and joint counts. The example follows each count to its own contribution and then to the predicted time.
- assumptions:
  - Use exactly the stated case givens: A proposed fitted model includes an intercept plus x₂=2x₁ for every observed row.
- inputs:
  - description: A proposed fitted model includes an intercept plus x₂=2x₁ for every observed row.
- steps:
  - Item:
    - index: 1
    - expression: b_1x_1+b_2x_2=(b_1+2b_2)x_1
    - reason: Substitute the exact dependence between predictors.
  - Item:
    - index: 2
    - expression: (b_1,b_2)=(2,3)\ \text{or}\ (4,2)\ \Rightarrow\ b_1+2b_2=8
    - reason: Exhibit two different coefficient pairs with identical predictions on this design.
- result:
  - conclusion: Separate b₁ and b₂ are not identifiable from these rows.
- interpretation: The full-rank assumption matters even if predictions along the observed line are uniquely specified.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Separate b₁ and b₂ are not identifiable from these rows.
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
