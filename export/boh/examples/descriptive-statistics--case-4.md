---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:descriptive-statistics:case-4", "id": "math:example:descriptive-statistics:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:descriptive-statistics", "example_id": "math:example:descriptive-statistics:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "185351e1a886f14990c2b5cf11a038e271ba9ac2020761e917aa1e2436a27ac2"}, "purpose": "What does a compact summary preserve, and what can it hide?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "185351e1a886f14990c2b5cf11a038e271ba9ac2020761e917aa1e2436a27ac2", "status": "draft", "title": "Shift every reading", "topics": ["mathematics", "statistics", "descriptive statistics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Shift every reading

Parent card: math:concept:descriptive-statistics; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:descriptive-statistics; revision 0.1.0-draft. Setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans. Expression: $\bar x=\frac1n\sum_{i=1}^n x_i,\qquad R=\max_i x_i-\min_i x_i$. Conditions required for a defined value (a case may test their violation): Measurements use a common quantitative scale. The mean and range require a nonempty list. The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention. Scope: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.

Case unit math:example:descriptive-statistics:case-4. Setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans. Inputs: {"description": "Original list 2,4,6 minutes becomes 7,9,11 after adding five minutes to every value."}. Result: {"conclusion": "Mean increases by five minutes; range stays four minutes."}. Limits: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.

## Complete worked case

- id: math:example:descriptive-statistics:case-4
- title: Shift every reading
- role: original_guided_example
- question: Shift every reading
- setting: A fictional archive compares three short duration lists with the same total but different arrangements. The same mean sits beside visibly different middle values and endpoint spans.
- assumptions:
  - Use exactly the stated case givens: Original list 2,4,6 minutes becomes 7,9,11 after adding five minutes to every value.
- inputs:
  - description: Original list 2,4,6 minutes becomes 7,9,11 after adding five minutes to every value.
- steps:
  - Item:
    - index: 1
    - expression: \bar x^\prime=(7+9+11)/3=9=4+5
    - reason: The mean shifts by the same additive amount.
  - Item:
    - index: 2
    - expression: R^\prime=11-7=4=6-2
    - reason: The range cancels a common shift.
- result:
  - conclusion: Mean increases by five minutes; range stays four minutes.
- interpretation: Location and spread respond differently to the same transformation.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Mean increases by five minutes; range stays four minutes.
- limits: These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Measurements use a common quantitative scale.
  - The mean and range require a nonempty list.
  - The displayed median rule uses odd sample sizes; even lists need a stated middle-value convention.

## Written exploration recipe

- component id: component:descriptive-statistics
- renderer id: descriptive-statistics-visual-model
- renderer version: 1
- model id: descriptive-statistics-visual-model
- model revision: 1
- expression id: ast:descriptive-statistics:expression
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
      - case-1: Recorded values 2,4,6
      - case-2: Recorded values 2,2,8
      - case-3: Recorded values 0,0,12
      - case-4: Shift every reading
      - case-5: An empty list has no mean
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
  - These statistics do not identify the sampling process, remove outlier sensitivity or establish an unobserved population distribution.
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

- Source ID: source:local-completion:descriptive-statistics. [Original offline authoring: Descriptive statistics](). Locator: content/planning/local-physical-preparation-completion.json · descriptive-statistics. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
