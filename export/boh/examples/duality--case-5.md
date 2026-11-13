---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:duality:case-5", "id": "math:example:duality:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:duality", "example_id": "math:example:duality:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cefb470fb4dcd6e431329e50b6ad309d533d3fb4e039e887e5d9e84d5dc8a278"}, "purpose": "What survives when every order comparison is reversed?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cefb470fb4dcd6e431329e50b6ad309d533d3fb4e039e887e5d9e84d5dc8a278", "status": "draft", "title": "Reverse twice", "topics": ["mathematics", "order-theory", "duality"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Reverse twice

Parent card: math:concept:duality; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:duality; revision 0.1.0-draft. Setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse. Expression: $x\le_D y\iff y\le_L x,\qquad x\wedge_D y=x\vee_L y$. Conditions required for a defined value (a case may test their violation): The underlying set remains the same. All order and operation subscripts must be interpreted in the indicated structure. In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order. Dualizing twice restores the original order. Scope: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.

Case unit math:example:duality:case-5. Setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse. Inputs: {"description": "Let D be the order dual of L, and E the order dual of D; start with any original comparison x <= y."}. Result: {"conclusion": "E=L\\text{ as ordered structures}"}. Limits: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.

## Complete worked case

- id: math:example:duality:case-5
- title: Reverse twice
- role: original_guided_example
- question: Reverse twice
- setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse.
- assumptions:
  - Use exactly the stated case givens: Let D be the order dual of L, and E the order dual of D; start with any original comparison x <= y.
- inputs:
  - description: Let D be the order dual of L, and E the order dual of D; start with any original comparison x <= y.
- steps:
  - Item:
    - index: 1
    - expression: x\le_E y\iff y\le_D x\iff x\le_L y
    - reason: Apply the dual definition at each reversal.
  - Item:
    - index: 2
    - expression: E=L\text{ as ordered structures}
    - reason: Two reversals restore every comparison, not just the element count.
- result:
  - conclusion: E=L\text{ as ordered structures}
- interpretation: Two reversals restore every comparison, not just the element count.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: E=L\text{ as ordered structures}
- limits: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The underlying set remains the same.
  - All order and operation subscripts must be interpreted in the indicated structure.
  - In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order.
  - Dualizing twice restores the original order.

## Written exploration recipe

- component id: component:duality
- renderer id: duality-visual-model
- renderer version: 1
- model id: duality-visual-model
- model revision: 1
- expression id: ast:duality:expression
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
      - case-1: Reverse a chain
      - case-2: An upper bound becomes a lower bound
      - case-3: Dualize an identity
      - case-4: An ideal becomes a filter
      - case-5: Reverse twice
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
  - Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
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

- Source ID: source:local-completion:duality. [Original offline authoring: Duality](). Locator: content/planning/local-math-preparation-completion.json · duality. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
