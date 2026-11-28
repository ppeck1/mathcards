---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:equality", "id": "math:concept:equality", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:equality", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "384009e55192f0ea10978a008837cb764a117899c50da9d2d1d5a1a926dedf40"}, "purpose": "What does it mean to keep both sides of an equation equal?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "384009e55192f0ea10978a008837cb764a117899c50da9d2d1d5a1a926dedf40", "status": "draft", "title": "Equality", "topics": ["mathematics", "mathematical-language", "equality"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Equality

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:equality; revision 0.1.0-draft. Setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line. Expression: $a=b\implies a+c=b+c$. Conditions required for a defined value (a case may test their violation): All expressions must be defined. Division preserves equivalence only when the divisor is nonzero. Squaring can introduce candidates when reversed. Scope: Preserving truth in one direction does not automatically preserve the complete solution set.

## Schema Version

0.1.0

## Id

math:concept:equality

## Slug

equality

## Type

concept

## Title

Equality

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

- equality

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

What does it mean to keep both sides of an equation equal?

## Meaning

Equality says two expressions denote the same mathematical object. Applying the same well-defined function to equal quantities preserves equality, but reversing that step may require extra conditions. Approximate agreement is a different relation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:variables
- depth:
  []

## Definition

- setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line.
- formal latex: a=b\implies a+c=b+c
- signature:
  - =: exact equality
  - \implies: logical implication
- conditions:
  - All expressions must be defined.
  - Division preserves equivalence only when the divisor is nonzero.
  - Squaring can introduce candidates when reversed.
- domain notes: Preserving truth in one direction does not automatically preserve the complete solution set.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:equality

## Grammar

- pronunciation: Equality
- expression latex: a=b\implies a+c=b+c
- formation rule: Equality says two expressions denote the same mathematical object. Applying the same well-defined function to equal quantities preserves equality, but reversing that step may require extra conditions. Approximate agreement is a different relation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: =
    - role: exact equality
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \implies
    - role: logical implication
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:equality:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a=b\implies a+c=b+c
      - scope ref: scope:equality
  - scopes:
    - Item:
      - id: scope:equality
      - kind: guidedConcept
      - domain condition: All expressions must be defined. Division preserves equivalence only when the divisor is nonzero. Squaring can introduce candidates when reversed.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Preserving truth in one direction does not automatically preserve the complete solution set.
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
  - claim: The equation says the two expressions have one value.
  - status: author-derived guided explanation; review pending
  - conditions: All expressions must be defined. Division preserves equivalence only when the divisor is nonzero. Squaring can introduce candidates when reversed.
  - derivation: 2x+3=11
- Item:
  - claim: Subtracting three preserves equality in both directions.
  - status: author-derived guided explanation; review pending
  - conditions: All expressions must be defined. Division preserves equivalence only when the divisor is nonzero. Squaring can introduce candidates when reversed.
  - derivation: 2x=8
- Item:
  - claim: Division by two is permitted, and substitution checks the result.
  - status: author-derived guided explanation; review pending
  - conditions: All expressions must be defined. Division preserves equivalence only when the divisor is nonzero. Squaring can introduce candidates when reversed.
  - derivation: x=4,\quad2(4)+3=11

## Examples

- Item:
  - id: math:example:equality:case-1
  - title: Undo an addition
  - role: original_guided_example
  - question: Undo an addition
  - setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line.
  - assumptions:
    - Use exactly the stated case givens: Solve x + 5 = 12 over the reals.
  - inputs:
    - description: Solve x + 5 = 12 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: x+5-5=12-5
      - reason: Apply subtraction to both sides.
    - Item:
      - index: 2
      - expression: x=7
      - reason: The same subtraction preserves the equation.
  - result:
    - conclusion: x=7
  - interpretation: The same subtraction preserves the equation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=7
  - limits: Preserving truth in one direction does not automatically preserve the complete solution set.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All expressions must be defined.
    - Division preserves equivalence only when the divisor is nonzero.
    - Squaring can introduce candidates when reversed.
- Item:
  - id: math:example:equality:case-2
  - title: Undo a nonzero multiplier
  - role: original_guided_example
  - question: Undo a nonzero multiplier
  - setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line.
  - assumptions:
    - Use exactly the stated case givens: Solve 3x = 15.
  - inputs:
    - description: Solve 3x = 15.
  - steps:
    - Item:
      - index: 1
      - expression: 3x/3=15/3
      - reason: Check that the divisor is nonzero.
    - Item:
      - index: 2
      - expression: x=5
      - reason: Division by the nonzero number three is reversible.
  - result:
    - conclusion: x=5
  - interpretation: Division by the nonzero number three is reversible.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=5
  - limits: Preserving truth in one direction does not automatically preserve the complete solution set.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All expressions must be defined.
    - Division preserves equivalence only when the divisor is nonzero.
    - Squaring can introduce candidates when reversed.
