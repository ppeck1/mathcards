---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:covariance-analysis:case-5", "id": "math:example:covariance-analysis:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:covariance-analysis", "example_id": "math:example:covariance-analysis:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f5be356e0c5356fdd39b8f5ec084dbcc909d4730cbf72cdf00f8d11d1170cd53"}, "purpose": "How can groups be compared at the same measured baseline?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f5be356e0c5356fdd39b8f5ec084dbcc909d4730cbf72cdf00f8d11d1170cd53", "status": "draft", "title": "Different slopes reveal the assumption", "topics": ["mathematics", "experimental-design", "covariance analysis"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Different slopes reveal the assumption

Parent card: math:concept:covariance-analysis; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:covariance-analysis; revision 0.1.0-draft. Setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting. Expression: $y_{\mathrm{adj}}=y-b\cdot(x-x_0)$. Conditions required for a defined value (a case may test their violation): Illustrative slope is assigned, not estimated from these five examples. A common linear covariate effect is assumed over the comparison range. Group causal effects require an appropriate assignment design and suitable pre-treatment covariates. Scope: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.

Case unit math:example:covariance-analysis:case-5. Setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting. Inputs: {"description": "Two fictional groups each have y=25 at x=12 and reference x₀=10, but assigned slopes are bA=1 and bB=3."}. Result: {"conclusion": "Adjusted outcomes 23 and 19 despite identical unadjusted outcomes."}. Limits: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.

## Complete worked case

- id: math:example:covariance-analysis:case-5
- title: Different slopes reveal the assumption
- role: original_guided_example
- question: Different slopes reveal the assumption
- setting: A fictional workshop compares two packing methods while recording each crate’s initial mass. A declared toy slope illustrates adjustment before any inferential fitting.
- assumptions:
  - Use exactly the stated case givens: Two fictional groups each have y=25 at x=12 and reference x₀=10, but assigned slopes are bA=1 and bB=3.
- inputs:
  - description: Two fictional groups each have y=25 at x=12 and reference x₀=10, but assigned slopes are bA=1 and bB=3.
- steps:
  - Item:
    - index: 1
    - expression: y_{A,\mathrm{adj}}=25-1(12-10)=23
    - reason: Apply group A’s own slope.
  - Item:
    - index: 2
    - expression: y_{B,\mathrm{adj}}=25-3(12-10)=19
    - reason: Apply group B’s different slope.
- result:
  - conclusion: Adjusted outcomes 23 and 19 despite identical unadjusted outcomes.
- interpretation: A single common-slope adjustment would conceal this model difference. A group-by-covariate interaction requires a different comparison model.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Adjusted outcomes 23 and 19 despite identical unadjusted outcomes.
- limits: Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Illustrative slope is assigned, not estimated from these five examples.
  - A common linear covariate effect is assumed over the comparison range.
  - Group causal effects require an appropriate assignment design and suitable pre-treatment covariates.

## Written exploration recipe

- component id: component:covariance-analysis
- renderer id: covariance-analysis-visual-model
- renderer version: 1
- model id: covariance-analysis-visual-model
- model revision: 1
- expression id: ast:covariance-analysis:expression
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
      - case-1: Baseline 8, observed outcome 17
      - case-2: Baseline 9, observed outcome 22
      - case-3: Baseline 10, observed outcome 25
      - case-4: Recover the observed outcome
      - case-5: Different slopes reveal the assumption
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
  - Adjustment is not randomization. Extrapolation, slope differences between groups, measurement error, and inappropriate covariates can undermine an ANCOVA interpretation.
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

- Source ID: source:local-completion:covariance-analysis. [Original offline authoring: Covariance analysis](). Locator: content/planning/local-physical-completion.json · covariance-analysis. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
