---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:information-and-entropy", "id": "math:concept:information-and-entropy", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:information-and-entropy", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b2ca0ca8f0b35f52661aabbd0694240b680c4c867bee47aefbe8faa6c01a1d51"}, "purpose": "When do uncertainty in bits and physical entropy describe the same count?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b2ca0ca8f0b35f52661aabbd0694240b680c4c867bee47aefbe8faa6c01a1d51", "status": "draft", "title": "Information and entropy", "topics": ["mathematics", "information", "information and entropy"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Information and entropy

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:information-and-entropy; revision 0.1.0-draft. Setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels. Expression: $H=-\sum_i p_i\log_2p_i,\qquad S=k_{\mathrm B}\ln\Omega\ \text{for the stated equal-microstate model}$. Conditions required for a defined value (a case may test their violation): Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero. The physical relation is restricted to the declared equal-microstate counting model. Labels alone supply no physical energies, temperature, accessibility, or entropy measurement. Scope: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.

## Schema Version

0.1.0

## Id

math:concept:information-and-entropy

## Slug

information-and-entropy

## Type

concept

## Title

Information and entropy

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

- information and entropy

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

When do uncertainty in bits and physical entropy describe the same count?

## Meaning

Shannon entropy measures uncertainty in a declared probability model. Thermodynamic entropy is a physical state quantity with units of energy per temperature. In a special equally weighted microstate model their counting expressions are related by a unit conversion, but an arbitrary message distribution is not automatically a thermodynamic state.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:entropy
  - math:concept:heat-balance
- depth:
  []

## Definition

- setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels.
- formal latex: H=-\sum_i p_i\log_2p_i,\qquad S=k_{\mathrm B}\ln\Omega\ \text{for the stated equal-microstate model}
- signature:
  - H: Shannon entropy in bits for the specified distribution
  - p i: probability of outcome i
  - S: physical entropy in the stated equal-microstate model
  - k {\mathrm B}: Boltzmann constant, carrying physical entropy units
  - \Omega: number of equally weighted accessible microstates in the declared physical model
  - \log 2: base-two logarithm
- conditions:
  - Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero.
  - The physical relation is restricted to the declared equal-microstate counting model.
  - Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
- domain notes: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:information-and-entropy

## Grammar

- pronunciation: Information and entropy
- expression latex: H=-\sum_i p_i\log_2p_i,\qquad S=k_{\mathrm B}\ln\Omega\ \text{for the stated equal-microstate model}
- formation rule: Shannon entropy measures uncertainty in a declared probability model. Thermodynamic entropy is a physical state quantity with units of energy per temperature. In a special equally weighted microstate model their counting expressions are related by a unit conversion, but an arbitrary message distribution is not automatically a thermodynamic state.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: H
    - role: Shannon entropy in bits for the specified distribution
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_i
    - role: probability of outcome i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: S
    - role: physical entropy in the stated equal-microstate model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k_{\mathrm B}
    - role: Boltzmann constant, carrying physical entropy units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Omega
    - role: number of equally weighted accessible microstates in the declared physical model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \log_2
    - role: base-two logarithm
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:information-and-entropy:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: H=-\sum_i p_i\log_2p_i,\qquad S=k_{\mathrm B}\ln\Omega\ \text{for the stated equal-microstate model}
      - scope ref: scope:information-and-entropy
  - scopes:
    - Item:
      - id: scope:information-and-entropy
      - kind: guidedConcept
      - domain condition: Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero. The physical relation is restricted to the declared equal-microstate counting model. Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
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
  - claim: A list of possible symbols is not yet a probability distribution.
  - status: author-derived guided explanation; review pending
  - conditions: Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero. The physical relation is restricted to the declared equal-microstate counting model. Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
  - derivation: \sum_i p_i=1
