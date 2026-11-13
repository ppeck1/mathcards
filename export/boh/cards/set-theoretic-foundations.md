---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:set-theoretic-foundations", "id": "math:concept:set-theoretic-foundations", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:set-theoretic-foundations", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "c93a4305e59cadafdc5f175ecbc2603ebcae5010e542fc60d8469f2cf9618160"}, "purpose": "How can careful set-building rules organize mathematics without allowing every proposed collection?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "c93a4305e59cadafdc5f175ecbc2603ebcae5010e542fc60d8469f2cf9618160", "status": "draft", "title": "Set-theoretic foundations", "topics": ["mathematics", "logic", "set theoretic foundations"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Set-theoretic foundations

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:set-theoretic-foundations; revision 0.1.0-draft. Setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come. Expression: $A=\{x\in U:P(x)\},\qquad\mathcal P(U)=\{A:A\subseteq U\}$. Conditions required for a defined value (a case may test their violation): The ambient set exists before a subset is selected. Sets ignore order and repeated listing of the same element. The examples are compatible with ordinary set foundations but do not list all axioms. Scope: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.

## Schema Version

0.1.0

## Id

math:concept:set-theoretic-foundations

## Slug

set-theoretic-foundations

## Type

concept

## Title

Set-theoretic foundations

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

- set theoretic foundations

## Branches

- logic

## Expressive Job

- describe
- relate
- reason

## Purpose

How can careful set-building rules organize mathematics without allowing every proposed collection?

## Meaning

Set-based foundations describe objects through membership and controlled set-existence principles. Forming a subset of an already given set is different from assuming that any property defines a set of all possible objects. This card illustrates basic constructions rather than presenting a complete axiom system.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:set
- depth:
  []

## Definition

- setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come.
- formal latex: A=\{x\in U:P(x)\},\qquad\mathcal P(U)=\{A:A\subseteq U\}
- signature:
  - U: declared ambient set
  - \subseteq: is a subset of
  - \mathcal P(U): power set of U
  - P(x): a separation predicate deciding which elements belong to the subset, not a probability
- conditions:
  - The ambient set exists before a subset is selected.
  - Sets ignore order and repeated listing of the same element.
  - The examples are compatible with ordinary set foundations but do not list all axioms.
- domain notes: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:set-theoretic-foundations

## Grammar

- pronunciation: Set-theoretic foundations
- expression latex: A=\{x\in U:P(x)\},\qquad\mathcal P(U)=\{A:A\subseteq U\}
- formation rule: Set-based foundations describe objects through membership and controlled set-existence principles. Forming a subset of an already given set is different from assuming that any property defines a set of all possible objects. This card illustrates basic constructions rather than presenting a complete axiom system.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: U
    - role: declared ambient set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \subseteq
    - role: is a subset of
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathcal P(U)
    - role: power set of U
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P(x)
    - role: a separation predicate deciding which elements belong to the subset, not a probability
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:set-theoretic-foundations:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: A=\{x\in U:P(x)\},\qquad\mathcal P(U)=\{A:A\subseteq U\}
      - scope ref: scope:set-theoretic-foundations
  - scopes:
    - Item:
      - id: scope:set-theoretic-foundations
      - kind: guidedConcept
      - domain condition: The ambient set exists before a subset is selected. Sets ignore order and repeated listing of the same element. The examples are compatible with ordinary set foundations but do not list all axioms.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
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
  - claim: Name the finite universe of available objects.
  - status: author-derived guided explanation; review pending
  - conditions: The ambient set exists before a subset is selected. Sets ignore order and repeated listing of the same element. The examples are compatible with ordinary set foundations but do not list all axioms.
  - derivation: U=\{1,2,3\}
- Item:
  - claim: The even objects form a subset of the existing set.
  - status: author-derived guided explanation; review pending
  - conditions: The ambient set exists before a subset is selected. Sets ignore order and repeated listing of the same element. The examples are compatible with ordinary set foundations but do not list all axioms.
  - derivation: A=\{x\in U:x\text{ is even}\}=\{2\}
- Item:
  - claim: The power set includes every selection, including none and all.
  - status: author-derived guided explanation; review pending
  - conditions: The ambient set exists before a subset is selected. Sets ignore order and repeated listing of the same element. The examples are compatible with ordinary set foundations but do not list all axioms.
  - derivation: |\mathcal P(U)|=2^3=8

## Examples

- Item:
  - id: math:example:set-theoretic-foundations:case-1
  - title: Restricted selection
  - role: original_guided_example
  - question: Restricted selection
  - setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come.
  - assumptions:
    - Use exactly the stated case givens: U = {1,2,3,4}; select the even elements.
  - inputs:
    - description: U = {1,2,3,4}; select the even elements.
  - steps:
    - Item:
      - index: 1
      - expression: A=\{x\in U:x\text{ is even}\}
      - reason: Test each of the four declared members.
    - Item:
      - index: 2
      - expression: A=\{2,4\}
      - reason: The property filters an existing set.
  - result:
    - conclusion: A=\{2,4\}
  - interpretation: The property filters an existing set.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A=\{2,4\}
  - limits: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ambient set exists before a subset is selected.
    - Sets ignore order and repeated listing of the same element.
    - The examples are compatible with ordinary set foundations but do not list all axioms.
- Item:
  - id: math:example:set-theoretic-foundations:case-2
  - title: No matches
  - role: original_guided_example
  - question: No matches
  - setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come.
  - assumptions:
    - Use exactly the stated case givens: U = {1,3,5}; select the even elements.
  - inputs:
    - description: U = {1,3,5}; select the even elements.
  - steps:
    - Item:
      - index: 1
      - expression: \{x\in U:x\text{ is even}\}=\varnothing
      - reason: Check that each member fails the property.
    - Item:
      - index: 2
      - expression: |\varnothing|=0
      - reason: The empty set is a legitimate result of selection.
  - result:
    - conclusion: |\varnothing|=0
  - interpretation: The empty set is a legitimate result of selection.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |\varnothing|=0
  - limits: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ambient set exists before a subset is selected.
    - Sets ignore order and repeated listing of the same element.
    - The examples are compatible with ordinary set foundations but do not list all axioms.
