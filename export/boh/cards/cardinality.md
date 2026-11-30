---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:cardinality", "id": "math:concept:cardinality", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:cardinality", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ce6c1659066a1eeb1ac8c0f1f7971f5889473ad79f32635dc5f8e91526c356c1"}, "purpose": "When do two collections have the same size even if their members look different?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ce6c1659066a1eeb1ac8c0f1f7971f5889473ad79f32635dc5f8e91526c356c1", "status": "draft", "title": "Cardinality", "topics": ["mathematics", "logic", "cardinality"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Cardinality

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:cardinality; revision 0.1.0-draft. Setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large. Expression: $|A|=|B|\iff\text{there exists a bijection }f:A\to B$. Conditions required for a defined value (a case may test their violation): Sets have distinct elements and ignore repeated listing. A bijection is both one-to-one and onto. The convention here is N={0,1,2,...}. Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset. Scope: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.

## Schema Version

0.1.0

## Id

math:concept:cardinality

## Slug

cardinality

## Type

concept

## Title

Cardinality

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

- cardinality

## Branches

- logic

## Expressive Job

- describe
- relate
- reason

## Purpose

When do two collections have the same size even if their members look different?

## Meaning

Two sets have the same cardinality when a bijection matches every member of one to exactly one member of the other. For finite sets this agrees with ordinary counting. Infinite sets require the matching definition: a proper subset can have the same cardinality as its parent.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:set
  - math:concept:function
- depth:
  []

## Definition

- setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large.
- formal latex: |A|=|B|\iff\text{there exists a bijection }f:A\to B
- signature:
  - |A|: cardinality of set A, not absolute value of a real number
  - |B|: cardinality of set B
  - A: first set in a matching problem
  - B: second set
  - f: proposed matching function
  - \mathbb N: nonnegative integers in this card
  - E: set of nonnegative even integers
  - n: nonnegative integer index
  - \mathcal P(A): set of all subsets of A
  - A\times B: Cartesian product of A and B, consisting of ordered pairs
  - f^{-1}: inverse of the specifically bijective matching
- conditions:
  - Sets have distinct elements and ignore repeated listing.
  - A bijection is both one-to-one and onto.
  - The convention here is N={0,1,2,...}.
  - Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
- domain notes: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:cardinality

## Grammar

- pronunciation: Cardinality
- expression latex: |A|=|B|\iff\text{there exists a bijection }f:A\to B
- formation rule: Two sets have the same cardinality when a bijection matches every member of one to exactly one member of the other. For finite sets this agrees with ordinary counting. Infinite sets require the matching definition: a proper subset can have the same cardinality as its parent.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: |A|
    - role: cardinality of set A, not absolute value of a real number
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: |B|
    - role: cardinality of set B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: first set in a matching problem
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: second set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f
    - role: proposed matching function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbb N
    - role: nonnegative integers in this card
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E
    - role: set of nonnegative even integers
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: nonnegative integer index
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathcal P(A)
    - role: set of all subsets of A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A\times B
    - role: Cartesian product of A and B, consisting of ordered pairs
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f^{-1}
    - role: inverse of the specifically bijective matching
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:cardinality:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: |A|=|B|\iff\text{there exists a bijection }f:A\to B
      - scope ref: scope:cardinality
  - scopes:
    - Item:
      - id: scope:cardinality
      - kind: guidedConcept
      - domain condition: Sets have distinct elements and ignore repeated listing. A bijection is both one-to-one and onto. The convention here is N={0,1,2,...}. Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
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
  - claim: Three participants are assigned three different lockers.
  - status: author-derived guided explanation; review pending
  - conditions: Sets have distinct elements and ignore repeated listing. A bijection is both one-to-one and onto. The convention here is N={0,1,2,...}. Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
  - derivation: f(a)=1,\quad f(b)=2,\quad f(c)=3
