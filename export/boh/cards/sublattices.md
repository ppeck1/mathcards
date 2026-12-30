---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:sublattices", "id": "math:concept:sublattices", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:sublattices", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1d352e85ec8b44ebff2e9d042d80d735a7b873a7c3f8c2c97f473d68f134f239"}, "purpose": "When does a selection of lattice elements retain both original operations?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1d352e85ec8b44ebff2e9d042d80d735a7b873a7c3f8c2c97f473d68f134f239", "status": "draft", "title": "Sublattices", "topics": ["mathematics", "order-theory", "sublattices"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Sublattices

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:sublattices; revision 0.1.0-draft. Setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu. Expression: $A,B\in S\implies A\cap B\in S\text{ and }A\cup B\in S$. Conditions required for a defined value (a case may test their violation): Operations are inherited from the ambient lattice. The ordinary unbounded sublattice definition requires nonemptiness and binary closure. A bounded subalgebra additionally contains the ambient zero and one. Scope: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.

## Schema Version

0.1.0

## Id

math:concept:sublattices

## Slug

sublattices

## Type

concept

## Title

Sublattices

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

- sublattices

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

When does a selection of lattice elements retain both original operations?

## Meaning

A nonempty subset is a sublattice when the meet and join of any two of its elements, computed in the ambient lattice, remain in the subset. A subset can be ordered and still fail this closure. If zero and one are part of the algebraic signature, a bounded subalgebra must retain those constants as well.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:meet-join
- depth:
  []

## Definition

- setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu.
- formal latex: A,B\in S\implies A\cap B\in S\text{ and }A\cup B\in S
- signature:
  - S: nonempty candidate sublattice
  - \cap: meet in the power-set example
  - \cup: join in the power-set example
- conditions:
  - Operations are inherited from the ambient lattice.
  - The ordinary unbounded sublattice definition requires nonemptiness and binary closure.
  - A bounded subalgebra additionally contains the ambient zero and one.
- domain notes: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:sublattices

## Grammar

- pronunciation: Sublattices
- expression latex: A,B\in S\implies A\cap B\in S\text{ and }A\cup B\in S
- formation rule: A nonempty subset is a sublattice when the meet and join of any two of its elements, computed in the ambient lattice, remain in the subset. A subset can be ordered and still fail this closure. If zero and one are part of the algebraic signature, a bounded subalgebra must retain those constants as well.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: S
    - role: nonempty candidate sublattice
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \cap
    - role: meet in the power-set example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \cup
    - role: join in the power-set example
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:sublattices:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: A,B\in S\implies A\cap B\in S\text{ and }A\cup B\in S
      - scope ref: scope:sublattices
  - scopes:
    - Item:
      - id: scope:sublattices
      - kind: guidedConcept
      - domain condition: Operations are inherited from the ambient lattice. The ordinary unbounded sublattice definition requires nonemptiness and binary closure. A bounded subalgebra additionally contains the ambient zero and one.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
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
  - claim: Select candidate permission sets from the full power set.
  - status: author-derived guided explanation; review pending
  - conditions: Operations are inherited from the ambient lattice. The ordinary unbounded sublattice definition requires nonemptiness and binary closure. A bounded subalgebra additionally contains the ambient zero and one.
  - derivation: S=\{\varnothing,\{r\},\{r,s\}\}
- Item:
  - claim: Intersections stay inside this chain menu.
  - status: author-derived guided explanation; review pending
  - conditions: Operations are inherited from the ambient lattice. The ordinary unbounded sublattice definition requires nonemptiness and binary closure. A bounded subalgebra additionally contains the ambient zero and one.
  - derivation: \{r\}\cap\{r,s\}=\{r\}
- Item:
  - claim: Unions also stay inside; both operations are closed.
  - status: author-derived guided explanation; review pending
  - conditions: Operations are inherited from the ambient lattice. The ordinary unbounded sublattice definition requires nonemptiness and binary closure. A bounded subalgebra additionally contains the ambient zero and one.
  - derivation: \{r\}\cup\{r,s\}=\{r,s\}

