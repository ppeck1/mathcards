---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:real-numbers", "id": "math:concept:real-numbers", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:real-numbers", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "42a868636ec18c341e1888051489e1060ce4b9530efcfbbc03d3713bc58ae7a6"}, "purpose": "How do fractions and irrational lengths share one number line?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "42a868636ec18c341e1888051489e1060ce4b9530efcfbbc03d3713bc58ae7a6", "status": "draft", "title": "Real numbers", "topics": ["mathematics", "number-theory", "real numbers"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Real numbers

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:real-numbers; revision 0.1.0-draft. Setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it. Expression: $1.41^2<2<1.42^2\implies1.41<\sqrt2<1.42$. Conditions required for a defined value (a case may test their violation): An order comparison is on the real line. A nonempty bounded-above real set has a real least upper bound. Finite approximations are not proofs of rationality. Scope: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.

## Schema Version

0.1.0

## Id

math:concept:real-numbers

## Slug

real-numbers

## Type

concept

## Title

Real numbers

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

- real numbers

## Branches

- number-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

How do fractions and irrational lengths share one number line?

## Meaning

Real numbers form a complete ordered field containing the rational numbers. Completeness fills order gaps that remain among rational numbers. Decimal approximations can locate an irrational real without making that number rational.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:rational-number
  - math:concept:irrational-square-root
- depth:
  []

## Definition

- setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it.
- formal latex: 1.41^2<2<1.42^2\implies1.41<\sqrt2<1.42
- signature:
  - \mathbb R: real numbers
  - \mathbb Q: rational numbers
  - \sqrt2: positive real square root of two
  - \sup: least-upper-bound operator on a nonempty bounded-above real set
  - S: set of nonnegative real x satisfying x squared less than two in the least-upper-bound example
- conditions:
  - An order comparison is on the real line.
  - A nonempty bounded-above real set has a real least upper bound.
  - Finite approximations are not proofs of rationality.
- domain notes: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:real-numbers

## Grammar

- pronunciation: Real numbers
- expression latex: 1.41^2<2<1.42^2\implies1.41<\sqrt2<1.42
- formation rule: Real numbers form a complete ordered field containing the rational numbers. Completeness fills order gaps that remain among rational numbers. Decimal approximations can locate an irrational real without making that number rational.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mathbb R
    - role: real numbers
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbb Q
    - role: rational numbers
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sqrt2
    - role: positive real square root of two
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sup
    - role: least-upper-bound operator on a nonempty bounded-above real set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: S
    - role: set of nonnegative real x satisfying x squared less than two in the least-upper-bound example
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:real-numbers:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: 1.41^2<2<1.42^2\implies1.41<\sqrt2<1.42
      - scope ref: scope:real-numbers
  - scopes:
    - Item:
      - id: scope:real-numbers
      - kind: guidedConcept
      - domain condition: An order comparison is on the real line. A nonempty bounded-above real set has a real least upper bound. Finite approximations are not proofs of rationality.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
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
  - claim: Fractions and finite decimals already lie on the real line.
  - status: author-derived guided explanation; review pending
  - conditions: An order comparison is on the real line. A nonempty bounded-above real set has a real least upper bound. Finite approximations are not proofs of rationality.
  - derivation: 1.41=141/100
- Item:
  - claim: Positive squaring preserves order.
  - status: author-derived guided explanation; review pending
  - conditions: An order comparison is on the real line. A nonempty bounded-above real set has a real least upper bound. Finite approximations are not proofs of rationality.
  - derivation: 1.41^2=1.9881<2<2.0164=1.42^2
- Item:
  - claim: The bracket describes an exact irrational real.
  - status: author-derived guided explanation; review pending
  - conditions: An order comparison is on the real line. A nonempty bounded-above real set has a real least upper bound. Finite approximations are not proofs of rationality.
  - derivation: 1.41<\sqrt2<1.42

## Examples

- Item:
  - id: math:example:real-numbers:case-1
  - title: A rational real
  - role: original_guided_example
  - question: A rational real
  - setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it.
  - assumptions:
    - Use exactly the stated case givens: Locate 3/4.
  - inputs:
    - description: Locate 3/4.
  - steps:
    - Item:
      - index: 1
      - expression: 3/4=0.75
      - reason: Convert or compare by positive multiplication.
    - Item:
      - index: 2
      - expression: 0<3/4<1
      - reason: Fractions are real numbers between their rational neighbors.
  - result:
    - conclusion: 0<3/4<1
  - interpretation: Fractions are real numbers between their rational neighbors.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0<3/4<1
  - limits: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An order comparison is on the real line.
    - A nonempty bounded-above real set has a real least upper bound.
    - Finite approximations are not proofs of rationality.
- Item:
  - id: math:example:real-numbers:case-2
  - title: An irrational diagonal
  - role: original_guided_example
  - question: An irrational diagonal
  - setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it.
  - assumptions:
    - Use exactly the stated case givens: The unit-square diagonal has positive length d.
  - inputs:
    - description: The unit-square diagonal has positive length d.
  - steps:
    - Item:
      - index: 1
      - expression: d^2=1^2+1^2=2
      - reason: Use the positive root because a length is nonnegative.
    - Item:
      - index: 2
      - expression: d=\sqrt2
      - reason: The exact length is real and irrational.
  - result:
    - conclusion: d=\sqrt2
  - interpretation: The exact length is real and irrational.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: d=\sqrt2
  - limits: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An order comparison is on the real line.
    - A nonempty bounded-above real set has a real least upper bound.
    - Finite approximations are not proofs of rationality.
