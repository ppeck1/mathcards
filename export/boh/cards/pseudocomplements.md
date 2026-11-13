---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:pseudocomplements", "id": "math:concept:pseudocomplements", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:pseudocomplements", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d7c2a014e4e5b03242f31ba9fccf80fb2e8fa0a8ff291302d0cf45da83630762"}, "purpose": "What is the greatest element disjoint from a chosen lattice element?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d7c2a014e4e5b03242f31ba9fccf80fb2e8fa0a8ff291302d0cf45da83630762", "status": "draft", "title": "Pseudocomplements", "topics": ["mathematics", "order-theory", "pseudocomplements"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Pseudocomplements

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:pseudocomplements; revision 0.1.0-draft. Setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all. Expression: $a\wedge x=0\iff x\le a^*$. Conditions required for a defined value (a case may test their violation): The lattice has a least element zero. The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element. The star is a unary lattice operation here, not multiplication. Scope: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.

## Schema Version

0.1.0

## Id

math:concept:pseudocomplements

## Slug

pseudocomplements

## Type

concept

## Title

Pseudocomplements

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

- pseudocomplements

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

What is the greatest element disjoint from a chosen lattice element?

## Meaning

In a lattice with zero, a pseudocomplement of a is the greatest x whose meet with a is zero. It need not join with a to give one, and some lattices have elements with no pseudocomplement. When it exists it is unique.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:meet-join
- depth:
  []

## Definition

- setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all.
- formal latex: a\wedge x=0\iff x\le a^*
- signature:
  - a^*: pseudocomplement of a, when it exists
  - \wedge: lattice meet
  - 0: least lattice element
- conditions:
  - The lattice has a least element zero.
  - The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element.
  - The star is a unary lattice operation here, not multiplication.
- domain notes: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:pseudocomplements

## Grammar

- pronunciation: Pseudocomplements
- expression latex: a\wedge x=0\iff x\le a^*
- formation rule: In a lattice with zero, a pseudocomplement of a is the greatest x whose meet with a is zero. It need not join with a to give one, and some lattices have elements with no pseudocomplement. When it exists it is unique.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: a^*
    - role: pseudocomplement of a, when it exists
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \wedge
    - role: lattice meet
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 0
    - role: least lattice element
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:pseudocomplements:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a\wedge x=0\iff x\le a^*
      - scope ref: scope:pseudocomplements
  - scopes:
    - Item:
      - id: scope:pseudocomplements
      - kind: guidedConcept
      - domain condition: The lattice has a least element zero. The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element. The star is a unary lattice operation here, not multiplication.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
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
  - claim: In a chain 0 < a < 1, only zero has meet zero with a.
  - status: author-derived guided explanation; review pending
  - conditions: The lattice has a least element zero. The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element. The star is a unary lattice operation here, not multiplication.
  - derivation: a\wedge0=0,\quad a\wedge a=a,\quad a\wedge1=a
- Item:
  - claim: The sole candidate is therefore the pseudocomplement.
  - status: author-derived guided explanation; review pending
  - conditions: The lattice has a least element zero. The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element. The star is a unary lattice operation here, not multiplication.
  - derivation: a^*=0
- Item:
  - claim: The join with that candidate need not reach one.
  - status: author-derived guided explanation; review pending
  - conditions: The lattice has a least element zero. The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element. The star is a unary lattice operation here, not multiplication.
  - derivation: a\vee a^*=a<1

## Examples

- Item:
  - id: math:example:pseudocomplements:case-1
  - title: Pseudocomplement of zero
  - role: original_guided_example
  - question: Pseudocomplement of zero
  - setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all.
  - assumptions:
    - Use exactly the stated case givens: Use any bounded lattice where the indicated pseudocomplement is sought.
  - inputs:
    - description: Use any bounded lattice where the indicated pseudocomplement is sought.
  - steps:
    - Item:
      - index: 1
      - expression: 0\wedge x=0\text{ for every }x
      - reason: Use the defining greatest-candidate property.
    - Item:
      - index: 2
      - expression: 0^*=1
      - reason: The greatest available disjoint element is the top.
  - result:
    - conclusion: 0^*=1
  - interpretation: The greatest available disjoint element is the top.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0^*=1
  - limits: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice has a least element zero.
    - The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element.
    - The star is a unary lattice operation here, not multiplication.
- Item:
  - id: math:example:pseudocomplements:case-2
  - title: Pseudocomplement of one
  - role: original_guided_example
  - question: Pseudocomplement of one
  - setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all.
  - assumptions:
    - Use exactly the stated case givens: Use any bounded lattice.
  - inputs:
    - description: Use any bounded lattice.
  - steps:
    - Item:
      - index: 1
      - expression: 1\wedge x=x=0\iff x=0
      - reason: Evaluate meet with one.
    - Item:
      - index: 2
      - expression: 1^*=0
      - reason: Only zero is disjoint from the top.
  - result:
    - conclusion: 1^*=0
  - interpretation: Only zero is disjoint from the top.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 1^*=0
  - limits: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice has a least element zero.
    - The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element.
    - The star is a unary lattice operation here, not multiplication.