## Examples

- Item:
  - id: math:example:sublattices:case-1
  - title: A three-element chain menu
  - role: original_guided_example
  - question: A three-element chain menu
  - setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu.
  - assumptions:
    - Use exactly the stated case givens: Ambient lattice is the power set of {r,s}; S = {empty,{r},{r,s}}.
  - inputs:
    - description: Ambient lattice is the power set of {r,s}; S = {empty,{r},{r,s}}.
  - steps:
    - Item:
      - index: 1
      - expression: \varnothing\subset\{r\}\subset\{r,s\}
      - reason: Check that every pair is comparable.
    - Item:
      - index: 2
      - expression: \min(A,B),\max(A,B)\in S
      - reason: Intersection and union choose the smaller and larger menu elements.
  - result:
    - conclusion: \min(A,B),\max(A,B)\in S
  - interpretation: Intersection and union choose the smaller and larger menu elements.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \min(A,B),\max(A,B)\in S
  - limits: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Operations are inherited from the ambient lattice.
    - The ordinary unbounded sublattice definition requires nonemptiness and binary closure.
    - A bounded subalgebra additionally contains the ambient zero and one.
- Item:
  - id: math:example:sublattices:case-2
  - title: Only none or all
  - role: original_guided_example
  - question: Only none or all
  - setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu.
  - assumptions:
    - Use exactly the stated case givens: In the power set of {r, s}, let S contain only the empty set and {r, s}.
  - inputs:
    - description: In the power set of {r, s}, let S contain only the empty set and {r, s}.
  - steps:
    - Item:
      - index: 1
      - expression: \varnothing\cap\{r,s\}=\varnothing,\quad\varnothing\cup\{r,s\}=\{r,s\}
      - reason: Check the mixed pair and idempotent equal pairs.
    - Item:
      - index: 2
      - expression: S\text{ is a bounded sublattice}
      - reason: It is closed and includes the ambient bounds.
  - result:
    - conclusion: S\text{ is a bounded sublattice}
  - interpretation: It is closed and includes the ambient bounds.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: S\text{ is a bounded sublattice}
  - limits: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Operations are inherited from the ambient lattice.
    - The ordinary unbounded sublattice definition requires nonemptiness and binary closure.
    - A bounded subalgebra additionally contains the ambient zero and one.
- Item:
  - id: math:example:sublattices:case-3
  - title: The full menu
  - role: original_guided_example
  - question: The full menu
  - setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu.
  - assumptions:
    - Use exactly the stated case givens: S is the entire power set of {r,s}.
  - inputs:
    - description: S is the entire power set of {r,s}.
  - steps:
    - Item:
      - index: 1
      - expression: A\cap B\subseteq\{r,s\},\quad A\cup B\subseteq\{r,s\}
      - reason: Use closure of power-set operations.
    - Item:
      - index: 2
      - expression: S\text{ is a sublattice of itself}
      - reason: All allowed results remain subsets of the same universe.
  - result:
    - conclusion: S\text{ is a sublattice of itself}
  - interpretation: All allowed results remain subsets of the same universe.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: S\text{ is a sublattice of itself}
  - limits: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Operations are inherited from the ambient lattice.
    - The ordinary unbounded sublattice definition requires nonemptiness and binary closure.
    - A bounded subalgebra additionally contains the ambient zero and one.
