---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:negative-numbers", "id": "math:concept:negative-numbers", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:negative-numbers", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "33cfb971e89f914e8ed1a378ad10cf50154ea58db60ca0ffc49edfd37b0d8282"}, "purpose": "How can a signed quantity record direction or a deficit?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "33cfb971e89f914e8ed1a378ad10cf50154ea58db60ca0ffc49edfd37b0d8282", "status": "draft", "title": "Negative numbers", "topics": ["mathematics", "number-theory", "negative numbers"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Negative numbers

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:negative-numbers; revision 0.1.0-draft. Setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle. Expression: $x+(-x)=0,\qquad(-a)(-b)=ab$. Conditions required for a defined value (a case may test their violation): Choose the reference zero, unit, and positive direction before interpreting a sign. All products follow ordinary real-number laws. A negative balance is a modeled deficit, not a negative number of physical objects present. Scope: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.

## Schema Version

0.1.0

## Id

math:concept:negative-numbers

## Slug

negative-numbers

## Type

concept

## Title

Negative numbers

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

- negative numbers

## Branches

- number-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a signed quantity record direction or a deficit?

## Meaning

A negative real number lies below zero in the usual order. It can represent a deficit or displacement relative to a chosen positive direction. Its additive inverse cancels it, and the multiplication sign rules are forced by distributivity and the real-number laws.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:zero
  - math:concept:arithmetic-operators
- depth:
  []

## Definition

- setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle.
- formal latex: x+(-x)=0,\qquad(-a)(-b)=ab
- signature:
  - x: real signed quantity
  - a: real number in the sign identity
  - b: second real number in that identity
- conditions:
  - Choose the reference zero, unit, and positive direction before interpreting a sign.
  - All products follow ordinary real-number laws.
  - A negative balance is a modeled deficit, not a negative number of physical objects present.
- domain notes: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:negative-numbers

## Grammar

- pronunciation: Negative numbers
- expression latex: x+(-x)=0,\qquad(-a)(-b)=ab
- formation rule: A negative real number lies below zero in the usual order. It can represent a deficit or displacement relative to a chosen positive direction. Its additive inverse cancels it, and the multiplication sign rules are forced by distributivity and the real-number laws.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: real signed quantity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: real number in the sign identity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: second real number in that identity
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:negative-numbers:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x+(-x)=0,\qquad(-a)(-b)=ab
      - scope ref: scope:negative-numbers
  - scopes:
    - Item:
      - id: scope:negative-numbers
      - kind: guidedConcept
      - domain condition: Choose the reference zero, unit, and positive direction before interpreting a sign. All products follow ordinary real-number laws. A negative balance is a modeled deficit, not a negative number of physical objects present.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.

## Properties

- Item:
  - claim: Seven deliveries and ten removals produce a deficit of three.
  - status: author-derived guided explanation; review pending
  - conditions: Choose the reference zero, unit, and positive direction before interpreting a sign. All products follow ordinary real-number laws. A negative balance is a modeled deficit, not a negative number of physical objects present.
  - derivation: 7+(-10)=-3
- Item:
  - claim: Adding the opposite signed quantity returns to zero.
  - status: author-derived guided explanation; review pending
  - conditions: Choose the reference zero, unit, and positive direction before interpreting a sign. All products follow ordinary real-number laws. A negative balance is a modeled deficit, not a negative number of physical objects present.
  - derivation: -3+3=0
- Item:
  - claim: Distribution forces two negatives to multiply positively.
  - status: author-derived guided explanation; review pending
  - conditions: Choose the reference zero, unit, and positive direction before interpreting a sign. All products follow ordinary real-number laws. A negative balance is a modeled deficit, not a negative number of physical objects present.
  - derivation: 0=(-3)(4-4)=-12+(-3)(-4)

## Examples

- Item:
  - id: math:example:negative-numbers:case-1
  - title: A warming reading
  - role: original_guided_example
  - question: A warming reading
  - setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle.
  - assumptions:
    - Use exactly the stated case givens: Temperature changes from -3 degrees by +5 degrees in the same scale.
  - inputs:
    - description: Temperature changes from -3 degrees by +5 degrees in the same scale.
  - steps:
    - Item:
      - index: 1
      - expression: -3+5=2
      - reason: Add the signed change.
    - Item:
      - index: 2
      - expression: \text{final reading}=2
      - reason: A positive change can cross the reference zero.
  - result:
    - conclusion: \text{final reading}=2
  - interpretation: A positive change can cross the reference zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{final reading}=2
  - limits: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Choose the reference zero, unit, and positive direction before interpreting a sign.
    - All products follow ordinary real-number laws.
    - A negative balance is a modeled deficit, not a negative number of physical objects present.
- Item:
  - id: math:example:negative-numbers:case-2
  - title: A ledger deficit
  - role: original_guided_example
  - question: A ledger deficit
  - setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle.
  - assumptions:
    - Use exactly the stated case givens: Begin at zero, receive 7, then remove 10 in the modeled balance.
  - inputs:
    - description: Begin at zero, receive 7, then remove 10 in the modeled balance.
  - steps:
    - Item:
      - index: 1
      - expression: 0+7-10=-3
      - reason: Keep credits and debits with their chosen signs.
    - Item:
      - index: 2
      - expression: \text{balance}=-3
      - reason: The signed balance records a deficit of three.
  - result:
    - conclusion: \text{balance}=-3
  - interpretation: The signed balance records a deficit of three.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{balance}=-3
  - limits: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Choose the reference zero, unit, and positive direction before interpreting a sign.
    - All products follow ordinary real-number laws.
    - A negative balance is a modeled deficit, not a negative number of physical objects present.
