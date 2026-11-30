---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:powers-and-subscripts", "id": "math:concept:powers-and-subscripts", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:powers-and-subscripts", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7e6bfee7ea81479db628282266b1f4833e54ddbf4b0522828d033a7763511b69"}, "purpose": "Which raised numbers multiply a value, and which lowered numbers label it?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7e6bfee7ea81479db628282266b1f4833e54ddbf4b0522828d033a7763511b69", "status": "draft", "title": "Powers and subscripts", "topics": ["mathematics", "mathematical-language", "powers and subscripts"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Powers and subscripts

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:powers-and-subscripts; revision 0.1.0-draft. Setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected. Expression: $b^3=b\cdot b\cdot b,\qquad a_i=\text{reading at index }i$. Conditions required for a defined value (a case may test their violation): The reading list explicitly starts at index one. Position labels zero and one denote specified time roles rather than powers. A negative power requires b not equal to zero. A subscript has only its locally declared meaning. Scope: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.

## Schema Version

0.1.0

## Id

math:concept:powers-and-subscripts

## Slug

powers-and-subscripts

## Type

concept

## Title

Powers and subscripts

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

- powers and subscripts

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

Which raised numbers multiply a value, and which lowered numbers label it?

## Meaning

An exponent specifies a power of a base; a subscript usually labels an indexed member or a locally defined quantity. Their positions carry different grammar. A negative integer exponent denotes a reciprocal power and requires a nonzero base.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:variables
  - math:concept:exponentiation
- depth:
  []

## Definition

- setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected.
- formal latex: b^3=b\cdot b\cdot b,\qquad a_i=\text{reading at index }i
- signature:
  - b: real scalar base of a power
  - n: integer exponent
  - i: reading index, not the complex unit in this card
  - a i: reading selected by index i
  - a 2: second reading in the declared one-based list
  - x 0: initial position reading
  - x 1: next position reading
  - \Delta x: next position minus initial position
  - a 1: first reading of the specified list
  - a 3: third reading of the specified list
- conditions:
  - The reading list explicitly starts at index one.
  - Position labels zero and one denote specified time roles rather than powers.
  - A negative power requires b not equal to zero.
  - A subscript has only its locally declared meaning.
- domain notes: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:powers-and-subscripts

## Grammar

- pronunciation: Powers and subscripts
- expression latex: b^3=b\cdot b\cdot b,\qquad a_i=\text{reading at index }i
- formation rule: An exponent specifies a power of a base; a subscript usually labels an indexed member or a locally defined quantity. Their positions carry different grammar. A negative integer exponent denotes a reciprocal power and requires a nonzero base.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: b
    - role: real scalar base of a power
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: integer exponent
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: i
    - role: reading index, not the complex unit in this card
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a_i
    - role: reading selected by index i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a_2
    - role: second reading in the declared one-based list
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_0
    - role: initial position reading
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_1
    - role: next position reading
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta x
    - role: next position minus initial position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a_1
    - role: first reading of the specified list
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a_3
    - role: third reading of the specified list
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:powers-and-subscripts:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: b^3=b\cdot b\cdot b,\qquad a_i=\text{reading at index }i
      - scope ref: scope:powers-and-subscripts
  - scopes:
    - Item:
      - id: scope:powers-and-subscripts
      - kind: guidedConcept
      - domain condition: The reading list explicitly starts at index one. Position labels zero and one denote specified time roles rather than powers. A negative power requires b not equal to zero. A subscript has only its locally declared meaning.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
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
  - claim: The list stores three measured values.
  - status: author-derived guided explanation; review pending
  - conditions: The reading list explicitly starts at index one. Position labels zero and one denote specified time roles rather than powers. A negative power requires b not equal to zero. A subscript has only its locally declared meaning.
  - derivation: (a_1,a_2,a_3)=(2,5,9)
- Item:
  - claim: The second entry is five, not the base raised to two.
  - status: author-derived guided explanation; review pending
  - conditions: The reading list explicitly starts at index one. Position labels zero and one denote specified time roles rather than powers. A negative power requires b not equal to zero. A subscript has only its locally declared meaning.
  - derivation: a_2=5
- Item:
  - claim: Squaring happens after selecting the reading.
  - status: author-derived guided explanation; review pending
  - conditions: The reading list explicitly starts at index one. Position labels zero and one denote specified time roles rather than powers. A negative power requires b not equal to zero. A subscript has only its locally declared meaning.
  - derivation: (a_2)^2=5^2=25

## Examples

- Item:
  - id: math:example:powers-and-subscripts:case-1
  - title: A positive exponent
  - role: original_guided_example
  - question: A positive exponent
  - setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected.
  - assumptions:
    - Use exactly the stated case givens: Take base b = 2 and exponent 3.
  - inputs:
    - description: Take base b = 2 and exponent 3.
  - steps:
    - Item:
      - index: 1
      - expression: 2^3=2\cdot2\cdot2
      - reason: Expand the integer power.
    - Item:
      - index: 2
      - expression: 2^3=8
      - reason: The exponent counts three equal factors.
  - result:
    - conclusion: 2^3=8
  - interpretation: The exponent counts three equal factors.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2^3=8
  - limits: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reading list explicitly starts at index one.
    - Position labels zero and one denote specified time roles rather than powers.
    - A negative power requires b not equal to zero.
    - A subscript has only its locally declared meaning.
