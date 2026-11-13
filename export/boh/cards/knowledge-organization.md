---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:knowledge-organization", "id": "math:concept:knowledge-organization", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:knowledge-organization", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "c642665f6487a80e10676ed6fdeed0957244082f4b181751ea5d6f50be4a9123"}, "purpose": "How can the same item belong to several useful routes through a collection?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "c642665f6487a80e10676ed6fdeed0957244082f4b181751ea5d6f50be4a9123", "status": "draft", "title": "Knowledge organization", "topics": ["mathematics", "information", "knowledge organization"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Knowledge organization

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:knowledge-organization; revision 0.1.0-draft. Setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice. Expression: $R\subseteq I\times T,\qquad \mathrm{AND}=A\cap B,\quad\mathrm{OR}=A\cup B$. Conditions required for a defined value (a case may test their violation): Tags have stated meanings and stable item identifiers. Search AND and OR operate on sets, not duplicate-bearing lists. Related-to links need not obey the no-cycle rule of a strict hierarchy. Scope: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.

## Schema Version

0.1.0

## Id

math:concept:knowledge-organization

## Slug

knowledge-organization

## Type

concept

## Title

Knowledge organization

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

- knowledge organization

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

How can the same item belong to several useful routes through a collection?

## Meaning

Knowledge organization supplies categories, identifiers, and relationships for finding and connecting material. An item may have several tags, so category counts can overlap. A good map distinguishes a strict hierarchy from broader related-to links and preserves identity when labels change.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:set
  - math:concept:partial-order
- depth:
  []

## Definition

- setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice.
- formal latex: R\subseteq I\times T,\qquad \mathrm{AND}=A\cap B,\quad\mathrm{OR}=A\cup B
- signature:
  - R: item-to-tag relation
  - I: set of items
  - T: set of tags
  - A: items with first tag
  - B: items with second tag
  - |A\cup B|: cardinality of the union: the number of distinct item identifiers having either tag
  - \cap: set intersection; membership in both declared tag sets
  - \cup: set union; membership in either declared tag set, with each identifier counted once
- conditions:
  - Tags have stated meanings and stable item identifiers.
  - Search AND and OR operate on sets, not duplicate-bearing lists.
  - Related-to links need not obey the no-cycle rule of a strict hierarchy.
- domain notes: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:knowledge-organization

## Grammar

- pronunciation: Knowledge organization
- expression latex: R\subseteq I\times T,\qquad \mathrm{AND}=A\cap B,\quad\mathrm{OR}=A\cup B
- formation rule: Knowledge organization supplies categories, identifiers, and relationships for finding and connecting material. An item may have several tags, so category counts can overlap. A good map distinguishes a strict hierarchy from broader related-to links and preserves identity when labels change.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: R
    - role: item-to-tag relation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: I
    - role: set of items
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: set of tags
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: items with first tag
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: items with second tag
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: |A\cup B|
    - role: cardinality of the union: the number of distinct item identifiers having either tag
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \cap
    - role: set intersection; membership in both declared tag sets
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \cup
    - role: set union; membership in either declared tag set, with each identifier counted once
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:knowledge-organization:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: R\subseteq I\times T,\qquad \mathrm{AND}=A\cap B,\quad\mathrm{OR}=A\cup B
      - scope ref: scope:knowledge-organization
  - scopes:
    - Item:
      - id: scope:knowledge-organization
      - kind: guidedConcept
      - domain condition: Tags have stated meanings and stable item identifiers. Search AND and OR operate on sets, not duplicate-bearing lists. Related-to links need not obey the no-cycle rule of a strict hierarchy.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: An item can be linked to more than one category.
  - status: author-derived guided explanation; review pending
  - conditions: Tags have stated meanings and stable item identifiers. Search AND and OR operate on sets, not duplicate-bearing lists. Related-to links need not obey the no-cycle rule of a strict hierarchy.
  - derivation: R\subseteq I\times T
