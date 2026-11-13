---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:combinatorial-designs", "id": "math:concept:combinatorial-designs", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:combinatorial-designs", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ebf08a12a769982786af768c997ee41da40cf8f22373d8327f6bf21699623514"}, "purpose": "How can groups be arranged so each pair meets equally often?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ebf08a12a769982786af768c997ee41da40cf8f22373d8327f6bf21699623514", "status": "draft", "title": "Combinatorial designs", "topics": ["mathematics", "discrete-mathematics", "combinatorial designs"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Combinatorial designs

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:combinatorial-designs; revision 0.1.0-draft. Setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list. Expression: $bk=vr,\qquad r(k-1)=\lambda times (v-1)$. Conditions required for a defined value (a case may test their violation): Use a finite 2-design with v > k >= 2. Every distinct pair must have the same positive coverage lambda. Derived b and r must be integers. Satisfying the counting equations alone need not construct a design. Scope: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.

## Schema Version

0.1.0

## Id

math:concept:combinatorial-designs

## Slug

combinatorial-designs

## Type

concept

## Title

Combinatorial designs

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

- combinatorial designs

## Branches

- discrete-mathematics

## Expressive Job

- describe
- relate
- reason

## Purpose

How can groups be arranged so each pair meets equally often?

## Meaning

A balanced incomplete block design places v points in b blocks of equal size k so that every distinct pair occurs in exactly lambda blocks. Each point then occurs in r blocks, with bk = vr and r(k - 1) = lambda times (v - 1). These equations are necessary counting constraints, not a general existence test.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:binomial-coefficient
  - math:concept:set
- depth:
  []

## Definition

- setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list.
- formal latex: bk=vr,\qquad r(k-1)=\lambda times (v-1)
- signature:
  - v: number of points
  - b: number of blocks
  - k: points in each block
  - r: blocks containing each point
  - \lambda: blocks containing each distinct pair
  - \binom{k}{2}: number of unordered point pairs inside one block of size k
  - \binom{v}{2}: number of unordered point pairs among all v points
  - \binom{3}{2}: three unordered pairs in a three-point block
  - \binom{7}{2}: twenty-one unordered pairs among seven points
- conditions:
  - Use a finite 2-design with v > k >= 2.
  - Every distinct pair must have the same positive coverage lambda.
  - Derived b and r must be integers.
  - Satisfying the counting equations alone need not construct a design.
- domain notes: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:combinatorial-designs

## Grammar

- pronunciation: Combinatorial designs
- expression latex: bk=vr,\qquad r(k-1)=\lambda times (v-1)
- formation rule: A balanced incomplete block design places v points in b blocks of equal size k so that every distinct pair occurs in exactly lambda blocks. Each point then occurs in r blocks, with bk = vr and r(k - 1) = lambda times (v - 1). These equations are necessary counting constraints, not a general existence test.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: v
    - role: number of points
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: number of blocks
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k
    - role: points in each block
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r
    - role: blocks containing each point
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \lambda
    - role: blocks containing each distinct pair
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \binom{k}{2}
    - role: number of unordered point pairs inside one block of size k
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \binom{v}{2}
    - role: number of unordered point pairs among all v points
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \binom{3}{2}
    - role: three unordered pairs in a three-point block
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \binom{7}{2}
    - role: twenty-one unordered pairs among seven points
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:combinatorial-designs:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: bk=vr,\qquad r(k-1)=\lambda times (v-1)
      - scope ref: scope:combinatorial-designs
  - scopes:
    - Item:
      - id: scope:combinatorial-designs
      - kind: guidedConcept
      - domain condition: Use a finite 2-design with v > k >= 2. Every distinct pair must have the same positive coverage lambda. Derived b and r must be integers. Satisfying the counting equations alone need not construct a design.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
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
  - claim: Counting person-block memberships by blocks and by people gives the same total.
  - status: author-derived guided explanation; review pending
  - conditions: Use a finite 2-design with v > k >= 2. Every distinct pair must have the same positive coverage lambda. Derived b and r must be integers. Satisfying the counting equations alone need not construct a design.
  - derivation: bk=vr
