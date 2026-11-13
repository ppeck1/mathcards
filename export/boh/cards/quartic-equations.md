---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:quartic-equations", "id": "math:concept:quartic-equations", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:quartic-equations", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b9d3ea46c93d43c0c6b1d9177e9ba335c27cbbb887ac52a94d0021886ac6da31"}, "purpose": "When can a fourth-degree equation become a quadratic in a new variable?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b9d3ea46c93d43c0c6b1d9177e9ba335c27cbbb887ac52a94d0021886ac6da31", "status": "draft", "title": "Quartic equations", "topics": ["mathematics", "algebra", "quartic equations"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Quartic equations

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:quartic-equations; revision 0.1.0-draft. Setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists. Expression: $x^4-5x^2+4=0\iff u^2-5u+4=0,\quad u=x^2\ge0$. Conditions required for a defined value (a case may test their violation): This substitution applies to the displayed even-power quartics, not every quartic. Real solutions require u to be nonnegative. Multiplicity must be checked in the original polynomial. Scope: This is a method for a special quartic family, not a derivation of the general quartic solution.

## Schema Version

0.1.0

## Id

math:concept:quartic-equations

## Slug

quartic-equations

## Type

concept

## Title

Quartic equations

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

- quartic equations

## Branches

- algebra

## Expressive Job

- describe
- relate
- reason

## Purpose

When can a fourth-degree equation become a quadratic in a new variable?

## Meaning

A quartic has degree four. A biquadratic quartic contains only even powers and can be reduced by substituting u = x squared. Over the reals the new variable must remain nonnegative, so not every quadratic root lifts back to a real x.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:quadratic-equation
  - math:concept:roots
- depth:
  []

## Definition

- setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists.
- formal latex: x^4-5x^2+4=0\iff u^2-5u+4=0,\quad u=x^2\ge0
- signature:
  - u: substituted square x squared
  - \pm: both positive and negative choices
- conditions:
  - This substitution applies to the displayed even-power quartics, not every quartic.
  - Real solutions require u to be nonnegative.
  - Multiplicity must be checked in the original polynomial.
- domain notes: This is a method for a special quartic family, not a derivation of the general quartic solution.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:quartic-equations

## Grammar

- pronunciation: Quartic equations
- expression latex: x^4-5x^2+4=0\iff u^2-5u+4=0,\quad u=x^2\ge0
- formation rule: A quartic has degree four. A biquadratic quartic contains only even powers and can be reduced by substituting u = x squared. Over the reals the new variable must remain nonnegative, so not every quadratic root lifts back to a real x.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: u
    - role: substituted square x squared
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \pm
    - role: both positive and negative choices
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:quartic-equations:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x^4-5x^2+4=0\iff u^2-5u+4=0,\quad u=x^2\ge0
      - scope ref: scope:quartic-equations
  - scopes:
    - Item:
      - id: scope:quartic-equations
      - kind: guidedConcept
      - domain condition: This substitution applies to the displayed even-power quartics, not every quartic. Real solutions require u to be nonnegative. Multiplicity must be checked in the original polynomial.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a method for a special quartic family, not a derivation of the general quartic solution.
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
  - claim: Group the even powers through u.
  - status: author-derived guided explanation; review pending
  - conditions: This substitution applies to the displayed even-power quartics, not every quartic. Real solutions require u to be nonnegative. Multiplicity must be checked in the original polynomial.
  - derivation: u=x^2,\quad x^4=u^2
- Item:
  - claim: The transformed factors select u = 1 or 4.
  - status: author-derived guided explanation; review pending
  - conditions: This substitution applies to the displayed even-power quartics, not every quartic. Real solutions require u to be nonnegative. Multiplicity must be checked in the original polynomial.
  - derivation: (u-1)(u-4)=0
