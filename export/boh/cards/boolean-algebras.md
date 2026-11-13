---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:boolean-algebras", "id": "math:concept:boolean-algebras", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:boolean-algebras", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a472434953ed483bf2f746ac59e9c753725a82f613f55b9b406856dcb8efc8e0"}, "purpose": "When do combination, common part, and complement form one complete system?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a472434953ed483bf2f746ac59e9c753725a82f613f55b9b406856dcb8efc8e0", "status": "draft", "title": "Boolean algebras", "topics": ["mathematics", "logic", "boolean algebras"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Boolean algebras

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:boolean-algebras; revision 0.1.0-draft. Setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu. Expression: $a\wedge\neg a=0,\qquad a\vee\neg a=1$. Conditions required for a defined value (a case may test their violation): The universe used for complement remains fixed. The lattice is bounded and distributive. Every element must have a complement, not merely be disjoint from some element. Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities. Scope: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.

## Schema Version

0.1.0

## Id

math:concept:boolean-algebras

## Slug

boolean-algebras

## Type

concept

## Title

Boolean algebras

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

- boolean algebras

## Branches

- logic

## Expressive Job

- describe
- relate
- reason

## Purpose

When do combination, common part, and complement form one complete system?

## Meaning

A Boolean algebra is a bounded distributive lattice in which every element has a complement. The power set of a fixed universe is a concrete model: meet is intersection, join is union, zero is the empty set, one is the universe, and complement uses that same universe.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:meet-join
  - math:concept:lattice-distributivity
- depth:
  []

## Definition

- setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu.
- formal latex: a\wedge\neg a=0,\qquad a\vee\neg a=1
- signature:
  - a: an element of the stated Boolean algebra
  - A: a subset of the fixed permission universe
  - B: a second subset of that universe
  - U: fixed universe {r,s} in the examples
  - \wedge: Boolean meet; intersection in the set model
  - \vee: Boolean join; union in the set model
  - \neg: Boolean complement in the fixed algebra
  - A^c: set complement U minus A
  - B^c: set complement U minus B
  - 0: least lattice element, the empty set in the set model
  - 1: greatest lattice element, the universe in the set model
- conditions:
  - The universe used for complement remains fixed.
  - The lattice is bounded and distributive.
  - Every element must have a complement, not merely be disjoint from some element.
  - Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
- domain notes: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:boolean-algebras

## Grammar

- pronunciation: Boolean algebras
- expression latex: a\wedge\neg a=0,\qquad a\vee\neg a=1
- formation rule: A Boolean algebra is a bounded distributive lattice in which every element has a complement. The power set of a fixed universe is a concrete model: meet is intersection, join is union, zero is the empty set, one is the universe, and complement uses that same universe.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: a
    - role: an element of the stated Boolean algebra
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: a subset of the fixed permission universe
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: a second subset of that universe
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U
    - role: fixed universe {r,s} in the examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \wedge
    - role: Boolean meet; intersection in the set model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee
    - role: Boolean join; union in the set model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \neg
    - role: Boolean complement in the fixed algebra
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A^c
    - role: set complement U minus A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B^c
    - role: set complement U minus B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 0
    - role: least lattice element, the empty set in the set model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 1
    - role: greatest lattice element, the universe in the set model
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:boolean-algebras:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a\wedge\neg a=0,\qquad a\vee\neg a=1
      - scope ref: scope:boolean-algebras
  - scopes:
    - Item:
      - id: scope:boolean-algebras
      - kind: guidedConcept
      - domain condition: The universe used for complement remains fixed. The lattice is bounded and distributive. Every element must have a complement, not merely be disjoint from some element. Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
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
  - claim: The four subsets form the entire menu.
  - status: author-derived guided explanation; review pending
  - conditions: The universe used for complement remains fixed. The lattice is bounded and distributive. Every element must have a complement, not merely be disjoint from some element. Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
  - derivation: \varnothing,\ \{r\},\ \{s\},\ U=\{r,s\}
- Item:
  - claim: The option {s} contains exactly the features outside {r}.
  - status: author-derived guided explanation; review pending
  - conditions: The universe used for complement remains fixed. The lattice is bounded and distributive. Every element must have a complement, not merely be disjoint from some element. Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
  - derivation: \{r\}^c=\{s\}