- Item:
  - id: math:example:pseudocomplements:case-3
  - title: A middle chain element
  - role: original_guided_example
  - question: A middle chain element
  - setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all.
  - assumptions:
    - Use exactly the stated case givens: Use chain 0 < a < 1.
  - inputs:
    - description: Use chain 0 < a < 1.
  - steps:
    - Item:
      - index: 1
      - expression: a\wedge x=0\iff x=0
      - reason: Check all three possible target elements.
    - Item:
      - index: 2
      - expression: a^*=0,\quad a\vee a^*=a<1
      - reason: A pseudocomplement is not necessarily a Boolean complement.
  - result:
    - conclusion: a^*=0,\quad a\vee a^*=a<1
  - interpretation: A pseudocomplement is not necessarily a Boolean complement.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a^*=0,\quad a\vee a^*=a<1
  - limits: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice has a least element zero.
    - The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element.
    - The star is a unary lattice operation here, not multiplication.
- Item:
  - id: math:example:pseudocomplements:case-4
  - title: A set pseudocomplement
  - role: original_guided_example
  - question: A set pseudocomplement
  - setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all.
  - assumptions:
    - Use exactly the stated case givens: Use the power set of {r,s}, A={r}.
  - inputs:
    - description: Use the power set of {r,s}, A={r}.
  - steps:
    - Item:
      - index: 1
      - expression: A\cap X=\varnothing\iff X\subseteq\{s\}
      - reason: Collect exactly the elements outside A.
    - Item:
      - index: 2
      - expression: A^*=\{s\}
      - reason: The greatest disjoint subset is the ordinary complement in this Boolean example.
  - result:
    - conclusion: A^*=\{s\}
  - interpretation: The greatest disjoint subset is the ordinary complement in this Boolean example.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A^*=\{s\}
  - limits: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice has a least element zero.
    - The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element.
    - The star is a unary lattice operation here, not multiplication.
- Item:
  - id: math:example:pseudocomplements:case-5
  - title: A pseudocomplement may fail
  - role: original_guided_example
  - question: A pseudocomplement may fail
  - setting: A permissions menu asks for the strongest available permission that shares nothing with a selected permission. A restricted menu can make this weaker than an ordinary set complement, or leave no greatest candidate at all.
  - assumptions:
    - Use exactly the stated case givens: Use the five-element lattice with incomparable atoms p,q,r between 0 and 1.
  - inputs:
    - description: Use the five-element lattice with incomparable atoms p,q,r between 0 and 1.
  - steps:
    - Item:
      - index: 1
      - expression: p\wedge q=p\wedge r=0,\quad q\vee r=1
      - reason: Compare the two incomparable disjoint candidates and their join.
    - Item:
      - index: 2
      - expression: p^*\text{ does not exist}
      - reason: A greatest disjoint candidate would have to dominate q and r, hence be one, but p meet one is p.
  - result:
    - conclusion: p^*\text{ does not exist}
  - interpretation: A greatest disjoint candidate would have to dominate q and r, hence be one, but p meet one is p.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: p^*\text{ does not exist}
  - limits: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice has a least element zero.
    - The equivalence characterizes a greatest disjoint element, not an arbitrary disjoint element.
    - The star is a unary lattice operation here, not multiplication.

## Glossary

- Item:
  - id: local-pseudocomplements-pseudocomplement
  - title: Pseudocomplement
  - definition: The greatest element with meet zero with a fixed element.
  - example: The middle element of a three-element chain has pseudocomplement zero.
  - symbols:
    []
- Item:
  - id: local-pseudocomplements-disjoint-lattice-elements
  - title: Disjoint lattice elements
  - definition: Elements whose meet is the least element.
  - example: Different atoms in the five-element example are disjoint.
  - symbols:
    []
- Item:
  - id: local-pseudocomplements-greatest-versus-maximal
  - title: Greatest versus maximal
  - definition: Greatest means above every candidate; maximal merely has no strictly larger candidate in the collection.
  - example: Two incomparable maximal disjoint candidates need not have a greatest candidate.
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
  - target: math:concept:meet-join
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:pseudocomplements
- renderer id: pseudocomplements-visual-model
- renderer version: 1
- model id: pseudocomplements-visual-model
- model revision: 1
- expression id: ast:pseudocomplements:expression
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
      - case-1: Pseudocomplement of zero
      - case-2: Pseudocomplement of one
      - case-3: A middle chain element
      - case-4: A set pseudocomplement
      - case-5: A pseudocomplement may fail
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
  - Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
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
  - prompt: What is the greatest element disjoint from a chosen lattice element?
  - answer: In a lattice with zero, a pseudocomplement of a is the greatest x whose meet with a is zero. It need not join with a to give one, and some lattices have elements with no pseudocomplement. When it exists it is unique.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Pseudocomplement of zero
  - mapping: The greatest available disjoint element is the top.
  - limitations: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
  - evidence kind: constructed_example
  - example ref: math:example:pseudocomplements:case-1
- Item:
  - context: Pseudocomplement of one
  - mapping: Only zero is disjoint from the top.
  - limitations: Existence is not automatic in arbitrary bounded lattices, and the Boolean complement law is strictly stronger than disjointness plus greatestness.
  - evidence kind: constructed_example
  - example ref: math:example:pseudocomplements:case-2

## Source Refs

- source:local-completion:pseudocomplements

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:pseudocomplements. [Original offline authoring: Pseudocomplements](). Locator: content/planning/local-math-completion.json · pseudocomplements. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
