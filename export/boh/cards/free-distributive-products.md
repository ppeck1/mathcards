---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:free-distributive-products", "id": "math:concept:free-distributive-products", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:free-distributive-products", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "bd95a4e8182c432ee9621f9591054318186bdff3fd003c964455655f0b231bdc"}, "purpose": "How can two bounded distributive lattices combine while imposing only their existing relations?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "bd95a4e8182c432ee9621f9591054318186bdff3fd003c964455655f0b231bdc", "status": "draft", "title": "Free distributive products", "topics": ["mathematics", "order-theory", "free distributive products"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Free distributive products

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:free-distributive-products; revision 0.1.0-draft. Setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal. Expression: $h\circ i_A=f,\qquad h\circ i_B=g,\qquad h\text{ unique}$. Conditions required for a defined value (a case may test their violation): The category is bounded distributive lattices with zero-and-one-preserving homomorphisms. The two-element bounded lattice is initial in this category. The term coproduct is not used here for an unbounded lattice construction. Scope: The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.

## Schema Version

0.1.0

## Id

math:concept:free-distributive-products

## Slug

free-distributive-products

## Type

concept

## Title

Free distributive products

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-10T00:00:00Z

## Review

- mathematics: Original offline guided introduction; independent review pending.
- history: No online research or priority verification performed.
- interaction: Guided-stage navigation; not an executable quantitative model of the subject.

## Source Policy

Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.

## Aliases

- free distributive products

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

How can two bounded distributive lattices combine while imposing only their existing relations?

## Meaning

Here a free distributive product means a coproduct in bounded distributive lattices with maps preserving meet, join, zero, and one. Maps from the two factors into any target must extend uniquely to a map from the coproduct. This is a universal mapping requirement, not the Cartesian product of their element sets.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:free-lattices
  - math:concept:lattice-distributivity
- depth:
  []

## Definition

- setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal.
- formal latex: h\circ i_A=f,\qquad h\circ i_B=g,\qquad h\text{ unique}
- signature:
  - i A: canonical homomorphism from factor A
  - i B: canonical homomorphism from factor B
  - h: unique homomorphism extending both specified factor maps
  - \circ: map composition
  - \amalg: coproduct in bounded distributive lattices with bound-preserving homomorphisms; numerals name chain objects in these examples
  - \cong: isomorphic as bounded distributive lattices, not numeric equality or a geometric congruence test
  - f: chosen homomorphism from A into the target
  - g: chosen homomorphism from B into the target
- conditions:
  - The category is bounded distributive lattices with zero-and-one-preserving homomorphisms.
  - The two-element bounded lattice is initial in this category.
  - The term coproduct is not used here for an unbounded lattice construction.
- domain notes: The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:free-distributive-products

## Grammar

- pronunciation: Free distributive products
- expression latex: h\circ i_A=f,\qquad h\circ i_B=g,\qquad h\text{ unique}
- formation rule: Here a free distributive product means a coproduct in bounded distributive lattices with maps preserving meet, join, zero, and one. Maps from the two factors into any target must extend uniquely to a map from the coproduct. This is a universal mapping requirement, not the Cartesian product of their element sets.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: i_A
    - role: canonical homomorphism from factor A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: i_B
    - role: canonical homomorphism from factor B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h
    - role: unique homomorphism extending both specified factor maps
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \circ
    - role: map composition
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \amalg
    - role: coproduct in bounded distributive lattices with bound-preserving homomorphisms; numerals name chain objects in these examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \cong
    - role: isomorphic as bounded distributive lattices, not numeric equality or a geometric congruence test
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f
    - role: chosen homomorphism from A into the target
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: g
    - role: chosen homomorphism from B into the target
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:free-distributive-products:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: h\circ i_A=f,\qquad h\circ i_B=g,\qquad h\text{ unique}
      - scope ref: scope:free-distributive-products
  - scopes:
    - Item:
      - id: scope:free-distributive-products
      - kind: guidedConcept
      - domain condition: The category is bounded distributive lattices with zero-and-one-preserving homomorphisms. The two-element bounded lattice is initial in this category. The term coproduct is not used here for an unbounded lattice construction.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.

## Properties

- Item:
  - claim: Each three-element factor contributes one freely chosen element.
  - status: author-derived guided explanation; review pending
  - conditions: The category is bounded distributive lattices with zero-and-one-preserving homomorphisms. The two-element bounded lattice is initial in this category. The term coproduct is not used here for an unbounded lattice construction.
  - derivation: 0<a<1,\quad0<b<1
- Item:
  - claim: The bounded distributive lattice freely generated by a,b has six elements.
  - status: author-derived guided explanation; review pending
  - conditions: The category is bounded distributive lattices with zero-and-one-preserving homomorphisms. The two-element bounded lattice is initial in this category. The term coproduct is not used here for an unbounded lattice construction.
  - derivation: 0,\ a\wedge b,\ a,\ b,\ a\vee b,\ 1
- Item:
  - claim: Any chosen target images of a,b evaluate every term uniquely.
  - status: author-derived guided explanation; review pending
  - conditions: The category is bounded distributive lattices with zero-and-one-preserving homomorphisms. The two-element bounded lattice is initial in this category. The term coproduct is not used here for an unbounded lattice construction.
  - derivation: h(a\wedge b)=h(a)\wedge h(b)

## Examples

