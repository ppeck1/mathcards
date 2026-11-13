---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:duality", "id": "math:concept:duality", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:duality", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cefb470fb4dcd6e431329e50b6ad309d533d3fb4e039e887e5d9e84d5dc8a278"}, "purpose": "What survives when every order comparison is reversed?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cefb470fb4dcd6e431329e50b6ad309d533d3fb4e039e887e5d9e84d5dc8a278", "status": "draft", "title": "Duality", "topics": ["mathematics", "order-theory", "duality"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Duality

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:duality; revision 0.1.0-draft. Setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse. Expression: $x\le_D y\iff y\le_L x,\qquad x\wedge_D y=x\vee_L y$. Conditions required for a defined value (a case may test their violation): The underlying set remains the same. All order and operation subscripts must be interpreted in the indicated structure. In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order. Dualizing twice restores the original order. Scope: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.

## Schema Version

0.1.0

## Id

math:concept:duality

## Slug

duality

## Type

concept

## Title

Duality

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

- duality

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

What survives when every order comparison is reversed?

## Meaning

The order dual keeps the same elements and reverses every comparison. A lattice dual swaps meet with join and bottom with top. A valid lattice identity therefore has a dual identity obtained by making those swaps consistently; this does not change ordinary numeric order outside the declared lattice model.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:partial-order
  - math:concept:meet-join
  - math:concept:ideals-and-filters
- depth:
  []

## Definition

- setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse.
- formal latex: x\le_D y\iff y\le_L x,\qquad x\wedge_D y=x\vee_L y
- signature:
  - L: original lattice or poset
  - D: its order dual on the same elements
  - x: an element of the shared underlying set
  - y: another element
  - \le L: original order
  - \le D: reversed dual order
  - \wedge D: meet in the dual, equal to original join
  - \vee L: join in the original
  - \wedge L: meet in the original
  - \vee D: join in the dual
  - 0 L: original least element
  - 1 L: original greatest element
  - 0 D: dual least element
  - 1 D: dual greatest element
  - a: middle element of the three-element chain example
  - b: second element in the absorption identity
  - A: first subset in the power-set example
  - B: second subset in that example
  - E: order dual of D in the double-reversal example
  - \le E: order in the second dual E
  - < L: strict order in the original lattice L
  - < D: strict order in its dual D
  - \wedge: lattice meet in the absorption identity
  - \vee: lattice join in the absorption identity
  - I: principal ideal in L, read as a principal filter in D
- conditions:
  - The underlying set remains the same.
  - All order and operation subscripts must be interpreted in the indicated structure.
  - In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order.
  - Dualizing twice restores the original order.
- domain notes: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:duality

## Grammar

- pronunciation: Duality
- expression latex: x\le_D y\iff y\le_L x,\qquad x\wedge_D y=x\vee_L y
- formation rule: The order dual keeps the same elements and reverses every comparison. A lattice dual swaps meet with join and bottom with top. A valid lattice identity therefore has a dual identity obtained by making those swaps consistently; this does not change ordinary numeric order outside the declared lattice model.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: L
    - role: original lattice or poset
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: D
    - role: its order dual on the same elements
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: an element of the shared underlying set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y
    - role: another element
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \le_L
    - role: original order
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \le_D
    - role: reversed dual order
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \wedge_D
    - role: meet in the dual, equal to original join
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee_L
    - role: join in the original
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \wedge_L
    - role: meet in the original
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee_D
    - role: join in the dual
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 0_L
    - role: original least element
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 1_L
    - role: original greatest element
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 0_D
    - role: dual least element
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 1_D
    - role: dual greatest element
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: middle element of the three-element chain example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: second element in the absorption identity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: first subset in the power-set example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: second subset in that example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E
    - role: order dual of D in the double-reversal example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \le_E
    - role: order in the second dual E
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: <_L
    - role: strict order in the original lattice L
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: <_D
    - role: strict order in its dual D
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \wedge
    - role: lattice meet in the absorption identity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee
    - role: lattice join in the absorption identity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: I
    - role: principal ideal in L, read as a principal filter in D
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:duality:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x\le_D y\iff y\le_L x,\qquad x\wedge_D y=x\vee_L y
      - scope ref: scope:duality
  - scopes:
    - Item:
      - id: scope:duality
      - kind: guidedConcept
      - domain condition: The underlying set remains the same. All order and operation subscripts must be interpreted in the indicated structure. In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order. Dualizing twice restores the original order.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.

