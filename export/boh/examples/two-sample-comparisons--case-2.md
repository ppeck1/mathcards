---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:two-sample-comparisons:case-2", "id": "math:example:two-sample-comparisons:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:two-sample-comparisons", "example_id": "math:example:two-sample-comparisons:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "627a35dcfadc6cff413c3f4331de21c9c0105c1b8fafe11bf6a0f2670948e2db"}, "purpose": "What does a difference of sample means compare, and how does its uncertainty combine?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "627a35dcfadc6cff413c3f4331de21c9c0105c1b8fafe11bf6a0f2670948e2db", "status": "draft", "title": "Independent means 10 and 10", "topics": ["mathematics", "statistics", "two sample comparisons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Independent means 10 and 10

Parent card: math:concept:two-sample-comparisons; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:two-sample-comparisons; revision 0.1.0-draft. Setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error. Expression: $\hat\delta=\bar x_A-\bar x_B,\qquad \mathrm{SE}(\hat\delta)=\sqrt{\sigma_A^2/n_A+\sigma_B^2/n_B}$. Conditions required for a defined value (a case may test their violation): Independent groups and independent readings within each group for the displayed reduced standard-error formula. Known population variances are supplied; this is not a fitted Welch test. Outcomes share one measurement unit and comparison direction. Scope: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.

Case unit math:example:two-sample-comparisons:case-2. Setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error. Inputs: {"description": "Observed group means 10, 10; known individual σA=4, σB=4; independent groups with nA=16, nB=16."}. Result: {"conclusion": "Estimated mean difference 0; model standard error 1.41421, in outcome units."}. Limits: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.

## Complete worked case

- id: math:example:two-sample-comparisons:case-2
- title: Independent means 10 and 10
- role: original_guided_example
- question: Independent means 10 and 10
- setting: A fictional archive compares completion-time records from two independently selected groups. The direction A minus B is held fixed from the story through the estimate and standard error.
- assumptions:
  - Use exactly the stated case givens: Observed group means 10, 10; known individual σA=4, σB=4; independent groups with nA=16, nB=16.
- inputs:
  - description: Observed group means 10, 10; known individual σA=4, σB=4; independent groups with nA=16, nB=16.
- steps:
  - Item:
    - index: 1
    - expression: \hat\delta=10-10=0
    - reason: Subtract group B’s mean using a declared orientation.
  - Item:
    - index: 2
    - expression: \mathrm{SE}(\hat\delta)=\sqrt{1+1}=1.41421
    - reason: Add independent mean variances and take the square root.
- result:
  - conclusion: Estimated mean difference 0; model standard error 1.41421, in outcome units.
- interpretation: The contrast is descriptive; any interval or test would additionally require an appropriate sampling-distribution model.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Estimated mean difference 0; model standard error 1.41421, in outcome units.
- limits: No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Independent groups and independent readings within each group for the displayed reduced standard-error formula.
  - Known population variances are supplied; this is not a fitted Welch test.
  - Outcomes share one measurement unit and comparison direction.

## Written exploration recipe

- component id: component:two-sample-comparisons
- renderer id: two-sample-comparisons-visual-model
- renderer version: 1
- model id: two-sample-comparisons-visual-model
- model revision: 1
- expression id: ast:two-sample-comparisons:expression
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
      - case-1: Independent means 12 and 10
      - case-2: Independent means 10 and 10
      - case-3: Independent means 8 and 11
      - case-4: Recover one observed mean
      - case-5: Dependence adds a covariance term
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
  - No p value or causal effect is calculated. Unknown variances, paired samples, selection bias and unequal outcome definitions require additional modeling.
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

- Source ID: source:local-completion:two-sample-comparisons. [Original offline authoring: Two-sample comparisons](). Locator: content/planning/local-physical-preparation-completion.json · two-sample-comparisons. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
