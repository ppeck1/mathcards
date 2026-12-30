---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:information-theory", "id": "math:concept:information-theory", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:information-theory", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "088cf1f332bfa96a2e3d34f6f032fa6edbce64efa0a7303630ce7a15f0b4c2b8"}, "purpose": "How much does a received signal tell us about the source?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "088cf1f332bfa96a2e3d34f6f032fa6edbce64efa0a7303630ce7a15f0b4c2b8", "status": "draft", "title": "Information theory", "topics": ["mathematics", "information", "information theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Information theory

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:information-theory; revision 0.1.0-draft. Setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty. Expression: $I(X;Y)=H(X)-H(X\mid Y)$. Conditions required for a defined value (a case may test their violation): The examples use a uniformly distributed binary source unless specified otherwise. The complete channel rule is declared; entropy uses base-two logarithms. Conditional entropy averages over received outcomes, including any erasure symbol. Scope: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.

## Schema Version

0.1.0

## Id

math:concept:information-theory

## Slug

information-theory

## Type

concept

## Title

Information theory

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

- information theory

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

How much does a received signal tell us about the source?

## Meaning

Information theory supplies mathematical models of sources, signals, uncertainty, and communication. In a finite channel, mutual information compares uncertainty about the source before and after observing the output. A changed symbol is not automatically lost information: a known reversible change can preserve every distinction.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:probability-distribution
  - math:concept:entropy
- depth:
  []

## Definition

- setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty.
- formal latex: I(X;Y)=H(X)-H(X\mid Y)
- signature:
  - X: source random variable
  - Y: received random variable
  - I(X;Y): mutual information of the declared source and output
  - H(X): Shannon entropy of the source in bits
  - H(X\mid Y): conditional entropy: average remaining source uncertainty after observing the output
  - P: probability under the declared finite source and channel distribution
  - x: one possible value of the source variable X
  - y: one possible value of the received variable Y
- conditions:
  - The examples use a uniformly distributed binary source unless specified otherwise.
  - The complete channel rule is declared; entropy uses base-two logarithms.
  - Conditional entropy averages over received outcomes, including any erasure symbol.
- domain notes: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:information-theory

## Grammar

- pronunciation: Information theory
- expression latex: I(X;Y)=H(X)-H(X\mid Y)
- formation rule: Information theory supplies mathematical models of sources, signals, uncertainty, and communication. In a finite channel, mutual information compares uncertainty about the source before and after observing the output. A changed symbol is not automatically lost information: a known reversible change can preserve every distinction.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: X
    - role: source random variable
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Y
    - role: received random variable
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: I(X;Y)
    - role: mutual information of the declared source and output
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H(X)
    - role: Shannon entropy of the source in bits
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H(X\mid Y)
    - role: conditional entropy: average remaining source uncertainty after observing the output
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: probability under the declared finite source and channel distribution
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: one possible value of the source variable X
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y
    - role: one possible value of the received variable Y
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:information-theory:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: I(X;Y)=H(X)-H(X\mid Y)
      - scope ref: scope:information-theory
  - scopes:
    - Item:
      - id: scope:information-theory
      - kind: guidedConcept
      - domain condition: The examples use a uniformly distributed binary source unless specified otherwise. The complete channel rule is declared; entropy uses base-two logarithms. Conditional entropy averages over received outcomes, including any erasure symbol.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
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
  - claim: Two equally likely statuses supply one bit of source uncertainty.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use a uniformly distributed binary source unless specified otherwise. The complete channel rule is declared; entropy uses base-two logarithms. Conditional entropy averages over received outcomes, including any erasure symbol.
  - derivation: H(X)=1
- Item:
  - claim: The receiver may preserve, merge, or erase distinctions.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use a uniformly distributed binary source unless specified otherwise. The complete channel rule is declared; entropy uses base-two logarithms. Conditional entropy averages over received outcomes, including any erasure symbol.
  - derivation: P(Y=y\mid X=x)
