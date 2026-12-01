---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:grouping-symbols:case-2", "id": "math:example:grouping-symbols:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:grouping-symbols", "example_id": "math:example:grouping-symbols:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "20f1b8ad45f7b64bf17890ea67bd6c2f0bea99abe7dca1b9da085d711eeba620"}, "purpose": "Which operations belong together, and which brackets mean something else?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "20f1b8ad45f7b64bf17890ea67bd6c2f0bea99abe7dca1b9da085d711eeba620", "status": "draft", "title": "Nested grouping", "topics": ["mathematics", "mathematical-language", "grouping symbols"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Nested grouping

Parent card: math:concept:grouping-symbols; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:grouping-symbols; revision 0.1.0-draft. Setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions. Expression: $(2+3)4=20,\qquad[2,4]=\{x\in\mathbb R:2\le x\le4\}$. Conditions required for a defined value (a case may test their violation): The role of each delimiter must be declared by context. Interval notation in this lesson describes real numbers. A set is unordered and does not count repeated elements twice. Scope: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.

Case unit math:example:grouping-symbols:case-2. Setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions. Inputs: {"description": "Calculate 2[3 + (4 - 1)]."}. Result: {"conclusion": "2[3+(4-1)]=12"}. Limits: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.

## Complete worked case

- id: math:example:grouping-symbols:case-2
- title: Nested grouping
- role: original_guided_example
- question: Nested grouping
- setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions.
- assumptions:
  - Use exactly the stated case givens: Calculate 2[3 + (4 - 1)].
- inputs:
  - description: Calculate 2[3 + (4 - 1)].
- steps:
  - Item:
    - index: 1
    - expression: 2[3+(4-1)]=2(3+3)
    - reason: Evaluate from the innermost group outward.
  - Item:
    - index: 2
    - expression: 2[3+(4-1)]=12
    - reason: These square brackets group arithmetic rather than denote an interval.
- result:
  - conclusion: 2[3+(4-1)]=12
- interpretation: These square brackets group arithmetic rather than denote an interval.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 2[3+(4-1)]=12
- limits: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The role of each delimiter must be declared by context.
  - Interval notation in this lesson describes real numbers.
  - A set is unordered and does not count repeated elements twice.

## Written exploration recipe

- component id: component:grouping-symbols
- renderer id: grouping-symbols-visual-model
- renderer version: 1
- model id: grouping-symbols-visual-model
- model revision: 1
- expression id: ast:grouping-symbols:expression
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
      - case-1: A grouped sum
      - case-2: Nested grouping
      - case-3: An open interval
      - case-4: A closed interval
      - case-5: A set is not a span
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
  - This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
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

- Source ID: source:local-completion:grouping-symbols. [Original offline authoring: Grouping symbols](). Locator: content/planning/local-math-completion.json · grouping-symbols. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
