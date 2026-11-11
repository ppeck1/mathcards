---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:congruences:case-1", "id": "math:example:congruences:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:congruences", "example_id": "math:example:congruences:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "611a73adc43992174a9ca2cb1c0088b9b362aa88686758e95af44c835509533a"}, "purpose": "When can elements be merged without making meet and join ambiguous?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "611a73adc43992174a9ca2cb1c0088b9b362aa88686758e95af44c835509533a", "status": "draft", "title": "Merge the lower edge", "topics": ["mathematics", "order-theory", "congruences"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Merge the lower edge

Parent card: math:concept:congruences; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:congruences; revision 0.1.0-draft. Setting: A three-level permissions ladder is compressed into fewer labels. Test whether two labels can merge while every combined permission still has one unambiguous compressed result. Expression: $a\sim a',\ b\sim b'\implies a\wedge b\sim a'\wedge b',\quad a\vee b\sim a'\vee b'$. Conditions required for a defined value (a case may test their violation): Begin with an equivalence relation, not just selected ordered pairs. Both binary operations must respect representative changes. The worked source is the chain 0 < a < 1. Scope: The examples classify only these partitions of a three-element chain; arbitrary lattice partitions require their own compatibility check.

Case unit math:example:congruences:case-1. Setting: A three-level permissions ladder is compressed into fewer labels. Test whether two labels can merge while every combined permission still has one unambiguous compressed result. Inputs: {"description": "Partition the chain as {0,a} | {1}."}. Result: {"conclusion": "\\text{the quotient is a two-element chain}"}. Limits: The examples classify only these partitions of a three-element chain; arbitrary lattice partitions require their own compatibility check.

## Complete worked case

- id: math:example:congruences:case-1
- title: Merge the lower edge
- role: original_guided_example
- question: Merge the lower edge
- setting: A three-level permissions ladder is compressed into fewer labels. Test whether two labels can merge while every combined permission still has one unambiguous compressed result.
- assumptions:
  - Use exactly the stated case givens: Partition the chain as {0,a} | {1}.
- inputs:
  - description: Partition the chain as {0,a} | {1}.
- steps:
  - Item:
    - index: 1
    - expression: h(0)=h(a)=0,\quad h(1)=1
    - reason: Check the chain homomorphism that realizes the partition.
  - Item:
    - index: 2
    - expression: \text{the quotient is a two-element chain}
    - reason: The nondecreasing collapse preserves min and max, so equal-image classes form a congruence.
- result:
  - conclusion: \text{the quotient is a two-element chain}
- interpretation: The nondecreasing collapse preserves min and max, so equal-image classes form a congruence.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{the quotient is a two-element chain}
- limits: The examples classify only these partitions of a three-element chain; arbitrary lattice partitions require their own compatibility check.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Begin with an equivalence relation, not just selected ordered pairs.
  - Both binary operations must respect representative changes.
  - The worked source is the chain 0 < a < 1.

## Written exploration recipe

- component id: component:congruences
- renderer id: congruences-visual-model
- renderer version: 1
- model id: congruences-visual-model
- model revision: 1
- expression id: ast:congruences:expression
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
      - case-1: Merge the lower edge
      - case-2: Merge the upper edge
      - case-3: Merge nothing
      - case-4: Merge everything
      - case-5: A nonadjacent merge fails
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
  - The examples classify only these partitions of a three-element chain; arbitrary lattice partitions require their own compatibility check.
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

- Source ID: source:local-completion:congruences. [Original offline authoring: Congruences](). Locator: content/planning/local-math-completion.json · congruences. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
