---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:galois-theory", "id": "math:concept:galois-theory", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:galois-theory", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "c18d7bf5b5c504e128ed85bafdbc84945812ed3803c05c45d4addfb00bb43a28"}, "purpose": "Which root swaps preserve all the arithmetic in a field?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "c18d7bf5b5c504e128ed85bafdbc84945812ed3803c05c45d4addfb00bb43a28", "status": "draft", "title": "Galois theory", "topics": ["mathematics", "algebra", "galois theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Galois theory

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:galois-theory; revision 0.1.0-draft. Setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels. Expression: $\sigma(a+b\sqrt2)=a-b\sqrt2\quad(a,b\in\mathbb Q)$. Conditions required for a defined value (a case may test their violation): The base field is the rational numbers and is fixed pointwise. The example is a finite quadratic splitting field in characteristic zero. An automorphism must preserve both addition and multiplication and be bijective. Scope: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.

## Schema Version

0.1.0

## Id

math:concept:galois-theory

## Slug

galois-theory

## Type

concept

## Title

Galois theory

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

- galois theory

## Branches

- algebra

## Expressive Job

- describe
- relate
- reason

## Purpose

Which root swaps preserve all the arithmetic in a field?

## Meaning

Galois theory studies field extensions through automorphisms that fix a specified base field. In the quadratic extension of the rationals obtained by adjoining the square root of two, such a map must send that root to another solution of its polynomial and preserve sums and products.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:algebraic-structures
  - math:concept:roots
- depth:
  []

## Definition

- setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels.
- formal latex: \sigma(a+b\sqrt2)=a-b\sqrt2\quad(a,b\in\mathbb Q)
- signature:
  - \mathbb Q(\sqrt2): field of numbers a + b square root of two with rational a,b
  - \sigma: the conjugation automorphism here
- conditions:
  - The base field is the rational numbers and is fixed pointwise.
  - The example is a finite quadratic splitting field in characteristic zero.
  - An automorphism must preserve both addition and multiplication and be bijective.
- domain notes: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:galois-theory

## Grammar

- pronunciation: Galois theory
- expression latex: \sigma(a+b\sqrt2)=a-b\sqrt2\quad(a,b\in\mathbb Q)
- formation rule: Galois theory studies field extensions through automorphisms that fix a specified base field. In the quadratic extension of the rationals obtained by adjoining the square root of two, such a map must send that root to another solution of its polynomial and preserve sums and products.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mathbb Q(\sqrt2)
    - role: field of numbers a + b square root of two with rational a,b
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sigma
    - role: the conjugation automorphism here
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:galois-theory:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \sigma(a+b\sqrt2)=a-b\sqrt2\quad(a,b\in\mathbb Q)
      - scope ref: scope:galois-theory
  - scopes:
    - Item:
      - id: scope:galois-theory
      - kind: guidedConcept
      - domain condition: The base field is the rational numbers and is fixed pointwise. The example is a finite quadratic splitting field in characteristic zero. An automorphism must preserve both addition and multiplication and be bijective.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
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
  - claim: Numbers in the extension have a rational part and a square-root part.
  - status: author-derived guided explanation; review pending
  - conditions: The base field is the rational numbers and is fixed pointwise. The example is a finite quadratic splitting field in characteristic zero. An automorphism must preserve both addition and multiplication and be bijective.
  - derivation: a+b\sqrt2
- Item:
  - claim: Fixing two forces the image of its square root to square to two.
  - status: author-derived guided explanation; review pending
  - conditions: The base field is the rational numbers and is fixed pointwise. The example is a finite quadratic splitting field in characteristic zero. An automorphism must preserve both addition and multiplication and be bijective.
  - derivation: \sigma(\sqrt2)^2=\sigma(2)=2
