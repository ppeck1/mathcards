---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:algebraic-structures", "id": "math:concept:algebraic-structures", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:algebraic-structures", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "feeb61b85c0748f8638de5e13d1a4b419669ca8d3e7b8ca10d99a8c9126f925d"}, "purpose": "Which laws distinguish a collection with an operation from a group?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "feeb61b85c0748f8638de5e13d1a4b419669ca8d3e7b8ca10d99a8c9126f925d", "status": "draft", "title": "Algebraic structures", "topics": ["mathematics", "algebra", "algebraic structures"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Algebraic structures

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:algebraic-structures; revision 0.1.0-draft. Setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system. Expression: $(a\star b)\star c=a\star(b\star c),\quad e\star a=a=a\star e$. Conditions required for a defined value (a case may test their violation): The operation must return an element of the specified set. A group inverse is two-sided and relative to its identity. The same set with a different operation can be a different structure. Scope: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.

## Schema Version

0.1.0

## Id

math:concept:algebraic-structures

## Slug

algebraic-structures

## Type

concept

## Title

Algebraic structures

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

- algebraic structures

## Branches

- algebra

## Expressive Job

- describe
- relate
- reason

## Purpose

Which laws distinguish a collection with an operation from a group?

## Meaning

An algebraic structure specifies a set, its operations, and the laws they satisfy. An associative binary operation gives a semigroup; adding an identity gives a monoid; giving every element a two-sided inverse gives a group. Commutativity is a separate property, not part of every group definition.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:arithmetic-operators
- depth:
  []

## Definition

- setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system.
- formal latex: (a\star b)\star c=a\star(b\star c),\quad e\star a=a=a\star e
- signature:
  - \star: the declared binary operation
  - e: identity for that operation
  - AB: matrix product applying B first and then A
  - BA: matrix product applying A first and then B
  - A: first invertible two-by-two shear matrix in the final example
  - B: second invertible two-by-two shear matrix in the final example
  - S: singular matrix with diagonal entries one and zero in the fourth example
  - M: arbitrary real two-by-two matrix proposed as an inverse candidate
  - I: two-by-two identity matrix
- conditions:
  - The operation must return an element of the specified set.
  - A group inverse is two-sided and relative to its identity.
  - The same set with a different operation can be a different structure.
- domain notes: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:algebraic-structures

## Grammar

- pronunciation: Algebraic structures
- expression latex: (a\star b)\star c=a\star(b\star c),\quad e\star a=a=a\star e
- formation rule: An algebraic structure specifies a set, its operations, and the laws they satisfy. An associative binary operation gives a semigroup; adding an identity gives a monoid; giving every element a two-sided inverse gives a group. Commutativity is a separate property, not part of every group definition.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \star
    - role: the declared binary operation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: e
    - role: identity for that operation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: AB
    - role: matrix product applying B first and then A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: BA
    - role: matrix product applying A first and then B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: first invertible two-by-two shear matrix in the final example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: second invertible two-by-two shear matrix in the final example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: S
    - role: singular matrix with diagonal entries one and zero in the fourth example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: M
    - role: arbitrary real two-by-two matrix proposed as an inverse candidate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: I
    - role: two-by-two identity matrix
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:algebraic-structures:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: (a\star b)\star c=a\star(b\star c),\quad e\star a=a=a\star e
      - scope ref: scope:algebraic-structures
  - scopes:
    - Item:
      - id: scope:algebraic-structures
      - kind: guidedConcept
      - domain condition: The operation must return an element of the specified set. A group inverse is two-sided and relative to its identity. The same set with a different operation can be a different structure.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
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
  - claim: Integers combined by addition stay integers.
  - status: author-derived guided explanation; review pending
  - conditions: The operation must return an element of the specified set. A group inverse is two-sided and relative to its identity. The same set with a different operation can be a different structure.
  - derivation: a,b\in\mathbb Z\implies a+b\in\mathbb Z
