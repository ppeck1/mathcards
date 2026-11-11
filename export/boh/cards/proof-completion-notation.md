---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:proof-completion-notation", "id": "math:concept:proof-completion-notation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:proof-completion-notation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "dac69fd7fa546a3e9ed7b6e77a4a5d003978175d550ccea100ef740f77bdd350"}, "purpose": "What does the box at the end of a proof certify?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "dac69fd7fa546a3e9ed7b6e77a4a5d003978175d550ccea100ef740f77bdd350", "status": "draft", "title": "Proof-completion notation", "topics": ["mathematics", "mathematical-language", "proof completion notation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Proof-completion notation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:proof-completion-notation; revision 0.1.0-draft. Setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved. Expression: $n=2k\implies n^2=4k^2=2(2k^2).\quad\square$. Conditions required for a defined value (a case may test their violation): A proof must state the domain and assumptions it uses. A final symbol cannot make an invalid inference valid. This box denotes proof completion rather than an unrelated square-shaped symbol. Scope: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.

## Schema Version

0.1.0

## Id

math:concept:proof-completion-notation

## Slug

proof-completion-notation

## Type

concept

## Title

Proof-completion notation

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

- proof completion notation

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

What does the box at the end of a proof certify?

## Meaning

A proof-completion mark announces that the writer has finished an argument. It is punctuation, not a deduction rule or a substitute for justification. The assumptions and preceding steps must already establish the stated conclusion.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:proof
- depth:
  []

## Definition

- setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved.
- formal latex: n=2k\implies n^2=4k^2=2(2k^2).\quad\square
- signature:
  - \square: end-of-proof marker in this context
  - \implies: implication
- conditions:
  - A proof must state the domain and assumptions it uses.
  - A final symbol cannot make an invalid inference valid.
  - This box denotes proof completion rather than an unrelated square-shaped symbol.
- domain notes: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:proof-completion-notation

## Grammar

- pronunciation: Proof-completion notation
- expression latex: n=2k\implies n^2=4k^2=2(2k^2).\quad\square
- formation rule: A proof-completion mark announces that the writer has finished an argument. It is punctuation, not a deduction rule or a substitute for justification. The assumptions and preceding steps must already establish the stated conclusion.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \square
    - role: end-of-proof marker in this context
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \implies
    - role: implication
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:proof-completion-notation:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: n=2k\implies n^2=4k^2=2(2k^2).\quad\square
      - scope ref: scope:proof-completion-notation
  - scopes:
    - Item:
      - id: scope:proof-completion-notation
      - kind: guidedConcept
      - domain condition: A proof must state the domain and assumptions it uses. A final symbol cannot make an invalid inference valid. This box denotes proof completion rather than an unrelated square-shaped symbol.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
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
  - claim: Suppose n is an even integer, so n = 2k for an integer k.
  - status: author-derived guided explanation; review pending
  - conditions: A proof must state the domain and assumptions it uses. A final symbol cannot make an invalid inference valid. This box denotes proof completion rather than an unrelated square-shaped symbol.
  - derivation: n=2k,\quad k\in\mathbb Z
- Item:
  - claim: Its square is twice an integer.
  - status: author-derived guided explanation; review pending
  - conditions: A proof must state the domain and assumptions it uses. A final symbol cannot make an invalid inference valid. This box denotes proof completion rather than an unrelated square-shaped symbol.
  - derivation: n^2=4k^2=2(2k^2)
- Item:
  - claim: The definition of even now applies to n squared.
  - status: author-derived guided explanation; review pending
  - conditions: A proof must state the domain and assumptions it uses. A final symbol cannot make an invalid inference valid. This box denotes proof completion rather than an unrelated square-shaped symbol.
  - derivation: n^2\text{ is even}.\quad\square

## Examples

- Item:
  - id: math:example:proof-completion-notation:case-1
  - title: A sum of even integers
  - role: original_guided_example
  - question: A sum of even integers
  - setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved.
  - assumptions:
    - Use exactly the stated case givens: a = 2r and b = 2s for integers r,s.
  - inputs:
    - description: a = 2r and b = 2s for integers r,s.
  - steps:
    - Item:
      - index: 1
      - expression: a+b=2r+2s=2(r+s)
      - reason: Use the definition of even.
    - Item:
      - index: 2
      - expression: a+b\text{ is even}.\quad\square
      - reason: The parenthesized sum is an integer.
  - result:
    - conclusion: a+b\text{ is even}.\quad\square
  - interpretation: The parenthesized sum is an integer.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a+b\text{ is even}.\quad\square
  - limits: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A proof must state the domain and assumptions it uses.
    - A final symbol cannot make an invalid inference valid.
    - This box denotes proof completion rather than an unrelated square-shaped symbol.
- Item:
  - id: math:example:proof-completion-notation:case-2
  - title: The square of an odd integer
  - role: original_guided_example
  - question: The square of an odd integer
  - setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved.
  - assumptions:
    - Use exactly the stated case givens: n = 2k + 1 for integer k.
  - inputs:
    - description: n = 2k + 1 for integer k.
  - steps:
    - Item:
      - index: 1
      - expression: n^2=4k^2+4k+1=2(2k^2+2k)+1
      - reason: Expand and collect the even part.
    - Item:
      - index: 2
      - expression: n^2\text{ is odd}.\quad\square
      - reason: The square has the defining odd form.
  - result:
    - conclusion: n^2\text{ is odd}.\quad\square
  - interpretation: The square has the defining odd form.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: n^2\text{ is odd}.\quad\square
  - limits: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A proof must state the domain and assumptions it uses.
    - A final symbol cannot make an invalid inference valid.
    - This box denotes proof completion rather than an unrelated square-shaped symbol.