- Item:
  - claim: For one person, its r groups supply k - 1 partner slots each.
  - status: author-derived guided explanation; review pending
  - conditions: Use a finite 2-design with v > k >= 2. Every distinct pair must have the same positive coverage lambda. Derived b and r must be integers. Satisfying the counting equations alone need not construct a design.
  - derivation: r(k-1)=\lambda times (v-1)
- Item:
  - claim: Every pair must occur the required number of times, not just the total count.
  - status: author-derived guided explanation; review pending
  - conditions: Use a finite 2-design with v > k >= 2. Every distinct pair must have the same positive coverage lambda. Derived b and r must be integers. Satisfying the counting equations alone need not construct a design.
  - derivation: b\binom{k}{2}=\lambda\binom{v}{2}

## Examples

- Item:
  - id: math:example:combinatorial-designs:case-1
  - title: Three people in pairs
  - role: original_guided_example
  - question: Three people in pairs
  - setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list.
  - assumptions:
    - Use exactly the stated case givens: Blocks {1,2}, {1,3}, {2,3}.
  - inputs:
    - description: Blocks {1,2}, {1,3}, {2,3}.
  - steps:
    - Item:
      - index: 1
      - expression: v=3,\ k=2,\ \lambda=1,\ r=2
      - reason: Enumerate all three pairs and their blocks.
    - Item:
      - index: 2
      - expression: b=3,\quad bk=vr=6
      - reason: Every pair occurs exactly once.
  - result:
    - conclusion: b=3,\quad bk=vr=6
  - interpretation: Every pair occurs exactly once.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: b=3,\quad bk=vr=6
  - limits: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use a finite 2-design with v > k >= 2.
    - Every distinct pair must have the same positive coverage lambda.
    - Derived b and r must be integers.
    - Satisfying the counting equations alone need not construct a design.
- Item:
  - id: math:example:combinatorial-designs:case-2
  - title: Four people in pairs
  - role: original_guided_example
  - question: Four people in pairs
  - setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list.
  - assumptions:
    - Use exactly the stated case givens: Use every two-person subset of four people.
  - inputs:
    - description: Use every two-person subset of four people.
  - steps:
    - Item:
      - index: 1
      - expression: r=\lambda times (v-1)/(k-1)=3
      - reason: Compute the membership counts and enumerate all six pairs.
    - Item:
      - index: 2
      - expression: b=vr/k=6
      - reason: Each person meets the other three once.
  - result:
    - conclusion: b=vr/k=6
  - interpretation: Each person meets the other three once.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: b=vr/k=6
  - limits: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use a finite 2-design with v > k >= 2.
    - Every distinct pair must have the same positive coverage lambda.
    - Derived b and r must be integers.
    - Satisfying the counting equations alone need not construct a design.
- Item:
  - id: math:example:combinatorial-designs:case-3
  - title: Seven triple groups
  - role: original_guided_example
  - question: Seven triple groups
  - setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list.
  - assumptions:
    - Use exactly the stated case givens: Use blocks 123, 145, 167, 246, 257, 347, 356.
  - inputs:
    - description: Use blocks 123, 145, 167, 246, 257, 347, 356.
  - steps:
    - Item:
      - index: 1
      - expression: v=7,\ k=3,\ \lambda=1,\ r=3
      - reason: Check pair coverage in addition to the counting equality.
    - Item:
      - index: 2
      - expression: b=7,\quad7\binom{3}{2}=21=\binom{7}{2}
      - reason: Inspection of the listed blocks confirms each pair once.
  - result:
    - conclusion: b=7,\quad7\binom{3}{2}=21=\binom{7}{2}
  - interpretation: Inspection of the listed blocks confirms each pair once.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: b=7,\quad7\binom{3}{2}=21=\binom{7}{2}
  - limits: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use a finite 2-design with v > k >= 2.
    - Every distinct pair must have the same positive coverage lambda.
    - Derived b and r must be integers.
    - Satisfying the counting equations alone need not construct a design.
