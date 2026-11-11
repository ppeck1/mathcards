---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:lattice-identities", "id": "math:concept:lattice-identities", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:lattice-identities", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "85236fc743dc1195899d6277a1518e131b51dab3d3723db990d5705a7403d69c"}, "purpose": "Which equations hold in every lattice, and which require distributivity?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "85236fc743dc1195899d6277a1518e131b51dab3d3723db990d5705a7403d69c", "status": "draft", "title": "Lattice identities", "topics": ["mathematics", "order-theory", "lattice identities"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Lattice identities

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:lattice-identities; revision 0.1.0-draft. Setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets. Expression: $a\wedge(a\vee b)=a,\qquad a\vee(a\wedge b)=a$. Conditions required for a defined value (a case may test their violation): An identity quantifies over every variable assignment in the stated class. Set examples use intersection for meet and union for join. The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r. Scope: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.

## Schema Version

0.1.0

## Id

math:concept:lattice-identities

## Slug

lattice-identities

## Type

concept

## Title

Lattice identities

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

- lattice identities

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

Which equations hold in every lattice, and which require distributivity?

## Meaning

A lattice identity is an equation required to hold for every substitution of its variables. Commutativity, associativity, idempotence, and absorption describe all lattices. Distributivity is an additional law: it holds in set lattices but fails in some other lattices.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:meet-join
  - math:concept:lattice-distributivity
- depth:
  []

## Definition

- setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets.
- formal latex: a\wedge(a\vee b)=a,\qquad a\vee(a\wedge b)=a
- signature:
  - \wedge: lattice meet
  - \vee: lattice join
  - 0: least element when a bounded example is specified
  - 1: greatest element in that example
- conditions:
  - An identity quantifies over every variable assignment in the stated class.
  - Set examples use intersection for meet and union for join.
  - The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
- domain notes: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:lattice-identities

## Grammar

- pronunciation: Lattice identities
- expression latex: a\wedge(a\vee b)=a,\qquad a\vee(a\wedge b)=a
- formation rule: A lattice identity is an equation required to hold for every substitution of its variables. Commutativity, associativity, idempotence, and absorption describe all lattices. Distributivity is an additional law: it holds in set lattices but fails in some other lattices.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \wedge
    - role: lattice meet
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee
    - role: lattice join
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 0
    - role: least element when a bounded example is specified
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 1
    - role: greatest element in that example
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:lattice-identities:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a\wedge(a\vee b)=a,\qquad a\vee(a\wedge b)=a
      - scope ref: scope:lattice-identities
  - scopes:
    - Item:
      - id: scope:lattice-identities
      - kind: guidedConcept
      - domain condition: An identity quantifies over every variable assignment in the stated class. Set examples use intersection for meet and union for join. The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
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
  - claim: A common part of a and a larger join is exactly a.
  - status: author-derived guided explanation; review pending
  - conditions: An identity quantifies over every variable assignment in the stated class. Set examples use intersection for meet and union for join. The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
  - derivation: a\wedge(a\vee b)=a
- Item:
  - claim: Set union and intersection satisfy distributivity.
  - status: author-derived guided explanation; review pending
  - conditions: An identity quantifies over every variable assignment in the stated class. Set examples use intersection for meet and union for join. The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
  - derivation: A\cap(B\cup C)=(A\cap B)\cup(A\cap C)
- Item:
  - claim: In the five-element three-atom lattice, the same distributive equation has unequal sides.
  - status: author-derived guided explanation; review pending
  - conditions: An identity quantifies over every variable assignment in the stated class. Set examples use intersection for meet and union for join. The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
  - derivation: p\wedge(q\vee r)=p\ne0=(p\wedge q)\vee(p\wedge r)

## Examples

- Item:
  - id: math:example:lattice-identities:case-1
  - title: Absorb a union
  - role: original_guided_example
  - question: Absorb a union
  - setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets.
  - assumptions:
    - Use exactly the stated case givens: A={r}, B={s} in a power-set lattice.
  - inputs:
    - description: A={r}, B={s} in a power-set lattice.
  - steps:
    - Item:
      - index: 1
      - expression: A\cap(A\cup B)=\{r\}\cap\{r,s\}
      - reason: Compute the intersection.
    - Item:
      - index: 2
      - expression: A\cap(A\cup B)=A
      - reason: A is already contained in its union with B.
  - result:
    - conclusion: A\cap(A\cup B)=A
  - interpretation: A is already contained in its union with B.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A\cap(A\cup B)=A
  - limits: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An identity quantifies over every variable assignment in the stated class.
    - Set examples use intersection for meet and union for join.
    - The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
- Item:
  - id: math:example:lattice-identities:case-2
  - title: Commute a join
  - role: original_guided_example
  - question: Commute a join
  - setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets.
  - assumptions:
    - Use exactly the stated case givens: A={r}, B={s}.
  - inputs:
    - description: A={r}, B={s}.
  - steps:
    - Item:
      - index: 1
      - expression: A\cup B=\{r,s\}=B\cup A
      - reason: Use membership in either set.
    - Item:
      - index: 2
      - expression: A\vee B=B\vee A
      - reason: Reversing the operands leaves the join unchanged.
  - result:
    - conclusion: A\vee B=B\vee A
  - interpretation: Reversing the operands leaves the join unchanged.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A\vee B=B\vee A
  - limits: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An identity quantifies over every variable assignment in the stated class.
    - Set examples use intersection for meet and union for join.
    - The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
