---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:bits", "id": "math:concept:bits", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:bits", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e18ed14c7efd18a6f61e3c89f7e923f5554548c13698629d8d9bca1c14a7c697"}, "purpose": "Is a stored binary digit always one bit of uncertainty?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e18ed14c7efd18a6f61e3c89f7e923f5554548c13698629d8d9bca1c14a7c697", "status": "draft", "title": "Bits", "topics": ["mathematics", "information", "bits"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Bits

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:bits; revision 0.1.0-draft. Setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position. Expression: $M=2^n,\qquad n_{\min}=\lceil\log_2 M\rceil\ \text{for fixed-length binary labels}$. Conditions required for a defined value (a case may test their violation): M is a positive integer and n is a nonnegative integer. Capacity counts allow every zero-or-one pattern. The fixed-length bound assumes distinct labels must receive distinct patterns. Entropy examples state the joint probability model separately from register size. Scope: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.

## Schema Version

0.1.0

## Id

math:concept:bits

## Slug

bits

## Type

concept

## Title

Bits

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

- bits

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

Is a stored binary digit always one bit of uncertainty?

## Meaning

A binary digit has two allowed values, while a bit as an information unit measures a logarithmic distinction. A register of n binary positions can represent 2 to the n patterns. Its actual uncertainty can be smaller when patterns are biased, dependent, or already known.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:numeral-system
  - math:concept:entropy
- depth:
  []

## Definition

- setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position.
- formal latex: M=2^n,\qquad n_{\min}=\lceil\log_2 M\rceil\ \text{for fixed-length binary labels}
- signature:
  - M: number of distinct labels required or available
  - n: number of binary positions
  - n {\min}: smallest fixed binary length able to distinguish M labels
  - \lceil\log 2 M\rceil: round the base-two logarithm upward to an integer
  - H: Shannon entropy in bits under the declared joint distribution
  - X: the fair source bit duplicated in the two-position example
- conditions:
  - M is a positive integer and n is a nonnegative integer.
  - Capacity counts allow every zero-or-one pattern.
  - The fixed-length bound assumes distinct labels must receive distinct patterns.
  - Entropy examples state the joint probability model separately from register size.
- domain notes: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:bits

## Grammar

- pronunciation: Bits
- expression latex: M=2^n,\qquad n_{\min}=\lceil\log_2 M\rceil\ \text{for fixed-length binary labels}
- formation rule: A binary digit has two allowed values, while a bit as an information unit measures a logarithmic distinction. A register of n binary positions can represent 2 to the n patterns. Its actual uncertainty can be smaller when patterns are biased, dependent, or already known.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: M
    - role: number of distinct labels required or available
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: number of binary positions
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_{\min}
    - role: smallest fixed binary length able to distinguish M labels
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \lceil\log_2 M\rceil
    - role: round the base-two logarithm upward to an integer
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H
    - role: Shannon entropy in bits under the declared joint distribution
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: X
    - role: the fair source bit duplicated in the two-position example
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:bits:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: M=2^n,\qquad n_{\min}=\lceil\log_2 M\rceil\ \text{for fixed-length binary labels}
      - scope ref: scope:bits
  - scopes:
    - Item:
      - id: scope:bits
      - kind: guidedConcept
      - domain condition: M is a positive integer and n is a nonnegative integer. Capacity counts allow every zero-or-one pattern. The fixed-length bound assumes distinct labels must receive distinct patterns. Entropy examples state the joint probability model separately from register size.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.

## Properties

- Item:
  - claim: Each binary position supplies two possible states.
  - status: author-derived guided explanation; review pending
  - conditions: M is a positive integer and n is a nonnegative integer. Capacity counts allow every zero-or-one pattern. The fixed-length bound assumes distinct labels must receive distinct patterns. Entropy examples state the joint probability model separately from register size.
  - derivation: M=2^n