- Item:
  - id: math:example:equality:case-3
  - title: A zero multiplier
  - role: original_guided_example
  - question: A zero multiplier
  - setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line.
  - assumptions:
    - Use exactly the stated case givens: Solve 0x = 0.
  - inputs:
    - description: Solve 0x = 0.
  - steps:
    - Item:
      - index: 1
      - expression: 0x=0\quad\text{for every real }x
      - reason: Do not divide either side by zero.
    - Item:
      - index: 2
      - expression: x\in\mathbb R
      - reason: The equation does not select one unknown value.
  - result:
    - conclusion: x\in\mathbb R
  - interpretation: The equation does not select one unknown value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\in\mathbb R
  - limits: Preserving truth in one direction does not automatically preserve the complete solution set.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All expressions must be defined.
    - Division preserves equivalence only when the divisor is nonzero.
    - Squaring can introduce candidates when reversed.
- Item:
  - id: math:example:equality:case-4
  - title: Squaring loses information
  - role: original_guided_example
  - question: Squaring loses information
  - setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line.
  - assumptions:
    - Use exactly the stated case givens: Start with x = -2 and square.
  - inputs:
    - description: Start with x = -2 and square.
  - steps:
    - Item:
      - index: 1
      - expression: x=-2\implies x^2=4
      - reason: Compare the solution sets before claiming equivalence.
    - Item:
      - index: 2
      - expression: x^2=4\implies x\in\{-2,2\}
      - reason: The reverse equation has an additional candidate.
  - result:
    - conclusion: x^2=4\implies x\in\{-2,2\}
  - interpretation: The reverse equation has an additional candidate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x^2=4\implies x\in\{-2,2\}
  - limits: Preserving truth in one direction does not automatically preserve the complete solution set.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All expressions must be defined.
    - Division preserves equivalence only when the divisor is nonzero.
    - Squaring can introduce candidates when reversed.
- Item:
  - id: math:example:equality:case-5
  - title: Exact and rounded
  - role: original_guided_example
  - question: Exact and rounded
  - setting: A balanced price equation describes a purchase. Each transformation must keep the same possible purchases, rather than merely produce a convenient next line.
  - assumptions:
    - Use exactly the stated case givens: Compare 1/8 with its decimal and with a rounded tenth.
  - inputs:
    - description: Compare 1/8 with its decimal and with a rounded tenth.
  - steps:
    - Item:
      - index: 1
      - expression: 1/8=0.125,\quad0.1=1/10
      - reason: Convert the finite decimal before comparing.
    - Item:
      - index: 2
      - expression: 1/8\ne0.1
      - reason: The exact decimal equals the fraction; the rounded tenth does not.
  - result:
    - conclusion: 1/8\ne0.1
  - interpretation: The exact decimal equals the fraction; the rounded tenth does not.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 1/8\ne0.1
  - limits: Preserving truth in one direction does not automatically preserve the complete solution set.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All expressions must be defined.
    - Division preserves equivalence only when the divisor is nonzero.
    - Squaring can introduce candidates when reversed.

## Glossary

- Item:
  - id: local-equality-equation
  - title: Equation
  - definition: A statement asserting equality of two expressions.
  - example: 2x + 3 = 11 is an equation with an unknown.
  - symbols:
    []
- Item:
  - id: local-equality-equivalent-equations
  - title: Equivalent equations
  - definition: Equations with the same allowed solutions in the declared domain.
  - example: x + 5 = 12 and x = 7 are equivalent over the reals.
  - symbols:
    []
- Item:
  - id: local-equality-identity
  - title: Identity
  - definition: An equation true for every allowed value of its variables.
  - example: x + 0 = x holds for every real x.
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
  - target: math:concept:variables
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:equality
- renderer id: equality-visual-model
- renderer version: 1
- model id: equality-visual-model
- model revision: 1
- expression id: ast:equality:expression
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
      - case-1: Undo an addition
      - case-2: Undo a nonzero multiplier
      - case-3: A zero multiplier
      - case-4: Squaring loses information
      - case-5: Exact and rounded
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
  - Preserving truth in one direction does not automatically preserve the complete solution set.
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
  - prompt: What does it mean to keep both sides of an equation equal?
  - answer: Equality says two expressions denote the same mathematical object. Applying the same well-defined function to equal quantities preserves equality, but reversing that step may require extra conditions. Approximate agreement is a different relation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Undo an addition
  - mapping: The same subtraction preserves the equation.
  - limitations: Preserving truth in one direction does not automatically preserve the complete solution set.
  - evidence kind: constructed_example
  - example ref: math:example:equality:case-1
- Item:
  - context: Undo a nonzero multiplier
  - mapping: Division by the nonzero number three is reversible.
  - limitations: Preserving truth in one direction does not automatically preserve the complete solution set.
  - evidence kind: constructed_example
  - example ref: math:example:equality:case-2

## Source Refs

- source:local-completion:equality

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:equality. [Original offline authoring: Equality](). Locator: content/planning/local-math-completion.json · equality. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
