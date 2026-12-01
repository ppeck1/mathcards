---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:set-theoretic-foundations:case-5", "id": "math:example:set-theoretic-foundations:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:set-theoretic-foundations", "example_id": "math:example:set-theoretic-foundations:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "c93a4305e59cadafdc5f175ecbc2603ebcae5010e542fc60d8469f2cf9618160"}, "purpose": "How can careful set-building rules organize mathematics without allowing every proposed collection?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "c93a4305e59cadafdc5f175ecbc2603ebcae5010e542fc60d8469f2cf9618160", "status": "draft", "title": "Why a universe matters", "topics": ["mathematics", "logic", "set theoretic foundations"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Why a universe matters

Parent card: math:concept:set-theoretic-foundations; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:set-theoretic-foundations; revision 0.1.0-draft. Setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come. Expression: $A=\{x\in U:P(x)\},\qquad\mathcal P(U)=\{A:A\subseteq U\}$. Conditions required for a defined value (a case may test their violation): The ambient set exists before a subset is selected. Sets ignore order and repeated listing of the same element. The examples are compatible with ordinary set foundations but do not list all axioms. Scope: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.

Case unit math:example:set-theoretic-foundations:case-5. Setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come. Inputs: {"description": "Inside an existing U form R_U = {x in U : x is not in x}."}. Result: {"conclusion": "R_U\\notin U"}. Limits: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.

## Complete worked case

- id: math:example:set-theoretic-foundations:case-5
- title: Why a universe matters
- role: original_guided_example
- question: Why a universe matters
- setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come.
- assumptions:
  - Use exactly the stated case givens: Inside an existing U form R_U = {x in U : x is not in x}.
- inputs:
  - description: Inside an existing U form R_U = {x in U : x is not in x}.
- steps:
  - Item:
    - index: 1
    - expression: R_U\in U\implies(R_U\in R_U\iff R_U\notin R_U)
    - reason: Assuming its membership in U would recreate the contradiction.
  - Item:
    - index: 2
    - expression: R_U\notin U
    - reason: Restricted separation yields a subset, not a universal set containing every set including that subset as a member.
- result:
  - conclusion: R_U\notin U
- interpretation: Restricted separation yields a subset, not a universal set containing every set including that subset as a member.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: R_U\notin U
- limits: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The ambient set exists before a subset is selected.
  - Sets ignore order and repeated listing of the same element.
  - The examples are compatible with ordinary set foundations but do not list all axioms.

## Written exploration recipe

- component id: component:set-theoretic-foundations
- renderer id: set-theoretic-foundations-visual-model
- renderer version: 1
- model id: set-theoretic-foundations-visual-model
- model revision: 1
- expression id: ast:set-theoretic-foundations:expression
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
      - case-1: Restricted selection
      - case-2: No matches
      - case-3: Every selection of two entries
      - case-4: Pairs retain their roles
      - case-5: Why a universe matters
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
  - No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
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

- Source ID: source:local-completion:set-theoretic-foundations. [Original offline authoring: Set-theoretic foundations](). Locator: content/planning/local-math-completion.json · set-theoretic-foundations. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