- Item:
  - claim: Subtract the average uncertainty left after reception.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use a uniformly distributed binary source unless specified otherwise. The complete channel rule is declared; entropy uses base-two logarithms. Conditional entropy averages over received outcomes, including any erasure symbol.
  - derivation: I(X;Y)=H(X)-H(X\mid Y)

## Examples

- Item:
  - id: math:example:information-theory:case-1
  - title: A noiseless status
  - role: original_guided_example
  - question: A noiseless status
  - setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty.
  - assumptions:
    - Use exactly the stated case givens: The source sends a fair bit. The receiver sees that bit exactly.
  - inputs:
    - description: The source sends a fair bit. The receiver sees that bit exactly.
  - steps:
    - Item:
      - index: 1
      - expression: H(X)=1 bit
      - reason: The binary source is uniform.
    - Item:
      - index: 2
      - expression: H(X|Y)=0; I=1−0=1 bit
      - reason: The received bit identifies the sent bit.
  - result:
    - conclusion: One bit retained.
  - interpretation: Perfect distinction preservation resolves all source uncertainty.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One bit retained.
  - limits: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use a uniformly distributed binary source unless specified otherwise.
    - The complete channel rule is declared; entropy uses base-two logarithms.
    - Conditional entropy averages over received outcomes, including any erasure symbol.
- Item:
  - id: math:example:information-theory:case-2
  - title: A constant output
  - role: original_guided_example
  - question: A constant output
  - setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty.
  - assumptions:
    - Use exactly the stated case givens: The source sends a fair bit. The receiver always sees zero.
  - inputs:
    - description: The source sends a fair bit. The receiver always sees zero.
  - steps:
    - Item:
      - index: 1
      - expression: H(X)=1 bit
      - reason: The input is still a uniform bit.
    - Item:
      - index: 2
      - expression: H(X|Y)=1; I=1−1=0
      - reason: The single output does not distinguish the input choices.
  - result:
    - conclusion: Zero bits retained.
  - interpretation: A stable received signal can be uninformative about the source.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Zero bits retained.
  - limits: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use a uniformly distributed binary source unless specified otherwise.
    - The complete channel rule is declared; entropy uses base-two logarithms.
    - Conditional entropy averages over received outcomes, including any erasure symbol.
- Item:
  - id: math:example:information-theory:case-3
  - title: A fully random replacement
  - role: original_guided_example
  - question: A fully random replacement
  - setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty.
  - assumptions:
    - Use exactly the stated case givens: The source sends a fair bit. The receiver sees an independent fair bit.
  - inputs:
    - description: The source sends a fair bit. The receiver sees an independent fair bit.
  - steps:
    - Item:
      - index: 1
      - expression: For either output, source probabilities remain1/2 and1/2
      - reason: Independence prevents an update about the source.
    - Item:
      - index: 2
      - expression: H(X|Y)=1; I=0
      - reason: All initial source uncertainty remains.
  - result:
    - conclusion: Mutual information0.
  - interpretation: An output’s own variability is not the same as information about the input.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mutual information0.
  - limits: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use a uniformly distributed binary source unless specified otherwise.
    - The complete channel rule is declared; entropy uses base-two logarithms.
    - Conditional entropy averages over received outcomes, including any erasure symbol.
- Item:
  - id: math:example:information-theory:case-4
  - title: Always invert the bit
  - role: original_guided_example
  - question: Always invert the bit
  - setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty.
  - assumptions:
    - Use exactly the stated case givens: A fair bit X is always inverted so Y = 1 − X. The receiver knows this rule.
  - inputs:
    - description: A fair bit X is always inverted so Y = 1 − X. The receiver knows this rule.
  - steps:
    - Item:
      - index: 1
      - expression: X=1−Y
      - reason: The channel has an exact inverse.
    - Item:
      - index: 2
      - expression: H(X|Y)=0; I=1 bit
      - reason: The output still identifies the source.
  - result:
    - conclusion: One bit retained.
  - interpretation: Changing every symbol can preserve all information when the change is reversible.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One bit retained.
  - limits: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use a uniformly distributed binary source unless specified otherwise.
    - The complete channel rule is declared; entropy uses base-two logarithms.
    - Conditional entropy averages over received outcomes, including any erasure symbol.