- Item:
  - claim: The two options are disjoint and together exhaust the universe.
  - status: author-derived guided explanation; review pending
  - conditions: The universe used for complement remains fixed. The lattice is bounded and distributive. Every element must have a complement, not merely be disjoint from some element. Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
  - derivation: \{r\}\cap\{s\}=\varnothing,\quad\{r\}\cup\{s\}=U

## Examples

- Item:
  - id: math:example:boolean-algebras:case-1
  - title: Require both feature lists
  - role: original_guided_example
  - question: Require both feature lists
  - setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu.
  - assumptions:
    - Use exactly the stated case givens: U={r,s}, A={r}, B={s}; find the meet.
  - inputs:
    - description: U={r,s}, A={r}, B={s}; find the meet.
  - steps:
    - Item:
      - index: 1
      - expression: A\wedge B=A\cap B
      - reason: Use the set-model meet.
    - Item:
      - index: 2
      - expression: A\wedge B=\varnothing
      - reason: The two distinct singleton options have no common feature.
  - result:
    - conclusion: A\wedge B=\varnothing
  - interpretation: The two distinct singleton options have no common feature.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A\wedge B=\varnothing
  - limits: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The universe used for complement remains fixed.
    - The lattice is bounded and distributive.
    - Every element must have a complement, not merely be disjoint from some element.
    - Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
- Item:
  - id: math:example:boolean-algebras:case-2
  - title: Allow either feature list
  - role: original_guided_example
  - question: Allow either feature list
  - setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu.
  - assumptions:
    - Use exactly the stated case givens: U={r,s}, A={r}, B={s}; find the join.
  - inputs:
    - description: U={r,s}, A={r}, B={s}; find the join.
  - steps:
    - Item:
      - index: 1
      - expression: A\vee B=A\cup B
      - reason: Use the set-model join.
    - Item:
      - index: 2
      - expression: A\vee B=U
      - reason: The join combines both available features.
  - result:
    - conclusion: A\vee B=U
  - interpretation: The join combines both available features.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A\vee B=U
  - limits: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The universe used for complement remains fixed.
    - The lattice is bounded and distributive.
    - Every element must have a complement, not merely be disjoint from some element.
    - Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
- Item:
  - id: math:example:boolean-algebras:case-3
  - title: Complement one option
  - role: original_guided_example
  - question: Complement one option
  - setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu.
  - assumptions:
    - Use exactly the stated case givens: U={r,s}, A={r}.
  - inputs:
    - description: U={r,s}, A={r}.
  - steps:
    - Item:
      - index: 1
      - expression: A^c=U\setminus A=\{s\}
      - reason: Check both laws for the computed complement.
    - Item:
      - index: 2
      - expression: A\cap A^c=\varnothing,\quad A\cup A^c=U
      - reason: Complement requires both disjointness and coverage of the universe.
  - result:
    - conclusion: A\cap A^c=\varnothing,\quad A\cup A^c=U
  - interpretation: Complement requires both disjointness and coverage of the universe.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A\cap A^c=\varnothing,\quad A\cup A^c=U
  - limits: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The universe used for complement remains fixed.
    - The lattice is bounded and distributive.
    - Every element must have a complement, not merely be disjoint from some element.
    - Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
- Item:
  - id: math:example:boolean-algebras:case-4
  - title: A De Morgan calculation
  - role: original_guided_example
  - question: A De Morgan calculation
  - setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu.
  - assumptions:
    - Use exactly the stated case givens: U={r,s}, A={r}, B={s}; compare the two De Morgan expressions.
  - inputs:
    - description: U={r,s}, A={r}, B={s}; compare the two De Morgan expressions.
  - steps:
    - Item:
      - index: 1
      - expression: (A\cup B)^c=U^c=\varnothing
      - reason: Evaluate each side within the same fixed universe.
    - Item:
      - index: 2
      - expression: A^c\cap B^c=\{s\}\cap\{r\}=\varnothing
      - reason: The two expressions agree, illustrating the complement-of-union law.
  - result:
    - conclusion: A^c\cap B^c=\{s\}\cap\{r\}=\varnothing
  - interpretation: The two expressions agree, illustrating the complement-of-union law.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A^c\cap B^c=\{s\}\cap\{r\}=\varnothing
  - limits: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The universe used for complement remains fixed.
    - The lattice is bounded and distributive.
    - Every element must have a complement, not merely be disjoint from some element.
    - Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.
