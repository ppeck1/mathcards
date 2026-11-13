---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:decimal-notation", "id": "math:concept:decimal-notation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:decimal-notation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b565bc35cfe5c0dba858927031dd11232a15590720557505eef57f52c738df65"}, "purpose": "How does a digit acquire its size from its position?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b565bc35cfe5c0dba858927031dd11232a15590720557505eef57f52c738df65", "status": "draft", "title": "Decimal notation", "topics": ["mathematics", "mathematical-language", "decimal notation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Decimal notation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:decimal-notation; revision 0.1.0-draft. Setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display. Expression: $12.375=1\cdot10+2+3\cdot10^{-1}+7\cdot10^{-2}+5\cdot10^{-3}$. Conditions required for a defined value (a case may test their violation): Base ten is used throughout. Finite decimal readings and physical measurement accuracy are different issues. Repeating decimals denote limits. Scope: This card does not equate the number of printed digits with the accuracy of an instrument.

## Schema Version

0.1.0

## Id

math:concept:decimal-notation

## Slug

decimal-notation

## Type

concept

## Title

Decimal notation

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

- decimal notation

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a digit acquire its size from its position?

## Meaning

In base ten, each place is a power of ten. A finite decimal is a rational number obtained by adding digit times place value. An infinite decimal is interpreted through limits of its finite truncations, rather than as a final hidden digit.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:rational-number
- depth:
  []

## Definition

- setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display.
- formal latex: 12.375=1\cdot10+2+3\cdot10^{-1}+7\cdot10^{-2}+5\cdot10^{-3}
- signature:
  - 10^{-k}: place value k positions after the decimal point
- conditions:
  - Base ten is used throughout.
  - Finite decimal readings and physical measurement accuracy are different issues.
  - Repeating decimals denote limits.
- domain notes: This card does not equate the number of printed digits with the accuracy of an instrument.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:decimal-notation

## Grammar

- pronunciation: Decimal notation
- expression latex: 12.375=1\cdot10+2+3\cdot10^{-1}+7\cdot10^{-2}+5\cdot10^{-3}
- formation rule: In base ten, each place is a power of ten. A finite decimal is a rational number obtained by adding digit times place value. An infinite decimal is interpreted through limits of its finite truncations, rather than as a final hidden digit.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: 10^{-k}
    - role: place value k positions after the decimal point
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:decimal-notation:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: 12.375=1\cdot10+2+3\cdot10^{-1}+7\cdot10^{-2}+5\cdot10^{-3}
      - scope ref: scope:decimal-notation
  - scopes:
    - Item:
      - id: scope:decimal-notation
      - kind: guidedConcept
      - domain condition: Base ten is used throughout. Finite decimal readings and physical measurement accuracy are different issues. Repeating decimals denote limits.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This card does not equate the number of printed digits with the accuracy of an instrument.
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
  - claim: The first fractional place is tenths, followed by hundredths and thousandths.
  - status: author-derived guided explanation; review pending
  - conditions: Base ten is used throughout. Finite decimal readings and physical measurement accuracy are different issues. Repeating decimals denote limits.
  - derivation: 0.375=3/10+7/100+5/1000
- Item:
  - claim: A common denominator converts the finite decimal exactly.
  - status: author-derived guided explanation; review pending
  - conditions: Base ten is used throughout. Finite decimal readings and physical measurement accuracy are different issues. Repeating decimals denote limits.
  - derivation: 0.375=375/1000=3/8
- Item:
  - claim: A two-place display is close to the original, but differs from it.
  - status: author-derived guided explanation; review pending
  - conditions: Base ten is used throughout. Finite decimal readings and physical measurement accuracy are different issues. Repeating decimals denote limits.
  - derivation: 0.38-0.375=0.005

## Examples

- Item:
  - id: math:example:decimal-notation:case-1
  - title: A fraction of a unit
  - role: original_guided_example
  - question: A fraction of a unit
  - setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display.
  - assumptions:
    - Use exactly the stated case givens: Read 0.375 exactly.
  - inputs:
    - description: Read 0.375 exactly.
  - steps:
    - Item:
      - index: 1
      - expression: 0.375=375/1000
      - reason: Cancel the common factor 125.
    - Item:
      - index: 2
      - expression: 0.375=3/8
      - reason: Finite decimal places determine an exact rational number.
  - result:
    - conclusion: 0.375=3/8
  - interpretation: Finite decimal places determine an exact rational number.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0.375=3/8
  - limits: This card does not equate the number of printed digits with the accuracy of an instrument.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Base ten is used throughout.
    - Finite decimal readings and physical measurement accuracy are different issues.
    - Repeating decimals denote limits.
- Item:
  - id: math:example:decimal-notation:case-2
  - title: A trailing zero
  - role: original_guided_example
  - question: A trailing zero
  - setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display.
  - assumptions:
    - Use exactly the stated case givens: Compare 2.50 with 2.5.
  - inputs:
    - description: Compare 2.50 with 2.5.
  - steps:
    - Item:
      - index: 1
      - expression: 2.50=250/100=25/10
      - reason: Reduce the two rational expressions.
    - Item:
      - index: 2
      - expression: 2.50=2.5
      - reason: A trailing zero leaves the mathematical value unchanged.
  - result:
    - conclusion: 2.50=2.5
  - interpretation: A trailing zero leaves the mathematical value unchanged.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2.50=2.5
  - limits: This card does not equate the number of printed digits with the accuracy of an instrument.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Base ten is used throughout.
    - Finite decimal readings and physical measurement accuracy are different issues.
    - Repeating decimals denote limits.
