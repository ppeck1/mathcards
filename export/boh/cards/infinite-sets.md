---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:infinite-sets", "id": "math:concept:infinite-sets", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:infinite-sets", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d9b72ece4c699c7fd7993a0c97d01c0331ce89d7a3a242985f543fc5d7ad43e8"}, "purpose": "How can an infinite collection match a proper part of itself, yet still have larger collections above it?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d9b72ece4c699c7fd7993a0c97d01c0331ce89d7a3a242985f543fc5d7ad43e8", "status": "draft", "title": "Infinite sets", "topics": ["mathematics", "logic", "infinite sets"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Infinite sets

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:infinite-sets; revision 0.1.0-draft. Setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker. Expression: $f:\mathbb N\to\mathcal P(\mathbb N),\quad D=\{n\in\mathbb N:n\notin f(n)\}\implies D\notin\{f(n):n\in\mathbb N\}$. Conditions required for a defined value (a case may test their violation): The convention N includes zero. Every stated bijection has an explicit source and codomain. The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image. No finite initial segment is the entire set N. Scope: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.

## Schema Version

0.1.0

## Id

math:concept:infinite-sets

## Slug

infinite-sets

## Type

concept

## Title

Infinite sets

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

- infinite sets

## Branches

- logic

## Expressive Job

- describe
- relate
- reason

## Purpose

How can an infinite collection match a proper part of itself, yet still have larger collections above it?

## Meaning

Explicit bijections show that the nonnegative integers, their even subset, and all integers are countably infinite. Infinity is not one universal size: Cantor’s diagonal argument shows that no function from a set onto its power set can exist. These are statements about sets and maps rather than real-number limits.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:cardinality
  - math:concept:quantifier
- depth:
  []

## Definition

- setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker.
- formal latex: f:\mathbb N\to\mathcal P(\mathbb N),\quad D=\{n\in\mathbb N:n\notin f(n)\}\implies D\notin\{f(n):n\in\mathbb N\}
- signature:
  - \mathbb N: nonnegative integers {0,1,2,...}
  - \mathbb Z: all integers
  - \mathcal P(\mathbb N): set of all subsets of N
  - f: candidate map from N into its power set in the diagonal argument; separately an explicitly defined reindexing in examples
  - g: explicit enumeration of all integers
  - D: diagonal subset of N constructed from a candidate list f
  - n: nonnegative integer index
  - k: positive integer in the enumeration formula
  - M: arbitrary nonnegative integer proposed as a last natural number
  - \aleph 0: cardinality of a countably infinite set
  - m: hypothesized list index in the diagonal proof; positive target index in the explicitly separate shift example
  - f^{-1}: inverse of an explicitly bijective reindexing in the first two examples
  - \aleph: aleph cardinal symbol; its zero subscript names countably infinite cardinality
- conditions:
  - The convention N includes zero.
  - Every stated bijection has an explicit source and codomain.
  - The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image.
  - No finite initial segment is the entire set N.
- domain notes: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:infinite-sets

## Grammar

- pronunciation: Infinite sets
- expression latex: f:\mathbb N\to\mathcal P(\mathbb N),\quad D=\{n\in\mathbb N:n\notin f(n)\}\implies D\notin\{f(n):n\in\mathbb N\}
- formation rule: Explicit bijections show that the nonnegative integers, their even subset, and all integers are countably infinite. Infinity is not one universal size: Cantor’s diagonal argument shows that no function from a set onto its power set can exist. These are statements about sets and maps rather than real-number limits.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mathbb N
    - role: nonnegative integers {0,1,2,...}
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbb Z
    - role: all integers
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathcal P(\mathbb N)
    - role: set of all subsets of N
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f
    - role: candidate map from N into its power set in the diagonal argument; separately an explicitly defined reindexing in examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: g
    - role: explicit enumeration of all integers
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: D
    - role: diagonal subset of N constructed from a candidate list f
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: nonnegative integer index
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k
    - role: positive integer in the enumeration formula
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: M
    - role: arbitrary nonnegative integer proposed as a last natural number
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \aleph_0
    - role: cardinality of a countably infinite set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: hypothesized list index in the diagonal proof; positive target index in the explicitly separate shift example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f^{-1}
    - role: inverse of an explicitly bijective reindexing in the first two examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \aleph
    - role: aleph cardinal symbol; its zero subscript names countably infinite cardinality
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:infinite-sets:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: f:\mathbb N\to\mathcal P(\mathbb N),\quad D=\{n\in\mathbb N:n\notin f(n)\}\implies D\notin\{f(n):n\in\mathbb N\}
      - scope ref: scope:infinite-sets
  - scopes:
    - Item:
      - id: scope:infinite-sets
      - kind: guidedConcept
      - domain condition: The convention N includes zero. Every stated bijection has an explicit source and codomain. The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image. No finite initial segment is the entire set N.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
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
  - claim: Doubling maps N bijectively onto its even subset.
  - status: author-derived guided explanation; review pending
  - conditions: The convention N includes zero. Every stated bijection has an explicit source and codomain. The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image. No finite initial segment is the entire set N.
  - derivation: n\longmapsto2n