- Item:
  - claim: Zero changes neither operand.
  - status: author-derived guided explanation; review pending
  - conditions: The operation must return an element of the specified set. A group inverse is two-sided and relative to its identity. The same set with a different operation can be a different structure.
  - derivation: a+0=a=0+a
- Item:
  - claim: Each integer has an additive inverse, so this monoid is a group.
  - status: author-derived guided explanation; review pending
  - conditions: The operation must return an element of the specified set. A group inverse is two-sided and relative to its identity. The same set with a different operation can be a different structure.
  - derivation: a+(-a)=0=(-a)+a

## Examples

- Item:
  - id: math:example:algebraic-structures:case-1
  - title: Integers under addition
  - role: original_guided_example
  - question: Integers under addition
  - setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system.
  - assumptions:
    - Use exactly the stated case givens: Set Z, operation addition.
  - inputs:
    - description: Set Z, operation addition.
  - steps:
    - Item:
      - index: 1
      - expression: 3+(-3)=0=(-3)+3
      - reason: Use the declared addition operation and its identity.
    - Item:
      - index: 2
      - expression: (\mathbb Z,+)\text{ is a group}
      - reason: Associativity, zero, and additive inverses meet the group requirements.
  - result:
    - conclusion: (\mathbb Z,+)\text{ is a group}
  - interpretation: Associativity, zero, and additive inverses meet the group requirements.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (\mathbb Z,+)\text{ is a group}
  - limits: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The operation must return an element of the specified set.
    - A group inverse is two-sided and relative to its identity.
    - The same set with a different operation can be a different structure.
- Item:
  - id: math:example:algebraic-structures:case-2
  - title: Nonnegative counts
  - role: original_guided_example
  - question: Nonnegative counts
  - setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system.
  - assumptions:
    - Use exactly the stated case givens: Set {0,1,2,...}, operation addition.
  - inputs:
    - description: Set {0,1,2,...}, operation addition.
  - steps:
    - Item:
      - index: 1
      - expression: 3+x=0\implies x=-3\notin\{0,1,2,\ldots\}
      - reason: Check the allowed domain of an inverse.
    - Item:
      - index: 2
      - expression: \text{a monoid, but not a group}
      - reason: The identity is present, but positive elements lack inverses inside the set.
  - result:
    - conclusion: \text{a monoid, but not a group}
  - interpretation: The identity is present, but positive elements lack inverses inside the set.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{a monoid, but not a group}
  - limits: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The operation must return an element of the specified set.
    - A group inverse is two-sided and relative to its identity.
    - The same set with a different operation can be a different structure.
- Item:
  - id: math:example:algebraic-structures:case-3
  - title: A two-state reversible system
  - role: original_guided_example
  - question: A two-state reversible system
  - setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system.
  - assumptions:
    - Use exactly the stated case givens: Set {0,1}, addition modulo two.
  - inputs:
    - description: Set {0,1}, addition modulo two.
  - steps:
    - Item:
      - index: 1
      - expression: 1+1\equiv0\pmod2,\quad0+0\equiv0\pmod2
      - reason: Reduce the addition results modulo two.
    - Item:
      - index: 2
      - expression: \text{each element is its own inverse}
      - reason: This is a two-element group with identity zero.
  - result:
    - conclusion: \text{each element is its own inverse}
  - interpretation: This is a two-element group with identity zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{each element is its own inverse}
  - limits: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The operation must return an element of the specified set.
    - A group inverse is two-sided and relative to its identity.
    - The same set with a different operation can be a different structure.
- Item:
  - id: math:example:algebraic-structures:case-4
  - title: All square matrices are not a group
  - role: original_guided_example
  - question: All square matrices are not a group
  - setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system.
  - assumptions:
    - Use exactly the stated case givens: Use all real 2 by 2 matrices under multiplication and S = [[1,0],[0,0]].
  - inputs:
    - description: Use all real 2 by 2 matrices under multiplication and S = [[1,0],[0,0]].
  - steps:
    - Item:
      - index: 1
      - expression: S\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}a&b\\0&0\end{pmatrix}
      - reason: Test whether an inverse could produce the identity.
    - Item:
      - index: 2
      - expression: SM\ne I\quad\text{for every }M
      - reason: The second row cannot become the second row of the identity, so this matrix monoid is not a group.
  - result:
    - conclusion: SM\ne I\quad\text{for every }M
  - interpretation: The second row cannot become the second row of the identity, so this matrix monoid is not a group.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: SM\ne I\quad\text{for every }M
  - limits: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The operation must return an element of the specified set.
    - A group inverse is two-sided and relative to its identity.
    - The same set with a different operation can be a different structure.
