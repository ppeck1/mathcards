---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:paired-comparisons:case-5", "id": "math:example:paired-comparisons:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:paired-comparisons", "example_id": "math:example:paired-comparisons:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "858501421f68d79e3ca04d82e056bca95e837257848d7a15aa3ee2b56dd887c4"}, "purpose": "Why should a matched comparison begin with within-unit differences?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "858501421f68d79e3ca04d82e056bca95e837257848d7a15aa3ee2b56dd887c4", "status": "draft", "title": "Wrong matching changes uncertainty", "topics": ["mathematics", "statistics", "paired comparisons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Wrong matching changes uncertainty

Parent card: math:concept:paired-comparisons; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:paired-comparisons; revision 0.1.0-draft. Setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized. Expression: $d_i=y_{i,\mathrm{after}}-y_{i,\mathrm{before}},\quad \bar d=\frac1n\sum_i d_i,\quad \widehat{\mathrm{SE}}=s_d/\sqrt n$. Conditions required for a defined value (a case may test their violation): The matching is known and respected before differences are formed. Pairs are independent of one another for the displayed standard-error estimate. Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions. Scope: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.

Case unit math:example:paired-comparisons:case-5. Setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized. Inputs: {"description": "True pairs are before (0,10), after (1,11). Compare the correct differences (1,1) with incorrectly swapped after-values giving (11,−9)."}. Result: {"conclusion": "Mean change is unchanged, but estimated paired standard error changes from 0 to 10."}. Limits: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.

## Complete worked case

- id: math:example:paired-comparisons:case-5
- title: Wrong matching changes uncertainty
- role: original_guided_example
- question: Wrong matching changes uncertainty
- setting: A fictional calibration log records a before and after value for each tagged object. Its tag connects the two readings before the differences are summarized.
- assumptions:
  - Use exactly the stated case givens: True pairs are before (0,10), after (1,11). Compare the correct differences (1,1) with incorrectly swapped after-values giving (11,−9).
- inputs:
  - description: True pairs are before (0,10), after (1,11). Compare the correct differences (1,1) with incorrectly swapped after-values giving (11,−9).
- steps:
  - Item:
    - index: 1
    - expression: \bar d_{\mathrm{correct}}=\bar d_{\mathrm{wrong}}=1
    - reason: Both pairings preserve the overall difference of group means.
  - Item:
    - index: 2
    - expression: s^2_{d,\mathrm{correct}}=0,\quad s^2_{d,\mathrm{wrong}}=[10^2+(-10)^2]/1=200
    - reason: The incorrect pairing changes within-pair covariance and hence difference variability.
- result:
  - conclusion: Mean change is unchanged, but estimated paired standard error changes from 0 to 10.
- interpretation: Matching is part of the design. A preserved mean does not make arbitrary pairing legitimate.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Mean change is unchanged, but estimated paired standard error changes from 0 to 10.
- limits: Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The matching is known and respected before differences are formed.
  - Pairs are independent of one another for the displayed standard-error estimate.
  - Sample variance uses n−1; an exact small-sample t procedure would require additional difference-distribution assumptions.

## Written exploration recipe

- component id: component:paired-comparisons
- renderer id: paired-comparisons-visual-model
- renderer version: 1
- model id: paired-comparisons-visual-model
- model revision: 1
- expression id: ast:paired-comparisons:expression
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
      - case-1: Within-unit changes 2,3,1
      - case-2: Within-unit changes 1,1,3,3
      - case-3: Within-unit changes 2,2,2
      - case-4: Recover one paired difference
      - case-5: Wrong matching changes uncertainty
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
  - Pairing does not remove time trends, order effects, confounding or measurement error. No causal treatment effect or p value is established by these summaries.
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

- Source ID: source:local-completion:paired-comparisons. [Original offline authoring: Paired comparisons](). Locator: content/planning/local-physical-preparation-completion.json · paired-comparisons. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
