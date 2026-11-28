---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:mechanical-computation", "id": "math:concept:mechanical-computation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:mechanical-computation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f0334c1e01070896c74c567083c6a38b33f970a29c6de9ade982def67713c43e"}, "purpose": "How can a physical state carry an arithmetic operation?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f0334c1e01070896c74c567083c6a38b33f970a29c6de9ade982def67713c43e", "status": "draft", "title": "Mechanical computation", "topics": ["mathematics", "computation", "mechanical computation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Mechanical computation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:mechanical-computation; revision 0.1.0-draft. Setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry. Expression: $n=10q+r,\qquad 0\le r<10$. Conditions required for a defined value (a case may test their violation): Wheel positions represent decimal digits exactly in this toy mechanism. Carries and borrows propagate correctly between adjacent positions. Friction, tolerance, timing, wear, and device-specific construction are outside the model. Scope: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.

## Schema Version

0.1.0

## Id

math:concept:mechanical-computation

## Slug

mechanical-computation

## Type

concept

## Title

Mechanical computation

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

- mechanical computation

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a physical state carry an arithmetic operation?

## Meaning

A mechanical calculator represents discrete values with physical positions and uses constrained motions to implement arithmetic rules. A decimal carry links two positions: when one digit passes nine, it returns to zero and advances the next position. This is an abstract mechanism lesson, not a reconstruction of a named historical device.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:numeral-system
- depth:
  []

## Definition

- setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry.
- formal latex: n=10q+r,\qquad 0\le r<10
- signature:
  - n: total represented by a digit operation
  - q: carry into the next position
  - r: remaining decimal digit
- conditions:
  - Wheel positions represent decimal digits exactly in this toy mechanism.
  - Carries and borrows propagate correctly between adjacent positions.
  - Friction, tolerance, timing, wear, and device-specific construction are outside the model.
- domain notes: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:mechanical-computation

## Grammar

- pronunciation: Mechanical computation
- expression latex: n=10q+r,\qquad 0\le r<10
- formation rule: A mechanical calculator represents discrete values with physical positions and uses constrained motions to implement arithmetic rules. A decimal carry links two positions: when one digit passes nine, it returns to zero and advances the next position. This is an abstract mechanism lesson, not a reconstruction of a named historical device.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n
    - role: total represented by a digit operation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: q
    - role: carry into the next position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r
    - role: remaining decimal digit
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:mechanical-computation:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: n=10q+r,\qquad 0\le r<10
      - scope ref: scope:mechanical-computation
  - scopes:
    - Item:
      - id: scope:mechanical-computation
      - kind: guidedConcept
      - domain condition: Wheel positions represent decimal digits exactly in this toy mechanism. Carries and borrows propagate correctly between adjacent positions. Friction, tolerance, timing, wear, and device-specific construction are outside the model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: Each wheel contributes a digit times a place value.
  - status: author-derived guided explanation; review pending
  - conditions: Wheel positions represent decimal digits exactly in this toy mechanism. Carries and borrows propagate correctly between adjacent positions. Friction, tolerance, timing, wear, and device-specific construction are outside the model.
  - derivation: 48=4\cdot10+8
- Item:
  - claim: Separate a digit total into tens and a remainder.
  - status: author-derived guided explanation; review pending
  - conditions: Wheel positions represent decimal digits exactly in this toy mechanism. Carries and borrows propagate correctly between adjacent positions. Friction, tolerance, timing, wear, and device-specific construction are outside the model.
  - derivation: 8+7=10\cdot1+5
- Item:
  - claim: Transfer the carry and combine the digits.
  - status: author-derived guided explanation; review pending
  - conditions: Wheel positions represent decimal digits exactly in this toy mechanism. Carries and borrows propagate correctly between adjacent positions. Friction, tolerance, timing, wear, and device-specific construction are outside the model.
  - derivation: 48+7=55

## Examples

- Item:
  - id: math:example:mechanical-computation:case-1
  - title: The first carry
  - role: original_guided_example
  - question: The first carry
  - setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry.
  - assumptions:
    - Use exactly the stated case givens: Units wheel at 9; add 1.
  - inputs:
    - description: Units wheel at 9; add 1.
  - steps:
    - Item:
      - index: 1
      - expression: 9+1=10
      - reason: The units total reaches the base.
    - Item:
      - index: 2
      - expression: 10=10×1+0
      - reason: Separate one carry from the remaining digit.
  - result:
    - conclusion: Display becomes 10.
  - interpretation: Physical movement must transmit the carry to preserve the value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Display becomes 10.
  - limits: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Wheel positions represent decimal digits exactly in this toy mechanism.
    - Carries and borrows propagate correctly between adjacent positions.
    - Friction, tolerance, timing, wear, and device-specific construction are outside the model.
- Item:
  - id: math:example:mechanical-computation:case-2
  - title: Carry into tens
  - role: original_guided_example
  - question: Carry into tens
  - setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry.
  - assumptions:
    - Use exactly the stated case givens: Start at 48; add 7.
  - inputs:
    - description: Start at 48; add 7.
  - steps:
    - Item:
      - index: 1
      - expression: 8+7=15: units 5, carry 1
      - reason: Resolve the units wheel first.
    - Item:
      - index: 2
      - expression: 4+1=5 tens
      - reason: Transfer the carry to the tens wheel.
  - result:
    - conclusion: 48+7=55.
  - interpretation: One local overflow changes two displayed digits.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 48+7=55.
  - limits: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Wheel positions represent decimal digits exactly in this toy mechanism.
    - Carries and borrows propagate correctly between adjacent positions.
    - Friction, tolerance, timing, wear, and device-specific construction are outside the model.
