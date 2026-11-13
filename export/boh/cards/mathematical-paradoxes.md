---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:mathematical-paradoxes", "id": "math:concept:mathematical-paradoxes", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:mathematical-paradoxes", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8ecf4579e6c31231163b6bee7a5c27bd80314cc82dd062115c429cd50cf8afb2"}, "purpose": "When does a surprising conclusion expose an assumption rather than a contradiction in mathematics?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8ecf4579e6c31231163b6bee7a5c27bd80314cc82dd062115c429cd50cf8afb2", "status": "draft", "title": "Mathematical paradoxes", "topics": ["mathematics", "logic", "mathematical paradoxes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Mathematical paradoxes

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:mathematical-paradoxes; revision 0.1.0-draft. Setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions. Expression: $R\in R\iff R\notin R\quad\text{under unrestricted self-membership comprehension}$. Conditions required for a defined value (a case may test their violation): The self-membership contradiction assumes an unrestricted set-comprehension rule. Statements about infinite sets must not reuse finite counting rules without checking them. A finite illustration does not settle every semantic paradox. Scope: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.

## Schema Version

0.1.0

## Id

math:concept:mathematical-paradoxes

## Slug

mathematical-paradoxes

## Type

concept

## Title

Mathematical paradoxes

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

- mathematical paradoxes

## Branches

- logic

## Expressive Job

- describe
- relate
- reason

## Purpose

When does a surprising conclusion expose an assumption rather than a contradiction in mathematics?

## Meaning

A paradox can be an actual contradiction derived from unacceptable assumptions, or an apparent conflict resolved by a precise definition. Separating the premises from the inference shows which kind of problem occurred. Different paradoxes do not all have one mathematical explanation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:proof
  - math:concept:set
- depth:
  []

## Definition

- setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions.
- formal latex: R\in R\iff R\notin R\quad\text{under unrestricted self-membership comprehension}
- signature:
  - \in: set membership
  - \notin: non-membership
  - \iff: if and only if
- conditions:
  - The self-membership contradiction assumes an unrestricted set-comprehension rule.
  - Statements about infinite sets must not reuse finite counting rules without checking them.
  - A finite illustration does not settle every semantic paradox.
- domain notes: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:mathematical-paradoxes

## Grammar

- pronunciation: Mathematical paradoxes
- expression latex: R\in R\iff R\notin R\quad\text{under unrestricted self-membership comprehension}
- formation rule: A paradox can be an actual contradiction derived from unacceptable assumptions, or an apparent conflict resolved by a precise definition. Separating the premises from the inference shows which kind of problem occurred. Different paradoxes do not all have one mathematical explanation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \in
    - role: set membership
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \notin
    - role: non-membership
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \iff
    - role: if and only if
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:mathematical-paradoxes:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: R\in R\iff R\notin R\quad\text{under unrestricted self-membership comprehension}
      - scope ref: scope:mathematical-paradoxes
  - scopes:
    - Item:
      - id: scope:mathematical-paradoxes
      - kind: guidedConcept
      - domain condition: The self-membership contradiction assumes an unrestricted set-comprehension rule. Statements about infinite sets must not reuse finite counting rules without checking them. A finite illustration does not settle every semantic paradox.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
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
  - claim: Suppose R contains precisely the sets that do not contain themselves.
  - status: author-derived guided explanation; review pending
  - conditions: The self-membership contradiction assumes an unrestricted set-comprehension rule. Statements about infinite sets must not reuse finite counting rules without checking them. A finite illustration does not settle every semantic paradox.
  - derivation: R=\{x:x\notin x\}
- Item:
  - claim: Applying the defining rule to R yields incompatible alternatives.
  - status: author-derived guided explanation; review pending
  - conditions: The self-membership contradiction assumes an unrestricted set-comprehension rule. Statements about infinite sets must not reuse finite counting rules without checking them. A finite illustration does not settle every semantic paradox.
  - derivation: R\in R\iff R\notin R