- Item:
  - id: math:example:decimal-notation:case-3
  - title: Leading fractional zeros
  - role: original_guided_example
  - question: Leading fractional zeros
  - setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display.
  - assumptions:
    - Use exactly the stated case givens: Read 0.004.
  - inputs:
    - description: Read 0.004.
  - steps:
    - Item:
      - index: 1
      - expression: 0.004=4\cdot10^{-3}
      - reason: Keep the empty tenths and hundredths places.
    - Item:
      - index: 2
      - expression: 0.004=1/250
      - reason: The digit four occupies the thousandths place.
  - result:
    - conclusion: 0.004=1/250
  - interpretation: The digit four occupies the thousandths place.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0.004=1/250
  - limits: This card does not equate the number of printed digits with the accuracy of an instrument.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Base ten is used throughout.
    - Finite decimal readings and physical measurement accuracy are different issues.
    - Repeating decimals denote limits.
- Item:
  - id: math:example:decimal-notation:case-4
  - title: A rounded third
  - role: original_guided_example
  - question: A rounded third
  - setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display.
  - assumptions:
    - Use exactly the stated case givens: Compare 0.333 with 1/3.
  - inputs:
    - description: Compare 0.333 with 1/3.
  - steps:
    - Item:
      - index: 1
      - expression: 1/3-333/1000=1/3000
      - reason: Use a common denominator.
    - Item:
      - index: 2
      - expression: 0.333<1/3
      - reason: A finite truncation differs from the repeating decimal.
  - result:
    - conclusion: 0.333<1/3
  - interpretation: A finite truncation differs from the repeating decimal.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0.333<1/3
  - limits: This card does not equate the number of printed digits with the accuracy of an instrument.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Base ten is used throughout.
    - Finite decimal readings and physical measurement accuracy are different issues.
    - Repeating decimals denote limits.
- Item:
  - id: math:example:decimal-notation:case-5
  - title: Repeating nines
  - role: original_guided_example
  - question: Repeating nines
  - setting: A scale prints a weight as 12.375. Expand its places to see exactly what was recorded, then compare that finite reading with a rounded display.
  - assumptions:
    - Use exactly the stated case givens: Let s_n be n nines after the decimal point.
  - inputs:
    - description: Let s_n be n nines after the decimal point.
  - steps:
    - Item:
      - index: 1
      - expression: s_n=1-10^{-n},\quad10^{-n}\to0
      - reason: Take the limit of the exact truncation formula.
    - Item:
      - index: 2
      - expression: 0.999\ldots=1
      - reason: The infinite decimal is a limit, with no last digit to alter.
  - result:
    - conclusion: 0.999\ldots=1
  - interpretation: The infinite decimal is a limit, with no last digit to alter.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0.999\ldots=1
  - limits: This card does not equate the number of printed digits with the accuracy of an instrument.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Base ten is used throughout.
    - Finite decimal readings and physical measurement accuracy are different issues.
    - Repeating decimals denote limits.

## Glossary

- Item:
  - id: local-decimal-notation-place-value
  - title: Place value
  - definition: The power-of-ten weight assigned to a digit position.
  - example: The 4 in 0.004 contributes four thousandths.
  - symbols:
    []
- Item:
  - id: local-decimal-notation-truncation
  - title: Truncation
  - definition: A finite prefix obtained by cutting off later decimal digits.
  - example: 0.333 is a three-place truncation of one third.
  - symbols:
    []
- Item:
  - id: local-decimal-notation-repeating-decimal
  - title: Repeating decimal
  - definition: An infinite decimal with a recurring block of digits.
  - example: 0.333... represents the limit one third.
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
  - target: math:concept:rational-number
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:decimal-notation
- renderer id: decimal-notation-visual-model
- renderer version: 1
- model id: decimal-notation-visual-model
- model revision: 1
- expression id: ast:decimal-notation:expression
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
      - case-1: A fraction of a unit
      - case-2: A trailing zero
      - case-3: Leading fractional zeros
      - case-4: A rounded third
      - case-5: Repeating nines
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
  - This card does not equate the number of printed digits with the accuracy of an instrument.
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
  - prompt: How does a digit acquire its size from its position?
  - answer: In base ten, each place is a power of ten. A finite decimal is a rational number obtained by adding digit times place value. An infinite decimal is interpreted through limits of its finite truncations, rather than as a final hidden digit.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A fraction of a unit
  - mapping: Finite decimal places determine an exact rational number.
  - limitations: This card does not equate the number of printed digits with the accuracy of an instrument.
  - evidence kind: constructed_example
  - example ref: math:example:decimal-notation:case-1
- Item:
  - context: A trailing zero
  - mapping: A trailing zero leaves the mathematical value unchanged.
  - limitations: This card does not equate the number of printed digits with the accuracy of an instrument.
  - evidence kind: constructed_example
  - example ref: math:example:decimal-notation:case-2

## Source Refs

- source:local-completion:decimal-notation

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:decimal-notation. [Original offline authoring: Decimal notation](). Locator: content/planning/local-math-completion.json · decimal-notation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