- Item:
  - claim: Use enough integer positions for every required label.
  - status: author-derived guided explanation; review pending
  - conditions: M is a positive integer and n is a nonnegative integer. Capacity counts allow every zero-or-one pattern. The fixed-length bound assumes distinct labels must receive distinct patterns. Entropy examples state the joint probability model separately from register size.
  - derivation: 2^n\ge M
- Item:
  - claim: Dependent or biased positions need not add independent bits.
  - status: author-derived guided explanation; review pending
  - conditions: M is a positive integer and n is a nonnegative integer. Capacity counts allow every zero-or-one pattern. The fixed-length bound assumes distinct labels must receive distinct patterns. Entropy examples state the joint probability model separately from register size.
  - derivation: H(X,X)=H(X)

## Examples

- Item:
  - id: math:example:bits:case-1
  - title: Three positions
  - role: original_guided_example
  - question: Three positions
  - setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position.
  - assumptions:
    - Use exactly the stated case givens: A register has three binary positions.
  - inputs:
    - description: A register has three binary positions.
  - steps:
    - Item:
      - index: 1
      - expression: 2×2×2=8
      - reason: Combine the two choices per position.
    - Item:
      - index: 2
      - expression: All patterns from000 through111 fit
      - reason: Every fixed three-position binary pattern is permitted.
  - result:
    - conclusion: Capacity 8 labels.
  - interpretation: Capacity counts possible representations before probabilities are specified.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Capacity 8 labels.
  - limits: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - M is a positive integer and n is a nonnegative integer.
    - Capacity counts allow every zero-or-one pattern.
    - The fixed-length bound assumes distinct labels must receive distinct patterns.
    - Entropy examples state the joint probability model separately from register size.
- Item:
  - id: math:example:bits:case-2
  - title: Eight distinct lockers
  - role: original_guided_example
  - question: Eight distinct lockers
  - setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position.
  - assumptions:
    - Use exactly the stated case givens: Use fixed-length binary labels for eight lockers.
  - inputs:
    - description: Use fixed-length binary labels for eight lockers.
  - steps:
    - Item:
      - index: 1
      - expression: log2(8)=3
      - reason: Find the exact binary exponent.
    - Item:
      - index: 2
      - expression: 2³=8
      - reason: Three positions distinguish every locker.
  - result:
    - conclusion: Minimum 3 positions.
  - interpretation: A full power-of-two label set fits exactly.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Minimum 3 positions.
  - limits: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - M is a positive integer and n is a nonnegative integer.
    - Capacity counts allow every zero-or-one pattern.
    - The fixed-length bound assumes distinct labels must receive distinct patterns.
    - Entropy examples state the joint probability model separately from register size.
- Item:
  - id: math:example:bits:case-3
  - title: Ten distinct lockers
  - role: original_guided_example
  - question: Ten distinct lockers
  - setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position.
  - assumptions:
    - Use exactly the stated case givens: Use fixed-length binary labels for ten lockers.
  - inputs:
    - description: Use fixed-length binary labels for ten lockers.
  - steps:
    - Item:
      - index: 1
      - expression: 2³=8<10≤16=2⁴
      - reason: Three positions fail while four suffice.
    - Item:
      - index: 2
      - expression: ceil(log2(10))=4
      - reason: Round the required real-valued logarithm upward.
  - result:
    - conclusion: Minimum 4 positions.
  - interpretation: Unused binary patterns are normal when the label count is not a power of two.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Minimum 4 positions.
  - limits: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - M is a positive integer and n is a nonnegative integer.
    - Capacity counts allow every zero-or-one pattern.
    - The fixed-length bound assumes distinct labels must receive distinct patterns.
    - Entropy examples state the joint probability model separately from register size.
