---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:representation-theorems", "id": "math:concept:representation-theorems", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:representation-theorems", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "57bd73ea8150b3097ad600cb0e496c6ceb8ec49f108b97873393e53d4df21fa3"}, "purpose": "When can an abstract finite distributive lattice become a lattice of subsets?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "57bd73ea8150b3097ad600cb0e496c6ceb8ec49f108b97873393e53d4df21fa3", "status": "draft", "title": "Representation theorems", "topics": ["mathematics", "order-theory", "representation theorems"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Representation theorems

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:representation-theorems; revision 0.1.0-draft. Setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join. Expression: $a\longmapsto\{j\in J:j\le a\}$. Conditions required for a defined value (a case may test their violation): The source lattice is finite and distributive. Join-irreducibles exclude the least element. An order ideal here is a downward-closed subset, including the empty subset. Representation means operation-preserving bijection, not just equal element counts. Scope: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.

## Schema Version

0.1.0

## Id

math:concept:representation-theorems

## Slug

representation-theorems

## Type

concept

## Title

Representation theorems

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

- representation theorems

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

When can an abstract finite distributive lattice become a lattice of subsets?

## Meaning

A finite distributive lattice is isomorphic to the lattice of order ideals of its nonzero join-irreducible elements. Each element is represented by the join-irreducibles below it. The finiteness and distributivity hypotheses matter; arbitrary lattices do not have this particular representation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:partial-order
  - math:concept:lattice-distributivity
- depth:
  []

## Definition

- setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join.
- formal latex: a\longmapsto\{j\in J:j\le a\}
- signature:
  - J: poset of nonzero join-irreducible elements
  - \le: lattice or induced poset order
  - \longmapsto: is mapped to
- conditions:
  - The source lattice is finite and distributive.
  - Join-irreducibles exclude the least element.
  - An order ideal here is a downward-closed subset, including the empty subset.
  - Representation means operation-preserving bijection, not just equal element counts.
- domain notes: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:representation-theorems

## Grammar

- pronunciation: Representation theorems
- expression latex: a\longmapsto\{j\in J:j\le a\}
- formation rule: A finite distributive lattice is isomorphic to the lattice of order ideals of its nonzero join-irreducible elements. Each element is represented by the join-irreducibles below it. The finiteness and distributivity hypotheses matter; arbitrary lattices do not have this particular representation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: J
    - role: poset of nonzero join-irreducible elements
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \le
    - role: lattice or induced poset order
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \longmapsto
    - role: is mapped to
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:representation-theorems:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a\longmapsto\{j\in J:j\le a\}
      - scope ref: scope:representation-theorems
  - scopes:
    - Item:
      - id: scope:representation-theorems
      - kind: guidedConcept
      - domain condition: The source lattice is finite and distributive. Join-irreducibles exclude the least element. An order ideal here is a downward-closed subset, including the empty subset. Representation means operation-preserving bijection, not just equal element counts.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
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
  - claim: Select each nonzero j that cannot be a join of two strictly smaller elements.
  - status: author-derived guided explanation; review pending
  - conditions: The source lattice is finite and distributive. Join-irreducibles exclude the least element. An order ideal here is a downward-closed subset, including the empty subset. Representation means operation-preserving bijection, not just equal element counts.
  - derivation: j=a\vee b\implies j=a\text{ or }j=b
- Item:
  - claim: Retain the inherited order among these join-irreducibles.
  - status: author-derived guided explanation; review pending
  - conditions: The source lattice is finite and distributive. Join-irreducibles exclude the least element. An order ideal here is a downward-closed subset, including the empty subset. Representation means operation-preserving bijection, not just equal element counts.
  - derivation: J=\{a,1\}\quad\text{for }0<a<1
- Item:
  - claim: The three lower sets encode the three chain elements.
  - status: author-derived guided explanation; review pending
  - conditions: The source lattice is finite and distributive. Join-irreducibles exclude the least element. An order ideal here is a downward-closed subset, including the empty subset. Representation means operation-preserving bijection, not just equal element counts.
  - derivation: 0\mapsto\varnothing,\quad a\mapsto\{a\},\quad1\mapsto\{a,1\}