- Item:
  - claim: Intersection narrows; union broadens.
  - status: author-derived guided explanation; review pending
  - conditions: Tags have stated meanings and stable item identifiers. Search AND and OR operate on sets, not duplicate-bearing lists. Related-to links need not obey the no-cycle rule of a strict hierarchy.
  - derivation: A\cap B\subseteq A\cup B
- Item:
  - claim: Renaming a label should not create a different item.
  - status: author-derived guided explanation; review pending
  - conditions: Tags have stated meanings and stable item identifiers. Search AND and OR operate on sets, not duplicate-bearing lists. Related-to links need not obey the no-cycle rule of a strict hierarchy.
  - derivation: \mathrm{stable\ ID}\longrightarrow\mathrm{current\ label}

## Examples

- Item:
  - id: math:example:knowledge-organization:case-1
  - title: Find a shared lesson
  - role: original_guided_example
  - question: Find a shared lesson
  - setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice.
  - assumptions:
    - Use exactly the stated case givens: Algebra A={1,2}; geometry B={2,3}.
  - inputs:
    - description: Algebra A={1,2}; geometry B={2,3}.
  - steps:
    - Item:
      - index: 1
      - expression: Check membership in both sets
      - reason: Card2 occurs in A and B.
    - Item:
      - index: 2
      - expression: A∩B={2}
      - reason: Intersection keeps only joint membership.
  - result:
    - conclusion: One shared card.
  - interpretation: A card can connect fields without being duplicated.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One shared card.
  - limits: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Tags have stated meanings and stable item identifiers.
    - Search AND and OR operate on sets, not duplicate-bearing lists.
    - Related-to links need not obey the no-cycle rule of a strict hierarchy.
- Item:
  - id: math:example:knowledge-organization:case-2
  - title: Broaden the search
  - role: original_guided_example
  - question: Broaden the search
  - setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice.
  - assumptions:
    - Use exactly the stated case givens: Same tags; request algebra OR geometry.
  - inputs:
    - description: Same tags; request algebra OR geometry.
  - steps:
    - Item:
      - index: 1
      - expression: Combine{1,2} and{2,3}
      - reason: Union permits either membership.
    - Item:
      - index: 2
      - expression: A∪B={1,2,3}
      - reason: Keep each identifier only once.
  - result:
    - conclusion: Three cards.
  - interpretation: Cross-category membership does not double the collection.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Three cards.
  - limits: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Tags have stated meanings and stable item identifiers.
    - Search AND and OR operate on sets, not duplicate-bearing lists.
    - Related-to links need not obey the no-cycle rule of a strict hierarchy.
- Item:
  - id: math:example:knowledge-organization:case-3
  - title: Count overlapping categories
  - role: original_guided_example
  - question: Count overlapping categories
  - setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice.
  - assumptions:
    - Use exactly the stated case givens: A has3 items,B has3; exactly1 is shared.
  - inputs:
    - description: A has3 items,B has3; exactly1 is shared.
  - steps:
    - Item:
      - index: 1
      - expression: 3+3=6 counts the shared item twice
      - reason: Separate category totals overlap.
    - Item:
      - index: 2
      - expression: |A∪B|=3+3−1=5
      - reason: Subtract the repeated membership.
  - result:
    - conclusion: Five distinct items.
  - interpretation: A visual territory’s count needs a clear overlap policy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Five distinct items.
  - limits: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Tags have stated meanings and stable item identifiers.
    - Search AND and OR operate on sets, not duplicate-bearing lists.
    - Related-to links need not obey the no-cycle rule of a strict hierarchy.
