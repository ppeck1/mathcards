---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:linear-associators:case-5", "id": "math:example:linear-associators:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:linear-associators", "example_id": "math:example:linear-associators:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f462c08e32b7ce5d792ac7079f608476ec036b8b444c3594bbce8c72e8d19aff"}, "purpose": "How can a matrix turn a cue into an associated pattern?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f462c08e32b7ce5d792ac7079f608476ec036b8b444c3594bbce8c72e8d19aff", "status": "draft", "title": "Find cross-talk", "topics": ["mathematics", "computation", "linear associators"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Find cross-talk

Parent card: math:concept:linear-associators; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:linear-associators; revision 0.1.0-draft. Setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision. Expression: $\mathbf y=W\mathbf x,\qquad W=\sum_i\mathbf t_i\mathbf x_i^{\mathsf T}$. Conditions required for a defined value (a case may test their violation): Vectors have compatible dimensions and real entries. Outer-product retrieval is exact for the examples with orthonormal cues. No threshold or nonlinear classification rule is implicit. Scope: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.

Case unit math:example:linear-associators:case-5. Setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision. Inputs: {"description": "Store x1=(1,0)→t1=(1,0), x2=(1,1)→t2=(0,1)."}. Result: {"conclusion": "Retrieval differs from target (1,0)."}. Limits: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.

## Complete worked case

- id: math:example:linear-associators:case-5
- title: Find cross-talk
- role: original_guided_example
- question: Find cross-talk
- setting: A workshop labels two independent switches with two lamp patterns. Follow one switch value into a matrix column and then into the lamps; a mixed cue illuminates a mixture rather than making a discrete decision.
- assumptions:
  - Use exactly the stated case givens: Store x1=(1,0)→t1=(1,0), x2=(1,1)→t2=(0,1).
- inputs:
  - description: Store x1=(1,0)→t1=(1,0), x2=(1,1)→t2=(0,1).
- steps:
  - Item:
    - index: 1
    - expression: W=[[1,0],[1,1]]
    - reason: Add the two target-cue outer products.
  - Item:
    - index: 2
    - expression: W(1,0)=(1,1)
    - reason: The second training cue overlaps the first.
- result:
  - conclusion: Retrieval differs from target (1,0).
- interpretation: The simple storage rule does not separate nonorthogonal cues automatically.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Retrieval differs from target (1,0).
- limits: This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Vectors have compatible dimensions and real entries.
  - Outer-product retrieval is exact for the examples with orthonormal cues.
  - No threshold or nonlinear classification rule is implicit.

## Written exploration recipe

- component id: component:linear-associators
- renderer id: linear-associators-visual-model
- renderer version: 1
- model id: linear-associators-visual-model
- model revision: 1
- expression id: ast:linear-associators:expression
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
      - case-1: Retrieve the first switch
      - case-2: Retrieve the second switch
      - case-3: Blend two cues
      - case-4: Scale a cue
      - case-5: Find cross-talk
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
  - This is a linear algebra model of association, not evidence that a particular brain circuit uses this rule. No general memory-capacity, robustness, or learning-convergence claim is made.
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

- Source ID: source:local-completion:linear-associators. [Original offline authoring: Linear associators](). Locator: content/planning/local-systems-completion.json · linear-associators. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
