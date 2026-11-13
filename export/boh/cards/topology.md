---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:topology", "id": "math:concept:topology", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:topology", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "335b507eba2ccce0c8478e1d01f0c9632676550807721ff26a4cb79cf7bc0678"}, "purpose": "How can a space specify which distinctions count as neighborhoods?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "335b507eba2ccce0c8478e1d01f0c9632676550807721ff26a4cb79cf7bc0678", "status": "draft", "title": "Topology", "topics": ["mathematics", "geometry", "topology"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Topology

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:topology; revision 0.1.0-draft. Setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them. Expression: $\varnothing,X\in\mathcal T,\quad\bigcup_{i\in I}U_i\in\mathcal T,\quad U\cap V\in\mathcal T$. Conditions required for a defined value (a case may test their violation): Arbitrary unions and finite intersections must both be checked. In a finite example, every possible union reduces to one of finitely many distinct subfamilies. Preimage notation does not assume the map is invertible. The sensor story is an abstract state model rather than a claim about metric physical neighborhoods. Scope: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.

## Schema Version

0.1.0

## Id

math:concept:topology

## Slug

topology

## Type

concept

## Title

Topology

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

- topology

## Branches

- geometry

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a space specify which distinctions count as neighborhoods?

## Meaning

A topology is a collection of subsets called open sets that includes the empty set and the whole space, is closed under arbitrary unions, and under finite intersections. Continuity means that preimages of open sets are open. Finite examples make these rules exact without pretending that every topology comes from a distance.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:set
  - math:concept:open-set
- depth:
  []

## Definition

- setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them.
- formal latex: \varnothing,X\in\mathcal T,\quad\bigcup_{i\in I}U_i\in\mathcal T,\quad U\cap V\in\mathcal T
- signature:
  - X: underlying point set
  - \mathcal T: specified collection of open subsets of X
  - U: an open subset
  - V: a second open subset
  - I: arbitrary indexing set for a family of open sets
  - U i: open set with index i
  - \bigcup: union over the indexed family
  - f: map between the stated topological spaces
  - f^{-1}(U): preimage of U under f, not necessarily an inverse function
  - Y: target point set in the continuous-map example
  - \mathcal P(X): power set of X
  - a: first point label in the finite examples
  - b: second finite point label
  - c: third point label where the underlying set has three points
- conditions:
  - Arbitrary unions and finite intersections must both be checked.
  - In a finite example, every possible union reduces to one of finitely many distinct subfamilies.
  - Preimage notation does not assume the map is invertible.
  - The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
- domain notes: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:topology

## Grammar

- pronunciation: Topology
- expression latex: \varnothing,X\in\mathcal T,\quad\bigcup_{i\in I}U_i\in\mathcal T,\quad U\cap V\in\mathcal T
- formation rule: A topology is a collection of subsets called open sets that includes the empty set and the whole space, is closed under arbitrary unions, and under finite intersections. Continuity means that preimages of open sets are open. Finite examples make these rules exact without pretending that every topology comes from a distance.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: X
    - role: underlying point set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathcal T
    - role: specified collection of open subsets of X
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U
    - role: an open subset
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V
    - role: a second open subset
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: I
    - role: arbitrary indexing set for a family of open sets
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U_i
    - role: open set with index i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bigcup
    - role: union over the indexed family
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f
    - role: map between the stated topological spaces
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f^{-1}(U)
    - role: preimage of U under f, not necessarily an inverse function
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Y
    - role: target point set in the continuous-map example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathcal P(X)
    - role: power set of X
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: first point label in the finite examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: second finite point label
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c
    - role: third point label where the underlying set has three points
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:topology:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \varnothing,X\in\mathcal T,\quad\bigcup_{i\in I}U_i\in\mathcal T,\quad U\cap V\in\mathcal T
      - scope ref: scope:topology
  - scopes:
    - Item:
      - id: scope:topology
      - kind: guidedConcept
      - domain condition: Arbitrary unions and finite intersections must both be checked. In a finite example, every possible union reduces to one of finitely many distinct subfamilies. Preimage notation does not assume the map is invertible. The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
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
  - claim: For X={a,b,c}, choose the nested open-set collection.
  - status: author-derived guided explanation; review pending
  - conditions: Arbitrary unions and finite intersections must both be checked. In a finite example, every possible union reduces to one of finitely many distinct subfamilies. Preimage notation does not assume the map is invertible. The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
  - derivation: \mathcal T=\{\varnothing,\{a\},\{a,b\},X\}