- Item:
  - claim: Each positive u supplies two real signs.
  - status: author-derived guided explanation; review pending
  - conditions: This substitution applies to the displayed even-power quartics, not every quartic. Real solutions require u to be nonnegative. Multiplicity must be checked in the original polynomial.
  - derivation: x\in\{-2,-1,1,2\}

## Examples

- Item:
  - id: math:example:quartic-equations:case-1
  - title: Four real values
  - role: original_guided_example
  - question: Four real values
  - setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists.
  - assumptions:
    - Use exactly the stated case givens: Solve x to the fourth - 5x squared + 4 = 0.
  - inputs:
    - description: Solve x to the fourth - 5x squared + 4 = 0.
  - steps:
    - Item:
      - index: 1
      - expression: u^2-5u+4=(u-1)(u-4)=0
      - reason: Solve for u, then solve x squared = u.
    - Item:
      - index: 2
      - expression: x\in\{-2,-1,1,2\}
      - reason: Both quadratic roots are positive and each lifts to two signs.
  - result:
    - conclusion: x\in\{-2,-1,1,2\}
  - interpretation: Both quadratic roots are positive and each lifts to two signs.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\in\{-2,-1,1,2\}
  - limits: This is a method for a special quartic family, not a derivation of the general quartic solution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - This substitution applies to the displayed even-power quartics, not every quartic.
    - Real solutions require u to be nonnegative.
    - Multiplicity must be checked in the original polynomial.
- Item:
  - id: math:example:quartic-equations:case-2
  - title: Discard a negative square
  - role: original_guided_example
  - question: Discard a negative square
  - setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists.
  - assumptions:
    - Use exactly the stated case givens: Solve x to the fourth - 1 = 0 over the reals.
  - inputs:
    - description: Solve x to the fourth - 1 = 0 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: u^2-1=0\implies u\in\{-1,1\}
      - reason: Apply the nonnegative substitution constraint.
    - Item:
      - index: 2
      - expression: x\in\{-1,1\}
      - reason: The candidate u = -1 cannot equal a real square.
  - result:
    - conclusion: x\in\{-1,1\}
  - interpretation: The candidate u = -1 cannot equal a real square.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\in\{-1,1\}
  - limits: This is a method for a special quartic family, not a derivation of the general quartic solution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - This substitution applies to the displayed even-power quartics, not every quartic.
    - Real solutions require u to be nonnegative.
    - Multiplicity must be checked in the original polynomial.
- Item:
  - id: math:example:quartic-equations:case-3
  - title: No real zero
  - role: original_guided_example
  - question: No real zero
  - setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists.
  - assumptions:
    - Use exactly the stated case givens: Solve x to the fourth + 1 = 0 over the reals.
  - inputs:
    - description: Solve x to the fourth + 1 = 0 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: x^4=(x^2)^2\ge0
      - reason: Use positivity rather than forcing a real radical.
    - Item:
      - index: 2
      - expression: x^4+1\ge1>0
      - reason: There is no real root.
  - result:
    - conclusion: x^4+1\ge1>0
  - interpretation: There is no real root.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x^4+1\ge1>0
  - limits: This is a method for a special quartic family, not a derivation of the general quartic solution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - This substitution applies to the displayed even-power quartics, not every quartic.
    - Real solutions require u to be nonnegative.
    - Multiplicity must be checked in the original polynomial.
- Item:
  - id: math:example:quartic-equations:case-4
  - title: Repeated roots
  - role: original_guided_example
  - question: Repeated roots
  - setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists.
  - assumptions:
    - Use exactly the stated case givens: Solve (x squared - 1) squared = 0.
  - inputs:
    - description: Solve (x squared - 1) squared = 0.
  - steps:
    - Item:
      - index: 1
      - expression: (x^2-1)^2=(x-1)^2(x+1)^2
      - reason: Factor fully to read repeated factors.
    - Item:
      - index: 2
      - expression: x=\pm1\quad\text{each with multiplicity }2
      - reason: Two distinct values account for all four complex-root multiplicities.
  - result:
    - conclusion: x=\pm1\quad\text{each with multiplicity }2
  - interpretation: Two distinct values account for all four complex-root multiplicities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=\pm1\quad\text{each with multiplicity }2
  - limits: This is a method for a special quartic family, not a derivation of the general quartic solution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - This substitution applies to the displayed even-power quartics, not every quartic.
    - Real solutions require u to be nonnegative.
    - Multiplicity must be checked in the original polynomial.