- Item:
  - id: math:example:combinatorial-designs:case-4
  - title: All triples of four
  - role: original_guided_example
  - question: All triples of four
  - setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list.
  - assumptions:
    - Use exactly the stated case givens: Use 123, 124, 134, 234.
  - inputs:
    - description: Use 123, 124, 134, 234.
  - steps:
    - Item:
      - index: 1
      - expression: v=4,\ k=3,\ \lambda=2,\ r=3
      - reason: Count its two possible third members.
    - Item:
      - index: 2
      - expression: b=4,\quad bk=vr=12
      - reason: Each pair is completed by either of the other two people.
  - result:
    - conclusion: b=4,\quad bk=vr=12
  - interpretation: Each pair is completed by either of the other two people.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: b=4,\quad bk=vr=12
  - limits: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use a finite 2-design with v > k >= 2.
    - Every distinct pair must have the same positive coverage lambda.
    - Derived b and r must be integers.
    - Satisfying the counting equations alone need not construct a design.
- Item:
  - id: math:example:combinatorial-designs:case-5
  - title: A schedule ruled out by counting
  - role: original_guided_example
  - question: A schedule ruled out by counting
  - setting: A club assigns people to small discussion groups. Equal pair coverage makes the group schedule auditable instead of relying on a visually balanced list.
  - assumptions:
    - Use exactly the stated case givens: Propose v = 6, k = 3, lambda = 1.
  - inputs:
    - description: Propose v = 6, k = 3, lambda = 1.
  - steps:
    - Item:
      - index: 1
      - expression: r=(6-1)/(3-1)=5/2
      - reason: Use the necessary integral replication count.
    - Item:
      - index: 2
      - expression: \text{no such design exists}
      - reason: A person cannot appear in two and a half blocks.
  - result:
    - conclusion: \text{no such design exists}
  - interpretation: A person cannot appear in two and a half blocks.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{no such design exists}
  - limits: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use a finite 2-design with v > k >= 2.
    - Every distinct pair must have the same positive coverage lambda.
    - Derived b and r must be integers.
    - Satisfying the counting equations alone need not construct a design.

## Glossary

- Item:
  - id: local-combinatorial-designs-block
  - title: Block
  - definition: One selected subset of points in a design.
  - example: 123 denotes the three-point block {1,2,3}.
  - symbols:
    []
- Item:
  - id: local-combinatorial-designs-replication-number
  - title: Replication number
  - definition: The common number of blocks containing any one point.
  - example: Every point appears in three blocks in the seven-point example.
  - symbols:
    []
- Item:
  - id: local-combinatorial-designs-pair-balance
  - title: Pair balance
  - definition: The requirement that every distinct pair appears equally often.
  - example: Every pair occurs once in a design with lambda one.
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
  - target: math:concept:binomial-coefficient
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:set
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:combinatorial-designs
- renderer id: combinatorial-designs-visual-model
- renderer version: 1
- model id: combinatorial-designs-visual-model
- model revision: 1
- expression id: ast:combinatorial-designs:expression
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
      - case-1: Three people in pairs
      - case-2: Four people in pairs
      - case-3: Seven triple groups
      - case-4: All triples of four
      - case-5: A schedule ruled out by counting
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
  - The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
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
  - prompt: How can groups be arranged so each pair meets equally often?
  - answer: A balanced incomplete block design places v points in b blocks of equal size k so that every distinct pair occurs in exactly lambda blocks. Each point then occurs in r blocks, with bk = vr and r(k - 1) = lambda times (v - 1). These equations are necessary counting constraints, not a general existence test.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Three people in pairs
  - mapping: Every pair occurs exactly once.
  - limitations: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
  - evidence kind: constructed_example
  - example ref: math:example:combinatorial-designs:case-1
- Item:
  - context: Four people in pairs
  - mapping: Each person meets the other three once.
  - limitations: The card treats finite pair-balanced designs and elementary counting; it does not classify all parameter sets or prove general existence theorems.
  - evidence kind: constructed_example
  - example ref: math:example:combinatorial-designs:case-2

## Source Refs

- source:local-completion:combinatorial-designs

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:combinatorial-designs. [Original offline authoring: Combinatorial designs](). Locator: content/planning/local-math-completion.json · combinatorial-designs. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