## Properties

- Item:
  - claim: The original chain is zero below a below one.
  - status: author-derived guided explanation; review pending
  - conditions: The underlying set remains the same. All order and operation subscripts must be interpreted in the indicated structure. In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order. Dualizing twice restores the original order.
  - derivation: 0_L <_L a <_L 1_L
- Item:
  - claim: Original one is least in the reversed order.
  - status: author-derived guided explanation; review pending
  - conditions: The underlying set remains the same. All order and operation subscripts must be interpreted in the indicated structure. In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order. Dualizing twice restores the original order.
  - derivation: 0_D=1_L,\quad1_D=0_L
- Item:
  - claim: The least upper bound in the original becomes the greatest lower bound in the dual.
  - status: author-derived guided explanation; review pending
  - conditions: The underlying set remains the same. All order and operation subscripts must be interpreted in the indicated structure. In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order. Dualizing twice restores the original order.
  - derivation: x\wedge_D y=x\vee_L y

## Examples

- Item:
  - id: math:example:duality:case-1
  - title: Reverse a chain
  - role: original_guided_example
  - question: Reverse a chain
  - setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse.
  - assumptions:
    - Use exactly the stated case givens: Original L is 0 < a < 1.
  - inputs:
    - description: Original L is 0 < a < 1.
  - steps:
    - Item:
      - index: 1
      - expression: 1_L <_D a <_D 0_L
      - reason: Apply the definition of dual order.
    - Item:
      - index: 2
      - expression: 0_D=1_L,\quad1_D=0_L
      - reason: The same three elements have reversed order roles.
  - result:
    - conclusion: 0_D=1_L,\quad1_D=0_L
  - interpretation: The same three elements have reversed order roles.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0_D=1_L,\quad1_D=0_L
  - limits: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The underlying set remains the same.
    - All order and operation subscripts must be interpreted in the indicated structure.
    - In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order.
    - Dualizing twice restores the original order.
- Item:
  - id: math:example:duality:case-2
  - title: An upper bound becomes a lower bound
  - role: original_guided_example
  - question: An upper bound becomes a lower bound
  - setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse.
  - assumptions:
    - Use exactly the stated case givens: L is the power set of {r,s}, A={r}, B={s}.
  - inputs:
    - description: L is the power set of {r,s}, A={r}, B={s}.
  - steps:
    - Item:
      - index: 1
      - expression: A\vee_L B=\{r,s\}
      - reason: Swap the bound problem while retaining the elements.
    - Item:
      - index: 2
      - expression: A\wedge_D B=\{r,s\}
      - reason: Union is the dual meet because the order is reverse inclusion.
  - result:
    - conclusion: A\wedge_D B=\{r,s\}
  - interpretation: Union is the dual meet because the order is reverse inclusion.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A\wedge_D B=\{r,s\}
  - limits: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The underlying set remains the same.
    - All order and operation subscripts must be interpreted in the indicated structure.
    - In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order.
    - Dualizing twice restores the original order.
- Item:
  - id: math:example:duality:case-3
  - title: Dualize an identity
  - role: original_guided_example
  - question: Dualize an identity
  - setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse.
  - assumptions:
    - Use exactly the stated case givens: Start from absorption a meet (a join b) = a.
  - inputs:
    - description: Start from absorption a meet (a join b) = a.
  - steps:
    - Item:
      - index: 1
      - expression: a\wedge(a\vee b)=a
      - reason: Apply the duality principle to a lattice identity.
    - Item:
      - index: 2
      - expression: a\vee(a\wedge b)=a
      - reason: The dual identity swaps every meet and join consistently.
  - result:
    - conclusion: a\vee(a\wedge b)=a
  - interpretation: The dual identity swaps every meet and join consistently.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a\vee(a\wedge b)=a
  - limits: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The underlying set remains the same.
    - All order and operation subscripts must be interpreted in the indicated structure.
    - In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order.
    - Dualizing twice restores the original order.