- Item:
  - id: math:example:proof-completion-notation:case-3
  - title: A nonnegative square
  - role: original_guided_example
  - question: A nonnegative square
  - setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved.
  - assumptions:
    - Use exactly the stated case givens: x is real.
  - inputs:
    - description: x is real.
  - steps:
    - Item:
      - index: 1
      - expression: x\ge0\implies x^2\ge0,\quad x<0\implies(-x)^2\ge0
      - reason: Use that a product of nonnegative reals is nonnegative.
    - Item:
      - index: 2
      - expression: x^2\ge0.\quad\square
      - reason: The two sign cases cover every real x.
  - result:
    - conclusion: x^2\ge0.\quad\square
  - interpretation: The two sign cases cover every real x.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x^2\ge0.\quad\square
  - limits: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A proof must state the domain and assumptions it uses.
    - A final symbol cannot make an invalid inference valid.
    - This box denotes proof completion rather than an unrelated square-shaped symbol.
- Item:
  - id: math:example:proof-completion-notation:case-4
  - title: A verified identity
  - role: original_guided_example
  - question: A verified identity
  - setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved.
  - assumptions:
    - Use exactly the stated case givens: a and b are real.
  - inputs:
    - description: a and b are real.
  - steps:
    - Item:
      - index: 1
      - expression: (a+b)^2=a^2+ab+ba+b^2
      - reason: Distribute multiplication over addition.
    - Item:
      - index: 2
      - expression: (a+b)^2=a^2+2ab+b^2.\quad\square
      - reason: Commutativity combines the two middle products.
  - result:
    - conclusion: (a+b)^2=a^2+2ab+b^2.\quad\square
  - interpretation: Commutativity combines the two middle products.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (a+b)^2=a^2+2ab+b^2.\quad\square
  - limits: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A proof must state the domain and assumptions it uses.
    - A final symbol cannot make an invalid inference valid.
    - This box denotes proof completion rather than an unrelated square-shaped symbol.
- Item:
  - id: math:example:proof-completion-notation:case-5
  - title: A box cannot fix division by zero
  - role: original_guided_example
  - question: A box cannot fix division by zero
  - setting: A learner checks a short proof before placing its final box. Each calculation must connect the initial assumptions to the exact claim being proved.
  - assumptions:
    - Use exactly the stated case givens: An attempted proof cancels x in x squared = x at x = 0.
  - inputs:
    - description: An attempted proof cancels x in x squared = x at x = 0.
  - steps:
    - Item:
      - index: 1
      - expression: x=0\implies x^2=x,\quad x\ne1
      - reason: Check the nonzero condition required for cancellation.
    - Item:
      - index: 2
      - expression: \text{cancellation is invalid when }x=0
      - reason: Writing a completion mark after x = 1 would not repair the excluded case.
  - result:
    - conclusion: \text{cancellation is invalid when }x=0
  - interpretation: Writing a completion mark after x = 1 would not repair the excluded case.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{cancellation is invalid when }x=0
  - limits: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A proof must state the domain and assumptions it uses.
    - A final symbol cannot make an invalid inference valid.
    - This box denotes proof completion rather than an unrelated square-shaped symbol.

## Glossary

- Item:
  - id: local-proof-completion-notation-conclusion
  - title: Conclusion
  - definition: The precise statement the argument is meant to establish.
  - example: The sum of two even integers is even.
  - symbols:
    []
- Item:
  - id: local-proof-completion-notation-deduction-rule
  - title: Deduction rule
  - definition: A justified rule for deriving a statement from premises.
  - example: Replacing equals by equals is a deduction step; a final box is not.
  - symbols:
    []
- Item:
  - id: local-proof-completion-notation-proof-completion-mark
  - title: Proof completion mark
  - definition: A typographic indication that an argument has ended.
  - example: A square after the last justified line signals completion.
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

## Interactive

- component id: component:proof-completion-notation
- renderer id: proof-completion-notation-visual-model
- renderer version: 1
- model id: proof-completion-notation-visual-model
- model revision: 1
- expression id: ast:proof-completion-notation:expression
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
      - case-1: A sum of even integers
      - case-2: The square of an odd integer
      - case-3: A nonnegative square
      - case-4: A verified identity
      - case-5: A box cannot fix division by zero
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
  - The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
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
  - prompt: What does the box at the end of a proof certify?
  - answer: A proof-completion mark announces that the writer has finished an argument. It is punctuation, not a deduction rule or a substitute for justification. The assumptions and preceding steps must already establish the stated conclusion.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A sum of even integers
  - mapping: The parenthesized sum is an integer.
  - limitations: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
  - evidence kind: constructed_example
  - example ref: math:example:proof-completion-notation:case-1
- Item:
  - context: The square of an odd integer
  - mapping: The square has the defining odd form.
  - limitations: The examples illustrate elementary proofs; the marker itself carries no independent evidence of correctness.
  - evidence kind: constructed_example
  - example ref: math:example:proof-completion-notation:case-2

## Source Refs

- source:local-completion:proof-completion-notation

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:proof-completion-notation. [Original offline authoring: Proof-completion notation](). Locator: content/planning/local-math-completion.json · proof-completion-notation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