- Item:
  - id: math:example:mechanical-computation:case-3
  - title: Borrow across zeroes
  - role: original_guided_example
  - question: Borrow across zeroes
  - setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry.
  - assumptions:
    - Use exactly the stated case givens: Start at 1000; subtract 1.
  - inputs:
    - description: Start at 1000; subtract 1.
  - steps:
    - Item:
      - index: 1
      - expression: 1000=900+90+10
      - reason: Regroup place values so the units place can borrow.
    - Item:
      - index: 2
      - expression: 900+90+(10−1)=999
      - reason: Subtract after the borrow chain.
  - result:
    - conclusion: Display becomes 999.
  - interpretation: A borrow propagates across intermediate zero positions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Display becomes 999.
  - limits: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Wheel positions represent decimal digits exactly in this toy mechanism.
    - Carries and borrows propagate correctly between adjacent positions.
    - Friction, tolerance, timing, wear, and device-specific construction are outside the model.
- Item:
  - id: math:example:mechanical-computation:case-4
  - title: Repeated addition
  - role: original_guided_example
  - question: Repeated addition
  - setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry.
  - assumptions:
    - Use exactly the stated case givens: Add 3 four times, starting at zero.
  - inputs:
    - description: Add 3 four times, starting at zero.
  - steps:
    - Item:
      - index: 1
      - expression: 0+3+3=6
      - reason: Two operations have been accumulated.
    - Item:
      - index: 2
      - expression: 6+3+3=12
      - reason: Two more operations complete the count.
  - result:
    - conclusion: 3×4=12.
  - interpretation: A mechanism can implement multiplication through repeated addition.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 3×4=12.
  - limits: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Wheel positions represent decimal digits exactly in this toy mechanism.
    - Carries and borrows propagate correctly between adjacent positions.
    - Friction, tolerance, timing, wear, and device-specific construction are outside the model.
- Item:
  - id: math:example:mechanical-computation:case-5
  - title: Quotient and remainder
  - role: original_guided_example
  - question: Quotient and remainder
  - setting: A counter has decimal wheels for units, tens, and hundreds. Follow one incoming turn as it changes a wheel and, when necessary, travels to the next wheel as a carry.
  - assumptions:
    - Use exactly the stated case givens: Divide 17 into groups of 5.
  - inputs:
    - description: Divide 17 into groups of 5.
  - steps:
    - Item:
      - index: 1
      - expression: 17−5−5−5=2
      - reason: Three complete groups can be removed.
    - Item:
      - index: 2
      - expression: 17=3×5+2; 0≤2<5
      - reason: The remainder is smaller than one group.
  - result:
    - conclusion: Quotient 3, remainder 2.
  - interpretation: The arithmetic invariant matters more than the material used for the register.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Quotient 3, remainder 2.
  - limits: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Wheel positions represent decimal digits exactly in this toy mechanism.
    - Carries and borrows propagate correctly between adjacent positions.
    - Friction, tolerance, timing, wear, and device-specific construction are outside the model.

## Glossary

- Item:
  - id: local-mechanical-computation-register
  - title: Register
  - definition: A physical or logical location that stores a represented value.
  - example: Three digit wheels form a decimal register.
  - symbols:
    []
- Item:
  - id: local-mechanical-computation-carry-link
  - title: Carry linkage
  - definition: A mechanism that transfers overflow into the next place value.
  - example: A units overflow advances the tens wheel.
  - symbols:
    []
- Item:
  - id: local-mechanical-computation-borrow
  - title: Borrow
  - definition: Regrouping one higher place value into lower place values for subtraction.
  - example: One ten becomes ten units.
  - symbols:
    []
- Item:
  - id: local-mechanical-computation-representation
  - title: Representation
  - definition: A rule connecting physical states or written marks to meanings.
  - example: A wheel at position four represents digit 4.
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
  - target: math:concept:numeral-system
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:mechanical-computation
- renderer id: mechanical-computation-visual-model
- renderer version: 1
- model id: mechanical-computation-visual-model
- model revision: 1
- expression id: ast:mechanical-computation:expression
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
      - case-1: The first carry
      - case-2: Carry into tens
      - case-3: Borrow across zeroes
      - case-4: Repeated addition
      - case-5: Quotient and remainder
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
  - A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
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
  - prompt: How can a physical state carry an arithmetic operation?
  - answer: A mechanical calculator represents discrete values with physical positions and uses constrained motions to implement arithmetic rules. A decimal carry links two positions: when one digit passes nine, it returns to zero and advances the next position. This is an abstract mechanism lesson, not a reconstruction of a named historical device.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: The first carry
  - mapping: Physical movement must transmit the carry to preserve the value.
  - limitations: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
  - evidence kind: constructed_example
  - example ref: math:example:mechanical-computation:case-1
- Item:
  - context: Carry into tens
  - mapping: One local overflow changes two displayed digits.
  - limitations: A correct abstract carry rule does not validate an actual mechanical implementation. Historical attribution, dates, and device genealogy require original-source review.
  - evidence kind: constructed_example
  - example ref: math:example:mechanical-computation:case-2

## Source Refs

- source:local-completion:mechanical-computation

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:mechanical-computation. [Original offline authoring: Mechanical computation](). Locator: content/planning/local-systems-completion.json · mechanical-computation. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
