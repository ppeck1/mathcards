---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:roots", "id": "math:concept:roots", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:roots", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "91e30bb8b20adf86232d18ebe230328a8ef037f0f0b26e805c2e4f0539bfb31a"}, "purpose": "How is a root of an equation different from a principal radical?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "91e30bb8b20adf86232d18ebe230328a8ef037f0f0b26e805c2e4f0539bfb31a", "status": "draft", "title": "Roots", "topics": ["mathematics", "analysis", "roots"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Roots

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:roots; revision 0.1.0-draft. Setting: A square planter needs an area of nine units. A geometric side length uses the nonnegative square root, while the matching algebraic equation also has a negative real solution. Expression: $x^2=9\iff x\in\{-3,3\},\qquad\sqrt9=3$. Conditions required for a defined value (a case may test their violation): State whether solutions are sought over the reals or the complex numbers. A principal real square root has nonnegative input and output. Multiplicity counts repeated factors, rather than distinct values. Scope: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.

## Schema Version

0.1.0

## Id

math:concept:roots

## Slug

roots

## Type

concept

## Title

Roots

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

- roots

## Branches

- analysis

## Expressive Job

- describe
- relate
- reason

## Purpose

How is a root of an equation different from a principal radical?

## Meaning

A root of a function is an input where the function equals zero. A polynomial may have several roots and repeated roots. The radical sign for a nonnegative real square root selects the nonnegative value, whereas solving x squared = a asks for every allowed solution.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:exponentiation
  - math:concept:quadratic-equation
- depth:
  []

## Definition

- setting: A square planter needs an area of nine units. A geometric side length uses the nonnegative square root, while the matching algebraic equation also has a negative real solution.
- formal latex: x^2=9\iff x\in\{-3,3\},\qquad\sqrt9=3
- signature:
  - \sqrt{a}: principal nonnegative real square root when a is nonnegative
  - i: complex unit satisfying i squared = -1
- conditions:
  - State whether solutions are sought over the reals or the complex numbers.
  - A principal real square root has nonnegative input and output.
  - Multiplicity counts repeated factors, rather than distinct values.
- domain notes: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:roots

## Grammar

- pronunciation: Roots
- expression latex: x^2=9\iff x\in\{-3,3\},\qquad\sqrt9=3
- formation rule: A root of a function is an input where the function equals zero. A polynomial may have several roots and repeated roots. The radical sign for a nonnegative real square root selects the nonnegative value, whereas solving x squared = a asks for every allowed solution.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \sqrt{a}
    - role: principal nonnegative real square root when a is nonnegative
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: i
    - role: complex unit satisfying i squared = -1
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:roots:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x^2=9\iff x\in\{-3,3\},\qquad\sqrt9=3
      - scope ref: scope:roots
  - scopes:
    - Item:
      - id: scope:roots
      - kind: guidedConcept
      - domain condition: State whether solutions are sought over the reals or the complex numbers. A principal real square root has nonnegative input and output. Multiplicity counts repeated factors, rather than distinct values.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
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
  - claim: A root makes the polynomial zero.
  - status: author-derived guided explanation; review pending
  - conditions: State whether solutions are sought over the reals or the complex numbers. A principal real square root has nonnegative input and output. Multiplicity counts repeated factors, rather than distinct values.
  - derivation: x^2-9=0
- Item:
  - claim: Factoring gives both possible signs.
  - status: author-derived guided explanation; review pending
  - conditions: State whether solutions are sought over the reals or the complex numbers. A principal real square root has nonnegative input and output. Multiplicity counts repeated factors, rather than distinct values.
  - derivation: (x-3)(x+3)=0
- Item:
  - claim: A side length cannot be negative.
  - status: author-derived guided explanation; review pending
  - conditions: State whether solutions are sought over the reals or the complex numbers. A principal real square root has nonnegative input and output. Multiplicity counts repeated factors, rather than distinct values.
  - derivation: x=3\quad\text{for a nonnegative length}

## Examples

- Item:
  - id: math:example:roots:case-1
  - title: Two algebraic answers
  - role: original_guided_example
  - question: Two algebraic answers
  - setting: A square planter needs an area of nine units. A geometric side length uses the nonnegative square root, while the matching algebraic equation also has a negative real solution.
  - assumptions:
    - Use exactly the stated case givens: Solve x squared = 9 over the reals.
  - inputs:
    - description: Solve x squared = 9 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: (x-3)(x+3)=0
      - reason: Use the zero-product property.
    - Item:
      - index: 2
      - expression: x\in\{-3,3\}
      - reason: Both signs square to nine.
  - result:
    - conclusion: x\in\{-3,3\}
  - interpretation: Both signs square to nine.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\in\{-3,3\}
  - limits: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - State whether solutions are sought over the reals or the complex numbers.
    - A principal real square root has nonnegative input and output.
    - Multiplicity counts repeated factors, rather than distinct values.
- Item:
  - id: math:example:roots:case-2
  - title: One principal radical
  - role: original_guided_example
  - question: One principal radical
  - setting: A square planter needs an area of nine units. A geometric side length uses the nonnegative square root, while the matching algebraic equation also has a negative real solution.
  - assumptions:
    - Use exactly the stated case givens: Evaluate the real radical square root of nine.
  - inputs:
    - description: Evaluate the real radical square root of nine.
  - steps:
    - Item:
      - index: 1
      - expression: 3^2=9,\quad3\ge0
      - reason: Apply the principal-root convention.
    - Item:
      - index: 2
      - expression: \sqrt9=3
      - reason: The radical chooses the nonnegative root.
  - result:
    - conclusion: \sqrt9=3
  - interpretation: The radical chooses the nonnegative root.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sqrt9=3
  - limits: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - State whether solutions are sought over the reals or the complex numbers.
    - A principal real square root has nonnegative input and output.
    - Multiplicity counts repeated factors, rather than distinct values.
