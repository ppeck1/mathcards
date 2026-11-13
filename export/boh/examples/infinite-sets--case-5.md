---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:infinite-sets:case-5", "id": "math:example:infinite-sets:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:infinite-sets", "example_id": "math:example:infinite-sets:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d9b72ece4c699c7fd7993a0c97d01c0331ce89d7a3a242985f543fc5d7ad43e8"}, "purpose": "How can an infinite collection match a proper part of itself, yet still have larger collections above it?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d9b72ece4c699c7fd7993a0c97d01c0331ce89d7a3a242985f543fc5d7ad43e8", "status": "draft", "title": "Every list of subsets misses one", "topics": ["mathematics", "logic", "infinite sets"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Every list of subsets misses one

Parent card: math:concept:infinite-sets; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:infinite-sets; revision 0.1.0-draft. Setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker. Expression: $f:\mathbb N\to\mathcal P(\mathbb N),\quad D=\{n\in\mathbb N:n\notin f(n)\}\implies D\notin\{f(n):n\in\mathbb N\}$. Conditions required for a defined value (a case may test their violation): The convention N includes zero. Every stated bijection has an explicit source and codomain. The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image. No finite initial segment is the entire set N. Scope: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.

Case unit math:example:infinite-sets:case-5. Setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker. Inputs: {"description": "Take any total f:N->P(N) and construct D={n:n is not in f(n)}."}. Result: {"conclusion": "D\\notin\\{f(n):n\\in\\mathbb N\\}"}. Limits: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.

## Complete worked case

- id: math:example:infinite-sets:case-5
- title: Every list of subsets misses one
- role: original_guided_example
- question: Every list of subsets misses one
- setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker.
- assumptions:
  - Use exactly the stated case givens: Take any total f:N->P(N) and construct D={n:n is not in f(n)}.
- inputs:
  - description: Take any total f:N->P(N) and construct D={n:n is not in f(n)}.
- steps:
  - Item:
    - index: 1
    - expression: D=f(m)\implies(m\in D\iff m\notin f(m)\iff m\notin D)
    - reason: Test the diagonal subset against its hypothesized list position.
  - Item:
    - index: 2
    - expression: D\notin\{f(n):n\in\mathbb N\}
    - reason: The contradiction rules out surjectivity for every candidate list, not only a finite prefix.
- result:
  - conclusion: D\notin\{f(n):n\in\mathbb N\}
- interpretation: The contradiction rules out surjectivity for every candidate list, not only a finite prefix.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: D\notin\{f(n):n\in\mathbb N\}
- limits: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The convention N includes zero.
  - Every stated bijection has an explicit source and codomain.
  - The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image.
  - No finite initial segment is the entire set N.

## Written exploration recipe

- component id: component:infinite-sets
- renderer id: infinite-sets-visual-model
- renderer version: 1
- model id: infinite-sets-visual-model
- model revision: 1
- expression id: ast:infinite-sets:expression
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
      - case-1: Only even lockers
      - case-2: Leave the first locker free
      - case-3: Include negative labels
      - case-4: No final natural index
      - case-5: Every list of subsets misses one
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
  - The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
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

- Source ID: source:local-completion:infinite-sets. [Original offline authoring: Infinite sets](). Locator: content/planning/local-math-preparation-completion.json · infinite-sets. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