- Item:
  - id: math:example:boolean-algebras:case-5
  - title: A distributive lattice that is not Boolean
  - role: original_guided_example
  - question: A distributive lattice that is not Boolean
  - setting: A two-feature permissions panel offers every subset of {r,s}. Combining permissions, requiring common permissions, and taking the complement all stay inside the same four-option menu.
  - assumptions:
    - Use exactly the stated case givens: Use the three-element chain 0 < a < 1.
  - inputs:
    - description: Use the three-element chain 0 < a < 1.
  - steps:
    - Item:
      - index: 1
      - expression: a\wedge x=0\implies x=0,\quad a\vee0=a
      - reason: Check the three possible chain elements.
    - Item:
      - index: 2
      - expression: a\vee x\ne1\text{ for its only disjoint candidate}
      - reason: The middle element has no complement, so the chain is not Boolean.
  - result:
    - conclusion: a\vee x\ne1\text{ for its only disjoint candidate}
  - interpretation: The middle element has no complement, so the chain is not Boolean.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a\vee x\ne1\text{ for its only disjoint candidate}
  - limits: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The universe used for complement remains fixed.
    - The lattice is bounded and distributive.
    - Every element must have a complement, not merely be disjoint from some element.
    - Boolean complement in this card is an algebraic operation, not an assertion about uncertain probabilities.

## Glossary

- Item:
  - id: local-preparation-boolean-algebras-boolean-algebra
  - title: Boolean algebra
  - definition: A bounded distributive lattice where every element has a complement.
  - example: The four subsets of {r,s} form a Boolean algebra.
  - symbols:
    []
- Item:
  - id: local-preparation-boolean-algebras-boolean-complement
  - title: Boolean complement
  - definition: An element with meet zero and join one with the selected element.
  - example: {s} complements {r} inside {r,s}.
  - symbols:
    []
- Item:
  - id: local-preparation-boolean-algebras-de-morgan-law
  - title: De Morgan law
  - definition: A complement identity interchanging join with meet.
  - example: The complement of a union equals the intersection of the complements.
  - symbols:
    []
- Item:
  - id: local-preparation-boolean-algebras-fixed-universe
  - title: Fixed universe
  - definition: The ambient set relative to which set complement is taken.
  - example: The complement of {r} is {s} when the universe is {r,s}.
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
  - target: math:concept:meet-join
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:lattice-distributivity
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:boolean-algebras
- renderer id: boolean-algebras-visual-model
- renderer version: 1
- model id: boolean-algebras-visual-model
- model revision: 1
- expression id: ast:boolean-algebras:expression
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
      - case-1: Require both feature lists
      - case-2: Allow either feature list
      - case-3: Complement one option
      - case-4: A De Morgan calculation
      - case-5: A distributive lattice that is not Boolean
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
  - A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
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
  - prompt: When do combination, common part, and complement form one complete system?
  - answer: A Boolean algebra is a bounded distributive lattice in which every element has a complement. The power set of a fixed universe is a concrete model: meet is intersection, join is union, zero is the empty set, one is the universe, and complement uses that same universe.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Require both feature lists
  - mapping: The two distinct singleton options have no common feature.
  - limitations: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
  - evidence kind: constructed_example
  - example ref: math:example:boolean-algebras:case-1
- Item:
  - context: Allow either feature list
  - mapping: The join combines both available features.
  - limitations: A general lattice need not be distributive or complemented. These finite examples do not classify all Boolean algebras or establish a representation theorem.
  - evidence kind: constructed_example
  - example ref: math:example:boolean-algebras:case-2

## Source Refs

- source:local-completion:boolean-algebras

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:boolean-algebras. [Original offline authoring: Boolean algebras](). Locator: content/planning/local-math-preparation-completion.json · boolean-algebras. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
