---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:order-diagrams", "id": "math:concept:order-diagrams", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:order-diagrams", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a00b44d4ae748dde2664bec17469af45d3751cbfd4c955d5661afb47efc20007"}, "purpose": "Which edges show an order without redrawing every transitive comparison?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a00b44d4ae748dde2664bec17469af45d3751cbfd4c955d5661afb47efc20007", "status": "draft", "title": "Order diagrams", "topics": ["mathematics", "order-theory", "order diagrams"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Order diagrams

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:order-diagrams; revision 0.1.0-draft. Setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover. Expression: $a\prec b\iff a<b\text{ and there is no }z\text{ with }a<z<b$. Conditions required for a defined value (a case may test their violation): The diagrammed posets are finite. Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher. A cover requires no intermediate element. The absence of a direct edge does not by itself mean incomparability; paths must also be checked. Scope: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.

## Schema Version

0.1.0

## Id

math:concept:order-diagrams

## Slug

order-diagrams

## Type

concept

## Title

Order diagrams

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

- order diagrams

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

Which edges show an order without redrawing every transitive comparison?

## Meaning

A Hasse diagram of a finite partially ordered set draws its cover relations: a is connected toward b when a is strictly below b and no intermediate element lies between. Reflexive loops and transitive shortcut edges are omitted. Following directed cover paths recovers the full order.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:partial-order
  - math:concept:relation
- depth:
  []

## Definition

- setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover.
- formal latex: a\prec b\iff a<b\text{ and there is no }z\text{ with }a<z<b
- signature:
  - \prec: cover relation in this card, not an arbitrary strict-order symbol
  - a: element of the stated poset
  - b: second poset element
  - z: possible intermediate poset element
  - \mid: divides in the divisor example
  - \subseteq: subset order in the power-set example
  - \nmid: does not divide in the divisor poset
- conditions:
  - The diagrammed posets are finite.
  - Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher.
  - A cover requires no intermediate element.
  - The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
- domain notes: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:order-diagrams

## Grammar

- pronunciation: Order diagrams
- expression latex: a\prec b\iff a<b\text{ and there is no }z\text{ with }a<z<b
- formation rule: A Hasse diagram of a finite partially ordered set draws its cover relations: a is connected toward b when a is strictly below b and no intermediate element lies between. Reflexive loops and transitive shortcut edges are omitted. Following directed cover paths recovers the full order.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \prec
    - role: cover relation in this card, not an arbitrary strict-order symbol
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: element of the stated poset
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: second poset element
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: z
    - role: possible intermediate poset element
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mid
    - role: divides in the divisor example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \subseteq
    - role: subset order in the power-set example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \nmid
    - role: does not divide in the divisor poset
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:order-diagrams:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a\prec b\iff a<b\text{ and there is no }z\text{ with }a<z<b
      - scope ref: scope:order-diagrams
  - scopes:
    - Item:
      - id: scope:order-diagrams
      - kind: guidedConcept
      - domain condition: The diagrammed posets are finite. Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher. A cover requires no intermediate element. The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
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
  - claim: Use divisibility on {1,2,3,6}.
  - status: author-derived guided explanation; review pending
  - conditions: The diagrammed posets are finite. Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher. A cover requires no intermediate element. The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
  - derivation: 1\mid2,\quad1\mid3,\quad2\mid6,\quad3\mid6
- Item:
  - claim: The relation from one to six is already supplied by a two-edge path.
  - status: author-derived guided explanation; review pending
  - conditions: The diagrammed posets are finite. Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher. A cover requires no intermediate element. The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
  - derivation: 1\prec2\prec6,\quad1\prec3\prec6
- Item:
  - claim: Neither two nor three divides the other.
  - status: author-derived guided explanation; review pending
  - conditions: The diagrammed posets are finite. Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher. A cover requires no intermediate element. The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
  - derivation: 2\nmid3,\quad3\nmid2