## Examples

- Item:
  - id: math:example:representation-theorems:case-1
  - title: A three-level chain
  - role: original_guided_example
  - question: A three-level chain
  - setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join.
  - assumptions:
    - Use exactly the stated case givens: Source lattice is 0 < a < 1.
  - inputs:
    - description: Source lattice is 0 < a < 1.
  - steps:
    - Item:
      - index: 1
      - expression: J=\{a,1\},\quad a<1
      - reason: List the downward-closed subsets of the two-element chain.
    - Item:
      - index: 2
      - expression: \text{order ideals are }\varnothing,\{a\},\{a,1\}
      - reason: Intersection and union reproduce minimum and maximum.
  - result:
    - conclusion: \text{order ideals are }\varnothing,\{a\},\{a,1\}
  - interpretation: Intersection and union reproduce minimum and maximum.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{order ideals are }\varnothing,\{a\},\{a,1\}
  - limits: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source lattice is finite and distributive.
    - Join-irreducibles exclude the least element.
    - An order ideal here is a downward-closed subset, including the empty subset.
    - Representation means operation-preserving bijection, not just equal element counts.
- Item:
  - id: math:example:representation-theorems:case-2
  - title: Two independent basics
  - role: original_guided_example
  - question: Two independent basics
  - setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join.
  - assumptions:
    - Use exactly the stated case givens: Source is the four-element Boolean lattice.
  - inputs:
    - description: Source is the four-element Boolean lattice.
  - steps:
    - Item:
      - index: 1
      - expression: J=\{p,q\}\text{ with }p,q\text{ incomparable}
      - reason: Enumerate all subsets of the two atoms.
    - Item:
      - index: 2
      - expression: \text{there are }2^2=4\text{ order ideals}
      - reason: Every subset of an antichain is downward closed.
  - result:
    - conclusion: \text{there are }2^2=4\text{ order ideals}
  - interpretation: Every subset of an antichain is downward closed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{there are }2^2=4\text{ order ideals}
  - limits: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source lattice is finite and distributive.
    - Join-irreducibles exclude the least element.
    - An order ideal here is a downward-closed subset, including the empty subset.
    - Representation means operation-preserving bijection, not just equal element counts.
- Item:
  - id: math:example:representation-theorems:case-3
  - title: Three independent basics
  - role: original_guided_example
  - question: Three independent basics
  - setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join.
  - assumptions:
    - Use exactly the stated case givens: Source is the power-set lattice of a three-element set.
  - inputs:
    - description: Source is the power-set lattice of a three-element set.
  - steps:
    - Item:
      - index: 1
      - expression: J\text{ consists of its three singleton sets}
      - reason: Take unions of the chosen singleton atoms.
    - Item:
      - index: 2
      - expression: \text{there are }2^3=8\text{ order ideals}
      - reason: The singleton basics reconstruct every subset.
  - result:
    - conclusion: \text{there are }2^3=8\text{ order ideals}
  - interpretation: The singleton basics reconstruct every subset.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{there are }2^3=8\text{ order ideals}
  - limits: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source lattice is finite and distributive.
    - Join-irreducibles exclude the least element.
    - An order ideal here is a downward-closed subset, including the empty subset.
    - Representation means operation-preserving bijection, not just equal element counts.
- Item:
  - id: math:example:representation-theorems:case-4
  - title: A four-level chain
  - role: original_guided_example
  - question: A four-level chain
  - setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join.
  - assumptions:
    - Use exactly the stated case givens: Source has 0 < a < b < 1.
  - inputs:
    - description: Source has 0 < a < b < 1.
  - steps:
    - Item:
      - index: 1
      - expression: J=\{a,b,1\}\text{ in a chain}
      - reason: Enforce downward closure at every selected point.
    - Item:
      - index: 2
      - expression: \text{order ideals are }\varnothing,\{a\},\{a,b\},\{a,b,1\}
      - reason: Only initial segments are permitted.
  - result:
    - conclusion: \text{order ideals are }\varnothing,\{a\},\{a,b\},\{a,b,1\}
  - interpretation: Only initial segments are permitted.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{order ideals are }\varnothing,\{a\},\{a,b\},\{a,b,1\}
  - limits: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source lattice is finite and distributive.
    - Join-irreducibles exclude the least element.
    - An order ideal here is a downward-closed subset, including the empty subset.
    - Representation means operation-preserving bijection, not just equal element counts.
