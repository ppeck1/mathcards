---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:cubic-equations", "id": "math:concept:cubic-equations", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:cubic-equations", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "41cb05fd428d41e4014c2b0180fed337753353c3920ed5197ce729454251798e"}, "purpose": "How can factoring reveal the roots and repeated roots of a cubic?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "41cb05fd428d41e4014c2b0180fed337753353c3920ed5197ce729454251798e", "status": "draft", "title": "Cubic equations", "topics": ["mathematics", "algebra", "cubic equations"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Cubic equations

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:cubic-equations; revision 0.1.0-draft. Setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph. Expression: $x^3-x=x(x-1)(x+1)$. Conditions required for a defined value (a case may test their violation): The leading cubic coefficient is nonzero. The worked solutions list real roots unless stated otherwise. Repeated roots count multiple times only when multiplicity is requested. Scope: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.

## Schema Version

0.1.0

## Id

math:concept:cubic-equations

## Slug

cubic-equations

## Type

concept

## Title

Cubic equations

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

- cubic equations

## Branches

- algebra

## Expressive Job

- describe
- relate
- reason

## Purpose

How can factoring reveal the roots and repeated roots of a cubic?

## Meaning

A cubic polynomial has degree three. Special cubics can be solved by factoring into linear and quadratic factors. Over the complex numbers its roots number three when multiplicity is counted, but its distinct real roots need not number three.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:algebraic-symbolism
  - math:concept:roots
- depth:
  []

## Definition

- setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph.
- formal latex: x^3-x=x(x-1)(x+1)
- signature:
  - x: real variable unless a complex root is explicitly named
- conditions:
  - The leading cubic coefficient is nonzero.
  - The worked solutions list real roots unless stated otherwise.
  - Repeated roots count multiple times only when multiplicity is requested.
- domain notes: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:cubic-equations

## Grammar

- pronunciation: Cubic equations
- expression latex: x^3-x=x(x-1)(x+1)
- formation rule: A cubic polynomial has degree three. Special cubics can be solved by factoring into linear and quadratic factors. Over the complex numbers its roots number three when multiplicity is counted, but its distinct real roots need not number three.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: real variable unless a complex root is explicitly named
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:cubic-equations:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x^3-x=x(x-1)(x+1)
      - scope ref: scope:cubic-equations
  - scopes:
    - Item:
      - id: scope:cubic-equations
      - kind: guidedConcept
      - domain condition: The leading cubic coefficient is nonzero. The worked solutions list real roots unless stated otherwise. Repeated roots count multiple times only when multiplicity is requested.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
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
  - claim: The largest nonzero exponent is three.
  - status: author-derived guided explanation; review pending
  - conditions: The leading cubic coefficient is nonzero. The worked solutions list real roots unless stated otherwise. Repeated roots count multiple times only when multiplicity is requested.
  - derivation: p(x)=x^3-x
- Item:
  - claim: First extract x, then factor the difference of squares.
  - status: author-derived guided explanation; review pending
  - conditions: The leading cubic coefficient is nonzero. The worked solutions list real roots unless stated otherwise. Repeated roots count multiple times only when multiplicity is requested.
  - derivation: p(x)=x(x^2-1)=x(x-1)(x+1)
- Item:
  - claim: Each zero factor provides a root.
  - status: author-derived guided explanation; review pending
  - conditions: The leading cubic coefficient is nonzero. The worked solutions list real roots unless stated otherwise. Repeated roots count multiple times only when multiplicity is requested.
  - derivation: p(x)=0\iff x\in\{-1,0,1\}

## Examples

- Item:
  - id: math:example:cubic-equations:case-1
  - title: Three distinct real zeros
  - role: original_guided_example
  - question: Three distinct real zeros
  - setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph.
  - assumptions:
    - Use exactly the stated case givens: Solve x cubed minus x = 0.
  - inputs:
    - description: Solve x cubed minus x = 0.
  - steps:
    - Item:
      - index: 1
      - expression: x^3-x=x(x-1)(x+1)
      - reason: Factor and apply the zero-product property.
    - Item:
      - index: 2
      - expression: x\in\{-1,0,1\}
      - reason: The cubic has three distinct real roots.
  - result:
    - conclusion: x\in\{-1,0,1\}
  - interpretation: The cubic has three distinct real roots.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\in\{-1,0,1\}
  - limits: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The leading cubic coefficient is nonzero.
    - The worked solutions list real roots unless stated otherwise.
    - Repeated roots count multiple times only when multiplicity is requested.
- Item:
  - id: math:example:cubic-equations:case-2
  - title: A difference of cubes
  - role: original_guided_example
  - question: A difference of cubes
  - setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph.
  - assumptions:
    - Use exactly the stated case givens: Solve x cubed minus 8 = 0 over the reals.
  - inputs:
    - description: Solve x cubed minus 8 = 0 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: x^3-8=(x-2)(x^2+2x+4),\quad x^2+2x+4=(x+1)^2+3
      - reason: Factor the cube difference and complete the square.
    - Item:
      - index: 2
      - expression: x=2
      - reason: The quadratic factor is positive for real x.
  - result:
    - conclusion: x=2
  - interpretation: The quadratic factor is positive for real x.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=2
  - limits: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The leading cubic coefficient is nonzero.
    - The worked solutions list real roots unless stated otherwise.
    - Repeated roots count multiple times only when multiplicity is requested.