## Examples

- Item:
  - id: math:example:order-diagrams:case-1
  - title: A divisor diamond
  - role: original_guided_example
  - question: A divisor diamond
  - setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover.
  - assumptions:
    - Use exactly the stated case givens: Poset is {1,2,3,6} ordered by divisibility.
  - inputs:
    - description: Poset is {1,2,3,6} ordered by divisibility.
  - steps:
    - Item:
      - index: 1
      - expression: 1\prec2,\quad1\prec3,\quad2\prec6,\quad3\prec6
      - reason: Check all possible intermediate divisors.
    - Item:
      - index: 2
      - expression: \text{four cover edges; no direct }1\prec6
      - reason: The intermediate divisors prevent a one-to-six cover.
  - result:
    - conclusion: \text{four cover edges; no direct }1\prec6
  - interpretation: The intermediate divisors prevent a one-to-six cover.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{four cover edges; no direct }1\prec6
  - limits: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The diagrammed posets are finite.
    - Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher.
    - A cover requires no intermediate element.
    - The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
- Item:
  - id: math:example:order-diagrams:case-2
  - title: A three-level chain
  - role: original_guided_example
  - question: A three-level chain
  - setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover.
  - assumptions:
    - Use exactly the stated case givens: Poset is 0 < a < 1.
  - inputs:
    - description: Poset is 0 < a < 1.
  - steps:
    - Item:
      - index: 1
      - expression: 0\prec a,\quad a\prec1
      - reason: Use the intermediate element a.
    - Item:
      - index: 2
      - expression: \text{two cover edges; the path gives }0<1
      - reason: The shortcut zero-to-one edge is omitted.
  - result:
    - conclusion: \text{two cover edges; the path gives }0<1
  - interpretation: The shortcut zero-to-one edge is omitted.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{two cover edges; the path gives }0<1
  - limits: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The diagrammed posets are finite.
    - Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher.
    - A cover requires no intermediate element.
    - The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
- Item:
  - id: math:example:order-diagrams:case-3
  - title: Three unrelated items
  - role: original_guided_example
  - question: Three unrelated items
  - setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover.
  - assumptions:
    - Use exactly the stated case givens: Poset has distinct a,b,c with only reflexive comparisons.
  - inputs:
    - description: Poset has distinct a,b,c with only reflexive comparisons.
  - steps:
    - Item:
      - index: 1
      - expression: a\not\le b,\quad b\not\le c,\quad a\not\le c
      - reason: No strict comparison can be a cover.
    - Item:
      - index: 2
      - expression: \text{the diagram has three nodes and no edges}
      - reason: All distinct elements are incomparable.
  - result:
    - conclusion: \text{the diagram has three nodes and no edges}
  - interpretation: All distinct elements are incomparable.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{the diagram has three nodes and no edges}
  - limits: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The diagrammed posets are finite.
    - Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher.
    - A cover requires no intermediate element.
    - The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
- Item:
  - id: math:example:order-diagrams:case-4
  - title: A subset diamond
  - role: original_guided_example
  - question: A subset diamond
  - setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover.
  - assumptions:
    - Use exactly the stated case givens: Use all subsets of {r,s} under inclusion.
  - inputs:
    - description: Use all subsets of {r,s} under inclusion.
  - steps:
    - Item:
      - index: 1
      - expression: \varnothing\prec\{r\},\quad\varnothing\prec\{s\},\quad\{r\}\prec\{r,s\},\quad\{s\}\prec\{r,s\}
      - reason: Check the possible subsets between each pair.
    - Item:
      - index: 2
      - expression: \text{four cover edges}
      - reason: Each edge adds exactly one element; adding two has an intermediate subset.
  - result:
    - conclusion: \text{four cover edges}
  - interpretation: Each edge adds exactly one element; adding two has an intermediate subset.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{four cover edges}
  - limits: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The diagrammed posets are finite.
    - Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher.
    - A cover requires no intermediate element.
    - The absence of a direct edge does not by itself mean incomparability; paths must also be checked.