- Item:
  - id: math:example:representation-theorems:case-5
  - title: A branching constraint
  - role: original_guided_example
  - question: A branching constraint
  - setting: A permissions ladder is encoded by the basic permissions it contains. Order constraints between basics determine which subsets are allowed, so the representation retains the original meet and join.
  - assumptions:
    - Use exactly the stated case givens: Take poset p < q and p < r with q,r incomparable.
  - inputs:
    - description: Take poset p < q and p < r with q,r incomparable.
  - steps:
    - Item:
      - index: 1
      - expression: \varnothing,\{p\},\{p,q\},\{p,r\},\{p,q,r\}
      - reason: List all downward-closed subsets and use intersection and union.
    - Item:
      - index: 2
      - expression: \text{these five ideals form a distributive lattice}
      - reason: Neither {q} nor {r} alone is allowed because its prerequisite p is missing.
  - result:
    - conclusion: \text{these five ideals form a distributive lattice}
  - interpretation: Neither {q} nor {r} alone is allowed because its prerequisite p is missing.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{these five ideals form a distributive lattice}
  - limits: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The source lattice is finite and distributive.
    - Join-irreducibles exclude the least element.
    - An order ideal here is a downward-closed subset, including the empty subset.
    - Representation means operation-preserving bijection, not just equal element counts.

## Glossary

- Item:
  - id: local-representation-theorems-join-irreducible-element
  - title: Join-irreducible element
  - definition: A nonzero lattice element j such that j = a join b implies j = a or j = b.
  - example: Every nonzero element of a finite chain is join-irreducible.
  - symbols:
    []
- Item:
  - id: local-representation-theorems-order-ideal-of-a-poset
  - title: Order ideal of a poset
  - definition: A downward-closed subset of a partially ordered set.
  - example: {p,q} is an order ideal when p < q and p < r.
  - symbols:
    []
- Item:
  - id: local-representation-theorems-lattice-isomorphism
  - title: Lattice isomorphism
  - definition: A bijection preserving meet and join in both directions.
  - example: Mapping a chain level to the join-irreducibles below it gives the displayed finite-chain isomorphism.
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
  - target: math:concept:lattice-distributivity
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:representation-theorems
- renderer id: representation-theorems-visual-model
- renderer version: 1
- model id: representation-theorems-visual-model
- model revision: 1
- expression id: ast:representation-theorems:expression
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
      - case-1: A three-level chain
      - case-2: Two independent basics
      - case-3: Three independent basics
      - case-4: A four-level chain
      - case-5: A branching constraint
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
  - The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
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
  - prompt: When can an abstract finite distributive lattice become a lattice of subsets?
  - answer: A finite distributive lattice is isomorphic to the lattice of order ideals of its nonzero join-irreducible elements. Each element is represented by the join-irreducibles below it. The finiteness and distributivity hypotheses matter; arbitrary lattices do not have this particular representation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A three-level chain
  - mapping: Intersection and union reproduce minimum and maximum.
  - limitations: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
  - evidence kind: constructed_example
  - example ref: math:example:representation-theorems:case-1
- Item:
  - context: Two independent basics
  - mapping: Every subset of an antichain is downward closed.
  - limitations: The finite distributive representation theorem is stated and illustrated, not proved in full. Infinite representation theorems and nondistributive lattices require different hypotheses or constructions.
  - evidence kind: constructed_example
  - example ref: math:example:representation-theorems:case-2

## Source Refs

- source:local-completion:representation-theorems

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:representation-theorems. [Original offline authoring: Representation theorems](). Locator: content/planning/local-math-completion.json · representation-theorems. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