- Item:
  - id: math:example:cubic-equations:case-3
  - title: A triple root
  - role: original_guided_example
  - question: A triple root
  - setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph.
  - assumptions:
    - Use exactly the stated case givens: Solve x cubed - 3x squared + 3x - 1 = 0.
  - inputs:
    - description: Solve x cubed - 3x squared + 3x - 1 = 0.
  - steps:
    - Item:
      - index: 1
      - expression: x^3-3x^2+3x-1=(x-1)^3
      - reason: Recognize the binomial cube.
    - Item:
      - index: 2
      - expression: x=1\quad\text{with multiplicity }3
      - reason: Three factors can correspond to one distinct value.
  - result:
    - conclusion: x=1\quad\text{with multiplicity }3
  - interpretation: Three factors can correspond to one distinct value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=1\quad\text{with multiplicity }3
  - limits: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The leading cubic coefficient is nonzero.
    - The worked solutions list real roots unless stated otherwise.
    - Repeated roots count multiple times only when multiplicity is requested.
- Item:
  - id: math:example:cubic-equations:case-4
  - title: Only one real root
  - role: original_guided_example
  - question: Only one real root
  - setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph.
  - assumptions:
    - Use exactly the stated case givens: Solve x cubed plus x = 0 over the reals.
  - inputs:
    - description: Solve x cubed plus x = 0 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: x^3+x=x(x^2+1),\quad x^2+1>0
      - reason: Use positivity of the quadratic factor.
    - Item:
      - index: 2
      - expression: x=0
      - reason: The other two complex roots are outside this real solution set.
  - result:
    - conclusion: x=0
  - interpretation: The other two complex roots are outside this real solution set.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=0
  - limits: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The leading cubic coefficient is nonzero.
    - The worked solutions list real roots unless stated otherwise.
    - Repeated roots count multiple times only when multiplicity is requested.
- Item:
  - id: math:example:cubic-equations:case-5
  - title: One double and one simple root
  - role: original_guided_example
  - question: One double and one simple root
  - setting: A calibration discrepancy is modeled by x cubed minus x. Finding every zero identifies all settings where the discrepancy vanishes, rather than only the first setting spotted on a graph.
  - assumptions:
    - Use exactly the stated case givens: Solve x cubed - 3x + 2 = 0.
  - inputs:
    - description: Solve x cubed - 3x + 2 = 0.
  - steps:
    - Item:
      - index: 1
      - expression: x^3-3x+2=(x-1)^2(x+2)
      - reason: Expand the proposed factorization to check it.
    - Item:
      - index: 2
      - expression: x=1\text{ twice},\quad x=-2\text{ once}
      - reason: The factor exponents record the multiplicities.
  - result:
    - conclusion: x=1\text{ twice},\quad x=-2\text{ once}
  - interpretation: The factor exponents record the multiplicities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=1\text{ twice},\quad x=-2\text{ once}
  - limits: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The leading cubic coefficient is nonzero.
    - The worked solutions list real roots unless stated otherwise.
    - Repeated roots count multiple times only when multiplicity is requested.

## Glossary

- Item:
  - id: local-cubic-equations-cubic-polynomial
  - title: Cubic polynomial
  - definition: A polynomial whose highest nonzero degree is three.
  - example: x cubed minus x is cubic.
  - symbols:
    []
- Item:
  - id: local-cubic-equations-simple-root
  - title: Simple root
  - definition: A root whose linear factor occurs once.
  - example: Minus two is a simple root of (x - 1) squared times (x + 2).
  - symbols:
    []
- Item:
  - id: local-cubic-equations-zero-product-property
  - title: Zero-product property
  - definition: Over the reals or a field, a product is zero only if at least one factor is zero.
  - example: x(x - 1) = 0 gives x = 0 or x = 1.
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
  - target: math:concept:algebraic-symbolism
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:roots
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:cubic-equations
- renderer id: cubic-equations-visual-model
- renderer version: 1
- model id: cubic-equations-visual-model
- model revision: 1
- expression id: ast:cubic-equations:expression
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
      - case-1: Three distinct real zeros
      - case-2: A difference of cubes
      - case-3: A triple root
      - case-4: Only one real root
      - case-5: One double and one simple root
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
  - These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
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
  - prompt: How can factoring reveal the roots and repeated roots of a cubic?
  - answer: A cubic polynomial has degree three. Special cubics can be solved by factoring into linear and quadratic factors. Over the complex numbers its roots number three when multiplicity is counted, but its distinct real roots need not number three.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Three distinct real zeros
  - mapping: The cubic has three distinct real roots.
  - limitations: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
  - evidence kind: constructed_example
  - example ref: math:example:cubic-equations:case-1
- Item:
  - context: A difference of cubes
  - mapping: The quadratic factor is positive for real x.
  - limitations: These factorizable examples do not derive a general cubic formula or guarantee that every cubic has three real roots.
  - evidence kind: constructed_example
  - example ref: math:example:cubic-equations:case-2

## Source Refs

- source:local-completion:cubic-equations

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:cubic-equations. [Original offline authoring: Cubic equations](). Locator: content/planning/local-math-completion.json · cubic-equations. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
