---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:topology:case-3", "id": "math:example:topology:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:topology", "example_id": "math:example:topology:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "335b507eba2ccce0c8478e1d01f0c9632676550807721ff26a4cb79cf7bc0678"}, "purpose": "How can a space specify which distinctions count as neighborhoods?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "335b507eba2ccce0c8478e1d01f0c9632676550807721ff26a4cb79cf7bc0678", "status": "draft", "title": "Nested observations", "topics": ["mathematics", "geometry", "topology"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Nested observations

Parent card: math:concept:topology; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:topology; revision 0.1.0-draft. Setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them. Expression: $\varnothing,X\in\mathcal T,\quad\bigcup_{i\in I}U_i\in\mathcal T,\quad U\cap V\in\mathcal T$. Conditions required for a defined value (a case may test their violation): Arbitrary unions and finite intersections must both be checked. In a finite example, every possible union reduces to one of finitely many distinct subfamilies. Preimage notation does not assume the map is invertible. The sensor story is an abstract state model rather than a claim about metric physical neighborhoods. Scope: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.

Case unit math:example:topology:case-3. Setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them. Inputs: {"description": "X={a,b,c}; use empty,{a},{a,b},X."}. Result: {"conclusion": "\\text{all unions and finite intersections stay in }\\mathcal T"}. Limits: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.

## Complete worked case

- id: math:example:topology:case-3
- title: Nested observations
- role: original_guided_example
- question: Nested observations
- setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them.
- assumptions:
  - Use exactly the stated case givens: X={a,b,c}; use empty,{a},{a,b},X.
- inputs:
  - description: X={a,b,c}; use empty,{a},{a,b},X.
- steps:
  - Item:
    - index: 1
    - expression: \{a\}\subset\{a,b\}\subset X
    - reason: Use nesting; also include the empty union and the whole-space empty intersection.
  - Item:
    - index: 2
    - expression: \text{all unions and finite intersections stay in }\mathcal T
    - reason: The largest or smallest selected member supplies each nonempty finite-family result.
- result:
  - conclusion: \text{all unions and finite intersections stay in }\mathcal T
- interpretation: The largest or smallest selected member supplies each nonempty finite-family result.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \text{all unions and finite intersections stay in }\mathcal T
- limits: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Arbitrary unions and finite intersections must both be checked.
  - In a finite example, every possible union reduces to one of finitely many distinct subfamilies.
  - Preimage notation does not assume the map is invertible.
  - The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.

## Written exploration recipe

- component id: component:topology
- renderer id: topology-visual-model
- renderer version: 1
- model id: topology-visual-model
- model revision: 1
- expression id: ast:topology:expression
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
      - case-1: A discrete two-point space
      - case-2: An indiscrete two-point space
      - case-3: Nested observations
      - case-4: A proposed topology fails
      - case-5: A continuous coarse map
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
  - These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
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

- Source ID: source:local-completion:topology. [Original offline authoring: Topology](). Locator: content/planning/local-math-preparation-completion.json · topology. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