- Item:
  - claim: Every participant has one image and every locker is used once.
  - status: author-derived guided explanation; review pending
  - conditions: Sets have distinct elements and ignore repeated listing. A bijection is both one-to-one and onto. The convention here is N={0,1,2,...}. Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
  - derivation: f:\{a,b,c\}\to\{1,2,3\}\text{ is bijective}
- Item:
  - claim: The same three pairings count either side.
  - status: author-derived guided explanation; review pending
  - conditions: Sets have distinct elements and ignore repeated listing. A bijection is both one-to-one and onto. The convention here is N={0,1,2,...}. Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
  - derivation: |\{a,b,c\}|=|\{1,2,3\}|=3

## Examples

- Item:
  - id: math:example:cardinality:case-1
  - title: Three different labels
  - role: original_guided_example
  - question: Three different labels
  - setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large.
  - assumptions:
    - Use exactly the stated case givens: Match {a,b,c} to {1,2,3} by a->1,b->2,c->3.
  - inputs:
    - description: Match {a,b,c} to {1,2,3} by a->1,b->2,c->3.
  - steps:
    - Item:
      - index: 1
      - expression: f(a)=1,\quad f(b)=2,\quad f(c)=3
      - reason: Check injectivity and surjectivity.
    - Item:
      - index: 2
      - expression: |\{a,b,c\}|=3=|\{1,2,3\}|
      - reason: All elements participate in exactly one pair.
  - result:
    - conclusion: |\{a,b,c\}|=3=|\{1,2,3\}|
  - interpretation: All elements participate in exactly one pair.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |\{a,b,c\}|=3=|\{1,2,3\}|
  - limits: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Sets have distinct elements and ignore repeated listing.
    - A bijection is both one-to-one and onto.
    - The convention here is N={0,1,2,...}.
    - Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
- Item:
  - id: math:example:cardinality:case-2
  - title: A finite mismatch
  - role: original_guided_example
  - question: A finite mismatch
  - setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large.
  - assumptions:
    - Use exactly the stated case givens: Match a set with three members into a set with two members.
  - inputs:
    - description: Match a set with three members into a set with two members.
  - steps:
    - Item:
      - index: 1
      - expression: 3>2
      - reason: Use the finite pigeonhole count.
    - Item:
      - index: 2
      - expression: \text{no bijection exists}
      - reason: An injective assignment would require three distinct images, but only two are available.
  - result:
    - conclusion: \text{no bijection exists}
  - interpretation: An injective assignment would require three distinct images, but only two are available.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{no bijection exists}
  - limits: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Sets have distinct elements and ignore repeated listing.
    - A bijection is both one-to-one and onto.
    - The convention here is N={0,1,2,...}.
    - Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
- Item:
  - id: math:example:cardinality:case-3
  - title: Same infinite cardinality
  - role: original_guided_example
  - question: Same infinite cardinality
  - setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large.
  - assumptions:
    - Use exactly the stated case givens: Let E={0,2,4,...}; define f(n)=2n on N.
  - inputs:
    - description: Let E={0,2,4,...}; define f(n)=2n on N.
  - steps:
    - Item:
      - index: 1
      - expression: f(n)=2n,\quad f^{-1}(2n)=n
      - reason: Check the inverse on the stated codomain.
    - Item:
      - index: 2
      - expression: |E|=|\mathbb N|
      - reason: Every even integer has exactly one nonnegative integer preimage, even though E is a proper subset.
  - result:
    - conclusion: |E|=|\mathbb N|
  - interpretation: Every even integer has exactly one nonnegative integer preimage, even though E is a proper subset.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |E|=|\mathbb N|
  - limits: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Sets have distinct elements and ignore repeated listing.
    - A bijection is both one-to-one and onto.
    - The convention here is N={0,1,2,...}.
    - Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
