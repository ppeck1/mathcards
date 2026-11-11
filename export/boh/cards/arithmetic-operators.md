---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:arithmetic-operators", "id": "math:concept:arithmetic-operators", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:arithmetic-operators", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "23cb293db1d0d2b9d702228aa43a04245a01014cd821221c70ae7ae61027efa3"}, "purpose": "What instruction does each arithmetic sign give?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "23cb293db1d0d2b9d702228aa43a04245a01014cd821221c70ae7ae61027efa3", "status": "draft", "title": "Arithmetic operators", "topics": ["mathematics", "mathematical-language", "arithmetic operators"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Arithmetic operators

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:arithmetic-operators; revision 0.1.0-draft. Setting: A snack stall counts boxes of apples, removes damaged fruit, and splits what remains equally among bags. Reading the operators in order prevents a plausible-looking but different count. Expression: $(3\times4-2)\div2=5$. Conditions required for a defined value (a case may test their violation): Numbers and operations are real unless a narrower domain is stated. A division denominator must be nonzero. Parentheses override default operation precedence. Scope: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.

## Schema Version

0.1.0

## Id

math:concept:arithmetic-operators

## Slug

arithmetic-operators

## Type

concept

## Title

Arithmetic operators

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

- arithmetic operators

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

What instruction does each arithmetic sign give?

## Meaning

Addition, subtraction, multiplication, and division combine numbers according to specified rules. Parentheses and the usual precedence convention determine which operations happen first. Division by zero is undefined in the real number system.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: A snack stall counts boxes of apples, removes damaged fruit, and splits what remains equally among bags. Reading the operators in order prevents a plausible-looking but different count.
- formal latex: (3\times4-2)\div2=5
- signature:
  - +: addition
  - -: subtraction or unary negation according to placement
  - \times: multiplication
  - \div: division
- conditions:
  - Numbers and operations are real unless a narrower domain is stated.
  - A division denominator must be nonzero.
  - Parentheses override default operation precedence.
- domain notes: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:arithmetic-operators

## Grammar

- pronunciation: Arithmetic operators
- expression latex: (3\times4-2)\div2=5
- formation rule: Addition, subtraction, multiplication, and division combine numbers according to specified rules. Parentheses and the usual precedence convention determine which operations happen first. Division by zero is undefined in the real number system.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: +
    - role: addition
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: -
    - role: subtraction or unary negation according to placement
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \times
    - role: multiplication
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \div
    - role: division
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:arithmetic-operators:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: (3\times4-2)\div2=5
      - scope ref: scope:arithmetic-operators
  - scopes:
    - Item:
      - id: scope:arithmetic-operators
      - kind: guidedConcept
      - domain condition: Numbers and operations are real unless a narrower domain is stated. A division denominator must be nonzero. Parentheses override default operation precedence.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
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
  - claim: Three boxes with four apples each provide twelve apples.
  - status: author-derived guided explanation; review pending
  - conditions: Numbers and operations are real unless a narrower domain is stated. A division denominator must be nonzero. Parentheses override default operation precedence.
  - derivation: 3\times4=12
- Item:
  - claim: Subtract two before dividing the remainder.
  - status: author-derived guided explanation; review pending
  - conditions: Numbers and operations are real unless a narrower domain is stated. A division denominator must be nonzero. Parentheses override default operation precedence.
  - derivation: 12-2=10
- Item:
  - claim: Divide ten apples among two equal bags.
  - status: author-derived guided explanation; review pending
  - conditions: Numbers and operations are real unless a narrower domain is stated. A division denominator must be nonzero. Parentheses override default operation precedence.
  - derivation: 10\div2=5

## Examples

- Item:
  - id: math:example:arithmetic-operators:case-1
  - title: Add the counts
  - role: original_guided_example
  - question: Add the counts
  - setting: A snack stall counts boxes of apples, removes damaged fruit, and splits what remains equally among bags. Reading the operators in order prevents a plausible-looking but different count.
  - assumptions:
    - Use exactly the stated case givens: Two baskets contain 7 and 5 apples.
  - inputs:
    - description: Two baskets contain 7 and 5 apples.
  - steps:
    - Item:
      - index: 1
      - expression: 7+5=12
      - reason: Undo the addition with its inverse operation.
    - Item:
      - index: 2
      - expression: 12-5=7
      - reason: Subtraction checks the addition.
  - result:
    - conclusion: 12-5=7
  - interpretation: Subtraction checks the addition.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 12-5=7
  - limits: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Numbers and operations are real unless a narrower domain is stated.
    - A division denominator must be nonzero.
    - Parentheses override default operation precedence.
- Item:
  - id: math:example:arithmetic-operators:case-2
  - title: Several equal groups
  - role: original_guided_example
  - question: Several equal groups
  - setting: A snack stall counts boxes of apples, removes damaged fruit, and splits what remains equally among bags. Reading the operators in order prevents a plausible-looking but different count.
  - assumptions:
    - Use exactly the stated case givens: Three boxes contain four apples each.
  - inputs:
    - description: Three boxes contain four apples each.
  - steps:
    - Item:
      - index: 1
      - expression: 3\times4=4+4+4
      - reason: Expand the three equal groups.
    - Item:
      - index: 2
      - expression: 3\times4=12
      - reason: Multiplication abbreviates this repeated addition.
  - result:
    - conclusion: 3\times4=12
  - interpretation: Multiplication abbreviates this repeated addition.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 3\times4=12
  - limits: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Numbers and operations are real unless a narrower domain is stated.
    - A division denominator must be nonzero.
    - Parentheses override default operation precedence.
