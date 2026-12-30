---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:variables", "id": "math:concept:variables", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:variables", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "01cf951e0a53034aebd84c170f956249119d035f34bf8a8196de0538c5d7119d"}, "purpose": "What changes when a letter stands for a quantity?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "01cf951e0a53034aebd84c170f956249119d035f34bf8a8196de0538c5d7119d", "status": "draft", "title": "Variables", "topics": ["mathematics", "mathematical-language", "variables"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Variables

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:variables; revision 0.1.0-draft. Setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given. Expression: $C=3+2n$. Conditions required for a defined value (a case may test their violation): The cup count is a nonnegative integer. The cost rule is an assumed model for this example. A bound index has no free value outside its binding expression. Scope: An algebraic answer must still satisfy the stated domain and assumptions of the model.

## Schema Version

0.1.0

## Id

math:concept:variables

## Slug

variables

## Type

concept

## Title

Variables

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

- variables

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

What changes when a letter stands for a quantity?

## Meaning

A variable is a named placeholder whose allowed values and role must be specified. It may represent an unknown to solve for, an input that varies, or a bound index whose name is local to an expression.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:arithmetic-operators
- depth:
  []

## Definition

- setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given.
- formal latex: C=3+2n
- signature:
  - n: number of cups
  - C: total cost
- conditions:
  - The cup count is a nonnegative integer.
  - The cost rule is an assumed model for this example.
  - A bound index has no free value outside its binding expression.
- domain notes: An algebraic answer must still satisfy the stated domain and assumptions of the model.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:variables

## Grammar

- pronunciation: Variables
- expression latex: C=3+2n
- formation rule: A variable is a named placeholder whose allowed values and role must be specified. It may represent an unknown to solve for, an input that varies, or a bound index whose name is local to an expression.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n
    - role: number of cups
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C
    - role: total cost
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:variables:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: C=3+2n
      - scope ref: scope:variables
  - scopes:
    - Item:
      - id: scope:variables
      - kind: guidedConcept
      - domain condition: The cup count is a nonnegative integer. The cost rule is an assumed model for this example. A bound index has no free value outside its binding expression.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: An algebraic answer must still satisfy the stated domain and assumptions of the model.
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
  - claim: Let n be the number of cups, rather than a label attached to one fixed cup.
  - status: author-derived guided explanation; review pending
  - conditions: The cup count is a nonnegative integer. The cost rule is an assumed model for this example. A bound index has no free value outside its binding expression.
  - derivation: n\in\{0,1,2,\ldots\}
- Item:
  - claim: For four cups the expression becomes an ordinary arithmetic calculation.
  - status: author-derived guided explanation; review pending
  - conditions: The cup count is a nonnegative integer. The cost rule is an assumed model for this example. A bound index has no free value outside its binding expression.
  - derivation: C=3+2(4)=11
- Item:
  - claim: A cost of eleven determines the count under this rule.
  - status: author-derived guided explanation; review pending
  - conditions: The cup count is a nonnegative integer. The cost rule is an assumed model for this example. A bound index has no free value outside its binding expression.
  - derivation: 11=3+2n\implies n=4

## Examples

- Item:
  - id: math:example:variables:case-1
  - title: Four cups
  - role: original_guided_example
  - question: Four cups
  - setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given.
  - assumptions:
    - Use exactly the stated case givens: Setup cost 3, cost per cup 2, n = 4.
  - inputs:
    - description: Setup cost 3, cost per cup 2, n = 4.
  - steps:
    - Item:
      - index: 1
      - expression: C=3+2(4)
      - reason: Replace the free input by its stated value.
    - Item:
      - index: 2
      - expression: C=11
      - reason: Substitution produces the predicted cost.
  - result:
    - conclusion: C=11
  - interpretation: Substitution produces the predicted cost.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: C=11
  - limits: An algebraic answer must still satisfy the stated domain and assumptions of the model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The cup count is a nonnegative integer.
    - The cost rule is an assumed model for this example.
    - A bound index has no free value outside its binding expression.
- Item:
  - id: math:example:variables:case-2
  - title: A fixed budget
  - role: original_guided_example
  - question: A fixed budget
  - setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given.
  - assumptions:
    - Use exactly the stated case givens: A café charges 3 for setup and 2 per cup. The total is 15. Find the number of cups.
  - inputs:
    - description: A café charges 3 for setup and 2 per cup. The total is 15. Find the number of cups.
  - steps:
    - Item:
      - index: 1
      - expression: 15-3=2n
      - reason: Undo addition and then multiplication.
    - Item:
      - index: 2
      - expression: n=6
      - reason: Solving identifies the previously unknown count.
  - result:
    - conclusion: n=6
  - interpretation: Solving identifies the previously unknown count.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: n=6
  - limits: An algebraic answer must still satisfy the stated domain and assumptions of the model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The cup count is a nonnegative integer.
    - The cost rule is an assumed model for this example.
    - A bound index has no free value outside its binding expression.
