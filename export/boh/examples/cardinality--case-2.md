---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:cardinality:case-2", "id": "math:example:cardinality:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:cardinality", "example_id": "math:example:cardinality:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ce6c1659066a1eeb1ac8c0f1f7971f5889473ad79f32635dc5f8e91526c356c1"}, "purpose": "When do two collections have the same size even if their members look different?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ce6c1659066a1eeb1ac8c0f1f7971f5889473ad79f32635dc5f8e91526c356c1", "status": "draft", "title": "A finite mismatch", "topics": ["mathematics", "logic", "cardinality"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A finite mismatch

Parent card: math:concept:cardinality; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:cardinality; revision 0.1.0-draft. Setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large. Expression: $|A|=|B|\iff\text{there exists a bijection }f:A\to B$. Conditions required for a defined value (a case may test their violation): Sets have distinct elements and ignore repeated listing. A bijection is both one-to-one and onto. The convention here is N={0,1,2,...}. Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset. Scope: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.

Case unit math:example:cardinality:case-2. Setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large. Inputs: {"description": "Match a set with three members into a set with two members."}. Result: {"conclusion": "\\text{no bijection exists}"}. Limits: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.

## Complete worked case

- id: math:example:cardinality:case-2
- title: A finite mismatch
- role: original_guided_example
- question: A finite mismatch
- setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large.
- assumptions:
  - Use exactly the stated case givens: Match a set with three members into a set with two members.
- inputs:
  - description: Match a set with three members into a set with two members.
- steps:
  - Item:
    - index: 1
    - expression: 3>2
    - reason: Use the finite pigeonhole count.
  - Item:
    - index: 2
    - expression: \text{no bijection exists}
    - reason: An injective assignment would require three distinct images, but only two are available.
- result:
  - conclusion: \text{no bijection exists}
- interpretation: An injective assignment would require three distinct images, but only two are available.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{no bijection exists}
- limits: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Sets have distinct elements and ignore repeated listing.
  - A bijection is both one-to-one and onto.
  - The convention here is N={0,1,2,...}.
  - Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.

## Written exploration recipe

- component id: component:cardinality
- renderer id: cardinality-visual-model
- renderer version: 1
- model id: cardinality-visual-model
- model revision: 1
- expression id: ast:cardinality:expression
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
      - case-1: Three different labels
      - case-2: A finite mismatch
      - case-3: Same infinite cardinality
      - case-4: Independent choices multiply
      - case-5: Selections become elements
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
  - The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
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

- Source ID: source:local-completion:cardinality. [Original offline authoring: Cardinality](). Locator: content/planning/local-math-preparation-completion.json · cardinality. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