- Item:
  - id: math:example:real-numbers:case-3
  - title: A rational bracket
  - role: original_guided_example
  - question: A rational bracket
  - setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it.
  - assumptions:
    - Use exactly the stated case givens: Bound the positive square root of two.
  - inputs:
    - description: Bound the positive square root of two.
  - steps:
    - Item:
      - index: 1
      - expression: (141/100)^2<2<(142/100)^2
      - reason: Compare the positive squares.
    - Item:
      - index: 2
      - expression: 1.41<\sqrt2<1.42
      - reason: These are bounds rather than an exact finite decimal.
  - result:
    - conclusion: 1.41<\sqrt2<1.42
  - interpretation: These are bounds rather than an exact finite decimal.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 1.41<\sqrt2<1.42
  - limits: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An order comparison is on the real line.
    - A nonempty bounded-above real set has a real least upper bound.
    - Finite approximations are not proofs of rationality.
- Item:
  - id: math:example:real-numbers:case-4
  - title: A least upper bound
  - role: original_guided_example
  - question: A least upper bound
  - setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it.
  - assumptions:
    - Use exactly the stated case givens: S contains real x with 0 <= x and x squared < 2.
  - inputs:
    - description: S contains real x with 0 <= x and x squared < 2.
  - steps:
    - Item:
      - index: 1
      - expression: x\in S\implies x<\sqrt2
      - reason: Use positive squaring and the density of the real line.
    - Item:
      - index: 2
      - expression: \sup S=\sqrt2
      - reason: Every smaller proposed upper bound misses some number between it and the square root.
  - result:
    - conclusion: \sup S=\sqrt2
  - interpretation: Every smaller proposed upper bound misses some number between it and the square root.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sup S=\sqrt2
  - limits: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An order comparison is on the real line.
    - A nonempty bounded-above real set has a real least upper bound.
    - Finite approximations are not proofs of rationality.
- Item:
  - id: math:example:real-numbers:case-5
  - title: A negative square root is not required
  - role: original_guided_example
  - question: A negative square root is not required
  - setting: A builder compares rational ruler marks with the diagonal of a unit square. Squaring two nearby rational lengths brackets the diagonal even though no fraction equals it.
  - assumptions:
    - Use exactly the stated case givens: Solve x squared = -1 over the reals.
  - inputs:
    - description: Solve x squared = -1 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: x^2\ge0>-1
      - reason: Use nonnegativity of real squares.
    - Item:
      - index: 2
      - expression: \{x\in\mathbb R:x^2=-1\}=\varnothing
      - reason: The real line is not the domain for this equation to have a solution.
  - result:
    - conclusion: \{x\in\mathbb R:x^2=-1\}=\varnothing
  - interpretation: The real line is not the domain for this equation to have a solution.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \{x\in\mathbb R:x^2=-1\}=\varnothing
  - limits: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An order comparison is on the real line.
    - A nonempty bounded-above real set has a real least upper bound.
    - Finite approximations are not proofs of rationality.

## Glossary

- Item:
  - id: local-real-numbers-ordered-field
  - title: Ordered field
  - definition: A field equipped with an order compatible with addition and multiplication by positive elements.
  - example: Multiplying 1 < 2 by 3 preserves the comparison.
  - symbols:
    []
- Item:
  - id: local-real-numbers-least-upper-bound
  - title: Least upper bound
  - definition: The smallest real number greater than or equal to every element of a set.
  - example: The least upper bound of the reals with 0 ≤ x and x squared < 2 is the square root of two.
  - symbols:
    []
- Item:
  - id: local-real-numbers-completeness
  - title: Completeness
  - definition: The property that every nonempty bounded-above subset has a least upper bound in the system.
  - example: The real number system has this property; the rational system does not.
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
- Item:
  - target: math:concept:irrational-square-root
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:real-numbers
- renderer id: real-numbers-visual-model
- renderer version: 1
- model id: real-numbers-visual-model
- model revision: 1
- expression id: ast:real-numbers:expression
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
      - case-1: A rational real
      - case-2: An irrational diagonal
      - case-3: A rational bracket
      - case-4: A least upper bound
      - case-5: A negative square root is not required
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
  - The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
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
  - prompt: How do fractions and irrational lengths share one number line?
  - answer: Real numbers form a complete ordered field containing the rational numbers. Completeness fills order gaps that remain among rational numbers. Decimal approximations can locate an irrational real without making that number rational.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A rational real
  - mapping: Fractions are real numbers between their rational neighbors.
  - limitations: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
  - evidence kind: constructed_example
  - example ref: math:example:real-numbers:case-1
- Item:
  - context: An irrational diagonal
  - mapping: The exact length is real and irrational.
  - limitations: The least-upper-bound property is stated, not constructed from a full foundational model of the real numbers.
  - evidence kind: constructed_example
  - example ref: math:example:real-numbers:case-2

## Source Refs

- source:local-completion:real-numbers

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:real-numbers. [Original offline authoring: Real numbers](). Locator: content/planning/local-math-completion.json · real-numbers. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
