---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:absolute-value", "id": "math:concept:absolute-value", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:absolute-value", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "de80415be88f9942d593b730707ddc6ad1b4a3dd4668bcdfcae4e585f321c59c"}, "purpose": "How can a number describe distance without keeping direction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "de80415be88f9942d593b730707ddc6ad1b4a3dd4668bcdfcae4e585f321c59c", "status": "draft", "title": "Absolute value", "topics": ["mathematics", "mathematical-language", "absolute value"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Absolute value

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:absolute-value; revision 0.1.0-draft. Setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative. Expression: $|x|=\begin{cases}x&x\ge0\\-x&x<0\end{cases},\qquad d(a,b)=|a-b|$. Conditions required for a defined value (a case may test their violation): All inputs are real numbers. Distances use the same units as the positions. An absolute-value bound includes its endpoints exactly when the comparison is non-strict. Scope: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.

## Schema Version

0.1.0

## Id

math:concept:absolute-value

## Slug

absolute-value

## Type

concept

## Title

Absolute value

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

- absolute value

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a number describe distance without keeping direction?

## Meaning

Absolute value gives the nonnegative distance of a real number from zero. The distance between two real positions is the absolute value of their difference. A bound on absolute deviation can therefore be read as an interval around a target.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:negative-numbers
  - math:concept:inequalities
- depth:
  []

## Definition

- setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative.
- formal latex: |x|=\begin{cases}x&x\ge0\\-x&x<0\end{cases},\qquad d(a,b)=|a-b|
- signature:
  - |x|: absolute value: nonnegative distance of real x from zero
  - x: real signed position
  - a: first real position
  - b: second real position
  - d: distance function on the real line
- conditions:
  - All inputs are real numbers.
  - Distances use the same units as the positions.
  - An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
- domain notes: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:absolute-value

## Grammar

- pronunciation: Absolute value
- expression latex: |x|=\begin{cases}x&x\ge0\\-x&x<0\end{cases},\qquad d(a,b)=|a-b|
- formation rule: Absolute value gives the nonnegative distance of a real number from zero. The distance between two real positions is the absolute value of their difference. A bound on absolute deviation can therefore be read as an interval around a target.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: |x|
    - role: absolute value: nonnegative distance of real x from zero
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: real signed position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: first real position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: second real position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: d
    - role: distance function on the real line
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:absolute-value:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: |x|=\begin{cases}x&x\ge0\\-x&x<0\end{cases},\qquad d(a,b)=|a-b|
      - scope ref: scope:absolute-value
  - scopes:
    - Item:
      - id: scope:absolute-value
      - kind: guidedConcept
      - domain condition: All inputs are real numbers. Distances use the same units as the positions. An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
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
  - claim: A position of minus seven lies seven units left of the zero marker.
  - status: author-derived guided explanation; review pending
  - conditions: All inputs are real numbers. Distances use the same units as the positions. An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
  - derivation: x=-7
- Item:
  - claim: The negative branch reverses its sign.
  - status: author-derived guided explanation; review pending
  - conditions: All inputs are real numbers. Distances use the same units as the positions. An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
  - derivation: |-7|=-(-7)=7
- Item:
  - claim: Distance to another marker uses the difference of positions.
  - status: author-derived guided explanation; review pending
  - conditions: All inputs are real numbers. Distances use the same units as the positions. An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
  - derivation: d(-2,5)=|-2-5|=7

## Examples

- Item:
  - id: math:example:absolute-value:case-1
  - title: Left of the marker
  - role: original_guided_example
  - question: Left of the marker
  - setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative.
  - assumptions:
    - Use exactly the stated case givens: Cart position x = -7 m.
  - inputs:
    - description: Cart position x = -7 m.
  - steps:
    - Item:
      - index: 1
      - expression: |-7|=-(-7)
      - reason: Select the negative-input branch.
    - Item:
      - index: 2
      - expression: |-7|=7
      - reason: Distance from zero is seven metres.
  - result:
    - conclusion: |-7|=7
  - interpretation: Distance from zero is seven metres.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |-7|=7
  - limits: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All inputs are real numbers.
    - Distances use the same units as the positions.
    - An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
- Item:
  - id: math:example:absolute-value:case-2
  - title: Right of the marker
  - role: original_guided_example
  - question: Right of the marker
  - setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative.
  - assumptions:
    - Use exactly the stated case givens: Cart position x = 4 m.
  - inputs:
    - description: Cart position x = 4 m.
  - steps:
    - Item:
      - index: 1
      - expression: |4|=4\quad(4\ge0)
      - reason: Select the nonnegative-input branch.
    - Item:
      - index: 2
      - expression: |4|=4
      - reason: A nonnegative position keeps its value.
  - result:
    - conclusion: |4|=4
  - interpretation: A nonnegative position keeps its value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |4|=4
  - limits: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All inputs are real numbers.
    - Distances use the same units as the positions.
    - An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
