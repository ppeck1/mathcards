---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:point-estimation:case-4", "id": "math:example:point-estimation:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:point-estimation", "example_id": "math:example:point-estimation:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3997b59980ca299d295231e958fde105d663bcc761697ee99de60de38ef88be4"}, "purpose": "How does a data rule become one estimate of a population target?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3997b59980ca299d295231e958fde105d663bcc761697ee99de60de38ef88be4", "status": "draft", "title": "Recover a missing recorded value", "topics": ["mathematics", "statistics", "point estimation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Recover a missing recorded value

Parent card: math:concept:point-estimation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:point-estimation; revision 0.1.0-draft. Setting: A fictional archive estimates a population mean from a short selected list. It then contrasts a representative sampling model with a deterministic rule that always chooses the smallest listed units. Expression: $\hat\mu=\bar X=\frac1n\sum_{i=1}^nX_i,\qquad E[\hat\mu]=\mu\ \text{under the stated iid model}$. Conditions required for a defined value (a case may test their violation): The target population and parameter are specified before interpreting the estimate. The displayed unbiasedness statement uses iid observations with finite mean equal to μ. Realized estimates need not equal μ. Scope: No point estimate alone measures its precision or proves representative selection. An unbiased estimator may still be variable or unsuitable for another target.

Case unit math:example:point-estimation:case-4. Setting: A fictional archive estimates a population mean from a short selected list. It then contrasts a representative sampling model with a deterministic rule that always chooses the smallest listed units. Inputs: {"description": "Five observed values have mean estimate 6; four recorded values are 4,5,6,7 and the fifth is unknown."}. Result: {"conclusion": "The fifth recorded value must be 8."}. Limits: No point estimate alone measures its precision or proves representative selection. An unbiased estimator may still be variable or unsuitable for another target.

## Complete worked case

- id: math:example:point-estimation:case-4
- title: Recover a missing recorded value
- role: original_guided_example
- question: Recover a missing recorded value
- setting: A fictional archive estimates a population mean from a short selected list. It then contrasts a representative sampling model with a deterministic rule that always chooses the smallest listed units.
- assumptions:
  - Use exactly the stated case givens: Five observed values have mean estimate 6; four recorded values are 4,5,6,7 and the fifth is unknown.
- inputs:
  - description: Five observed values have mean estimate 6; four recorded values are 4,5,6,7 and the fifth is unknown.
- steps:
  - Item:
    - index: 1
    - expression: T=5(6)=30,\quad T_{\mathrm{known}}=4+5+6+7=22
    - reason: Recover the full total required by the observed mean.
  - Item:
    - index: 2
    - expression: x_{\mathrm{missing}}=30-22=8
    - reason: Subtract the known contribution.
- result:
  - conclusion: The fifth recorded value must be 8.
- interpretation: This reverse arithmetic uses a known complete-sample mean; it is not an imputation justified for an actually unknown population observation.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The fifth recorded value must be 8.
- limits: No point estimate alone measures its precision or proves representative selection. An unbiased estimator may still be variable or unsuitable for another target.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The target population and parameter are specified before interpreting the estimate.
  - The displayed unbiasedness statement uses iid observations with finite mean equal to μ.
  - Realized estimates need not equal μ.

## Written exploration recipe

- component id: component:point-estimation
- renderer id: point-estimation-visual-model
- renderer version: 1
- model id: point-estimation-visual-model
- model revision: 1
- expression id: ast:point-estimation:expression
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
      - case-1: Estimate from 3,5
      - case-2: Estimate from 2,4,6
      - case-3: Estimate from 6,6,6
      - case-4: Recover a missing recorded value
      - case-5: A fixed selection rule is biased for the target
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
  - No point estimate alone measures its precision or proves representative selection. An unbiased estimator may still be variable or unsuitable for another target.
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

- Source ID: source:local-completion:point-estimation. [Original offline authoring: Point estimation](). Locator: content/planning/local-physical-preparation-completion.json · point-estimation. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