- Item:
  - id: math:example:information-theory:case-5
  - title: An explicit erasure
  - role: original_guided_example
  - question: An explicit erasure
  - setting: A workshop transmits one equally likely door status, zero or one. Follow its source uncertainty through a declared channel and compare the receiver’s remaining uncertainty.
  - assumptions:
    - Use exactly the stated case givens: A fair bit X is erased independently with probability 0.25. The receiver sees either an erasure mark or the exact bit.
  - inputs:
    - description: A fair bit X is erased independently with probability 0.25. The receiver sees either an erasure mark or the exact bit.
  - steps:
    - Item:
      - index: 1
      - expression: Remaining uncertainty=0.25×1+0.75×0=0.25 bit
      - reason: Only erased outputs leave the source unresolved.
    - Item:
      - index: 2
      - expression: I=1−0.25=0.75 bit
      - reason: Average over the channel outcomes.
  - result:
    - conclusion: Mutual information0.75 bit per use.
  - interpretation: The visible erasure marker and the declared independence assumption matter.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mutual information0.75 bit per use.
  - limits: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use a uniformly distributed binary source unless specified otherwise.
    - The complete channel rule is declared; entropy uses base-two logarithms.
    - Conditional entropy averages over received outcomes, including any erasure symbol.

## Glossary

- Item:
  - id: local-information-theory-preparation-source
  - title: Source
  - definition: A model specifying which messages occur and with what probabilities.
  - example: The two statuses are equally likely.
  - symbols:
    []
- Item:
  - id: local-information-theory-preparation-channel
  - title: Channel
  - definition: A declared conditional rule from source symbols to received outcomes.
  - example: An erasure channel sometimes replaces a bit with a marked blank.
  - symbols:
    []
- Item:
  - id: local-information-theory-preparation-conditional-uncertainty
  - title: Conditional uncertainty
  - definition: Average uncertainty left about one variable after another is observed.
  - example: A marked erasure leaves one bit unresolved.
  - symbols:
    []
- Item:
  - id: local-information-theory-preparation-mutual-information
  - title: Mutual information
  - definition: The reduction in source entropy associated with observing a second variable.
  - example: A reversible bit inversion retains one bit for a uniform source.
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
  - target: math:concept:probability-distribution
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

- component id: component:information-theory
- renderer id: information-theory-visual-model
- renderer version: 1
- model id: information-theory-visual-model
- model revision: 1
- expression id: ast:information-theory:expression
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
      - case-1: A noiseless status
      - case-2: A constant output
      - case-3: A fully random replacement
      - case-4: Always invert the bit
      - case-5: An explicit erasure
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
  - These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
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
  - prompt: How much does a received signal tell us about the source?
  - answer: Information theory supplies mathematical models of sources, signals, uncertainty, and communication. In a finite channel, mutual information compares uncertainty about the source before and after observing the output. A changed symbol is not automatically lost information: a known reversible change can preserve every distinction.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A noiseless status
  - mapping: Perfect distinction preservation resolves all source uncertainty.
  - limitations: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
  - evidence kind: constructed_example
  - example ref: math:example:information-theory:case-1
- Item:
  - context: A constant output
  - mapping: A stable received signal can be uninformative about the source.
  - limitations: These finite examples do not establish a channel-capacity theorem, coding theorem, semantic meaning measure, or empirical communication rate.
  - evidence kind: constructed_example
  - example ref: math:example:information-theory:case-2

## Source Refs

- source:local-completion:information-theory

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:information-theory. [Original offline authoring: Information theory](). Locator: content/planning/local-systems-preparation-completion.json · information-theory. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
