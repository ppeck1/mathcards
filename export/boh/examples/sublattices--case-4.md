---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:sublattices:case-4", "id": "math:example:sublattices:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:sublattices", "example_id": "math:example:sublattices:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5b0fd4fcef65c5e1299a64cc4a0f1c7482398705badbfa64029946276534a871"}, "purpose": "When does a selection of lattice elements retain both original operations?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5b0fd4fcef65c5e1299a64cc4a0f1c7482398705badbfa64029946276534a871", "status": "draft", "title": "One menu item", "topics": ["mathematics", "order-theory", "sublattices"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# One menu item

Parent card: math:concept:sublattices; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:sublattices; revision 0.1.0-draft. Setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu. Expression: $A,B\in S\implies A\cap B\in S\text{ and }A\cup B\in S$. Conditions required for a defined value (a case may test their violation): Operations are inherited from the ambient lattice. The ordinary unbounded sublattice definition requires nonemptiness and binary closure. A bounded subalgebra additionally contains the ambient zero and one. Scope: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.

Case unit math:example:sublattices:case-4. Setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu. Inputs: {"description": "S = {{r}} inside the power set of {r,s}."}. Result: {"conclusion": "S\\text{ is an unbounded-signature sublattice}"}. Limits: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.

## Complete worked case

- id: math:example:sublattices:case-4
- title: One menu item
- role: original_guided_example
- question: One menu item
- setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu.
- assumptions:
  - Use exactly the stated case givens: S = {{r}} inside the power set of {r,s}.
- inputs:
  - description: S = {{r}} inside the power set of {r,s}.
- steps:
  - Item:
    - index: 1
    - expression: \{r\}\cap\{r\}=\{r\}=\{r\}\cup\{r\}
    - reason: Separate binary closure from preservation of named constants.
  - Item:
    - index: 2
    - expression: S\text{ is an unbounded-signature sublattice}
    - reason: It is not a bounded subalgebra of this ambient lattice because it omits both ambient bounds.
- result:
  - conclusion: S\text{ is an unbounded-signature sublattice}
- interpretation: It is not a bounded subalgebra of this ambient lattice because it omits both ambient bounds.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: S\text{ is an unbounded-signature sublattice}
- limits: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Operations are inherited from the ambient lattice.
  - The ordinary unbounded sublattice definition requires nonemptiness and binary closure.
  - A bounded subalgebra additionally contains the ambient zero and one.

## Written exploration recipe

- component id: component:sublattices
- renderer id: sublattices-visual-model
- renderer version: 1
- model id: sublattices-visual-model
- model revision: 1
- expression id: ast:sublattices:expression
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
      - case-1: A three-element chain menu
      - case-2: Only none or all
      - case-3: The full menu
      - case-4: One menu item
      - case-5: A menu that fails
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
  - An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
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

- Source ID: source:local-completion:sublattices. [Original offline authoring: Sublattices](). Locator: content/planning/local-math-completion.json · sublattices. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
