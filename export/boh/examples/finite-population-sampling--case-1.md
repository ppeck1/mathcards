---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:finite-population-sampling:case-1", "id": "math:example:finite-population-sampling:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:finite-population-sampling", "example_id": "math:example:finite-population-sampling:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1c88e132a024c42f2aff5ac23b8399f3f8926857e95fd105efdcab3142d5365b"}, "purpose": "How does sampling without replacement change uncertainty?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1c88e132a024c42f2aff5ac23b8399f3f8926857e95fd105efdcab3142d5365b", "status": "draft", "title": "Draw 2 without replacement", "topics": ["mathematics", "statistics", "finite population sampling"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Draw 2 without replacement

Parent card: math:concept:finite-population-sampling; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:finite-population-sampling; revision 0.1.0-draft. Setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected. Expression: $E[X]=nK/N,\qquad \operatorname{Var}(X)=n\frac KN\left(1-\frac KN\right)\frac{N-n}{N-1}$. Conditions required for a defined value (a case may test their violation): A uniform random subset of n distinct population units, with 0≤n≤N and N>1. The marked property is fixed for each population unit. Replacement sampling uses a different joint model. Scope: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.

Case unit math:example:finite-population-sampling:case-1. Setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected. Inputs: {"description": "Ten distinguishable population units contain four marked ones; a simple random subset of n=2 is drawn without replacement; X counts marked units."}. Result: {"conclusion": "Expected marked count 0.8; count variance 0.426667."}. Limits: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.

## Complete worked case

- id: math:example:finite-population-sampling:case-1
- title: Draw 2 without replacement
- role: original_guided_example
- question: Draw 2 without replacement
- setting: A fictional tray contains ten distinguishable parcels, four marked. Different subset sizes reveal how the remaining finite population constrains the number of marked parcels selected.
- assumptions:
  - Use exactly the stated case givens: Ten distinguishable population units contain four marked ones; a simple random subset of n=2 is drawn without replacement; X counts marked units.
- inputs:
  - description: Ten distinguishable population units contain four marked ones; a simple random subset of n=2 is drawn without replacement; X counts marked units.
- steps:
  - Item:
    - index: 1
    - expression: E[X]=2(4/10)=0.8
    - reason: The expected marked count equals sample size times the population marked fraction.
  - Item:
    - index: 2
    - expression: \operatorname{Var}(X)=2(0.4)(0.6)(10-2)/9=0.426667
    - reason: Include the finite-population correction in the count variance.
- result:
  - conclusion: Expected marked count 0.8; count variance 0.426667.
- interpretation: At a full census the marked count is fixed at four, so its sampling variance is zero.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Expected marked count 0.8; count variance 0.426667.
- limits: The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - A uniform random subset of n distinct population units, with 0≤n≤N and N>1.
  - The marked property is fixed for each population unit.
  - Replacement sampling uses a different joint model.

## Written exploration recipe

- component id: component:finite-population-sampling
- renderer id: finite-population-sampling-visual-model
- renderer version: 1
- model id: finite-population-sampling-visual-model
- model revision: 1
- expression id: ast:finite-population-sampling:expression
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
      - case-1: Draw 2 without replacement
      - case-2: Draw 5 without replacement
      - case-3: Draw 10 without replacement
      - case-4: Recover a sample size from an expected count
      - case-5: Replacement changes the variance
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
  - The model requires a true simple random subset of the declared population. It does not correct nonresponse, convenience selection or changing population labels.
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

- Source ID: source:local-completion:finite-population-sampling. [Original offline authoring: Finite-population sampling](). Locator: content/planning/local-physical-preparation-completion.json · finite-population-sampling. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