- Item:
  - id: math:example:negative-numbers:case-3
  - title: Directed motion
  - role: original_guided_example
  - question: Directed motion
  - setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle.
  - assumptions:
    - Use exactly the stated case givens: Move four metres left, then one metre right.
  - inputs:
    - description: Move four metres left, then one metre right.
  - steps:
    - Item:
      - index: 1
      - expression: -4+1=-3
      - reason: Take rightward as positive.
    - Item:
      - index: 2
      - expression: \text{displacement}=-3\ \mathrm m
      - reason: The final displacement is three metres left of the start.
  - result:
    - conclusion: \text{displacement}=-3\ \mathrm m
  - interpretation: The final displacement is three metres left of the start.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{displacement}=-3\ \mathrm m
  - limits: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Choose the reference zero, unit, and positive direction before interpreting a sign.
    - All products follow ordinary real-number laws.
    - A negative balance is a modeled deficit, not a negative number of physical objects present.
- Item:
  - id: math:example:negative-numbers:case-4
  - title: Repeated negative change
  - role: original_guided_example
  - question: Repeated negative change
  - setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle.
  - assumptions:
    - Use exactly the stated case givens: Apply a change of -3 units four times.
  - inputs:
    - description: Apply a change of -3 units four times.
  - steps:
    - Item:
      - index: 1
      - expression: 4(-3)=-3-3-3-3
      - reason: Expand repeated addition.
    - Item:
      - index: 2
      - expression: 4(-3)=-12
      - reason: A positive count repeats the negative change.
  - result:
    - conclusion: 4(-3)=-12
  - interpretation: A positive count repeats the negative change.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 4(-3)=-12
  - limits: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Choose the reference zero, unit, and positive direction before interpreting a sign.
    - All products follow ordinary real-number laws.
    - A negative balance is a modeled deficit, not a negative number of physical objects present.
- Item:
  - id: math:example:negative-numbers:case-5
  - title: Why two negatives give a positive
  - role: original_guided_example
  - question: Why two negatives give a positive
  - setting: A warehouse ledger records deliveries as positive and removals as negative. The same signed arithmetic can describe a cart moving right or left along a marked aisle.
  - assumptions:
    - Use exactly the stated case givens: Evaluate (-3)(-4) using distributivity.
  - inputs:
    - description: Evaluate (-3)(-4) using distributivity.
  - steps:
    - Item:
      - index: 1
      - expression: 0=(-3)(4+(-4))=-12+(-3)(-4)
      - reason: Use the zero product and distributive law.
    - Item:
      - index: 2
      - expression: (-3)(-4)=12
      - reason: Adding twelve to both sides forces the result.
  - result:
    - conclusion: (-3)(-4)=12
  - interpretation: Adding twelve to both sides forces the result.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (-3)(-4)=12
  - limits: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Choose the reference zero, unit, and positive direction before interpreting a sign.
    - All products follow ordinary real-number laws.
    - A negative balance is a modeled deficit, not a negative number of physical objects present.

## Glossary

- Item:
  - id: local-preparation-negative-numbers-additive-inverse
  - title: Additive inverse
  - definition: The value that adds to a given number to make zero.
  - example: Three is the additive inverse of minus three.
  - symbols:
    []
- Item:
  - id: local-preparation-negative-numbers-signed-quantity
  - title: Signed quantity
  - definition: A magnitude together with a sign interpreted relative to a chosen reference.
  - example: Minus three metres denotes a leftward displacement when right is positive.
  - symbols:
    []
- Item:
  - id: local-preparation-negative-numbers-multiplication-sign-rule
  - title: Multiplication sign rule
  - definition: The real-number consequence that equal nonzero operand signs give a positive product and opposite signs a negative product.
  - example: Minus three times minus four equals twelve.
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
  - target: math:concept:zero
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:arithmetic-operators
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:negative-numbers
- renderer id: negative-numbers-visual-model
- renderer version: 1
- model id: negative-numbers-visual-model
- model revision: 1
- expression id: ast:negative-numbers:expression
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
      - case-1: A warming reading
      - case-2: A ledger deficit
      - case-3: Directed motion
      - case-4: Repeated negative change
      - case-5: Why two negatives give a positive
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
  - The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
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
  - prompt: How can a signed quantity record direction or a deficit?
  - answer: A negative real number lies below zero in the usual order. It can represent a deficit or displacement relative to a chosen positive direction. Its additive inverse cancels it, and the multiplication sign rules are forced by distributivity and the real-number laws.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A warming reading
  - mapping: A positive change can cross the reference zero.
  - limitations: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
  - evidence kind: constructed_example
  - example ref: math:example:negative-numbers:case-1
- Item:
  - context: A ledger deficit
  - mapping: The signed balance records a deficit of three.
  - limitations: The sign interpretation depends on the chosen reference and model; it does not make a negative physical inventory count literal.
  - evidence kind: constructed_example
  - example ref: math:example:negative-numbers:case-2

## Source Refs

- source:local-completion:negative-numbers

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:negative-numbers. [Original offline authoring: Negative numbers](). Locator: content/planning/local-math-preparation-completion.json · negative-numbers. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