- Item:
  - id: math:example:algebraic-structures:case-5
  - title: A group can be noncommutative
  - role: original_guided_example
  - question: A group can be noncommutative
  - setting: A system combines actions. Some actions can be undone and some cannot. Check closure, association, identity, and inverses before choosing the mathematical name for the system.
  - assumptions:
    - Use exactly the stated case givens: Use invertible matrices A=[[1,1],[0,1]], B=[[1,0],[1,1]].
  - inputs:
    - description: Use invertible matrices A=[[1,1],[0,1]], B=[[1,0],[1,1]].
  - steps:
    - Item:
      - index: 1
      - expression: AB=\begin{pmatrix}2&1\\1&1\end{pmatrix},\quad BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}
      - reason: Multiply the same pair in both orders.
    - Item:
      - index: 2
      - expression: AB\ne BA
      - reason: Invertible matrices form a group under multiplication, but order of actions can matter.
  - result:
    - conclusion: AB\ne BA
  - interpretation: Invertible matrices form a group under multiplication, but order of actions can matter.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: AB\ne BA
  - limits: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The operation must return an element of the specified set.
    - A group inverse is two-sided and relative to its identity.
    - The same set with a different operation can be a different structure.

## Glossary

- Item:
  - id: local-algebraic-structures-semigroup
  - title: Semigroup
  - definition: A set equipped with an associative binary operation.
  - example: Integer addition is associative.
  - symbols:
    []
- Item:
  - id: local-algebraic-structures-monoid
  - title: Monoid
  - definition: A semigroup with an identity element.
  - example: Nonnegative integers under addition form a monoid with zero.
  - symbols:
    []
- Item:
  - id: local-algebraic-structures-group
  - title: Group
  - definition: A monoid in which every element has a two-sided inverse.
  - example: Every integer has its negative as an additive inverse.
  - symbols:
    []
- Item:
  - id: local-algebraic-structures-commutativity
  - title: Commutativity
  - definition: The law that reversing two operands leaves the result unchanged.
  - example: The displayed matrix products show that not every group is commutative.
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

- component id: component:algebraic-structures
- renderer id: algebraic-structures-visual-model
- renderer version: 1
- model id: algebraic-structures-visual-model
- model revision: 1
- expression id: ast:algebraic-structures:expression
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
      - case-1: Integers under addition
      - case-2: Nonnegative counts
      - case-3: A two-state reversible system
      - case-4: All square matrices are not a group
      - case-5: A group can be noncommutative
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
  - Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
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
  - prompt: Which laws distinguish a collection with an operation from a group?
  - answer: An algebraic structure specifies a set, its operations, and the laws they satisfy. An associative binary operation gives a semigroup; adding an identity gives a monoid; giving every element a two-sided inverse gives a group. Commutativity is a separate property, not part of every group definition.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Integers under addition
  - mapping: Associativity, zero, and additive inverses meet the group requirements.
  - limitations: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
  - evidence kind: constructed_example
  - example ref: math:example:algebraic-structures:case-1
- Item:
  - context: Nonnegative counts
  - mapping: The identity is present, but positive elements lack inverses inside the set.
  - limitations: Only single-operation structures are classified here. Rings, fields, modules, and categories impose different additional data and laws.
  - evidence kind: constructed_example
  - example ref: math:example:algebraic-structures:case-2

## Source Refs

- source:local-completion:algebraic-structures

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:algebraic-structures. [Original offline authoring: Algebraic structures](). Locator: content/planning/local-math-completion.json · algebraic-structures. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
