---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:order-diagrams:case-5", "id": "math:example:order-diagrams:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:order-diagrams", "example_id": "math:example:order-diagrams:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a00b44d4ae748dde2664bec17469af45d3751cbfd4c955d5661afb47efc20007"}, "purpose": "Which edges show an order without redrawing every transitive comparison?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a00b44d4ae748dde2664bec17469af45d3751cbfd4c955d5661afb47efc20007", "status": "draft", "title": "A directed cycle is not a poset order", "topics": ["mathematics", "order-theory", "order diagrams"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A directed cycle is not a poset order

Parent card: math:concept:order-diagrams; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:order-diagrams; revision 0.1.0-draft. Setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover. Expression: $a\prec b\iff a<b\text{ and there is no }z\text{ with }a<z<b$. Conditions required for a defined value (a case may test their violation): The diagrammed posets are finite. Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher. A cover requires no intermediate element. The absence of a direct edge does not by itself mean incomparability; paths must also be checked. Scope: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.

Case unit math:example:order-diagrams:case-5. Setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover. Inputs: {"description": "Propose distinct a,b,c with a < b < c < a."}. Result: {"conclusion": "\\text{antisymmetry fails for }a,c"}. Limits: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.

## Complete worked case

- id: math:example:order-diagrams:case-5
- title: A directed cycle is not a poset order
- role: original_guided_example
- question: A directed cycle is not a poset order
- setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover.
- assumptions:
  - Use exactly the stated case givens: Propose distinct a,b,c with a < b < c < a.
- inputs:
  - description: Propose distinct a,b,c with a < b < c < a.
- steps:
  - Item:
    - index: 1
    - expression: a<b<c\implies a<c,\quad c<a
    - reason: Use transitivity and then compare both directions.
  - Item:
    - index: 2
    - expression: \text{antisymmetry fails for }a,c
    - reason: The proposed cycle cannot be a Hasse diagram of a partial order.
- result:
  - conclusion: \text{antisymmetry fails for }a,c
- interpretation: The proposed cycle cannot be a Hasse diagram of a partial order.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{antisymmetry fails for }a,c
- limits: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The diagrammed posets are finite.
  - Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher.
  - A cover requires no intermediate element.
  - The absence of a direct edge does not by itself mean incomparability; paths must also be checked.

## Written exploration recipe

- component id: component:order-diagrams
- renderer id: order-diagrams-visual-model
- renderer version: 1
- model id: order-diagrams-visual-model
- model revision: 1
- expression id: ast:order-diagrams:expression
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
      - case-1: A divisor diamond
      - case-2: A three-level chain
      - case-3: Three unrelated items
      - case-4: A subset diamond
      - case-5: A directed cycle is not a poset order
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
  - This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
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

- Source ID: source:local-completion:order-diagrams. [Original offline authoring: Order diagrams](). Locator: content/planning/local-math-preparation-completion.json · order-diagrams. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