- Item:
  - claim: Negating the square-root part preserves field operations and applying it twice restores the input.
  - status: author-derived guided explanation; review pending
  - conditions: The base field is the rational numbers and is fixed pointwise. The example is a finite quadratic splitting field in characteristic zero. An automorphism must preserve both addition and multiplication and be bijective.
  - derivation: \sigma^2=\mathrm{id}

## Examples

- Item:
  - id: math:example:galois-theory:case-1
  - title: Conjugate one element
  - role: original_guided_example
  - question: Conjugate one element
  - setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels.
  - assumptions:
    - Use exactly the stated case givens: Take z = 3 + 2 square root of two.
  - inputs:
    - description: Take z = 3 + 2 square root of two.
  - steps:
    - Item:
      - index: 1
      - expression: \sigma(3+2\sqrt2)=3-2\sqrt2
      - reason: Apply the sign change twice.
    - Item:
      - index: 2
      - expression: \sigma^2(3+2\sqrt2)=3+2\sqrt2
      - reason: The nontrivial root swap is reversible.
  - result:
    - conclusion: \sigma^2(3+2\sqrt2)=3+2\sqrt2
  - interpretation: The nontrivial root swap is reversible.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sigma^2(3+2\sqrt2)=3+2\sqrt2
  - limits: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The base field is the rational numbers and is fixed pointwise.
    - The example is a finite quadratic splitting field in characteristic zero.
    - An automorphism must preserve both addition and multiplication and be bijective.
- Item:
  - id: math:example:galois-theory:case-2
  - title: Preserve a product
  - role: original_guided_example
  - question: Preserve a product
  - setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels.
  - assumptions:
    - Use exactly the stated case givens: Multiply 1 + square root of two by 1 - square root of two.
  - inputs:
    - description: Multiply 1 + square root of two by 1 - square root of two.
  - steps:
    - Item:
      - index: 1
      - expression: (1+\sqrt2)(1-\sqrt2)=1-2=-1
      - reason: Distribute and use that conjugation fixes rationals.
    - Item:
      - index: 2
      - expression: \sigma(-1)=-1
      - reason: Swapping the factors preserves their rational product.
  - result:
    - conclusion: \sigma(-1)=-1
  - interpretation: Swapping the factors preserves their rational product.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sigma(-1)=-1
  - limits: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The base field is the rational numbers and is fixed pointwise.
    - The example is a finite quadratic splitting field in characteristic zero.
    - An automorphism must preserve both addition and multiplication and be bijective.
- Item:
  - id: math:example:galois-theory:case-3
  - title: Fix the base field
  - role: original_guided_example
  - question: Fix the base field
  - setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels.
  - assumptions:
    - Use exactly the stated case givens: Conjugate the rational number 7/3.
  - inputs:
    - description: Conjugate the rational number 7/3.
  - steps:
    - Item:
      - index: 1
      - expression: 7/3=7/3+0\sqrt2
      - reason: The square-root coefficient is zero.
    - Item:
      - index: 2
      - expression: \sigma(7/3)=7/3
      - reason: The base field is fixed pointwise.
  - result:
    - conclusion: \sigma(7/3)=7/3
  - interpretation: The base field is fixed pointwise.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sigma(7/3)=7/3
  - limits: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The base field is the rational numbers and is fixed pointwise.
    - The example is a finite quadratic splitting field in characteristic zero.
    - An automorphism must preserve both addition and multiplication and be bijective.
- Item:
  - id: math:example:galois-theory:case-4
  - title: Reject an arbitrary image
  - role: original_guided_example
  - question: Reject an arbitrary image
  - setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels.
  - assumptions:
    - Use exactly the stated case givens: Try to send square root of two to zero while fixing rationals.
  - inputs:
    - description: Try to send square root of two to zero while fixing rationals.
  - steps:
    - Item:
      - index: 1
      - expression: 0^2=0\ne2
      - reason: Apply preservation of multiplication and of the base constant two.
    - Item:
      - index: 2
      - expression: \sigma(\sqrt2)\ne0
      - reason: A root cannot be sent to a value that breaks its polynomial equation.
  - result:
    - conclusion: \sigma(\sqrt2)\ne0
  - interpretation: A root cannot be sent to a value that breaks its polynomial equation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sigma(\sqrt2)\ne0
  - limits: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The base field is the rational numbers and is fixed pointwise.
    - The example is a finite quadratic splitting field in characteristic zero.
    - An automorphism must preserve both addition and multiplication and be bijective.