- Item:
  - id: math:example:knowledge-organization:case-4
  - title: Rename a concept
  - role: original_guided_example
  - question: Rename a concept
  - setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice.
  - assumptions:
    - Use exactly the stated case givens: Stable ID42 changes label from old title to revised title.
  - inputs:
    - description: Stable ID42 changes label from old title to revised title.
  - steps:
    - Item:
      - index: 1
      - expression: The identifier stays42
      - reason: Links still target the same item.
    - Item:
      - index: 2
      - expression: Only the displayed label changes
      - reason: Identity and wording are separate fields.
  - result:
    - conclusion: Existing references remain valid.
  - interpretation: Stable identifiers support a modular growing index.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Existing references remain valid.
  - limits: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Tags have stated meanings and stable item identifiers.
    - Search AND and OR operate on sets, not duplicate-bearing lists.
    - Related-to links need not obey the no-cycle rule of a strict hierarchy.
- Item:
  - id: math:example:knowledge-organization:case-5
  - title: Hierarchy versus cross-link
  - role: original_guided_example
  - question: Hierarchy versus cross-link
  - setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice.
  - assumptions:
    - Use exactly the stated case givens: A broader-than B and B broader-than C; related links also connect C to A.
  - inputs:
    - description: A broader-than B and B broader-than C; related links also connect C to A.
  - steps:
    - Item:
      - index: 1
      - expression: A strict broader-than cycle would contradict strict ordering
      - reason: The hierarchy must avoid returning to an ancestor.
    - Item:
      - index: 2
      - expression: A related-to triangle can be useful
      - reason: Association is a different relation from strict containment.
  - result:
    - conclusion: Use typed relations.
  - interpretation: A map should not turn every useful connection into a parent-child claim.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Use typed relations.
  - limits: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Tags have stated meanings and stable item identifiers.
    - Search AND and OR operate on sets, not duplicate-bearing lists.
    - Related-to links need not obey the no-cycle rule of a strict hierarchy.

## Glossary

- Item:
  - id: local-knowledge-organization-controlled-vocabulary
  - title: Controlled vocabulary
  - definition: A managed set of labels with defined meanings and usage rules.
  - example: Use one declared field tag consistently across cards.
  - symbols:
    []
- Item:
  - id: local-knowledge-organization-stable-identifier
  - title: Stable identifier
  - definition: A reference intended to remain attached to the same item through label changes.
  - example: ID42 survives a title edit.
  - symbols:
    []
- Item:
  - id: local-knowledge-organization-cross-reference
  - title: Cross-reference
  - definition: A link from one entry to another relevant entry.
  - example: A geometry lesson links to an algebra prerequisite.
  - symbols:
    []
- Item:
  - id: local-knowledge-organization-typed-relation
  - title: Typed relation
  - definition: A connection whose kind is explicitly named.
  - example: Prerequisite and related-to are different link types.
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
  - target: math:concept:partial-order
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:knowledge-organization
- renderer id: knowledge-organization-visual-model
- renderer version: 1
- model id: knowledge-organization-visual-model
- model revision: 1
- expression id: ast:knowledge-organization:expression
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
      - case-1: Find a shared lesson
      - case-2: Broaden the search
      - case-3: Count overlapping categories
      - case-4: Rename a concept
      - case-5: Hierarchy versus cross-link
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
  - A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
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
  - prompt: How can the same item belong to several useful routes through a collection?
  - answer: Knowledge organization supplies categories, identifiers, and relationships for finding and connecting material. An item may have several tags, so category counts can overlap. A good map distinguishes a strict hierarchy from broader related-to links and preserves identity when labels change.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Find a shared lesson
  - mapping: A card can connect fields without being duplicated.
  - limitations: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
  - evidence kind: constructed_example
  - example ref: math:example:knowledge-organization:case-1
- Item:
  - context: Broaden the search
  - mapping: Cross-category membership does not double the collection.
  - limitations: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
  - evidence kind: constructed_example
  - example ref: math:example:knowledge-organization:case-2

## Source Refs

- source:local-completion:knowledge-organization

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:knowledge-organization. [Original offline authoring: Knowledge organization](). Locator: content/planning/local-systems-completion.json · knowledge-organization. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
