---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:categorical-data:case-3", "id": "math:example:categorical-data:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:categorical-data", "example_id": "math:example:categorical-data:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2aaacc42828a6dbbc5a4ddef05853e89ede87ad82ac7db3b7e284e9c8d120367"}, "purpose": "How should named categories be summarized without pretending their codes are quantities?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2aaacc42828a6dbbc5a4ddef05853e89ede87ad82ac7db3b7e284e9c8d120367", "status": "draft", "title": "An ordered category threshold", "topics": ["mathematics", "statistics", "categorical data"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An ordered category threshold

Parent card: math:concept:categorical-data; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:categorical-data; revision 0.1.0-draft. Setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view. Expression: $\hat p_c=n_c/n,\qquad \sum_cn_c=n$. Conditions required for a defined value (a case may test their violation): Each counted unit receives one mutually exclusive category in the displayed classification. The total count is positive for a relative frequency. Observed proportions are descriptions; population inference needs a sampling design. Scope: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.

Case unit math:example:categorical-data:case-3. Setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view. Inputs: {"description": "Observed counts are low 1, medium 2, high 1."}. Result: {"conclusion": "Three quarters lie at or above medium."}. Limits: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.

## Complete worked case

- id: math:example:categorical-data:case-3
- title: An ordered category threshold
- role: original_guided_example
- question: An ordered category threshold
- setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view.
- assumptions:
  - Use exactly the stated case givens: Observed counts are low 1, medium 2, high 1.
- inputs:
  - description: Observed counts are low 1, medium 2, high 1.
- steps:
  - Item:
    - index: 1
    - expression: n=1+2+1=4
    - reason: Count all ordered-category observations.
  - Item:
    - index: 2
    - expression: \hat p_{\mathrm{medium\ or\ high}}=(2+1)/4=0.75
    - reason: Combine categories using their stated ordering.
- result:
  - conclusion: Three quarters lie at or above medium.
- interpretation: This uses an order threshold without assuming the distance low-to-medium equals medium-to-high.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Three quarters lie at or above medium.
- limits: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Each counted unit receives one mutually exclusive category in the displayed classification.
  - The total count is positive for a relative frequency.
  - Observed proportions are descriptions; population inference needs a sampling design.

## Written exploration recipe

- component id: component:categorical-data
- renderer id: categorical-data-visual-model
- renderer version: 1
- model id: categorical-data-visual-model
- model revision: 1
- expression id: ast:categorical-data:expression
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
      - case-1: Two nominal counts
      - case-2: Condition on a shelf
      - case-3: An ordered category threshold
      - case-4: Recover a count
      - case-5: Recoding does not create a quantity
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
  - A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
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

- Source ID: source:local-completion:categorical-data. [Original offline authoring: Categorical data](). Locator: content/planning/local-physical-preparation-completion.json · categorical-data. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
