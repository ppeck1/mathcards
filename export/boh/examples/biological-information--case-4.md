---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:biological-information:case-4", "id": "math:example:biological-information:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:biological-information", "example_id": "math:example:biological-information:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "57686c41579a45b4dd023a4ce6d00fe932814cf4ec0cc95f0216e4d32de90e13"}, "purpose": "What can a sequence count tell us, and what does function still require?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "57686c41579a45b4dd023a4ce6d00fe932814cf4ec0cc95f0216e4d32de90e13", "status": "draft", "title": "One changed letter", "topics": ["mathematics", "information", "biological information"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# One changed letter

Parent card: math:concept:biological-information; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:biological-information; revision 0.1.0-draft. Setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome. Expression: $N=4^n,\qquad H=2n\ \text{bits under independent uniform sites}$. Conditions required for a defined value (a case may test their violation): There are four equally permitted symbols at each counted site. The entropy formula assumes independent uniform sites. No real biological sequence distribution or function is inferred from this model. Scope: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.

Case unit math:example:biological-information:case-4. Setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome. Inputs: {"description": "Two declared sequences differ at one position; no functional assay is supplied."}. Result: {"conclusion": "Functional consequence remains unestablished."}. Limits: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.

## Complete worked case

- id: math:example:biological-information:case-4
- title: One changed letter
- role: original_guided_example
- question: One changed letter
- setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome.
- assumptions:
  - Use exactly the stated case givens: Two declared sequences differ at one position; no functional assay is supplied.
- inputs:
  - description: Two declared sequences differ at one position; no functional assay is supplied.
- steps:
  - Item:
    - index: 1
    - expression: The sequence distance is1 substitution
    - reason: A representation-level difference is established.
  - Item:
    - index: 2
    - expression: No sequence-to-effect relation is supplied
    - reason: The biological outcome is not determined by that count.
- result:
  - conclusion: Functional consequence remains unestablished.
- interpretation: A mutation description is not a complete causal prediction.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Functional consequence remains unestablished.
- limits: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - There are four equally permitted symbols at each counted site.
  - The entropy formula assumes independent uniform sites.
  - No real biological sequence distribution or function is inferred from this model.

## Written exploration recipe

- component id: component:biological-information
- renderer id: biological-information-visual-model
- renderer version: 1
- model id: biological-information-visual-model
- model revision: 1
- expression id: ast:biological-information:expression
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
      - case-1: Three sites
      - case-2: A known repeated string
      - case-3: An exact duplicate
      - case-4: One changed letter
      - case-5: Context changes an output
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
  - Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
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

- Source ID: source:local-completion:biological-information. [Original offline authoring: Biological information](). Locator: content/planning/local-systems-completion.json · biological-information. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