- Item:
  - id: math:example:arithmetic-operators:case-3
  - title: Default precedence
  - role: original_guided_example
  - question: Default precedence
  - setting: A snack stall counts boxes of apples, removes damaged fruit, and splits what remains equally among bags. Reading the operators in order prevents a plausible-looking but different count.
  - assumptions:
    - Use exactly the stated case givens: Read 2 + 3 times 4.
  - inputs:
    - description: Read 2 + 3 times 4.
  - steps:
    - Item:
      - index: 1
      - expression: 2+3\times4=2+12
      - reason: Apply the stated precedence convention.
    - Item:
      - index: 2
      - expression: 2+3\times4=14
      - reason: Multiplication is evaluated before addition here.
  - result:
    - conclusion: 2+3\times4=14
  - interpretation: Multiplication is evaluated before addition here.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2+3\times4=14
  - limits: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Numbers and operations are real unless a narrower domain is stated.
    - A division denominator must be nonzero.
    - Parentheses override default operation precedence.
- Item:
  - id: math:example:arithmetic-operators:case-4
  - title: A changed grouping
  - role: original_guided_example
  - question: A changed grouping
  - setting: A snack stall counts boxes of apples, removes damaged fruit, and splits what remains equally among bags. Reading the operators in order prevents a plausible-looking but different count.
  - assumptions:
    - Use exactly the stated case givens: Read (2 + 3) times 4.
  - inputs:
    - description: Read (2 + 3) times 4.
  - steps:
    - Item:
      - index: 1
      - expression: (2+3)\times4=5\times4
      - reason: Evaluate the parentheses first.
    - Item:
      - index: 2
      - expression: (2+3)\times4=20
      - reason: The grouping changes the quantity being multiplied.
  - result:
    - conclusion: (2+3)\times4=20
  - interpretation: The grouping changes the quantity being multiplied.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (2+3)\times4=20
  - limits: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Numbers and operations are real unless a narrower domain is stated.
    - A division denominator must be nonzero.
    - Parentheses override default operation precedence.
- Item:
  - id: math:example:arithmetic-operators:case-5
  - title: A forbidden divisor
  - role: original_guided_example
  - question: A forbidden divisor
  - setting: A snack stall counts boxes of apples, removes damaged fruit, and splits what remains equally among bags. Reading the operators in order prevents a plausible-looking but different count.
  - assumptions:
    - Use exactly the stated case givens: Try to interpret 5 divided by zero as a real number q.
  - inputs:
    - description: Try to interpret 5 divided by zero as a real number q.
  - steps:
    - Item:
      - index: 1
      - expression: 0q=5,\quad0q=0
      - reason: Test the equation division would have to reverse.
    - Item:
      - index: 2
      - expression: 0\ne5
      - reason: No real number can satisfy the required inverse equation.
  - result:
    - conclusion: 0\ne5
  - interpretation: No real number can satisfy the required inverse equation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0\ne5
  - limits: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Numbers and operations are real unless a narrower domain is stated.
    - A division denominator must be nonzero.
    - Parentheses override default operation precedence.

## Glossary

- Item:
  - id: local-arithmetic-operators-operand
  - title: Operand
  - definition: A quantity on which an operator acts.
  - example: The operands in 7 + 5 are 7 and 5.
  - symbols:
    []
- Item:
  - id: local-arithmetic-operators-unary-negation
  - title: Unary negation
  - definition: The operation taking a number to its additive inverse.
  - example: The leading minus in -3 negates 3.
  - symbols:
    []
- Item:
  - id: local-arithmetic-operators-precedence
  - title: Precedence
  - definition: A convention specifying operation order when grouping is absent.
  - example: Multiplication precedes addition in 2 + 3 times 4.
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

[]

## Interactive

- component id: component:arithmetic-operators
- renderer id: arithmetic-operators-visual-model
- renderer version: 1
- model id: arithmetic-operators-visual-model
- model revision: 1
- expression id: ast:arithmetic-operators:expression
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
      - case-1: Add the counts
      - case-2: Several equal groups
      - case-3: Default precedence
      - case-4: A changed grouping
      - case-5: A forbidden divisor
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
  - The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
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
  - prompt: What instruction does each arithmetic sign give?
  - answer: Addition, subtraction, multiplication, and division combine numbers according to specified rules. Parentheses and the usual precedence convention determine which operations happen first. Division by zero is undefined in the real number system.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Add the counts
  - mapping: Subtraction checks the addition.
  - limitations: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
  - evidence kind: constructed_example
  - example ref: math:example:arithmetic-operators:case-1
- Item:
  - context: Several equal groups
  - mapping: Multiplication abbreviates this repeated addition.
  - limitations: The operators can have other defined meanings for matrices or other objects; their real-number rules must not be transferred without checking.
  - evidence kind: constructed_example
  - example ref: math:example:arithmetic-operators:case-2

## Source Refs

- source:local-completion:arithmetic-operators

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:arithmetic-operators. [Original offline authoring: Arithmetic operators](). Locator: content/planning/local-math-completion.json · arithmetic-operators. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
