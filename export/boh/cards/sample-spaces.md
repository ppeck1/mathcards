---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:sample-spaces", "id": "math:concept:sample-spaces", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:sample-spaces", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5fc6a2f4d5397e771a917d96485e798653c047bb8b09462a9ef273882b3562a2"}, "purpose": "Which possible outcomes belong to this probability model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5fc6a2f4d5397e771a917d96485e798653c047bb8b09462a9ef273882b3562a2", "status": "draft", "title": "Sample spaces", "topics": ["mathematics", "probability", "sample spaces"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Sample spaces

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:sample-spaces; revision 0.1.0-draft. Setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights. Expression: $P(A)=\sum_{\omega\in A}p_\omega,\qquad \sum_{\omega\in\Omega}p_\omega=1$. Conditions required for a defined value (a case may test their violation): The sample space is finite in these examples. Weights are assigned by the model, not inferred from the number of labels. Equiprobability is used only when explicitly declared. Scope: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.

## Schema Version

0.1.0

## Id

math:concept:sample-spaces

## Slug

sample-spaces

## Type

concept

## Title

Sample spaces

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

- sample spaces

## Branches

- probability

## Expressive Job

- describe
- relate
- reason

## Purpose

Which possible outcomes belong to this probability model?

## Meaning

A sample space lists the outcomes the model distinguishes. Probability assigns nonnegative weights totaling one to those outcomes; counting an event’s outcomes is sufficient only when the elementary outcomes are equally likely.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:set
  - math:concept:probability
- depth:
  []

## Definition

- setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights.
- formal latex: P(A)=\sum_{\omega\in A}p_\omega,\qquad \sum_{\omega\in\Omega}p_\omega=1
- signature:
  - \Omega: declared sample space of distinguishable outcomes
  - \omega: one elementary outcome
  - A: event, a subset of the sample space
  - p \omega: nonnegative probability weight of outcome ω
  - P: probability of the event supplied as an argument
- conditions:
  - The sample space is finite in these examples.
  - Weights are assigned by the model, not inferred from the number of labels.
  - Equiprobability is used only when explicitly declared.
- domain notes: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:sample-spaces

## Grammar

- pronunciation: Sample spaces
- expression latex: P(A)=\sum_{\omega\in A}p_\omega,\qquad \sum_{\omega\in\Omega}p_\omega=1
- formation rule: A sample space lists the outcomes the model distinguishes. Probability assigns nonnegative weights totaling one to those outcomes; counting an event’s outcomes is sufficient only when the elementary outcomes are equally likely.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Omega
    - role: declared sample space of distinguishable outcomes
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \omega
    - role: one elementary outcome
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: event, a subset of the sample space
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_\omega
    - role: nonnegative probability weight of outcome ω
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: probability of the event supplied as an argument
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:sample-spaces:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: P(A)=\sum_{\omega\in A}p_\omega,\qquad \sum_{\omega\in\Omega}p_\omega=1
      - scope ref: scope:sample-spaces
  - scopes:
    - Item:
      - id: scope:sample-spaces
      - kind: guidedConcept
      - domain condition: The sample space is finite in these examples. Weights are assigned by the model, not inferred from the number of labels. Equiprobability is used only when explicitly declared.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: The model decides which outcomes are distinguished.
  - status: author-derived guided explanation; review pending
  - conditions: The sample space is finite in these examples. Weights are assigned by the model, not inferred from the number of labels. Equiprobability is used only when explicitly declared.
  - derivation: A\subseteq\Omega
- Item:
  - claim: Weights are nonnegative and total one.
  - status: author-derived guided explanation; review pending
  - conditions: The sample space is finite in these examples. Weights are assigned by the model, not inferred from the number of labels. Equiprobability is used only when explicitly declared.
  - derivation: p_\omega\geq0,\quad\sum_{\omega\in\Omega}p_\omega=1
- Item:
  - claim: An event probability sums its elementary outcome weights.
  - status: author-derived guided explanation; review pending
  - conditions: The sample space is finite in these examples. Weights are assigned by the model, not inferred from the number of labels. Equiprobability is used only when explicitly declared.
  - derivation: P(A)=\sum_{\omega\in A}p_\omega

## Examples

- Item:
  - id: math:example:sample-spaces:case-1
  - title: Exactly one head
  - role: original_guided_example
  - question: Exactly one head
  - setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights.
  - assumptions:
    - Use exactly the stated case givens: Two independent balanced binary choices, represented by H and T; Ω={HH,HT,TH,TT}.
  - inputs:
    - description: Two independent balanced binary choices, represented by H and T; Ω={HH,HT,TH,TT}.
  - steps:
    - Item:
      - index: 1
      - expression: |\Omega|=4,\quad p_\omega=1/4
      - reason: Declare the four ordered outcomes equally likely.
    - Item:
      - index: 2
      - expression: P(\{HT,TH\})=1/4+1/4=1/2
      - reason: Add the two favorable elementary weights.
  - result:
    - conclusion: Probability 1/2.
  - interpretation: Ordering matters: HT and TH are different outcomes even though each contains one H.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probability 1/2.
  - limits: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The sample space is finite in these examples.
    - Weights are assigned by the model, not inferred from the number of labels.
    - Equiprobability is used only when explicitly declared.