- Item:
  - claim: A proposed list f of every subset has one subset that disagrees with each listed entry at its own index.
  - status: author-derived guided explanation; review pending
  - conditions: The convention N includes zero. Every stated bijection has an explicit source and codomain. The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image. No finite initial segment is the entire set N.
  - derivation: D=\{n:n\notin f(n)\}
- Item:
  - claim: If D were f(m), membership of m would contradict itself.
  - status: author-derived guided explanation; review pending
  - conditions: The convention N includes zero. Every stated bijection has an explicit source and codomain. The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image. No finite initial segment is the entire set N.
  - derivation: D=f(m)\implies(m\in D\iff m\notin D)

## Examples

- Item:
  - id: math:example:infinite-sets:case-1
  - title: Only even lockers
  - role: original_guided_example
  - question: Only even lockers
  - setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker.
  - assumptions:
    - Use exactly the stated case givens: Map n to 2n from N to {0,2,4,...}.
  - inputs:
    - description: Map n to 2n from N to {0,2,4,...}.
  - steps:
    - Item:
      - index: 1
      - expression: f(n)=2n,\quad f^{-1}(2n)=n
      - reason: Verify both directions of the explicit matching.
    - Item:
      - index: 2
      - expression: |\{0,2,4,\ldots\}|=\aleph_0
      - reason: A proper subset of this infinite set has the same cardinality.
  - result:
    - conclusion: |\{0,2,4,\ldots\}|=\aleph_0
  - interpretation: A proper subset of this infinite set has the same cardinality.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |\{0,2,4,\ldots\}|=\aleph_0
  - limits: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The convention N includes zero.
    - Every stated bijection has an explicit source and codomain.
    - The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image.
    - No finite initial segment is the entire set N.
- Item:
  - id: math:example:infinite-sets:case-2
  - title: Leave the first locker free
  - role: original_guided_example
  - question: Leave the first locker free
  - setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker.
  - assumptions:
    - Use exactly the stated case givens: Map n to n+1 from N onto {1,2,3,...}.
  - inputs:
    - description: Map n to n+1 from N onto {1,2,3,...}.
  - steps:
    - Item:
      - index: 1
      - expression: f(n)=n+1,\quad f^{-1}(m)=m-1\quad(m\ge1)
      - reason: Check the codomain and inverse.
    - Item:
      - index: 2
      - expression: |\{1,2,3,\ldots\}|=\aleph_0
      - reason: Every positive index is reached once while index zero is omitted.
  - result:
    - conclusion: |\{1,2,3,\ldots\}|=\aleph_0
  - interpretation: Every positive index is reached once while index zero is omitted.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |\{1,2,3,\ldots\}|=\aleph_0
  - limits: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The convention N includes zero.
    - Every stated bijection has an explicit source and codomain.
    - The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image.
    - No finite initial segment is the entire set N.
- Item:
  - id: math:example:infinite-sets:case-3
  - title: Include negative labels
  - role: original_guided_example
  - question: Include negative labels
  - setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker.
  - assumptions:
    - Use exactly the stated case givens: Enumerate Z by g(0)=0, g(2k-1)=k, g(2k)=-k for k>=1.
  - inputs:
    - description: Enumerate Z by g(0)=0, g(2k-1)=k, g(2k)=-k for k>=1.
  - steps:
    - Item:
      - index: 1
      - expression: 0,1,-1,2,-2,3,-3,\ldots
      - reason: Separate the zero, odd-index, and positive even-index cases.
    - Item:
      - index: 2
      - expression: g:\mathbb N\to\mathbb Z\text{ is bijective}
      - reason: Every positive, negative, and zero integer occurs exactly once.
  - result:
    - conclusion: g:\mathbb N\to\mathbb Z\text{ is bijective}
  - interpretation: Every positive, negative, and zero integer occurs exactly once.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: g:\mathbb N\to\mathbb Z\text{ is bijective}
  - limits: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The convention N includes zero.
    - Every stated bijection has an explicit source and codomain.
    - The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image.
    - No finite initial segment is the entire set N.
