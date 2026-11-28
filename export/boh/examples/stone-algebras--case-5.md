---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:stone-algebras:case-5", "id": "math:example:stone-algebras:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:stone-algebras", "example_id": "math:example:stone-algebras:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7cf88486999512dbdbd7d95834e5ba27591c739c2ce297057fbf693805236324"}, "purpose": "What extra rule connects a pseudocomplement with its double application?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7cf88486999512dbdbd7d95834e5ba27591c739c2ce297057fbf693805236324", "status": "draft", "title": "Pseudocomplemented but not Stone", "topics": ["mathematics", "order-theory", "stone algebras"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Pseudocomplemented but not Stone

Parent card: math:concept:stone-algebras; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:stone-algebras; revision 0.1.0-draft. Setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top. Expression: $a^*\vee a^{**}=1$. Conditions required for a defined value (a case may test their violation): The lattice is bounded and distributive. Every element has a pseudocomplement. The displayed Stone identity is an additional requirement. This algebraic definition is distinct from a general topological representation theorem. Scope: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.

Case unit math:example:stone-algebras:case-5. Setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top. Inputs: {"description": "Use lower sets of poset p < r and q < r with p,q incomparable; A={p}."}. Result: {"conclusion": "A^*\\cup A^{**}=\\{p,q\\}\\ne\\{p,q,r\\}"}. Limits: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.

## Complete worked case

- id: math:example:stone-algebras:case-5
- title: Pseudocomplemented but not Stone
- role: original_guided_example
- question: Pseudocomplemented but not Stone
- setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top.
- assumptions:
  - Use exactly the stated case givens: Use lower sets of poset p < r and q < r with p,q incomparable; A={p}.
- inputs:
  - description: Use lower sets of poset p < r and q < r with p,q incomparable; A={p}.
- steps:
  - Item:
    - index: 1
    - expression: A^*=\{q\},\quad A^{**}=\{p\}
    - reason: List the lower sets disjoint from each selected singleton.
  - Item:
    - index: 2
    - expression: A^*\cup A^{**}=\{p,q\}\ne\{p,q,r\}
    - reason: This finite distributive pseudocomplemented lattice fails the additional Stone identity.
- result:
  - conclusion: A^*\cup A^{**}=\{p,q\}\ne\{p,q,r\}
- interpretation: This finite distributive pseudocomplemented lattice fails the additional Stone identity.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: A^*\cup A^{**}=\{p,q\}\ne\{p,q,r\}
- limits: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The lattice is bounded and distributive.
  - Every element has a pseudocomplement.
  - The displayed Stone identity is an additional requirement.
  - This algebraic definition is distinct from a general topological representation theorem.

## Written exploration recipe

- component id: component:stone-algebras
- renderer id: stone-algebras-visual-model
- renderer version: 1
- model id: stone-algebras-visual-model
- model revision: 1
- expression id: ast:stone-algebras:expression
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
      - case-1: A non-Boolean Stone example
      - case-2: A Boolean subset menu
      - case-3: The two-element chain
      - case-4: A product calculation
      - case-5: Pseudocomplemented but not Stone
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
  - The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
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

- Source ID: source:local-completion:stone-algebras. [Original offline authoring: Stone algebras](). Locator: content/planning/local-math-completion.json · stone-algebras. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
