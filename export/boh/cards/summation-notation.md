---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:summation-notation", "id": "math:concept:summation-notation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:summation-notation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "749f795d4b1fda30798f1294d66e8c312ca48efd2c51becd3683f1547cea9e5c"}, "purpose": "How does a compact sum specify every term that must be added?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "749f795d4b1fda30798f1294d66e8c312ca48efd2c51becd3683f1547cea9e5c", "status": "draft", "title": "Summation notation", "topics": ["mathematics", "mathematical-language", "summation notation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Summation notation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:summation-notation; revision 0.1.0-draft. Setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day. Expression: $\sum_{k=1}^{n}a_k=a_1+a_2+\cdots+a_n$. Conditions required for a defined value (a case may test their violation): Bounds are integers and finite in these examples. An indexed term must be defined at every included index. An empty finite sum is defined as zero. Scope: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.

## Schema Version

0.1.0

## Id

math:concept:summation-notation

## Slug

summation-notation

## Type

concept

## Title

Summation notation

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

- summation notation

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a compact sum specify every term that must be added?

## Meaning

A finite summation gives an index, its allowed integer range, and a term to evaluate for each index. The bound index is local: renaming it consistently leaves the value unchanged. An empty sum has value zero under the usual additive convention.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:variables
- depth:
  []

## Definition

- setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day.
- formal latex: \sum_{k=1}^{n}a_k=a_1+a_2+\cdots+a_n
- signature:
  - \sum: finite summation operator here
  - k: bound integer index
  - a k: term at index k
- conditions:
  - Bounds are integers and finite in these examples.
  - An indexed term must be defined at every included index.
  - An empty finite sum is defined as zero.
- domain notes: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:summation-notation

## Grammar

- pronunciation: Summation notation
- expression latex: \sum_{k=1}^{n}a_k=a_1+a_2+\cdots+a_n
- formation rule: A finite summation gives an index, its allowed integer range, and a term to evaluate for each index. The bound index is local: renaming it consistently leaves the value unchanged. An empty sum has value zero under the usual additive convention.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \sum
    - role: finite summation operator here
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k
    - role: bound integer index
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a_k
    - role: term at index k
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:summation-notation:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \sum_{k=1}^{n}a_k=a_1+a_2+\cdots+a_n
      - scope ref: scope:summation-notation
  - scopes:
    - Item:
      - id: scope:summation-notation
      - kind: guidedConcept
      - domain condition: Bounds are integers and finite in these examples. An indexed term must be defined at every included index. An empty finite sum is defined as zero.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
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
  - claim: Days one through three are included.
  - status: author-derived guided explanation; review pending
  - conditions: Bounds are integers and finite in these examples. An indexed term must be defined at every included index. An empty finite sum is defined as zero.
  - derivation: k\in\{1,2,3\}
- Item:
  - claim: Use the value associated with each selected day.
  - status: author-derived guided explanation; review pending
  - conditions: Bounds are integers and finite in these examples. An indexed term must be defined at every included index. An empty finite sum is defined as zero.
  - derivation: \sum_{k=1}^{3}a_k=a_1+a_2+a_3
- Item:
  - claim: For sales 2, 5, and 4 the total is eleven.
  - status: author-derived guided explanation; review pending
  - conditions: Bounds are integers and finite in these examples. An indexed term must be defined at every included index. An empty finite sum is defined as zero.
  - derivation: 2+5+4=11

## Examples

- Item:
  - id: math:example:summation-notation:case-1
  - title: Daily totals
  - role: original_guided_example
  - question: Daily totals
  - setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day.
  - assumptions:
    - Use exactly the stated case givens: Sales a1 = 2, a2 = 5, a3 = 4.
  - inputs:
    - description: Sales a1 = 2, a2 = 5, a3 = 4.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_{k=1}^{3}a_k=2+5+4
      - reason: Expand the declared range.
    - Item:
      - index: 2
      - expression: \sum_{k=1}^{3}a_k=11
      - reason: Each selected day contributes once.
  - result:
    - conclusion: \sum_{k=1}^{3}a_k=11
  - interpretation: Each selected day contributes once.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sum_{k=1}^{3}a_k=11
  - limits: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Bounds are integers and finite in these examples.
    - An indexed term must be defined at every included index.
    - An empty finite sum is defined as zero.
- Item:
  - id: math:example:summation-notation:case-2
  - title: Squares of indices
  - role: original_guided_example
  - question: Squares of indices
  - setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day.
  - assumptions:
    - Use exactly the stated case givens: Sum k squared from 1 to 3.
  - inputs:
    - description: Sum k squared from 1 to 3.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_{k=1}^{3}k^2=1+4+9
      - reason: Substitute each integer into k squared.
    - Item:
      - index: 2
      - expression: \sum_{k=1}^{3}k^2=14
      - reason: Evaluate the term before adding.
  - result:
    - conclusion: \sum_{k=1}^{3}k^2=14
  - interpretation: Evaluate the term before adding.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sum_{k=1}^{3}k^2=14
  - limits: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Bounds are integers and finite in these examples.
    - An indexed term must be defined at every included index.
    - An empty finite sum is defined as zero.