- Item:
  - claim: Weight each logarithmic surprise by its probability.
  - status: author-derived guided explanation; review pending
  - conditions: Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero. The physical relation is restricted to the declared equal-microstate counting model. Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
  - derivation: H=-\sum_i p_i\log_2p_i
- Item:
  - claim: Only under the supplied microstate assumptions does the counting conversion apply.
  - status: author-derived guided explanation; review pending
  - conditions: Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero. The physical relation is restricted to the declared equal-microstate counting model. Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
  - derivation: S=k_{\mathrm B}\ln2\,H\quad\text{for equal microstates}

## Examples

- Item:
  - id: math:example:information-and-entropy:case-1
  - title: Four uniform labels
  - role: original_guided_example
  - question: Four uniform labels
  - setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels.
  - assumptions:
    - Use exactly the stated case givens: Four outcomes each have probability1/4.
  - inputs:
    - description: Four outcomes each have probability1/4.
  - steps:
    - Item:
      - index: 1
      - expression: Each surprise=−log2(1/4)=2 bits
      - reason: All four outcomes have the same surprise.
    - Item:
      - index: 2
      - expression: H=4×(1/4)×2=2 bits
      - reason: Weight and add the contributions.
  - result:
    - conclusion: Shannon entropy2 bits.
  - interpretation: The result describes this probability distribution, not a measured physical sample.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Shannon entropy2 bits.
  - limits: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero.
    - The physical relation is restricted to the declared equal-microstate counting model.
    - Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
- Item:
  - id: math:example:information-and-entropy:case-2
  - title: A biased choice
  - role: original_guided_example
  - question: A biased choice
  - setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels.
  - assumptions:
    - Use exactly the stated case givens: Probabilities are0.75 and0.25.
  - inputs:
    - description: Probabilities are0.75 and0.25.
  - steps:
    - Item:
      - index: 1
      - expression: Contributions≈0.31128 and0.5 bits
      - reason: Compute −p log2(p) separately.
    - Item:
      - index: 2
      - expression: H≈0.81128 bit
      - reason: Add the two contributions.
  - result:
    - conclusion: Entropy below one bit.
  - interpretation: Two possible labels need not carry one bit of average uncertainty.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Entropy below one bit.
  - limits: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero.
    - The physical relation is restricted to the declared equal-microstate counting model.
    - Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
- Item:
  - id: math:example:information-and-entropy:case-3
  - title: A certain label
  - role: original_guided_example
  - question: A certain label
  - setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels.
  - assumptions:
    - Use exactly the stated case givens: One outcome has probability1 and all others0.
  - inputs:
    - description: One outcome has probability1 and all others0.
  - steps:
    - Item:
      - index: 1
      - expression: −1×log2(1)=0
      - reason: The certain event has no surprise.
    - Item:
      - index: 2
      - expression: Zero-probability terms contribute0; H=0
      - reason: Use the declared continuous-limit convention.
  - result:
    - conclusion: Entropy0.
  - interpretation: Unused possibilities do not add uncertainty to this distribution.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Entropy0.
  - limits: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero.
    - The physical relation is restricted to the declared equal-microstate counting model.
    - Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
- Item:
  - id: math:example:information-and-entropy:case-4
  - title: Merge outcomes
  - role: original_guided_example
  - question: Merge outcomes
  - setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels.
  - assumptions:
    - Use exactly the stated case givens: Four uniform labels are grouped into two equally sized visible categories.
  - inputs:
    - description: Four uniform labels are grouped into two equally sized visible categories.
  - steps:
    - Item:
      - index: 1
      - expression: Each category has probability1/2
      - reason: Add the probabilities within a category.
    - Item:
      - index: 2
      - expression: H(category)=1 bit rather than2
      - reason: The readout discards which member of each pair occurred.
  - result:
    - conclusion: One bit remains in the coarse record.
  - interpretation: Changing the reported distinctions changes entropy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One bit remains in the coarse record.
  - limits: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero.
    - The physical relation is restricted to the declared equal-microstate counting model.
    - Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.