- Item:
  - id: math:example:duality:case-4
  - title: An ideal becomes a filter
  - role: original_guided_example
  - question: An ideal becomes a filter
  - setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse.
  - assumptions:
    - Use exactly the stated case givens: L is 0 < a < 1; I={0,a}.
  - inputs:
    - description: L is 0 < a < 1; I={0,a}.
  - steps:
    - Item:
      - index: 1
      - expression: I=\{x:x\le_L a\}=\{x:a\le_D x\}
      - reason: Reverse the inequality defining its members.
    - Item:
      - index: 2
      - expression: I\text{ is the principal filter of }a\text{ in }D
      - reason: A downward set in the original is upward in the dual, with the closure law also reversed.
  - result:
    - conclusion: I\text{ is the principal filter of }a\text{ in }D
  - interpretation: A downward set in the original is upward in the dual, with the closure law also reversed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: I\text{ is the principal filter of }a\text{ in }D
  - limits: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The underlying set remains the same.
    - All order and operation subscripts must be interpreted in the indicated structure.
    - In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order.
    - Dualizing twice restores the original order.
- Item:
  - id: math:example:duality:case-5
  - title: Reverse twice
  - role: original_guided_example
  - question: Reverse twice
  - setting: A permissions ladder is viewed first from weaker to stronger and then from stronger to weaker. The elements stay put while the meanings of lower, upper, common bound, and combined bound reverse.
  - assumptions:
    - Use exactly the stated case givens: Let D be the order dual of L, and E the order dual of D; start with any original comparison x <= y.
  - inputs:
    - description: Let D be the order dual of L, and E the order dual of D; start with any original comparison x <= y.
  - steps:
    - Item:
      - index: 1
      - expression: x\le_E y\iff y\le_D x\iff x\le_L y
      - reason: Apply the dual definition at each reversal.
    - Item:
      - index: 2
      - expression: E=L\text{ as ordered structures}
      - reason: Two reversals restore every comparison, not just the element count.
  - result:
    - conclusion: E=L\text{ as ordered structures}
  - interpretation: Two reversals restore every comparison, not just the element count.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: E=L\text{ as ordered structures}
  - limits: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The underlying set remains the same.
    - All order and operation subscripts must be interpreted in the indicated structure.
    - In the chain example zero and one are lattice-bound labels; reversing the lattice is not reversing the usual real-number order.
    - Dualizing twice restores the original order.

## Glossary

- Item:
  - id: local-preparation-duality-order-dual
  - title: Order dual
  - definition: The same underlying set equipped with the reversed partial order.
  - example: The chain zero below a below one becomes one below a below zero in the dual order.
  - symbols:
    []
- Item:
  - id: local-preparation-duality-dual-identity
  - title: Dual identity
  - definition: An identity obtained by consistently exchanging meet and join, and bounds when present.
  - example: The two absorption identities are dual.
  - symbols:
    []
- Item:
  - id: local-preparation-duality-dual-bounds
  - title: Dual bounds
  - definition: The bottom and top of the reversed order, which are the original top and bottom.
  - example: Original one becomes dual zero.
  - symbols:
    []
- Item:
  - id: local-preparation-duality-dual-closure
  - title: Dual closure
  - definition: The exchange of downward/join closure with upward/meet closure under order reversal.
  - example: An original ideal becomes a dual filter.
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
  - target: math:concept:partial-order
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:meet-join
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:ideals-and-filters
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:duality
- renderer id: duality-visual-model
- renderer version: 1
- model id: duality-visual-model
- model revision: 1
- expression id: ast:duality:expression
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
      - case-1: Reverse a chain
      - case-2: An upper bound becomes a lower bound
      - case-3: Dualize an identity
      - case-4: An ideal becomes a filter
      - case-5: Reverse twice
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
  - Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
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
  - prompt: What survives when every order comparison is reversed?
  - answer: The order dual keeps the same elements and reverses every comparison. A lattice dual swaps meet with join and bottom with top. A valid lattice identity therefore has a dual identity obtained by making those swaps consistently; this does not change ordinary numeric order outside the declared lattice model.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Reverse a chain
  - mapping: The same three elements have reversed order roles.
  - limitations: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
  - evidence kind: constructed_example
  - example ref: math:example:duality:case-1
- Item:
  - context: An upper bound becomes a lower bound
  - mapping: Union is the dual meet because the order is reverse inclusion.
  - limitations: Order duality is one specific duality construction. It does not identify all uses of duality in vector spaces, topology, or optimization.
  - evidence kind: constructed_example
  - example ref: math:example:duality:case-2

## Source Refs

- source:local-completion:duality

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:duality. [Original offline authoring: Duality](). Locator: content/planning/local-math-preparation-completion.json · duality. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
