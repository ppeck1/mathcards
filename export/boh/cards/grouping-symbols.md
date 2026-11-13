---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:grouping-symbols", "id": "math:concept:grouping-symbols", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:grouping-symbols", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "20f1b8ad45f7b64bf17890ea67bd6c2f0bea99abe7dca1b9da085d711eeba620"}, "purpose": "Which operations belong together, and which brackets mean something else?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "20f1b8ad45f7b64bf17890ea67bd6c2f0bea99abe7dca1b9da085d711eeba620", "status": "draft", "title": "Grouping symbols", "topics": ["mathematics", "mathematical-language", "grouping symbols"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Grouping symbols

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:grouping-symbols; revision 0.1.0-draft. Setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions. Expression: $(2+3)4=20,\qquad[2,4]=\{x\in\mathbb R:2\le x\le4\}$. Conditions required for a defined value (a case may test their violation): The role of each delimiter must be declared by context. Interval notation in this lesson describes real numbers. A set is unordered and does not count repeated elements twice. Scope: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.

## Schema Version

0.1.0

## Id

math:concept:grouping-symbols

## Slug

grouping-symbols

## Type

concept

## Title

Grouping symbols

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

- grouping symbols

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

Which operations belong together, and which brackets mean something else?

## Meaning

Parentheses can group an expression, while brackets and braces may group, enclose a list, name an interval, or describe a set. Their job depends on the declared syntax. Matching delimiters alone does not identify their mathematical role.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:arithmetic-operators
- depth:
  []

## Definition

- setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions.
- formal latex: (2+3)4=20,\qquad[2,4]=\{x\in\mathbb R:2\le x\le4\}
- signature:
  - (\ ): grouping or open-interval delimiters according to context
  - [\ ]: closed-interval delimiters in the example
  - \{\ \}: set delimiters here
- conditions:
  - The role of each delimiter must be declared by context.
  - Interval notation in this lesson describes real numbers.
  - A set is unordered and does not count repeated elements twice.
- domain notes: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:grouping-symbols

## Grammar

- pronunciation: Grouping symbols
- expression latex: (2+3)4=20,\qquad[2,4]=\{x\in\mathbb R:2\le x\le4\}
- formation rule: Parentheses can group an expression, while brackets and braces may group, enclose a list, name an interval, or describe a set. Their job depends on the declared syntax. Matching delimiters alone does not identify their mathematical role.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: (\ )
    - role: grouping or open-interval delimiters according to context
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: [\ ]
    - role: closed-interval delimiters in the example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \{\ \}
    - role: set delimiters here
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:grouping-symbols:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: (2+3)4=20,\qquad[2,4]=\{x\in\mathbb R:2\le x\le4\}
      - scope ref: scope:grouping-symbols
  - scopes:
    - Item:
      - id: scope:grouping-symbols
      - kind: guidedConcept
      - domain condition: The role of each delimiter must be declared by context. Interval notation in this lesson describes real numbers. A set is unordered and does not count repeated elements twice.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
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
  - claim: Parentheses make the addition one operand of multiplication.
  - status: author-derived guided explanation; review pending
  - conditions: The role of each delimiter must be declared by context. Interval notation in this lesson describes real numbers. A set is unordered and does not count repeated elements twice.
  - derivation: (2+3)4=5\cdot4
- Item:
  - claim: Square brackets include both endpoints of this interval.
  - status: author-derived guided explanation; review pending
  - conditions: The role of each delimiter must be declared by context. Interval notation in this lesson describes real numbers. A set is unordered and does not count repeated elements twice.
  - derivation: 2\in[2,4],\quad4\in[2,4]
- Item:
  - claim: Braces enumerate two allowed values rather than every number between them.
  - status: author-derived guided explanation; review pending
  - conditions: The role of each delimiter must be declared by context. Interval notation in this lesson describes real numbers. A set is unordered and does not count repeated elements twice.
  - derivation: 3\notin\{2,4\}

## Examples

- Item:
  - id: math:example:grouping-symbols:case-1
  - title: A grouped sum
  - role: original_guided_example
  - question: A grouped sum
  - setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions.
  - assumptions:
    - Use exactly the stated case givens: Calculate (2 + 3) times 4.
  - inputs:
    - description: Calculate (2 + 3) times 4.
  - steps:
    - Item:
      - index: 1
      - expression: (2+3)4=5\cdot4
      - reason: Treat the parentheses as one operand.
    - Item:
      - index: 2
      - expression: (2+3)4=20
      - reason: The sum is evaluated before multiplication.
  - result:
    - conclusion: (2+3)4=20
  - interpretation: The sum is evaluated before multiplication.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (2+3)4=20
  - limits: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The role of each delimiter must be declared by context.
    - Interval notation in this lesson describes real numbers.
    - A set is unordered and does not count repeated elements twice.
- Item:
  - id: math:example:grouping-symbols:case-2
  - title: Nested grouping
  - role: original_guided_example
  - question: Nested grouping
  - setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions.
  - assumptions:
    - Use exactly the stated case givens: Calculate 2[3 + (4 - 1)].
  - inputs:
    - description: Calculate 2[3 + (4 - 1)].
  - steps:
    - Item:
      - index: 1
      - expression: 2[3+(4-1)]=2(3+3)
      - reason: Evaluate from the innermost group outward.
    - Item:
      - index: 2
      - expression: 2[3+(4-1)]=12
      - reason: These square brackets group arithmetic rather than denote an interval.
  - result:
    - conclusion: 2[3+(4-1)]=12
  - interpretation: These square brackets group arithmetic rather than denote an interval.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2[3+(4-1)]=12
  - limits: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The role of each delimiter must be declared by context.
    - Interval notation in this lesson describes real numbers.
    - A set is unordered and does not count repeated elements twice.