- Item:
  - id: math:example:galois-theory:case-5
  - title: A second quadratic field
  - role: original_guided_example
  - question: A second quadratic field
  - setting: Two encodings of diagonal lengths use the positive or negative square root of two. Test whether the substitution preserves every field calculation rather than merely swapping two labels.
  - assumptions:
    - Use exactly the stated case givens: Use Q(square root of three) and z = 2 - square root of three.
  - inputs:
    - description: Use Q(square root of three) and z = 2 - square root of three.
  - steps:
    - Item:
      - index: 1
      - expression: \tau(2-\sqrt3)=2+\sqrt3
      - reason: Check the arithmetic in this separately specified field.
    - Item:
      - index: 2
      - expression: (2-\sqrt3)(2+\sqrt3)=1
      - reason: The analogous conjugation preserves the quadratic relation square root of three squared = three.
  - result:
    - conclusion: (2-\sqrt3)(2+\sqrt3)=1
  - interpretation: The analogous conjugation preserves the quadratic relation square root of three squared = three.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (2-\sqrt3)(2+\sqrt3)=1
  - limits: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The base field is the rational numbers and is fixed pointwise.
    - The example is a finite quadratic splitting field in characteristic zero.
    - An automorphism must preserve both addition and multiplication and be bijective.

## Glossary

- Item:
  - id: local-galois-theory-field-extension
  - title: Field extension
  - definition: A field containing a specified smaller field with the same operations.
  - example: The rational numbers sit inside Q(square root of two).
  - symbols:
    []
- Item:
  - id: local-galois-theory-field-automorphism
  - title: Field automorphism
  - definition: A bijection of a field preserving addition, multiplication, and the multiplicative identity.
  - example: Conjugation sends a + b square root of two to a - b square root of two.
  - symbols:
    []
- Item:
  - id: local-galois-theory-base-field
  - title: Base field
  - definition: The designated field whose elements the considered automorphisms must fix.
  - example: The base field is Q in this example.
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
  - target: math:concept:algebraic-structures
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

- component id: component:galois-theory
- renderer id: galois-theory-visual-model
- renderer version: 1
- model id: galois-theory-visual-model
- model revision: 1
- expression id: ast:galois-theory:expression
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
      - case-1: Conjugate one element
      - case-2: Preserve a product
      - case-3: Fix the base field
      - case-4: Reject an arbitrary image
      - case-5: A second quadratic field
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
  - The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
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
  - prompt: Which root swaps preserve all the arithmetic in a field?
  - answer: Galois theory studies field extensions through automorphisms that fix a specified base field. In the quadratic extension of the rationals obtained by adjoining the square root of two, such a map must send that root to another solution of its polynomial and preserve sums and products.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Conjugate one element
  - mapping: The nontrivial root swap is reversible.
  - limitations: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
  - evidence kind: constructed_example
  - example ref: math:example:galois-theory:case-1
- Item:
  - context: Preserve a product
  - mapping: Swapping the factors preserves their rational product.
  - limitations: The quadratic example does not prove the general subgroup–fixed-field correspondence or the radical-solvability criterion. An arbitrary permutation of roots need not be a field automorphism.
  - evidence kind: constructed_example
  - example ref: math:example:galois-theory:case-2

## Source Refs

- source:local-completion:galois-theory

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:galois-theory. [Original offline authoring: Galois theory](). Locator: content/planning/local-math-completion.json · galois-theory. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