- Item:
  - id: math:example:lattice-identities:case-3
  - title: Repeat a meet
  - role: original_guided_example
  - question: Repeat a meet
  - setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets.
  - assumptions:
    - Use exactly the stated case givens: A={r,s}.
  - inputs:
    - description: A={r,s}.
  - steps:
    - Item:
      - index: 1
      - expression: A\cap A=\{r,s\}
      - reason: Check membership in both identical sets.
    - Item:
      - index: 2
      - expression: A\wedge A=A
      - reason: Repeated input does not add a new restriction.
  - result:
    - conclusion: A\wedge A=A
  - interpretation: Repeated input does not add a new restriction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A\wedge A=A
  - limits: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An identity quantifies over every variable assignment in the stated class.
    - Set examples use intersection for meet and union for join.
    - The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
- Item:
  - id: math:example:lattice-identities:case-4
  - title: Distribute in sets
  - role: original_guided_example
  - question: Distribute in sets
  - setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets.
  - assumptions:
    - Use exactly the stated case givens: A={r,s}, B={r}, C={s,t}.
  - inputs:
    - description: A={r,s}, B={r}, C={s,t}.
  - steps:
    - Item:
      - index: 1
      - expression: A\cap(B\cup C)=\{r,s\},\quad(A\cap B)\cup(A\cap C)=\{r\}\cup\{s\}
      - reason: Evaluate both sides using union and intersection.
    - Item:
      - index: 2
      - expression: A\cap(B\cup C)=(A\cap B)\cup(A\cap C)
      - reason: This concrete substitution agrees with the set distributive law.
  - result:
    - conclusion: A\cap(B\cup C)=(A\cap B)\cup(A\cap C)
  - interpretation: This concrete substitution agrees with the set distributive law.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A\cap(B\cup C)=(A\cap B)\cup(A\cap C)
  - limits: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An identity quantifies over every variable assignment in the stated class.
    - Set examples use intersection for meet and union for join.
    - The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.
- Item:
  - id: math:example:lattice-identities:case-5
  - title: Distributivity can fail
  - role: original_guided_example
  - question: Distributivity can fail
  - setting: A permissions designer checks familiar set identities, then compares a five-element lattice where three incomparable middle elements behave differently from sets.
  - assumptions:
    - Use exactly the stated case givens: Use lattice 0 < p,q,r < 1, with distinct middle elements pairwise incomparable.
  - inputs:
    - description: Use lattice 0 < p,q,r < 1, with distinct middle elements pairwise incomparable.
  - steps:
    - Item:
      - index: 1
      - expression: q\vee r=1,\quad p\wedge q=p\wedge r=0
      - reason: Use the least upper and greatest lower bounds in the specified order.
    - Item:
      - index: 2
      - expression: p\wedge(q\vee r)=p\ne0=(p\wedge q)\vee(p\wedge r)
      - reason: This one substitution disproves a universal distributivity claim for all lattices.
  - result:
    - conclusion: p\wedge(q\vee r)=p\ne0=(p\wedge q)\vee(p\wedge r)
  - interpretation: This one substitution disproves a universal distributivity claim for all lattices.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: p\wedge(q\vee r)=p\ne0=(p\wedge q)\vee(p\wedge r)
  - limits: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An identity quantifies over every variable assignment in the stated class.
    - Set examples use intersection for meet and union for join.
    - The nondistributive example has zero, one, and three distinct incomparable atoms p,q,r.

## Glossary

- Item:
  - id: local-lattice-identities-lattice-identity
  - title: Lattice identity
  - definition: An equation holding under every substitution in the specified lattice class.
  - example: Absorption holds in every lattice.
  - symbols:
    []
- Item:
  - id: local-lattice-identities-distributive-lattice
  - title: Distributive lattice
  - definition: A lattice satisfying the meet-over-join and equivalently join-over-meet distributive law.
  - example: Every power-set lattice is distributive.
  - symbols:
    []
- Item:
  - id: local-lattice-identities-counterexample-substitution
  - title: Counterexample substitution
  - definition: One variable assignment making a proposed identity fail.
  - example: The three incomparable middle elements refute distributivity in the five-element lattice.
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

- component id: component:lattice-identities
- renderer id: lattice-identities-visual-model
- renderer version: 1
- model id: lattice-identities-visual-model
- model revision: 1
- expression id: ast:lattice-identities:expression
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
      - case-1: Absorb a union
      - case-2: Commute a join
      - case-3: Repeat a meet
      - case-4: Distribute in sets
      - case-5: Distributivity can fail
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
  - Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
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
  - prompt: Which equations hold in every lattice, and which require distributivity?
  - answer: A lattice identity is an equation required to hold for every substitution of its variables. Commutativity, associativity, idempotence, and absorption describe all lattices. Distributivity is an additional law: it holds in set lattices but fails in some other lattices.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Absorb a union
  - mapping: A is already contained in its union with B.
  - limitations: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
  - evidence kind: constructed_example
  - example ref: math:example:lattice-identities:case-1
- Item:
  - context: Commute a join
  - mapping: Reversing the operands leaves the join unchanged.
  - limitations: Checking a finite selection of examples does not prove a universal identity. The set law is a stated general property; the last example is an exact disproof of a broader claim.
  - evidence kind: constructed_example
  - example ref: math:example:lattice-identities:case-2

## Source Refs

- source:local-completion:lattice-identities

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:lattice-identities. [Original offline authoring: Lattice identities](). Locator: content/planning/local-math-completion.json · lattice-identities. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