- Item:
  - id: math:example:grouping-symbols:case-3
  - title: An open interval
  - role: original_guided_example
  - question: An open interval
  - setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions.
  - assumptions:
    - Use exactly the stated case givens: Test whether 2 belongs to (2,4).
  - inputs:
    - description: Test whether 2 belongs to (2,4).
  - steps:
    - Item:
      - index: 1
      - expression: (2,4)=\{x:2<x<4\}
      - reason: Translate the delimiter convention into inequalities.
    - Item:
      - index: 2
      - expression: 2\notin(2,4)
      - reason: The strict boundary excludes two.
  - result:
    - conclusion: 2\notin(2,4)
  - interpretation: The strict boundary excludes two.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2\notin(2,4)
  - limits: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The role of each delimiter must be declared by context.
    - Interval notation in this lesson describes real numbers.
    - A set is unordered and does not count repeated elements twice.
- Item:
  - id: math:example:grouping-symbols:case-4
  - title: A closed interval
  - role: original_guided_example
  - question: A closed interval
  - setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions.
  - assumptions:
    - Use exactly the stated case givens: Test whether 2 belongs to [2,4].
  - inputs:
    - description: Test whether 2 belongs to [2,4].
  - steps:
    - Item:
      - index: 1
      - expression: [2,4]=\{x:2\le x\le4\}
      - reason: Use the stated closed-endpoint convention.
    - Item:
      - index: 2
      - expression: 2\in[2,4]
      - reason: The non-strict boundary includes two.
  - result:
    - conclusion: 2\in[2,4]
  - interpretation: The non-strict boundary includes two.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2\in[2,4]
  - limits: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The role of each delimiter must be declared by context.
    - Interval notation in this lesson describes real numbers.
    - A set is unordered and does not count repeated elements twice.
- Item:
  - id: math:example:grouping-symbols:case-5
  - title: A set is not a span
  - role: original_guided_example
  - question: A set is not a span
  - setting: A learner translates a calculation, a permitted range, and a set of allowed settings into separate plain-language instructions.
  - assumptions:
    - Use exactly the stated case givens: Compare {2,4} with [2,4].
  - inputs:
    - description: Compare {2,4} with [2,4].
  - steps:
    - Item:
      - index: 1
      - expression: 3\in[2,4],\quad3\ne2,\quad3\ne4
      - reason: Check membership in each definition.
    - Item:
      - index: 2
      - expression: 3\notin\{2,4\}
      - reason: An enumerated set contains only its listed elements.
  - result:
    - conclusion: 3\notin\{2,4\}
  - interpretation: An enumerated set contains only its listed elements.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 3\notin\{2,4\}
  - limits: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The role of each delimiter must be declared by context.
    - Interval notation in this lesson describes real numbers.
    - A set is unordered and does not count repeated elements twice.

## Glossary

- Item:
  - id: local-grouping-symbols-delimiter
  - title: Delimiter
  - definition: A mark that begins or ends a syntactic group.
  - example: Parentheses enclose 2 + 3 in (2 + 3)4.
  - symbols:
    []
- Item:
  - id: local-grouping-symbols-open-interval
  - title: Open interval
  - definition: A real interval excluding its two boundary values.
  - example: (2,4) contains 3 but not 2.
  - symbols:
    []
- Item:
  - id: local-grouping-symbols-closed-interval
  - title: Closed interval
  - definition: A real interval including both boundary values.
  - example: [2,4] includes 2 and 4.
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
  - target: math:concept:arithmetic-operators
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:grouping-symbols
- renderer id: grouping-symbols-visual-model
- renderer version: 1
- model id: grouping-symbols-visual-model
- model revision: 1
- expression id: ast:grouping-symbols:expression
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
      - case-1: A grouped sum
      - case-2: Nested grouping
      - case-3: An open interval
      - case-4: A closed interval
      - case-5: A set is not a span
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
  - This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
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
  - prompt: Which operations belong together, and which brackets mean something else?
  - answer: Parentheses can group an expression, while brackets and braces may group, enclose a list, name an interval, or describe a set. Their job depends on the declared syntax. Matching delimiters alone does not identify their mathematical role.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A grouped sum
  - mapping: The sum is evaluated before multiplication.
  - limitations: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
  - evidence kind: constructed_example
  - example ref: math:example:grouping-symbols:case-1
- Item:
  - context: Nested grouping
  - mapping: These square brackets group arithmetic rather than denote an interval.
  - limitations: This introduction does not assign a universal meaning to brackets; matrices, lists, commutators, and function arguments require their own conventions.
  - evidence kind: constructed_example
  - example ref: math:example:grouping-symbols:case-2

## Source Refs

- source:local-completion:grouping-symbols

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:grouping-symbols. [Original offline authoring: Grouping symbols](). Locator: content/planning/local-math-completion.json · grouping-symbols. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