- Item:
  - id: math:example:sample-spaces:case-2
  - title: A single marked tile
  - role: original_guided_example
  - question: A single marked tile
  - setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights.
  - assumptions:
    - Use exactly the stated case givens: A model selects one of three distinguishable equally likely tiles A, B, C.
  - inputs:
    - description: A model selects one of three distinguishable equally likely tiles A, B, C.
  - steps:
    - Item:
      - index: 1
      - expression: p_A=p_B=p_C=1/3
      - reason: Normalize three equal elementary weights.
    - Item:
      - index: 2
      - expression: P(\{B\})=1/3
      - reason: The event contains exactly one elementary outcome.
  - result:
    - conclusion: Probability 1/3.
  - interpretation: The sample space refers to one selection, not an ordered sequence of several selections.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probability 1/3.
  - limits: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The sample space is finite in these examples.
    - Weights are assigned by the model, not inferred from the number of labels.
    - Equiprobability is used only when explicitly declared.
- Item:
  - id: math:example:sample-spaces:case-3
  - title: Three balanced switches
  - role: original_guided_example
  - question: Three balanced switches
  - setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights.
  - assumptions:
    - Use exactly the stated case givens: Three independent balanced binary choices create eight ordered outcomes; event A is all three on.
  - inputs:
    - description: Three independent balanced binary choices create eight ordered outcomes; event A is all three on.
  - steps:
    - Item:
      - index: 1
      - expression: |\Omega|=2^3=8
      - reason: Count the ordered binary combinations.
    - Item:
      - index: 2
      - expression: P(A)=1/8
      - reason: Use the explicitly equal outcome weights.
  - result:
    - conclusion: Probability 1/8.
  - interpretation: Different experiment definitions produce different sample spaces and elementary weights.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probability 1/8.
  - limits: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The sample space is finite in these examples.
    - Weights are assigned by the model, not inferred from the number of labels.
    - Equiprobability is used only when explicitly declared.
- Item:
  - id: math:example:sample-spaces:case-4
  - title: Unequal weights defeat simple counting
  - role: original_guided_example
  - question: Unequal weights defeat simple counting
  - setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights.
  - assumptions:
    - Use exactly the stated case givens: Ω={A,B,C} has assigned probabilities 0.5,0.3,0.2; event E={A,C}.
  - inputs:
    - description: Ω={A,B,C} has assigned probabilities 0.5,0.3,0.2; event E={A,C}.
  - steps:
    - Item:
      - index: 1
      - expression: 0.5+0.3+0.2=1
      - reason: Verify the supplied probability normalization.
    - Item:
      - index: 2
      - expression: P(E)=0.5+0.2=0.7\ne2/3
      - reason: Add weights rather than dividing event size by space size.
  - result:
    - conclusion: Probability 0.7, not 2/3.
  - interpretation: Two favorable labels among three do not justify a uniform probability assumption.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probability 0.7, not 2/3.
  - limits: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The sample space is finite in these examples.
    - Weights are assigned by the model, not inferred from the number of labels.
    - Equiprobability is used only when explicitly declared.
- Item:
  - id: math:example:sample-spaces:case-5
  - title: Impossible and certain events
  - role: original_guided_example
  - question: Impossible and certain events
  - setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights.
  - assumptions:
    - Use exactly the stated case givens: Any normalized finite probability model; compare the empty event with the full sample space.
  - inputs:
    - description: Any normalized finite probability model; compare the empty event with the full sample space.
  - steps:
    - Item:
      - index: 1
      - expression: P(\varnothing)=0
      - reason: The empty event contains no weights to add.
    - Item:
      - index: 2
      - expression: P(\Omega)=\sum_{\omega\in\Omega}p_\omega=1
      - reason: The full event collects the entire normalized weight.
  - result:
    - conclusion: Empty event probability 0; full-space probability 1.
  - interpretation: These boundary values follow from the declared probability model, not repeated observations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Empty event probability 0; full-space probability 1.
  - limits: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The sample space is finite in these examples.
    - Weights are assigned by the model, not inferred from the number of labels.
    - Equiprobability is used only when explicitly declared.

## Glossary

- Item:
  - id: local-prep-sample-spaces-sample-space
  - title: Sample space
  - definition: The set of elementary outcomes distinguished by a probability model.
  - example: Two binary label choices have four ordered outcomes.
  - symbols:
    []
- Item:
  - id: local-prep-sample-spaces-elementary-outcome
  - title: Elementary outcome
  - definition: One complete model outcome before events group outcomes together.
  - example: The ordered label outcome red-small is distinct from red-large.
  - symbols:
    []
- Item:
  - id: local-prep-sample-spaces-equal-likelihood
  - title: Equally likely outcomes
  - definition: Elementary outcomes assigned identical probabilities by the model.
  - example: Four equally likely outcomes each receive probability 1/4.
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
  - target: math:concept:set
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:probability
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:sample-spaces
- renderer id: sample-spaces-visual-model
- renderer version: 1
- model id: sample-spaces-visual-model
- model revision: 1
- expression id: ast:sample-spaces:expression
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
      - case-1: Exactly one head
      - case-2: A single marked tile
      - case-3: Three balanced switches
      - case-4: Unequal weights defeat simple counting
      - case-5: Impossible and certain events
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
  - A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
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
  - prompt: Which possible outcomes belong to this probability model?
  - answer: A sample space lists the outcomes the model distinguishes. Probability assigns nonnegative weights totaling one to those outcomes; counting an event’s outcomes is sufficient only when the elementary outcomes are equally likely.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Exactly one head
  - mapping: Ordering matters: HT and TH are different outcomes even though each contains one H.
  - limitations: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
  - evidence kind: constructed_example
  - example ref: math:example:sample-spaces:case-1
- Item:
  - context: A single marked tile
  - mapping: The sample space refers to one selection, not an ordered sequence of several selections.
  - limitations: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
  - evidence kind: constructed_example
  - example ref: math:example:sample-spaces:case-2

## Source Refs

- source:local-completion:sample-spaces

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:sample-spaces. [Original offline authoring: Sample spaces](). Locator: content/planning/local-physical-preparation-completion.json · sample-spaces. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