- Item:
  - id: math:example:roots:case-3
  - title: A domain change
  - role: original_guided_example
  - question: A domain change
  - setting: A square planter needs an area of nine units. A geometric side length uses the nonnegative square root, while the matching algebraic equation also has a negative real solution.
  - assumptions:
    - Use exactly the stated case givens: Solve x squared = -1.
  - inputs:
    - description: Solve x squared = -1.
  - steps:
    - Item:
      - index: 1
      - expression: x^2\ge0\text{ for real }x,\quad i^2=(-i)^2=-1
      - reason: Check the number system before listing roots.
    - Item:
      - index: 2
      - expression: x\in\{-i,i\}\quad\text{over }\mathbb C
      - reason: There are no real solutions, but there are two complex solutions.
  - result:
    - conclusion: x\in\{-i,i\}\quad\text{over }\mathbb C
  - interpretation: There are no real solutions, but there are two complex solutions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\in\{-i,i\}\quad\text{over }\mathbb C
  - limits: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - State whether solutions are sought over the reals or the complex numbers.
    - A principal real square root has nonnegative input and output.
    - Multiplicity counts repeated factors, rather than distinct values.
- Item:
  - id: math:example:roots:case-4
  - title: An odd power
  - role: original_guided_example
  - question: An odd power
  - setting: A square planter needs an area of nine units. A geometric side length uses the nonnegative square root, while the matching algebraic equation also has a negative real solution.
  - assumptions:
    - Use exactly the stated case givens: Solve x cubed = -8 over the reals.
  - inputs:
    - description: Solve x cubed = -8 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: (-2)^3=-8
      - reason: Check the value and use monotonicity.
    - Item:
      - index: 2
      - expression: x=-2
      - reason: The real cube function is strictly increasing, so this real solution is unique.
  - result:
    - conclusion: x=-2
  - interpretation: The real cube function is strictly increasing, so this real solution is unique.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=-2
  - limits: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - State whether solutions are sought over the reals or the complex numbers.
    - A principal real square root has nonnegative input and output.
    - Multiplicity counts repeated factors, rather than distinct values.
- Item:
  - id: math:example:roots:case-5
  - title: A repeated zero
  - role: original_guided_example
  - question: A repeated zero
  - setting: A square planter needs an area of nine units. A geometric side length uses the nonnegative square root, while the matching algebraic equation also has a negative real solution.
  - assumptions:
    - Use exactly the stated case givens: Solve (x - 2) squared = 0.
  - inputs:
    - description: Solve (x - 2) squared = 0.
  - steps:
    - Item:
      - index: 1
      - expression: (x-2)(x-2)=0
      - reason: Read the repeated linear factor.
    - Item:
      - index: 2
      - expression: x=2\quad\text{with multiplicity }2
      - reason: One distinct root can occur twice as a factor.
  - result:
    - conclusion: x=2\quad\text{with multiplicity }2
  - interpretation: One distinct root can occur twice as a factor.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=2\quad\text{with multiplicity }2
  - limits: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - State whether solutions are sought over the reals or the complex numbers.
    - A principal real square root has nonnegative input and output.
    - Multiplicity counts repeated factors, rather than distinct values.

## Glossary

- Item:
  - id: local-roots-zero-of-a-function
  - title: Zero of a function
  - definition: An input at which the function value is zero.
  - example: Two is a zero of (x - 2) squared.
  - symbols:
    []
- Item:
  - id: local-roots-principal-radical
  - title: Principal radical
  - definition: The designated single value returned by a radical convention.
  - example: The principal real square root of nine is three.
  - symbols:
    []
- Item:
  - id: local-roots-root-multiplicity
  - title: Root multiplicity
  - definition: The exponent of the corresponding linear factor in a polynomial.
  - example: The root two has multiplicity two in (x - 2) squared.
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
  - target: math:concept:exponentiation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:quadratic-equation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:roots
- renderer id: roots-visual-model
- renderer version: 1
- model id: roots-visual-model
- model revision: 1
- expression id: ast:roots:expression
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
      - case-1: Two algebraic answers
      - case-2: One principal radical
      - case-3: A domain change
      - case-4: An odd power
      - case-5: A repeated zero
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
  - The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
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
  - prompt: How is a root of an equation different from a principal radical?
  - answer: A root of a function is an input where the function equals zero. A polynomial may have several roots and repeated roots. The radical sign for a nonnegative real square root selects the nonnegative value, whereas solving x squared = a asks for every allowed solution.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Two algebraic answers
  - mapping: Both signs square to nine.
  - limitations: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
  - evidence kind: constructed_example
  - example ref: math:example:roots:case-1
- Item:
  - context: One principal radical
  - mapping: The radical chooses the nonnegative root.
  - limitations: The examples use solvable small equations; they do not give a general algorithm for arbitrary functions.
  - evidence kind: constructed_example
  - example ref: math:example:roots:case-2

## Source Refs

- source:local-completion:roots

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:roots. [Original offline authoring: Roots](). Locator: content/planning/local-math-completion.json · roots. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