- Item:
  - id: math:example:powers-and-subscripts:case-2
  - title: An index selects
  - role: original_guided_example
  - question: An index selects
  - setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected.
  - assumptions:
    - Use exactly the stated case givens: Use readings (a1,a2,a3) = (2,5,9).
  - inputs:
    - description: Use readings (a1,a2,a3) = (2,5,9).
  - steps:
    - Item:
      - index: 1
      - expression: a_2=\text{second entry of }(2,5,9)
      - reason: Use the stated one-based ordering.
    - Item:
      - index: 2
      - expression: a_2=5
      - reason: The lowered index names the chosen entry.
  - result:
    - conclusion: a_2=5
  - interpretation: The lowered index names the chosen entry.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a_2=5
  - limits: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reading list explicitly starts at index one.
    - Position labels zero and one denote specified time roles rather than powers.
    - A negative power requires b not equal to zero.
    - A subscript has only its locally declared meaning.
- Item:
  - id: math:example:powers-and-subscripts:case-3
  - title: Both marks together
  - role: original_guided_example
  - question: Both marks together
  - setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected.
  - assumptions:
    - Use exactly the stated case givens: Use the same reading list and compute the square of its second entry.
  - inputs:
    - description: Use the same reading list and compute the square of its second entry.
  - steps:
    - Item:
      - index: 1
      - expression: (a_2)^2=5\cdot5
      - reason: Perform selection before exponentiation.
    - Item:
      - index: 2
      - expression: (a_2)^2=25
      - reason: The subscript selects; the exponent operates on the selected value.
  - result:
    - conclusion: (a_2)^2=25
  - interpretation: The subscript selects; the exponent operates on the selected value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (a_2)^2=25
  - limits: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reading list explicitly starts at index one.
    - Position labels zero and one denote specified time roles rather than powers.
    - A negative power requires b not equal to zero.
    - A subscript has only its locally declared meaning.
- Item:
  - id: math:example:powers-and-subscripts:case-4
  - title: Role labels
  - role: original_guided_example
  - question: Role labels
  - setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected.
  - assumptions:
    - Use exactly the stated case givens: Positions are x0 = 3 and x1 = 7.
  - inputs:
    - description: Positions are x0 = 3 and x1 = 7.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta x=x_1-x_0=7-3
      - reason: Subtract values with their declared roles.
    - Item:
      - index: 2
      - expression: \Delta x=4
      - reason: The subscripts identify the initial and next readings.
  - result:
    - conclusion: \Delta x=4
  - interpretation: The subscripts identify the initial and next readings.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \Delta x=4
  - limits: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reading list explicitly starts at index one.
    - Position labels zero and one denote specified time roles rather than powers.
    - A negative power requires b not equal to zero.
    - A subscript has only its locally declared meaning.
- Item:
  - id: math:example:powers-and-subscripts:case-5
  - title: A negative power
  - role: original_guided_example
  - question: A negative power
  - setting: A sensor logs successive readings. The second reading is named by its index, while squaring that reading is a separate operation applied after it has been selected.
  - assumptions:
    - Use exactly the stated case givens: Take nonzero base b = 2 and exponent -2.
  - inputs:
    - description: Take nonzero base b = 2 and exponent -2.
  - steps:
    - Item:
      - index: 1
      - expression: b^{-2}=1/b^2=1/2^2
      - reason: Apply the reciprocal-power definition.
    - Item:
      - index: 2
      - expression: 2^{-2}=1/4
      - reason: A negative exponent produces a reciprocal, not a negative sign.
  - result:
    - conclusion: 2^{-2}=1/4
  - interpretation: A negative exponent produces a reciprocal, not a negative sign.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2^{-2}=1/4
  - limits: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reading list explicitly starts at index one.
    - Position labels zero and one denote specified time roles rather than powers.
    - A negative power requires b not equal to zero.
    - A subscript has only its locally declared meaning.

## Glossary

- Item:
  - id: local-preparation-powers-and-subscripts-base-of-a-power
  - title: Base of a power
  - definition: The value repeated in a positive integer power.
  - example: Two is the base in two cubed.
  - symbols:
    []
- Item:
  - id: local-preparation-powers-and-subscripts-exponent
  - title: Exponent
  - definition: A raised parameter specifying a power operation.
  - example: Three tells how many factors occur in two cubed.
  - symbols:
    []
- Item:
  - id: local-preparation-powers-and-subscripts-indexed-family
  - title: Indexed family
  - definition: A collection whose members are named by allowed indices.
  - example: a1,a2,a3 name three readings.
  - symbols:
    []
- Item:
  - id: local-preparation-powers-and-subscripts-subscript
  - title: Subscript
  - definition: A lowered label whose role is defined by context.
  - example: The 2 in a2 selects the second reading.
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
- Item:
  - target: math:concept:exponentiation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:powers-and-subscripts
- renderer id: powers-and-subscripts-visual-model
- renderer version: 1
- model id: powers-and-subscripts-visual-model
- model revision: 1
- expression id: ast:powers-and-subscripts:expression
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
      - case-1: A positive exponent
      - case-2: An index selects
      - case-3: Both marks together
      - case-4: Role labels
      - case-5: A negative power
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
  - Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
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
  - prompt: Which raised numbers multiply a value, and which lowered numbers label it?
  - answer: An exponent specifies a power of a base; a subscript usually labels an indexed member or a locally defined quantity. Their positions carry different grammar. A negative integer exponent denotes a reciprocal power and requires a nonzero base.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A positive exponent
  - mapping: The exponent counts three equal factors.
  - limitations: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
  - evidence kind: constructed_example
  - example ref: math:example:powers-and-subscripts:case-1
- Item:
  - context: An index selects
  - mapping: The lowered index names the chosen entry.
  - limitations: Subscripts can encode many other roles, and exponents beyond integers require additional definitions and domain choices.
  - evidence kind: constructed_example
  - example ref: math:example:powers-and-subscripts:case-2

## Source Refs

- source:local-completion:powers-and-subscripts

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:powers-and-subscripts. [Original offline authoring: Powers and subscripts](). Locator: content/planning/local-math-preparation-completion.json · powers-and-subscripts. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