- Item:
  - id: math:example:free-distributive-products:case-1
  - title: Combine with initial bounds
  - role: original_guided_example
  - question: Combine with initial bounds
  - setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal.
  - assumptions:
    - Use exactly the stated case givens: Coproduct of the two-element bounded lattice and the three-element chain.
  - inputs:
    - description: Coproduct of the two-element bounded lattice and the three-element chain.
  - steps:
    - Item:
      - index: 1
      - expression: 0\mapsto0,\quad1\mapsto1\text{ is forced in every target}
      - reason: The second factor already supplies the only freely assigned middle element.
    - Item:
      - index: 2
      - expression: 2\amalg3\cong3
      - reason: The initial two-element factor adds no independent generator.
  - result:
    - conclusion: 2\amalg3\cong3
  - interpretation: The initial two-element factor adds no independent generator.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2\amalg3\cong3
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
- Item:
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
- Item:
  - id: math:example:free-distributive-products:case-3
  - title: Two free bounded generators
  - role: original_guided_example
  - question: Two free bounded generators
  - setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal.
  - assumptions:
    - Use exactly the stated case givens: Take two copies of the three-element bounded chain.
  - inputs:
    - description: Take two copies of the three-element bounded chain.
  - steps:
    - Item:
      - index: 1
      - expression: 0,\ a\wedge b,\ a,\ b,\ a\vee b,\ 1
      - reason: Use distributivity and absorption to reduce terms, retaining the named bounds.
    - Item:
      - index: 2
      - expression: |3\amalg3|=6
      - reason: The Cartesian product would have nine elements and is a different object.
  - result:
    - conclusion: |3\amalg3|=6
  - interpretation: The Cartesian product would have nine elements and is a different object.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |3\amalg3|=6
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
- Item:
  - id: math:example:free-distributive-products:case-4
  - title: Different target assignments
  - role: original_guided_example
  - question: Different target assignments
  - setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal.
  - assumptions:
    - Use exactly the stated case givens: Map a to 1 and b to 0 in the two-element target.
  - inputs:
    - description: Map a to 1 and b to 0 in the two-element target.
  - steps:
    - Item:
      - index: 1
      - expression: h(a\wedge b)=1\wedge0=0,\quad h(a\vee b)=1\vee0=1
      - reason: Evaluate the generated terms in the chosen target.
    - Item:
      - index: 2
      - expression: h(a)\ne h(b)
      - reason: The universal object must permit the generators to have distinct images.
  - result:
    - conclusion: h(a)\ne h(b)
  - interpretation: The universal object must permit the generators to have distinct images.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(a)\ne h(b)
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
- Item:
  - id: math:example:free-distributive-products:case-5
  - title: Equal target assignments
  - role: original_guided_example
  - question: Equal target assignments
  - setting: Two independently configurable switches each give a three-element bounded chain: zero, its generator, and one. Combine them while retaining shared bounds and distributive laws but without forcing the switch generators to be equal.
  - assumptions:
    - Use exactly the stated case givens: Map both a and b to the middle element c of a three-element chain.
  - inputs:
    - description: Map both a and b to the middle element c of a three-element chain.
  - steps:
    - Item:
      - index: 1
      - expression: h(a\wedge b)=c=h(a\vee b)
      - reason: Evaluate both target operations at c,c.
    - Item:
      - index: 2
      - expression: h\text{ has image }\{0,c,1\}
      - reason: A target map may identify generators without imposing that identification inside the coproduct.
  - result:
    - conclusion: h\text{ has image }\{0,c,1\}
  - interpretation: A target map may identify generators without imposing that identification inside the coproduct.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h\text{ has image }\{0,c,1\}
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

## Glossary

- Item:
  - id: local-free-distributive-products-coproduct
  - title: Coproduct
  - definition: An object receiving canonical factor maps so that every compatible pair of maps to a target extends uniquely.
  - example: Two free one-generator bounded distributive lattices yield the free two-generator object.
  - symbols:
    []
- Item:
  - id: local-free-distributive-products-initial-object
  - title: Initial object
  - definition: An object with exactly one morphism to every object of the category.
  - example: The two-element bounded lattice is initial for zero-and-one-preserving maps.
  - symbols:
    []
- Item:
  - id: local-free-distributive-products-canonical-factor-map
  - title: Canonical factor map
  - definition: One of the specified maps from a factor into a coproduct.
  - example: i_A sends the first factor’s generator to a.
  - symbols:
    []
- Item:
  - id: local-free-distributive-products-universal-uniqueness
  - title: Universal uniqueness
  - definition: The requirement that the extending map is determined, not merely that some map exists.
  - example: Images of both generators and the bounds determine every term image.
  - symbols:
    []

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:free-lattices
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:lattice-distributivity
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: How can two bounded distributive lattices combine while imposing only their existing relations?
  - answer: Here a free distributive product means a coproduct in bounded distributive lattices with maps preserving meet, join, zero, and one. Maps from the two factors into any target must extend uniquely to a map from the coproduct. This is a universal mapping requirement, not the Cartesian product of their element sets.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Combine with initial bounds
  - mapping: The initial two-element factor adds no independent generator.
  - limitations: The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.
  - evidence kind: constructed_example
  - example ref: math:example:free-distributive-products:case-1
- Item:
  - context: Another initial-factor case
  - mapping: The existing four-element factor already satisfies the universal mapping requirement.
  - limitations: The convention about bounds and morphisms is essential. This does not compute coproducts in every lattice category or prove an unrestricted free-product theorem.
  - evidence kind: constructed_example
  - example ref: math:example:free-distributive-products:case-2

## Source Refs

- source:local-completion:free-distributive-products

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:free-distributive-products. [Original offline authoring: Free distributive products](). Locator: content/planning/local-math-completion.json · free-distributive-products. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