- Item:
  - claim: Unions and intersections of nested members select an existing larger or smaller member.
  - status: author-derived guided explanation; review pending
  - conditions: Arbitrary unions and finite intersections must both be checked. In a finite example, every possible union reduces to one of finitely many distinct subfamilies. Preimage notation does not assume the map is invertible. The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
  - derivation: \{a\}\cup\{a,b\}=\{a,b\},\quad\{a\}\cap\{a,b\}=\{a\}
- Item:
  - claim: A map is continuous exactly when every target open set pulls back to a source open set.
  - status: author-derived guided explanation; review pending
  - conditions: Arbitrary unions and finite intersections must both be checked. In a finite example, every possible union reduces to one of finitely many distinct subfamilies. Preimage notation does not assume the map is invertible. The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
  - derivation: U\text{ open in target}\implies f^{-1}(U)\text{ open in source}

## Examples

- Item:
  - id: math:example:topology:case-1
  - title: A discrete two-point space
  - role: original_guided_example
  - question: A discrete two-point space
  - setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them.
  - assumptions:
    - Use exactly the stated case givens: X={a,b}; declare every subset open.
  - inputs:
    - description: X={a,b}; declare every subset open.
  - steps:
    - Item:
      - index: 1
      - expression: \mathcal T=\{\varnothing,\{a\},\{b\},X\}
      - reason: Use the entire power set.
    - Item:
      - index: 2
      - expression: \mathcal T=\mathcal P(X)
      - reason: Every union and intersection is a subset of X and remains open.
  - result:
    - conclusion: \mathcal T=\mathcal P(X)
  - interpretation: Every union and intersection is a subset of X and remains open.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \mathcal T=\mathcal P(X)
  - limits: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Arbitrary unions and finite intersections must both be checked.
    - In a finite example, every possible union reduces to one of finitely many distinct subfamilies.
    - Preimage notation does not assume the map is invertible.
    - The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
- Item:
  - id: math:example:topology:case-2
  - title: An indiscrete two-point space
  - role: original_guided_example
  - question: An indiscrete two-point space
  - setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them.
  - assumptions:
    - Use exactly the stated case givens: X={a,b}; declare only empty and X open.
  - inputs:
    - description: X={a,b}; declare only empty and X open.
  - steps:
    - Item:
      - index: 1
      - expression: \varnothing\cup X=X,\quad\varnothing\cap X=\varnothing
      - reason: Check the possible distinct unions and intersections.
    - Item:
      - index: 2
      - expression: \mathcal T=\{\varnothing,X\}\text{ is a topology}
      - reason: Every family consists only of these two choices.
  - result:
    - conclusion: \mathcal T=\{\varnothing,X\}\text{ is a topology}
  - interpretation: Every family consists only of these two choices.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \mathcal T=\{\varnothing,X\}\text{ is a topology}
  - limits: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Arbitrary unions and finite intersections must both be checked.
    - In a finite example, every possible union reduces to one of finitely many distinct subfamilies.
    - Preimage notation does not assume the map is invertible.
    - The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
- Item:
  - id: math:example:topology:case-3
  - title: Nested observations
  - role: original_guided_example
  - question: Nested observations
  - setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them.
  - assumptions:
    - Use exactly the stated case givens: X={a,b,c}; use empty,{a},{a,b},X.
  - inputs:
    - description: X={a,b,c}; use empty,{a},{a,b},X.
  - steps:
    - Item:
      - index: 1
      - expression: \{a\}\subset\{a,b\}\subset X
      - reason: Use nesting; also include the empty union and the whole-space empty intersection.
    - Item:
      - index: 2
      - expression: \text{all unions and finite intersections stay in }\mathcal T
      - reason: The largest or smallest selected member supplies each nonempty finite-family result.
  - result:
    - conclusion: \text{all unions and finite intersections stay in }\mathcal T
  - interpretation: The largest or smallest selected member supplies each nonempty finite-family result.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{all unions and finite intersections stay in }\mathcal T
  - limits: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Arbitrary unions and finite intersections must both be checked.
    - In a finite example, every possible union reduces to one of finitely many distinct subfamilies.
    - Preimage notation does not assume the map is invertible.
    - The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