- Item:
  - id: math:example:summation-notation:case-3
  - title: A shifted range
  - role: original_guided_example
  - question: A shifted range
  - setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day.
  - assumptions:
    - Use exactly the stated case givens: Sum k from 3 through 5.
  - inputs:
    - description: Sum k from 3 through 5.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_{k=3}^{5}k=3+4+5
      - reason: Use both stated bounds.
    - Item:
      - index: 2
      - expression: \sum_{k=3}^{5}k=12
      - reason: A sum need not start at one.
  - result:
    - conclusion: \sum_{k=3}^{5}k=12
  - interpretation: A sum need not start at one.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sum_{k=3}^{5}k=12
  - limits: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Bounds are integers and finite in these examples.
    - An indexed term must be defined at every included index.
    - An empty finite sum is defined as zero.
- Item:
  - id: math:example:summation-notation:case-4
  - title: A repeated constant
  - role: original_guided_example
  - question: A repeated constant
  - setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day.
  - assumptions:
    - Use exactly the stated case givens: Sum 4 from k = 1 through 5.
  - inputs:
    - description: Sum 4 from k = 1 through 5.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_{k=1}^{5}4=4+4+4+4+4
      - reason: Count five included indices.
    - Item:
      - index: 2
      - expression: \sum_{k=1}^{5}4=20
      - reason: The index controls how many copies are added.
  - result:
    - conclusion: \sum_{k=1}^{5}4=20
  - interpretation: The index controls how many copies are added.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sum_{k=1}^{5}4=20
  - limits: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Bounds are integers and finite in these examples.
    - An indexed term must be defined at every included index.
    - An empty finite sum is defined as zero.
- Item:
  - id: math:example:summation-notation:case-5
  - title: No selected terms
  - role: original_guided_example
  - question: No selected terms
  - setting: A stall logs daily sales. The sum sign keeps the selection of days separate from the amount recorded on each day.
  - assumptions:
    - Use exactly the stated case givens: The integer range from 3 through 2 is empty.
  - inputs:
    - description: The integer range from 3 through 2 is empty.
  - steps:
    - Item:
      - index: 1
      - expression: \{k\in\mathbb Z:3\le k\le2\}=\varnothing
      - reason: Check that no integer satisfies the bounds.
    - Item:
      - index: 2
      - expression: \sum_{k=3}^{2}a_k=0
      - reason: Zero is the additive identity and the standard empty-sum value.
  - result:
    - conclusion: \sum_{k=3}^{2}a_k=0
  - interpretation: Zero is the additive identity and the standard empty-sum value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sum_{k=3}^{2}a_k=0
  - limits: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Bounds are integers and finite in these examples.
    - An indexed term must be defined at every included index.
    - An empty finite sum is defined as zero.

## Glossary

- Item:
  - id: local-summation-notation-summand
  - title: Summand
  - definition: The expression added once for each included index.
  - example: k squared is the summand in a sum of squares.
  - symbols:
    []
- Item:
  - id: local-summation-notation-index-range
  - title: Index range
  - definition: The collection of index values included in a sum.
  - example: The range from 3 through 5 contains three integers.
  - symbols:
    []
- Item:
  - id: local-summation-notation-empty-sum
  - title: Empty sum
  - definition: A sum over no terms, defined to be the additive identity.
  - example: The sum over an empty integer range is zero.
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
  - target: math:concept:variables
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:summation-notation
- renderer id: summation-notation-visual-model
- renderer version: 1
- model id: summation-notation-visual-model
- model revision: 1
- expression id: ast:summation-notation:expression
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
      - case-1: Daily totals
      - case-2: Squares of indices
      - case-3: A shifted range
      - case-4: A repeated constant
      - case-5: No selected terms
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
  - An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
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
  - prompt: How does a compact sum specify every term that must be added?
  - answer: A finite summation gives an index, its allowed integer range, and a term to evaluate for each index. The bound index is local: renaming it consistently leaves the value unchanged. An empty sum has value zero under the usual additive convention.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Daily totals
  - mapping: Each selected day contributes once.
  - limitations: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
  - evidence kind: constructed_example
  - example ref: math:example:summation-notation:case-1
- Item:
  - context: Squares of indices
  - mapping: Evaluate the term before adding.
  - limitations: An infinite series is a limit of finite sums and requires convergence analysis beyond this finite notation lesson.
  - evidence kind: constructed_example
  - example ref: math:example:summation-notation:case-2

## Source Refs

- source:local-completion:summation-notation

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:summation-notation. [Original offline authoring: Summation notation](). Locator: content/planning/local-math-completion.json · summation-notation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
