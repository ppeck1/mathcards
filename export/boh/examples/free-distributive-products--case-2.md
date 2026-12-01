---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:free-distributive-products:case-2", "id": "math:example:free-distributive-products:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:free-distributive-products", "example_id": "math:example:free-distributive-products:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "bd95a4e8182c432ee9621f9591054318186bdff3fd003c964455655f0b231bdc"}, "purpose": "How can two bounded distributive lattices combine while imposing only their existing relations?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "bd95a4e8182c432ee9621f9591054318186bdff3fd003c964455655f0b231bdc", "status": "draft", "title": "Another initial-factor case", "topics": ["mathematics", "order-theory", "free distributive products"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Another initial-factor case

Parent card: math:concept:free-distributive-products; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:free-distributive-products; revision 0.1.0-draft. Setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal. Expression: $h\circ i_A=f,\qquad h\circ i_B=g,\qquad h\text{ unique}$. Conditions required for a defined value (a case may test their violation): The category is bounded distributive lattices with zero-and-one-preserving homomorphisms. The two-element bounded lattice is initial in this category. The term coproduct is not used here for an unbounded lattice construction. Scope: The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.

Case unit math:example:free-distributive-products:case-2. Setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal. Inputs: {"description": "Coproduct of the two-element bounded lattice and a four-element chain."}. Result: {"conclusion": "2\\amalg4\\cong4"}. Limits: The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.

## Complete worked case

- id: math:example:free-distributive-products:case-2
- title: Another initial-factor case
- role: original_guided_example
- question: Another initial-factor case
- setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal.
- assumptions:
  - Use exactly the stated case givens: Coproduct of the two-element bounded lattice and a four-element chain.
- inputs:
  - description: Coproduct of the two-element bounded lattice and a four-element chain.
- steps:
  - Item:
    - index: 1
    - expression: \text{the bound-preserving map from }2\text{ is unique}
    - reason: Extend any map from the second factor by its uniquely determined bounds.
  - Item:
    - index: 2
    - expression: 2\amalg4\cong4
    - reason: The existing four-element factor already satisfies the universal mapping requirement.
- result:
  - conclusion: 2\amalg4\cong4
- interpretation: The existing four-element factor already satisfies the universal mapping requirement.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 2\amalg4\cong4
- limits: The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The category is bounded distributive lattices with zero-and-one-preserving homomorphisms.
  - The two-element bounded lattice is initial in this category.
  - The term coproduct is not used here for an unbounded lattice construction.

## Written exploration recipe

- component id: component:free-distributive-products
- renderer id: free-distributive-products-visual-model
- renderer version: 1
- model id: free-distributive-products-visual-model
- model revision: 1
- expression id: ast:free-distributive-products:expression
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
      - case-1: Combine with initial bounds
      - case-2: Another initial-factor case
      - case-3: Two free bounded generators
      - case-4: Different target assignments
      - case-5: Equal target assignments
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
  - The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.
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

- Source ID: source:local-completion:free-distributive-products. [Original offline authoring: Free distributive products](). Locator: content/planning/local-math-completion.json · free-distributive-products. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