- Item:
  - claim: The unrestricted rule cannot be admitted as a set-existence principle in a consistent classical theory.
  - status: author-derived guided explanation; review pending
  - conditions: The self-membership contradiction assumes an unrestricted set-comprehension rule. Statements about infinite sets must not reuse finite counting rules without checking them. A finite illustration does not settle every semantic paradox.
  - derivation: \text{unrestricted comprehension is not a valid general set rule}

## Examples

- Item:
  - id: math:example:mathematical-paradoxes:case-1
  - title: Self-membership
  - role: original_guided_example
  - question: Self-membership
  - setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions.
  - assumptions:
    - Use exactly the stated case givens: Assume the unrestricted set R = {x : x is not in x}.
  - inputs:
    - description: Assume the unrestricted set R = {x : x is not in x}.
  - steps:
    - Item:
      - index: 1
      - expression: R\in R\implies R\notin R,\quad R\notin R\implies R\in R
      - reason: Apply the defining equivalence to R itself.
    - Item:
      - index: 2
      - expression: \text{the assumed }R\text{ cannot exist under that rule}
      - reason: The contradiction targets unrestricted comprehension.
  - result:
    - conclusion: \text{the assumed }R\text{ cannot exist under that rule}
  - interpretation: The contradiction targets unrestricted comprehension.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{the assumed }R\text{ cannot exist under that rule}
  - limits: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The self-membership contradiction assumes an unrestricted set-comprehension rule.
    - Statements about infinite sets must not reuse finite counting rules without checking them.
    - A finite illustration does not settle every semantic paradox.
- Item:
  - id: math:example:mathematical-paradoxes:case-2
  - title: A self-excluding barber
  - role: original_guided_example
  - question: A self-excluding barber
  - setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions.
  - assumptions:
    - Use exactly the stated case givens: A barber shaves exactly those people in the town who do not shave themselves, and is in that town.
  - inputs:
    - description: A barber shaves exactly those people in the town who do not shave themselves, and is in that town.
  - steps:
    - Item:
      - index: 1
      - expression: B\text{ shaves }B\iff B\text{ does not shave }B
      - reason: Test whether the barber is in the specified shaved group.
    - Item:
      - index: 2
      - expression: \text{no barber satisfies all these premises}
      - reason: The story describes an impossible specification.
  - result:
    - conclusion: \text{no barber satisfies all these premises}
  - interpretation: The story describes an impossible specification.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{no barber satisfies all these premises}
  - limits: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The self-membership contradiction assumes an unrestricted set-comprehension rule.
    - Statements about infinite sets must not reuse finite counting rules without checking them.
    - A finite illustration does not settle every semantic paradox.
- Item:
  - id: math:example:mathematical-paradoxes:case-3
  - title: One more guest
  - role: original_guided_example
  - question: One more guest
  - setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions.
  - assumptions:
    - Use exactly the stated case givens: Occupied hotel rooms are indexed by positive integers; move guest n to n + 1.
  - inputs:
    - description: Occupied hotel rooms are indexed by positive integers; move guest n to n + 1.
  - steps:
    - Item:
      - index: 1
      - expression: f(n)=n+1\text{ is injective and misses room }1
      - reason: Check that different guests still occupy different rooms.
    - Item:
      - index: 2
      - expression: \text{room }1\text{ becomes free}
      - reason: An infinite reindexing can create a vacancy without deleting a guest.
  - result:
    - conclusion: \text{room }1\text{ becomes free}
  - interpretation: An infinite reindexing can create a vacancy without deleting a guest.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{room }1\text{ becomes free}
  - limits: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The self-membership contradiction assumes an unrestricted set-comprehension rule.
    - Statements about infinite sets must not reuse finite counting rules without checking them.
    - A finite illustration does not settle every semantic paradox.
- Item:
  - id: math:example:mathematical-paradoxes:case-4
  - title: An infinite decimal
  - role: original_guided_example
  - question: An infinite decimal
  - setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions.
  - assumptions:
    - Use exactly the stated case givens: Let s_n be n decimal nines.
  - inputs:
    - description: Let s_n be n decimal nines.
  - steps:
    - Item:
      - index: 1
      - expression: s_n=1-10^{-n}\to1
      - reason: Distinguish the infinite limit from each finite truncation.
    - Item:
      - index: 2
      - expression: 0.999\ldots=1
      - reason: The apparent discrepancy disappears under the limit definition.
  - result:
    - conclusion: 0.999\ldots=1
  - interpretation: The apparent discrepancy disappears under the limit definition.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0.999\ldots=1
  - limits: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The self-membership contradiction assumes an unrestricted set-comprehension rule.
    - Statements about infinite sets must not reuse finite counting rules without checking them.
    - A finite illustration does not settle every semantic paradox.