- Item:
  - id: math:example:quartic-equations:case-5
  - title: A zero square
  - role: original_guided_example
  - question: A zero square
  - setting: A symmetric calibration rule uses only even powers of a setting. Substitute its squared setting to reduce the calculation, then restore both possible signs only where a real square root exists.
  - assumptions:
    - Use exactly the stated case givens: Solve x to the fourth - 4x squared = 0.
  - inputs:
    - description: Solve x to the fourth - 4x squared = 0.
  - steps:
    - Item:
      - index: 1
      - expression: x^4-4x^2=x^2(x-2)(x+2)
      - reason: Inspect the original factors after substitution.
    - Item:
      - index: 2
      - expression: x=0\text{ twice},\quad x=\pm2\text{ once each}
      - reason: The zero u value lifts to one real value with multiplicity two.
  - result:
    - conclusion: x=0\text{ twice},\quad x=\pm2\text{ once each}
  - interpretation: The zero u value lifts to one real value with multiplicity two.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=0\text{ twice},\quad x=\pm2\text{ once each}
  - limits: This is a method for a special quartic family, not a derivation of the general quartic solution.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - This substitution applies to the displayed even-power quartics, not every quartic.
    - Real solutions require u to be nonnegative.
    - Multiplicity must be checked in the original polynomial.

## Glossary

- Item:
  - id: local-quartic-equations-quartic-polynomial
  - title: Quartic polynomial
  - definition: A polynomial of degree four.
  - example: x to the fourth minus one is quartic.
  - symbols:
    []
- Item:
  - id: local-quartic-equations-biquadratic-form
  - title: Biquadratic form
  - definition: A quartic expression using only the fourth power, square, and constant terms.
  - example: x to the fourth - 5x squared + 4 has this form.
  - symbols:
    []
- Item:
  - id: local-quartic-equations-lifting-a-solution
  - title: Lifting a solution
  - definition: Recovering allowed original-variable values from a substituted-variable solution.
  - example: u = 4 lifts to x = -2 and x = 2.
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
  - target: math:concept:quadratic-equation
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

- component id: component:quartic-equations
- renderer id: quartic-equations-visual-model
- renderer version: 1
- model id: quartic-equations-visual-model
- model revision: 1
- expression id: ast:quartic-equations:expression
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
      - case-1: Four real values
      - case-2: Discard a negative square
      - case-3: No real zero
      - case-4: Repeated roots
      - case-5: A zero square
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
  - This is a method for a special quartic family, not a derivation of the general quartic solution.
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
  - prompt: When can a fourth-degree equation become a quadratic in a new variable?
  - answer: A quartic has degree four. A biquadratic quartic contains only even powers and can be reduced by substituting u = x squared. Over the reals the new variable must remain nonnegative, so not every quadratic root lifts back to a real x.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Four real values
  - mapping: Both quadratic roots are positive and each lifts to two signs.
  - limitations: This is a method for a special quartic family, not a derivation of the general quartic solution.
  - evidence kind: constructed_example
  - example ref: math:example:quartic-equations:case-1
- Item:
  - context: Discard a negative square
  - mapping: The candidate u = -1 cannot equal a real square.
  - limitations: This is a method for a special quartic family, not a derivation of the general quartic solution.
  - evidence kind: constructed_example
  - example ref: math:example:quartic-equations:case-2

## Source Refs

- source:local-completion:quartic-equations

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:quartic-equations. [Original offline authoring: Quartic equations](). Locator: content/planning/local-math-completion.json · quartic-equations. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