- Item:
  - id: math:example:cardinality:case-4
  - title: Independent choices multiply
  - role: original_guided_example
  - question: Independent choices multiply
  - setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large.
  - assumptions:
    - Use exactly the stated case givens: A={red,blue}, B={small,medium,large}.
  - inputs:
    - description: A={red,blue}, B={small,medium,large}.
  - steps:
    - Item:
      - index: 1
      - expression: |A\times B|=2\cdot3
      - reason: Count all ordered pairs.
    - Item:
      - index: 2
      - expression: |A\times B|=6
      - reason: Each first-coordinate choice has three second-coordinate partners.
  - result:
    - conclusion: |A\times B|=6
  - interpretation: Each first-coordinate choice has three second-coordinate partners.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |A\times B|=6
  - limits: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Sets have distinct elements and ignore repeated listing.
    - A bijection is both one-to-one and onto.
    - The convention here is N={0,1,2,...}.
    - Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.
- Item:
  - id: math:example:cardinality:case-5
  - title: Selections become elements
  - role: original_guided_example
  - question: Selections become elements
  - setting: A workshop assigns one locker to every participant. Check both that nobody shares a locker and that every locker is used before calling the two collections equally large.
  - assumptions:
    - Use exactly the stated case givens: A has three distinct elements.
  - inputs:
    - description: A has three distinct elements.
  - steps:
    - Item:
      - index: 1
      - expression: |\mathcal P(A)|=2\cdot2\cdot2
      - reason: Count the binary membership choices.
    - Item:
      - index: 2
      - expression: |\mathcal P(A)|=8
      - reason: Each original member is included or excluded independently.
  - result:
    - conclusion: |\mathcal P(A)|=8
  - interpretation: Each original member is included or excluded independently.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |\mathcal P(A)|=8
  - limits: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Sets have distinct elements and ignore repeated listing.
    - A bijection is both one-to-one and onto.
    - The convention here is N={0,1,2,...}.
    - Finite counting rules must not be used to rule out bijections between an infinite set and a proper subset.

## Glossary

- Item:
  - id: local-preparation-cardinality-equinumerous-sets
  - title: Equinumerous sets
  - definition: Sets admitting a bijection between them.
  - example: Three participant labels and three locker numbers are equinumerous.
  - symbols:
    []
- Item:
  - id: local-preparation-cardinality-bijection
  - title: Bijection
  - definition: A function that is both injective and surjective.
  - example: n maps to 2n bijectively from nonnegative integers to nonnegative even integers.
  - symbols:
    []
- Item:
  - id: local-preparation-cardinality-finite-cardinality
  - title: Finite cardinality
  - definition: The number of distinct elements in a finite set.
  - example: The three-element set has cardinality three.
  - symbols:
    []
- Item:
  - id: local-preparation-cardinality-pigeonhole-principle
  - title: Pigeonhole principle
  - definition: The finite fact that a function from more objects to fewer boxes cannot be injective.
  - example: Three participants cannot occupy two lockers without a shared locker.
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
  - target: math:concept:function
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:cardinality
- renderer id: cardinality-visual-model
- renderer version: 1
- model id: cardinality-visual-model
- model revision: 1
- expression id: ast:cardinality:expression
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
      - case-1: Three different labels
      - case-2: A finite mismatch
      - case-3: Same infinite cardinality
      - case-4: Independent choices multiply
      - case-5: Selections become elements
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
  - The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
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
  - prompt: When do two collections have the same size even if their members look different?
  - answer: Two sets have the same cardinality when a bijection matches every member of one to exactly one member of the other. For finite sets this agrees with ordinary counting. Infinite sets require the matching definition: a proper subset can have the same cardinality as its parent.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Three different labels
  - mapping: All elements participate in exactly one pair.
  - limitations: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
  - evidence kind: constructed_example
  - example ref: math:example:cardinality:case-1
- Item:
  - context: A finite mismatch
  - mapping: An injective assignment would require three distinct images, but only two are available.
  - limitations: The examples do not identify all infinite cardinals or justify arithmetic on infinity as an ordinary real number.
  - evidence kind: constructed_example
  - example ref: math:example:cardinality:case-2

## Source Refs

- source:local-completion:cardinality

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:cardinality. [Original offline authoring: Cardinality](). Locator: content/planning/local-math-preparation-completion.json · cardinality. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