- Item:
  - id: math:example:sublattices:case-4
  - title: One menu item
  - role: original_guided_example
  - question: One menu item
  - setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu.
  - assumptions:
    - Use exactly the stated case givens: S = {{r}} inside the power set of {r,s}.
  - inputs:
    - description: S = {{r}} inside the power set of {r,s}.
  - steps:
    - Item:
      - index: 1
      - expression: \{r\}\cap\{r\}=\{r\}=\{r\}\cup\{r\}
      - reason: Separate binary closure from preservation of named constants.
    - Item:
      - index: 2
      - expression: S\text{ is an unbounded-signature sublattice}
      - reason: It is not a bounded subalgebra of this ambient lattice because it omits both ambient bounds.
  - result:
    - conclusion: S\text{ is an unbounded-signature sublattice}
  - interpretation: It is not a bounded subalgebra of this ambient lattice because it omits both ambient bounds.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: S\text{ is an unbounded-signature sublattice}
  - limits: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Operations are inherited from the ambient lattice.
    - The ordinary unbounded sublattice definition requires nonemptiness and binary closure.
    - A bounded subalgebra additionally contains the ambient zero and one.
- Item:
  - id: math:example:sublattices:case-5
  - title: A menu that fails
  - role: original_guided_example
  - question: A menu that fails
  - setting: A permissions tool offers only some subsets of {r,s}. Test whether users can combine or intersect any two offered permissions without leaving the menu.
  - assumptions:
    - Use exactly the stated case givens: In the power set of {r, s}, let S contain only the two singleton sets {r} and {s}.
  - inputs:
    - description: In the power set of {r, s}, let S contain only the two singleton sets {r} and {s}.
  - steps:
    - Item:
      - index: 1
      - expression: \{r\}\cap\{s\}=\varnothing,\quad\{r\}\cup\{s\}=\{r,s\}
      - reason: Compute the mixed pair in the ambient lattice.
    - Item:
      - index: 2
      - expression: \varnothing,\{r,s\}\notin S
      - reason: Both required operations leave the menu.
  - result:
    - conclusion: \varnothing,\{r,s\}\notin S
  - interpretation: Both required operations leave the menu.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \varnothing,\{r,s\}\notin S
  - limits: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Operations are inherited from the ambient lattice.
    - The ordinary unbounded sublattice definition requires nonemptiness and binary closure.
    - A bounded subalgebra additionally contains the ambient zero and one.

## Glossary

- Item:
  - id: local-sublattices-sublattice-closure
  - title: Sublattice closure
  - definition: Closure of a nonempty subset under the ambient meet and join.
  - example: A chain menu remains closed when each pair’s smaller and larger element are retained.
  - symbols:
    []
- Item:
  - id: local-sublattices-inherited-operation
  - title: Inherited operation
  - definition: An operation computed using the ambient structure rather than redefined inside a subset.
  - example: Meet remains set intersection in a power-set sublattice.
  - symbols:
    []
- Item:
  - id: local-sublattices-bounded-subalgebra
  - title: Bounded subalgebra
  - definition: A sublattice that also preserves named zero and one constants.
  - example: {empty,{r,s}} contains both power-set bounds.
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

- component id: component:sublattices
- renderer id: sublattices-visual-model
- renderer version: 1
- model id: sublattices-visual-model
- model revision: 1
- expression id: ast:sublattices:expression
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
      - case-1: A three-element chain menu
      - case-2: Only none or all
      - case-3: The full menu
      - case-4: One menu item
      - case-5: A menu that fails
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
  - An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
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
  - prompt: When does a selection of lattice elements retain both original operations?
  - answer: A nonempty subset is a sublattice when the meet and join of any two of its elements, computed in the ambient lattice, remain in the subset. A subset can be ordered and still fail this closure. If zero and one are part of the algebraic signature, a bounded subalgebra must retain those constants as well.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A three-element chain menu
  - mapping: Intersection and union choose the smaller and larger menu elements.
  - limitations: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
  - evidence kind: constructed_example
  - example ref: math:example:sublattices:case-1
- Item:
  - context: Only none or all
  - mapping: It is closed and includes the ambient bounds.
  - limitations: An induced order on a subset alone does not prove it is an ambient sublattice. The convention about named bounds must be stated.
  - evidence kind: constructed_example
  - example ref: math:example:sublattices:case-2

## Source Refs

- source:local-completion:sublattices

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:sublattices. [Original offline authoring: Sublattices](). Locator: content/planning/local-math-completion.json · sublattices. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