- Item:
  - id: math:example:absolute-value:case-3
  - title: At the marker
  - role: original_guided_example
  - question: At the marker
  - setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative.
  - assumptions:
    - Use exactly the stated case givens: Cart position x = 0 m.
  - inputs:
    - description: Cart position x = 0 m.
  - steps:
    - Item:
      - index: 1
      - expression: |0|=0
      - reason: Use the branch that includes zero.
    - Item:
      - index: 2
      - expression: d(0,0)=0
      - reason: Coincident positions have zero distance.
  - result:
    - conclusion: d(0,0)=0
  - interpretation: Coincident positions have zero distance.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: d(0,0)=0
  - limits: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All inputs are real numbers.
    - Distances use the same units as the positions.
    - An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
- Item:
  - id: math:example:absolute-value:case-4
  - title: Two signed positions
  - role: original_guided_example
  - question: Two signed positions
  - setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative.
  - assumptions:
    - Use exactly the stated case givens: Charging marker a = -2 m and cart b = 5 m.
  - inputs:
    - description: Charging marker a = -2 m and cart b = 5 m.
  - steps:
    - Item:
      - index: 1
      - expression: |a-b|=|-2-5|=|-7|
      - reason: Subtract the positions and take absolute value.
    - Item:
      - index: 2
      - expression: d(a,b)=7
      - reason: The distance is unchanged if the two positions are exchanged.
  - result:
    - conclusion: d(a,b)=7
  - interpretation: The distance is unchanged if the two positions are exchanged.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: d(a,b)=7
  - limits: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All inputs are real numbers.
    - Distances use the same units as the positions.
    - An absolute-value bound includes its endpoints exactly when the comparison is non-strict.
- Item:
  - id: math:example:absolute-value:case-5
  - title: A permitted parking zone
  - role: original_guided_example
  - question: A permitted parking zone
  - setting: A delivery cart parks at signed positions along a straight aisle. Its position can be negative, while the distance to a charging marker must remain nonnegative.
  - assumptions:
    - Use exactly the stated case givens: Require the cart to stay within two metres of position 3.
  - inputs:
    - description: Require the cart to stay within two metres of position 3.
  - steps:
    - Item:
      - index: 1
      - expression: |x-3|\le2\iff-2\le x-3\le2
      - reason: Translate both bounds by three.
    - Item:
      - index: 2
      - expression: 1\le x\le5
      - reason: Both boundary positions are allowed.
  - result:
    - conclusion: 1\le x\le5
  - interpretation: Both boundary positions are allowed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 1\le x\le5
  - limits: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All inputs are real numbers.
    - Distances use the same units as the positions.
    - An absolute-value bound includes its endpoints exactly when the comparison is non-strict.

## Glossary

- Item:
  - id: local-preparation-absolute-value-absolute-deviation
  - title: Absolute deviation
  - definition: The nonnegative size of a real value’s difference from a specified target.
  - example: The deviation of 5 from target -2 is seven.
  - symbols:
    []
- Item:
  - id: local-preparation-absolute-value-piecewise-definition
  - title: Piecewise definition
  - definition: A definition giving different rules on explicitly stated input cases.
  - example: Absolute value uses x for nonnegative x and -x for negative x.
  - symbols:
    []
- Item:
  - id: local-preparation-absolute-value-real-line-distance
  - title: Real-line distance
  - definition: The absolute difference of two real coordinates.
  - example: The distance between -2 and 5 is seven.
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
  - target: math:concept:negative-numbers
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:inequalities
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:absolute-value
- renderer id: absolute-value-visual-model
- renderer version: 1
- model id: absolute-value-visual-model
- model revision: 1
- expression id: ast:absolute-value:expression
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
      - case-1: Left of the marker
      - case-2: Right of the marker
      - case-3: At the marker
      - case-4: Two signed positions
      - case-5: A permitted parking zone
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
  - The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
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
  - prompt: How can a number describe distance without keeping direction?
  - answer: Absolute value gives the nonnegative distance of a real number from zero. The distance between two real positions is the absolute value of their difference. A bound on absolute deviation can therefore be read as an interval around a target.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Left of the marker
  - mapping: Distance from zero is seven metres.
  - limitations: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
  - evidence kind: constructed_example
  - example ref: math:example:absolute-value:case-1
- Item:
  - context: Right of the marker
  - mapping: A nonnegative position keeps its value.
  - limitations: The real-line formula does not define distances in every geometry; complex modulus and vector norms require their own definitions.
  - evidence kind: constructed_example
  - example ref: math:example:absolute-value:case-2

## Source Refs

- source:local-completion:absolute-value

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:absolute-value. [Original offline authoring: Absolute value](). Locator: content/planning/local-math-preparation-completion.json · absolute-value. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