- Item:
  - id: math:example:topology:case-4
  - title: A proposed topology fails
  - role: original_guided_example
  - question: A proposed topology fails
  - setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them.
  - assumptions:
    - Use exactly the stated case givens: X={a,b,c}; candidate collection empty,{a},{b},X.
  - inputs:
    - description: X={a,b,c}; candidate collection empty,{a},{b},X.
  - steps:
    - Item:
      - index: 1
      - expression: \{a\}\cup\{b\}=\{a,b\}
      - reason: Combine the two listed singleton opens.
    - Item:
      - index: 2
      - expression: \{a,b\}\notin\mathcal T
      - reason: A single missing union disproves the topology rule.
  - result:
    - conclusion: \{a,b\}\notin\mathcal T
  - interpretation: A single missing union disproves the topology rule.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \{a,b\}\notin\mathcal T
  - limits: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Arbitrary unions and finite intersections must both be checked.
    - In a finite example, every possible union reduces to one of finitely many distinct subfamilies.
    - Preimage notation does not assume the map is invertible.
    - The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.
- Item:
  - id: math:example:topology:case-5
  - title: A continuous coarse map
  - role: original_guided_example
  - question: A continuous coarse map
  - setting: A sensor distinguishes three possible states. Its declared observable groups act as open sets; test whether combining observations gives another allowed group and how a map between state spaces respects them.
  - assumptions:
    - Use exactly the stated case givens: Source X={a,b} has the discrete topology; target Y={0,1} has only empty and Y open; f(a)=0,f(b)=1.
  - inputs:
    - description: Source X={a,b} has the discrete topology; target Y={0,1} has only empty and Y open; f(a)=0,f(b)=1.
  - steps:
    - Item:
      - index: 1
      - expression: f^{-1}(\varnothing)=\varnothing,\quad f^{-1}(Y)=X
      - reason: List every target open set and calculate its preimage.
    - Item:
      - index: 2
      - expression: f\text{ is continuous}
      - reason: Both target open sets have open preimages.
  - result:
    - conclusion: f\text{ is continuous}
  - interpretation: Both target open sets have open preimages.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: f\text{ is continuous}
  - limits: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Arbitrary unions and finite intersections must both be checked.
    - In a finite example, every possible union reduces to one of finitely many distinct subfamilies.
    - Preimage notation does not assume the map is invertible.
    - The sensor story is an abstract state model rather than a claim about metric physical neighborhoods.

## Glossary

- Item:
  - id: local-preparation-topology-topology
  - title: Topology
  - definition: A collection of open subsets satisfying the empty-set, whole-space, union, and finite-intersection rules.
  - example: The nested four-member collection is a topology on three points.
  - symbols:
    []
- Item:
  - id: local-preparation-topology-preimage
  - title: Preimage
  - definition: The source points whose images belong to a specified target subset.
  - example: The preimage of the whole target is the whole source.
  - symbols:
    []
- Item:
  - id: local-preparation-topology-continuity-by-open-sets
  - title: Continuity by open sets
  - definition: The requirement that the preimage of every target open set is open in the source.
  - example: Every map into an indiscrete target is continuous.
  - symbols:
    []
- Item:
  - id: local-preparation-topology-indiscrete-topology
  - title: Indiscrete topology
  - definition: The topology containing only the empty set and the whole space.
  - example: Its two opens cannot distinguish individual points.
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
  - target: math:concept:set
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:open-set
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:topology
- renderer id: topology-visual-model
- renderer version: 1
- model id: topology-visual-model
- model revision: 1
- expression id: ast:topology:expression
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
      - case-1: A discrete two-point space
      - case-2: An indiscrete two-point space
      - case-3: Nested observations
      - case-4: A proposed topology fails
      - case-5: A continuous coarse map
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
  - These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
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
  - prompt: How can a space specify which distinctions count as neighborhoods?
  - answer: A topology is a collection of subsets called open sets that includes the empty set and the whole space, is closed under arbitrary unions, and under finite intersections. Continuity means that preimages of open sets are open. Finite examples make these rules exact without pretending that every topology comes from a distance.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A discrete two-point space
  - mapping: Every union and intersection is a subset of X and remains open.
  - limitations: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
  - evidence kind: constructed_example
  - example ref: math:example:topology:case-1
- Item:
  - context: An indiscrete two-point space
  - mapping: Every family consists only of these two choices.
  - limitations: These finite checks do not classify surfaces or prove general representation theorems. A topology need not come from a metric.
  - evidence kind: constructed_example
  - example ref: math:example:topology:case-2

## Source Refs

- source:local-completion:topology

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:topology. [Original offline authoring: Topology](). Locator: content/planning/local-math-preparation-completion.json · topology. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