- Item:
  - id: math:example:set-theoretic-foundations:case-3
  - title: Every selection of two entries
  - role: original_guided_example
  - question: Every selection of two entries
  - setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come.
  - assumptions:
    - Use exactly the stated case givens: U = {a,b}.
  - inputs:
    - description: U = {a,b}.
  - steps:
    - Item:
      - index: 1
      - expression: \mathcal P(U)=\{\varnothing,\{a\},\{b\},\{a,b\}\}
      - reason: Enumerate both choices for each entry.
    - Item:
      - index: 2
      - expression: |\mathcal P(U)|=4
      - reason: Each element can independently be included or excluded.
  - result:
    - conclusion: |\mathcal P(U)|=4
  - interpretation: Each element can independently be included or excluded.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |\mathcal P(U)|=4
  - limits: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ambient set exists before a subset is selected.
    - Sets ignore order and repeated listing of the same element.
    - The examples are compatible with ordinary set foundations but do not list all axioms.
- Item:
  - id: math:example:set-theoretic-foundations:case-4
  - title: Pairs retain their roles
  - role: original_guided_example
  - question: Pairs retain their roles
  - setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come.
  - assumptions:
    - Use exactly the stated case givens: A = {1,2}, B = {a}.
  - inputs:
    - description: A = {1,2}, B = {a}.
  - steps:
    - Item:
      - index: 1
      - expression: A\times B=\{(1,a),(2,a)\}
      - reason: Pair each first-coordinate choice with the sole second-coordinate choice.
    - Item:
      - index: 2
      - expression: |A\times B|=2
      - reason: The first and second positions of an ordered pair have distinct roles.
  - result:
    - conclusion: |A\times B|=2
  - interpretation: The first and second positions of an ordered pair have distinct roles.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |A\times B|=2
  - limits: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ambient set exists before a subset is selected.
    - Sets ignore order and repeated listing of the same element.
    - The examples are compatible with ordinary set foundations but do not list all axioms.
- Item:
  - id: math:example:set-theoretic-foundations:case-5
  - title: Why a universe matters
  - role: original_guided_example
  - question: Why a universe matters
  - setting: A librarian begins with a finite catalog, selects a subset, forms pairs of entries, and lists all possible selections. Every construction states the existing set from which its elements come.
  - assumptions:
    - Use exactly the stated case givens: Inside an existing U form R_U = {x in U : x is not in x}.
  - inputs:
    - description: Inside an existing U form R_U = {x in U : x is not in x}.
  - steps:
    - Item:
      - index: 1
      - expression: R_U\in U\implies(R_U\in R_U\iff R_U\notin R_U)
      - reason: Assuming its membership in U would recreate the contradiction.
    - Item:
      - index: 2
      - expression: R_U\notin U
      - reason: Restricted separation yields a subset, not a universal set containing every set including that subset as a member.
  - result:
    - conclusion: R_U\notin U
  - interpretation: Restricted separation yields a subset, not a universal set containing every set including that subset as a member.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: R_U\notin U
  - limits: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ambient set exists before a subset is selected.
    - Sets ignore order and repeated listing of the same element.
    - The examples are compatible with ordinary set foundations but do not list all axioms.

## Glossary

- Item:
  - id: local-set-theoretic-foundations-separation
  - title: Separation
  - definition: A set-existence principle selecting members of an already existing set by a property.
  - example: Selecting even elements from U produces a subset of U.
  - symbols:
    []
- Item:
  - id: local-set-theoretic-foundations-power-set
  - title: Power set
  - definition: The set of all subsets of a specified set.
  - example: The power set of {a,b} has four members.
  - symbols:
    []
- Item:
  - id: local-set-theoretic-foundations-ordered-pair
  - title: Ordered pair
  - definition: A two-position object whose first and second entries have distinct roles.
  - example: (1,a) is a member of {1,2} times {a}.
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

## Interactive

- component id: component:set-theoretic-foundations
- renderer id: set-theoretic-foundations-visual-model
- renderer version: 1
- model id: set-theoretic-foundations-visual-model
- model revision: 1
- expression id: ast:set-theoretic-foundations:expression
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
      - case-1: Restricted selection
      - case-2: No matches
      - case-3: Every selection of two entries
      - case-4: Pairs retain their roles
      - case-5: Why a universe matters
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
  - No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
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
  - prompt: How can careful set-building rules organize mathematics without allowing every proposed collection?
  - answer: Set-based foundations describe objects through membership and controlled set-existence principles. Forming a subset of an already given set is different from assuming that any property defines a set of all possible objects. This card illustrates basic constructions rather than presenting a complete axiom system.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Restricted selection
  - mapping: The property filters an existing set.
  - limitations: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
  - evidence kind: constructed_example
  - example ref: math:example:set-theoretic-foundations:case-1
- Item:
  - context: No matches
  - mapping: The empty set is a legitimate result of selection.
  - limitations: No complete account or consistency proof of a foundational theory is given; restricted selection is not unrestricted comprehension.
  - evidence kind: constructed_example
  - example ref: math:example:set-theoretic-foundations:case-2

## Source Refs

- source:local-completion:set-theoretic-foundations

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:set-theoretic-foundations. [Original offline authoring: Set-theoretic foundations](). Locator: content/planning/local-math-completion.json · set-theoretic-foundations. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