- Item:
  - id: math:example:variables:case-3
  - title: Two permitted inputs
  - role: original_guided_example
  - question: Two permitted inputs
  - setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given.
  - assumptions:
    - Use exactly the stated case givens: A café charges 3 for setup and 2 per cup. Compare the costs of 2 cups and 5 cups.
  - inputs:
    - description: A café charges 3 for setup and 2 per cup. Compare the costs of 2 cups and 5 cups.
  - steps:
    - Item:
      - index: 1
      - expression: C(2)=7,\quad C(5)=13
      - reason: Evaluate both allowed inputs before taking their difference.
    - Item:
      - index: 2
      - expression: C(5)-C(2)=6
      - reason: Three more cups add six cost units.
  - result:
    - conclusion: C(5)-C(2)=6
  - interpretation: Three more cups add six cost units.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: C(5)-C(2)=6
  - limits: An algebraic answer must still satisfy the stated domain and assumptions of the model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The cup count is a nonnegative integer.
    - The cost rule is an assumed model for this example.
    - A bound index has no free value outside its binding expression.
- Item:
  - id: math:example:variables:case-4
  - title: Reject a fractional count
  - role: original_guided_example
  - question: Reject a fractional count
  - setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given.
  - assumptions:
    - Use exactly the stated case givens: A café charges 3 for setup and 2 per cup. Can an order of whole cups cost exactly 10?
  - inputs:
    - description: A café charges 3 for setup and 2 per cup. Can an order of whole cups cost exactly 10?
  - steps:
    - Item:
      - index: 1
      - expression: 10=3+2n\implies n=3.5
      - reason: Check the candidate against the domain.
    - Item:
      - index: 2
      - expression: 3.5\notin\{0,1,2,\ldots\}
      - reason: The algebraic solution falls outside the declared input domain.
  - result:
    - conclusion: 3.5\notin\{0,1,2,\ldots\}
  - interpretation: The algebraic solution falls outside the declared input domain.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 3.5\notin\{0,1,2,\ldots\}
  - limits: An algebraic answer must still satisfy the stated domain and assumptions of the model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The cup count is a nonnegative integer.
    - The cost rule is an assumed model for this example.
    - A bound index has no free value outside its binding expression.
- Item:
  - id: math:example:variables:case-5
  - title: A locally bound name
  - role: original_guided_example
  - question: A locally bound name
  - setting: A café charges a fixed setup fee plus a price per cup. Name the cup count, predict a total, and then reverse the same relationship when a budget is given.
  - assumptions:
    - Use exactly the stated case givens: Sum the integers from 1 through 3 twice, first naming the index k and then j.
  - inputs:
    - description: Sum the integers from 1 through 3 twice, first naming the index k and then j.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_{k=1}^{3}k=1+2+3=\sum_{j=1}^{3}j
      - reason: Both expressions enumerate the same three terms.
    - Item:
      - index: 2
      - expression: \sum_{k=1}^{3}k=6
      - reason: Renaming a bound index consistently does not change the sum.
  - result:
    - conclusion: \sum_{k=1}^{3}k=6
  - interpretation: Renaming a bound index consistently does not change the sum.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sum_{k=1}^{3}k=6
  - limits: An algebraic answer must still satisfy the stated domain and assumptions of the model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The cup count is a nonnegative integer.
    - The cost rule is an assumed model for this example.
    - A bound index has no free value outside its binding expression.

## Glossary

- Item:
  - id: local-variables-free-variable
  - title: Free variable
  - definition: A variable whose value is supplied by context rather than fixed by a binding operator.
  - example: n is free in 3 + 2n.
  - symbols:
    []
- Item:
  - id: local-variables-bound-variable
  - title: Bound variable
  - definition: A variable whose scope and values are controlled by an expression such as a sum or quantifier.
  - example: k is bound in the sum of k from 1 through 3.
  - symbols:
    []
- Item:
  - id: local-variables-substitution
  - title: Substitution
  - definition: Replacing a variable by a permitted value or expression.
  - example: Putting n = 4 into 3 + 2n gives 11.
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

- component id: component:variables
- renderer id: variables-visual-model
- renderer version: 1
- model id: variables-visual-model
- model revision: 1
- expression id: ast:variables:expression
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
      - case-1: Four cups
      - case-2: A fixed budget
      - case-3: Two permitted inputs
      - case-4: Reject a fractional count
      - case-5: A locally bound name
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
  - An algebraic answer must still satisfy the stated domain and assumptions of the model.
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
  - prompt: What changes when a letter stands for a quantity?
  - answer: A variable is a named placeholder whose allowed values and role must be specified. It may represent an unknown to solve for, an input that varies, or a bound index whose name is local to an expression.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Four cups
  - mapping: Substitution produces the predicted cost.
  - limitations: An algebraic answer must still satisfy the stated domain and assumptions of the model.
  - evidence kind: constructed_example
  - example ref: math:example:variables:case-1
- Item:
  - context: A fixed budget
  - mapping: Solving identifies the previously unknown count.
  - limitations: An algebraic answer must still satisfy the stated domain and assumptions of the model.
  - evidence kind: constructed_example
  - example ref: math:example:variables:case-2

## Source Refs

- source:local-completion:variables

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:variables. [Original offline authoring: Variables](). Locator: content/planning/local-math-completion.json · variables. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