- Item:
  - id: math:example:information-and-entropy:case-5
  - title: Declare physical microstates
  - role: original_guided_example
  - question: Declare physical microstates
  - setting: An archive lists possible four-state records. First vary their probabilities and compute uncertainty; then explicitly declare when those alternatives represent physical microstates rather than ordinary labels.
  - assumptions:
    - Use exactly the stated case givens: Exactly four equally weighted accessible microstates; use the stated counting model.
  - inputs:
    - description: Exactly four equally weighted accessible microstates; use the stated counting model.
  - steps:
    - Item:
      - index: 1
      - expression: H=log2(4)=2 bits
      - reason: The uniform microstate distribution has two bits of uncertainty.
    - Item:
      - index: 2
      - expression: S=kB ln4=2 kB ln2
      - reason: Convert the logarithm base and include physical units.
  - result:
    - conclusion: S=2 kB ln2 under this model.
  - interpretation: This bridge requires the microstate interpretation; four arbitrary message names do not establish a physical entropy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: S=2 kB ln2 under this model.
  - limits: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Probabilities are nonnegative and sum to one; a zero-probability contribution is defined as zero.
    - The physical relation is restricted to the declared equal-microstate counting model.
    - Labels alone supply no physical energies, temperature, accessibility, or entropy measurement.

## Glossary

- Item:
  - id: local-information-and-entropy-preparation-shannon-entropy
  - title: Shannon entropy
  - definition: The probability-weighted logarithmic uncertainty of a specified distribution.
  - example: Four uniform alternatives give two bits.
  - symbols:
    []
- Item:
  - id: local-information-and-entropy-preparation-microstate
  - title: Microstate
  - definition: A fully specified physical state at the resolution used by a statistical model.
  - example: The physical example explicitly assumes four accessible microstates.
  - symbols:
    []
- Item:
  - id: local-information-and-entropy-preparation-entropy-units
  - title: Entropy units
  - definition: The units distinguishing a physical entropy from a dimensionless logarithmic count.
  - example: Boltzmann constant converts the counting expression to physical entropy units.
  - symbols:
    []
- Item:
  - id: local-information-and-entropy-preparation-coarse-record
  - title: Coarse record
  - definition: An observation that merges some underlying alternatives.
  - example: A left/right category hides which of two wells was occupied.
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
  - target: math:concept:entropy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:heat-balance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:information-and-entropy
- renderer id: information-and-entropy-visual-model
- renderer version: 1
- model id: information-and-entropy-visual-model
- model revision: 1
- expression id: ast:information-and-entropy:expression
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
      - case-1: Four uniform labels
      - case-2: A biased choice
      - case-3: A certain label
      - case-4: Merge outcomes
      - case-5: Declare physical microstates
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
  - The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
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
  - prompt: When do uncertainty in bits and physical entropy describe the same count?
  - answer: Shannon entropy measures uncertainty in a declared probability model. Thermodynamic entropy is a physical state quantity with units of energy per temperature. In a special equally weighted microstate model their counting expressions are related by a unit conversion, but an arbitrary message distribution is not automatically a thermodynamic state.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Four uniform labels
  - mapping: The result describes this probability distribution, not a measured physical sample.
  - limitations: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
  - evidence kind: constructed_example
  - example ref: math:example:information-and-entropy:case-1
- Item:
  - context: A biased choice
  - mapping: Two possible labels need not carry one bit of average uncertainty.
  - limitations: The card does not equate all uses of the word entropy, derive thermodynamics from a message count, or establish the validity of a microstate model for a real substance.
  - evidence kind: constructed_example
  - example ref: math:example:information-and-entropy:case-2

## Source Refs

- source:local-completion:information-and-entropy

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:information-and-entropy. [Original offline authoring: Information and entropy](). Locator: content/planning/local-systems-preparation-completion.json · information-and-entropy. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