- Item:
  - id: math:example:bits:case-4
  - title: Two copied positions
  - role: original_guided_example
  - question: Two copied positions
  - setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position.
  - assumptions:
    - Use exactly the stated case givens: The first bit is fair; the second is always an exact copy.
  - inputs:
    - description: The first bit is fair; the second is always an exact copy.
  - steps:
    - Item:
      - index: 1
      - expression: Only00 and11 can occur
      - reason: The joint distribution excludes01 and10.
    - Item:
      - index: 2
      - expression: H=log2(2)=1 bit
      - reason: The two permitted patterns are equally likely.
  - result:
    - conclusion: Two stored digits, one bit of uncertainty.
  - interpretation: Register width and independent information are different counts.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Two stored digits, one bit of uncertainty.
  - limits: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - M is a positive integer and n is a nonnegative integer.
    - Capacity counts allow every zero-or-one pattern.
    - The fixed-length bound assumes distinct labels must receive distinct patterns.
    - Entropy examples state the joint probability model separately from register size.
- Item:
  - id: math:example:bits:case-5
  - title: One biased position
  - role: original_guided_example
  - question: One biased position
  - setting: A locker panel stores binary labels. Count how many labels fit, then compare independent positions with an exact duplicate of the first position.
  - assumptions:
    - Use exactly the stated case givens: A binary digit is1 with probability0.9 and0 with probability0.1.
  - inputs:
    - description: A binary digit is1 with probability0.9 and0 with probability0.1.
  - steps:
    - Item:
      - index: 1
      - expression: H=−0.9 log2(0.9)−0.1 log2(0.1)
      - reason: Use the declared probabilities, not just alphabet size.
    - Item:
      - index: 2
      - expression: H≈0.469 bit
      - reason: Add the weighted contributions.
  - result:
    - conclusion: Capacity one binary position; uncertainty about0.469 bit.
  - interpretation: A bit-valued variable need not have one full bit of entropy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Capacity one binary position; uncertainty about0.469 bit.
  - limits: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - M is a positive integer and n is a nonnegative integer.
    - Capacity counts allow every zero-or-one pattern.
    - The fixed-length bound assumes distinct labels must receive distinct patterns.
    - Entropy examples state the joint probability model separately from register size.

## Glossary

- Item:
  - id: local-bits-preparation-binary-digit
  - title: Binary digit
  - definition: A value restricted to two symbols, conventionally zero and one.
  - example: A stored position can display0 or1.
  - symbols:
    []
- Item:
  - id: local-bits-preparation-register-width
  - title: Register width
  - definition: The number of positions used in a fixed-length stored representation.
  - example: A three-position label has width three.
  - symbols:
    []
- Item:
  - id: local-bits-preparation-information-bit
  - title: Information bit
  - definition: The unit arising from base-two logarithmic uncertainty.
  - example: Two equally likely alternatives have one bit of entropy.
  - symbols:
    []
- Item:
  - id: local-bits-preparation-fixed-length-label
  - title: Fixed-length label
  - definition: An identifier representation using the same number of positions for every item.
  - example: Ten lockers need four binary positions under this rule.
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
- Item:
  - target: math:concept:entropy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:bits
- renderer id: bits-visual-model
- renderer version: 1
- model id: bits-visual-model
- model revision: 1
- expression id: ast:bits:expression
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
      - case-1: Three positions
      - case-2: Eight distinct lockers
      - case-3: Ten distinct lockers
      - case-4: Two copied positions
      - case-5: One biased position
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
  - The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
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
  - prompt: Is a stored binary digit always one bit of uncertainty?
  - answer: A binary digit has two allowed values, while a bit as an information unit measures a logarithmic distinction. A register of n binary positions can represent 2 to the n patterns. Its actual uncertainty can be smaller when patterns are biased, dependent, or already known.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Three positions
  - mapping: Capacity counts possible representations before probabilities are specified.
  - limitations: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
  - evidence kind: constructed_example
  - example ref: math:example:bits:case-1
- Item:
  - context: Eight distinct lockers
  - mapping: A full power-of-two label set fits exactly.
  - limitations: The counts do not specify physical memory size, file overhead, channel coding, or the probabilities of an actual device’s states.
  - evidence kind: constructed_example
  - example ref: math:example:bits:case-2

## Source Refs

- source:local-completion:bits

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:bits. [Original offline authoring: Bits](). Locator: content/planning/local-systems-preparation-completion.json · bits. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