- Item:
  - id: math:example:order-diagrams:case-5
  - title: A directed cycle is not a poset order
  - role: original_guided_example
  - question: A directed cycle is not a poset order
  - setting: A tool organizer orders the divisors of six by divisibility. One and six anchor the bottom and top, while two and three remain incomparable. Every shown connection is a necessary cover.
  - assumptions:
    - Use exactly the stated case givens: Propose distinct a,b,c with a < b < c < a.
  - inputs:
    - description: Propose distinct a,b,c with a < b < c < a.
  - steps:
    - Item:
      - index: 1
      - expression: a<b<c\implies a<c,\quad c<a
      - reason: Use transitivity and then compare both directions.
    - Item:
      - index: 2
      - expression: \text{antisymmetry fails for }a,c
      - reason: The proposed cycle cannot be a Hasse diagram of a partial order.
  - result:
    - conclusion: \text{antisymmetry fails for }a,c
  - interpretation: The proposed cycle cannot be a Hasse diagram of a partial order.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{antisymmetry fails for }a,c
  - limits: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The diagrammed posets are finite.
    - Edges point from smaller toward larger in the declared order; a conventional Hasse drawing places larger elements higher.
    - A cover requires no intermediate element.
    - The absence of a direct edge does not by itself mean incomparability; paths must also be checked.

## Glossary

- Item:
  - id: local-preparation-order-diagrams-cover-relation
  - title: Cover relation
  - definition: A strict order comparison with no element strictly between its endpoints.
  - example: Two is covered by six in the stated divisor poset.
  - symbols:
    []
- Item:
  - id: local-preparation-order-diagrams-hasse-diagram
  - title: Hasse diagram
  - definition: A finite-poset diagram showing cover relations and omitting loops and transitive shortcuts.
  - example: The divisors of six form a four-node diamond.
  - symbols:
    []
- Item:
  - id: local-preparation-order-diagrams-transitive-shortcut
  - title: Transitive shortcut
  - definition: A comparison already implied by a longer directed path.
  - example: One below six is implied by one below two below six.
  - symbols:
    []
- Item:
  - id: local-preparation-order-diagrams-incomparability
  - title: Incomparability
  - definition: The situation in which neither of two distinct elements is below the other.
  - example: Two and three are incomparable in the divisor poset.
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
  - target: math:concept:relation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:order-diagrams
- renderer id: order-diagrams-visual-model
- renderer version: 1
- model id: order-diagrams-visual-model
- model revision: 1
- expression id: ast:order-diagrams:expression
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
      - case-1: A divisor diamond
      - case-2: A three-level chain
      - case-3: Three unrelated items
      - case-4: A subset diamond
      - case-5: A directed cycle is not a poset order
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
  - This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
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
  - prompt: Which edges show an order without redrawing every transitive comparison?
  - answer: A Hasse diagram of a finite partially ordered set draws its cover relations: a is connected toward b when a is strictly below b and no intermediate element lies between. Reflexive loops and transitive shortcut edges are omitted. Following directed cover paths recovers the full order.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A divisor diamond
  - mapping: The intermediate divisors prevent a one-to-six cover.
  - limitations: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
  - evidence kind: constructed_example
  - example ref: math:example:order-diagrams:case-1
- Item:
  - context: A three-level chain
  - mapping: The shortcut zero-to-one edge is omitted.
  - limitations: This finite cover construction does not claim that every infinite order can be recovered from finite cover paths; dense orders can have no covers.
  - evidence kind: constructed_example
  - example ref: math:example:order-diagrams:case-2

## Source Refs

- source:local-completion:order-diagrams

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:order-diagrams. [Original offline authoring: Order diagrams](). Locator: content/planning/local-math-preparation-completion.json · order-diagrams. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