- Item:
  - id: math:example:infinite-sets:case-4
  - title: No final natural index
  - role: original_guided_example
  - question: No final natural index
  - setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker.
  - assumptions:
    - Use exactly the stated case givens: Suppose M is a proposed largest member of N.
  - inputs:
    - description: Suppose M is a proposed largest member of N.
  - steps:
    - Item:
      - index: 1
      - expression: M+1\in\mathbb N,\quad M+1>M
      - reason: Construct a larger allowed integer.
    - Item:
      - index: 2
      - expression: \mathbb N\text{ has no largest element}
      - reason: This explicit successor argument rules out every proposed final index.
  - result:
    - conclusion: \mathbb N\text{ has no largest element}
  - interpretation: This explicit successor argument rules out every proposed final index.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \mathbb N\text{ has no largest element}
  - limits: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The convention N includes zero.
    - Every stated bijection has an explicit source and codomain.
    - The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image.
    - No finite initial segment is the entire set N.
- Item:
  - id: math:example:infinite-sets:case-5
  - title: Every list of subsets misses one
  - role: original_guided_example
  - question: Every list of subsets misses one
  - setting: An endless numbered locker row is reindexed to accommodate different labels. A separate collection of every possible locker selection cannot be exhausted by assigning one selection to each locker.
  - assumptions:
    - Use exactly the stated case givens: Take any total f:N->P(N) and construct D={n:n is not in f(n)}.
  - inputs:
    - description: Take any total f:N->P(N) and construct D={n:n is not in f(n)}.
  - steps:
    - Item:
      - index: 1
      - expression: D=f(m)\implies(m\in D\iff m\notin f(m)\iff m\notin D)
      - reason: Test the diagonal subset against its hypothesized list position.
    - Item:
      - index: 2
      - expression: D\notin\{f(n):n\in\mathbb N\}
      - reason: The contradiction rules out surjectivity for every candidate list, not only a finite prefix.
  - result:
    - conclusion: D\notin\{f(n):n\in\mathbb N\}
  - interpretation: The contradiction rules out surjectivity for every candidate list, not only a finite prefix.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: D\notin\{f(n):n\in\mathbb N\}
  - limits: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The convention N includes zero.
    - Every stated bijection has an explicit source and codomain.
    - The diagonal argument assumes a proposed total map into the power set and constructs a subset missing from its image.
    - No finite initial segment is the entire set N.

## Glossary

- Item:
  - id: local-preparation-infinite-sets-countably-infinite
  - title: Countably infinite
  - definition: In bijection with the nonnegative integers.
  - example: All integers are countably infinite by the explicit alternating enumeration.
  - symbols:
    []
- Item:
  - id: local-preparation-infinite-sets-reindexing
  - title: Reindexing
  - definition: A change of labels specified by a map, with its bijection properties checked when required.
  - example: Doubling reindexes all nonnegative integers as even integers.
  - symbols:
    []
- Item:
  - id: local-preparation-infinite-sets-diagonal-subset
  - title: Diagonal subset
  - definition: The subset constructed to disagree with the nth listed subset about membership of n.
  - example: D contains n precisely when f(n) does not.
  - symbols:
    []
- Item:
  - id: local-preparation-infinite-sets-cantor-power-set-obstruction
  - title: Cantor power-set obstruction
  - definition: The fact that no set can map onto its entire power set, established by a diagonal subset.
  - example: No enumeration by N includes every subset of N.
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
  - target: math:concept:cardinality
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:quantifier
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:infinite-sets
- renderer id: infinite-sets-visual-model
- renderer version: 1
- model id: infinite-sets-visual-model
- model revision: 1
- expression id: ast:infinite-sets:expression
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
      - case-1: Only even lockers
      - case-2: Leave the first locker free
      - case-3: Include negative labels
      - case-4: No final natural index
      - case-5: Every list of subsets misses one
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
  - The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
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
  - prompt: How can an infinite collection match a proper part of itself, yet still have larger collections above it?
  - answer: Explicit bijections show that the nonnegative integers, their even subset, and all integers are countably infinite. Infinity is not one universal size: Cantor’s diagonal argument shows that no function from a set onto its power set can exist. These are statements about sets and maps rather than real-number limits.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Only even lockers
  - mapping: A proper subset of this infinite set has the same cardinality.
  - limitations: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
  - evidence kind: constructed_example
  - example ref: math:example:infinite-sets:case-1
- Item:
  - context: Leave the first locker free
  - mapping: Every positive index is reached once while index zero is omitted.
  - limitations: The diagonal proof concerns power sets, not the convergence of real sequences. No classification of all infinite cardinalities or unsupported equivalence between distinct foundational definitions is claimed.
  - evidence kind: constructed_example
  - example ref: math:example:infinite-sets:case-2

## Source Refs

- source:local-completion:infinite-sets

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:infinite-sets. [Original offline authoring: Infinite sets](). Locator: content/planning/local-math-preparation-completion.json · infinite-sets. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