- Item:
  - id: math:example:mathematical-paradoxes:case-5
  - title: A hidden forbidden cancellation
  - role: original_guided_example
  - question: A hidden forbidden cancellation
  - setting: A learner receives five puzzling claims and writes the rule behind each one. A self-membership rule fails, while infinite rearrangement and infinite decimals require their exact definitions.
  - assumptions:
    - Use exactly the stated case givens: A proposed proof starts with a = b = 1 and divides (a-b)(a+b) = b(a-b) by a-b.
  - inputs:
    - description: A proposed proof starts with a = b = 1 and divides (a-b)(a+b) = b(a-b) by a-b.
  - steps:
    - Item:
      - index: 1
      - expression: a-b=0
      - reason: Check the divisor before canceling.
    - Item:
      - index: 2
      - expression: \text{division by }a-b\text{ is undefined}
      - reason: The surprising conclusion 2 = 1 comes from an invalid operation.
  - result:
    - conclusion: \text{division by }a-b\text{ is undefined}
  - interpretation: The surprising conclusion 2 = 1 comes from an invalid operation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{division by }a-b\text{ is undefined}
  - limits: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The self-membership contradiction assumes an unrestricted set-comprehension rule.
    - Statements about infinite sets must not reuse finite counting rules without checking them.
    - A finite illustration does not settle every semantic paradox.

## Glossary

- Item:
  - id: local-mathematical-paradoxes-apparent-paradox
  - title: Apparent paradox
  - definition: An apparent conflict resolved when meanings or assumptions are clarified.
  - example: Repeating nines equal one under the limit definition.
  - symbols:
    []
- Item:
  - id: local-mathematical-paradoxes-inconsistent-specification
  - title: Inconsistent specification
  - definition: A list of requirements no object can satisfy together.
  - example: The self-excluding barber requirements have no solution.
  - symbols:
    []
- Item:
  - id: local-mathematical-paradoxes-unrestricted-comprehension
  - title: Unrestricted comprehension
  - definition: The proposed rule that any property defines a set of all objects satisfying it.
  - example: The self-membership construction shows why this unrestricted rule fails.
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
  - target: math:concept:proof
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:set
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:mathematical-paradoxes
- renderer id: mathematical-paradoxes-visual-model
- renderer version: 1
- model id: mathematical-paradoxes-visual-model
- model revision: 1
- expression id: ast:mathematical-paradoxes:expression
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
      - case-1: Self-membership
      - case-2: A self-excluding barber
      - case-3: One more guest
      - case-4: An infinite decimal
      - case-5: A hidden forbidden cancellation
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
  - These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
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
  - prompt: When does a surprising conclusion expose an assumption rather than a contradiction in mathematics?
  - answer: A paradox can be an actual contradiction derived from unacceptable assumptions, or an apparent conflict resolved by a precise definition. Separating the premises from the inference shows which kind of problem occurred. Different paradoxes do not all have one mathematical explanation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Self-membership
  - mapping: The contradiction targets unrestricted comprehension.
  - limitations: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
  - evidence kind: constructed_example
  - example ref: math:example:mathematical-paradoxes:case-1
- Item:
  - context: A self-excluding barber
  - mapping: The story describes an impossible specification.
  - limitations: These examples do not prove that every paradox has been resolved or that a particular foundational system is consistent.
  - evidence kind: constructed_example
  - example ref: math:example:mathematical-paradoxes:case-2

## Source Refs

- source:local-completion:mathematical-paradoxes

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:mathematical-paradoxes. [Original offline authoring: Mathematical paradoxes](). Locator: content/planning/local-math-completion.json · mathematical-paradoxes. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
