---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:events", "id": "math:concept:events", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:events", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "010848a186c48f9d1d0a79c0f55a8e1c581be631e18fdab08f416d4151364d75"}, "purpose": "How do overlapping outcome sets combine?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "010848a186c48f9d1d0a79c0f55a8e1c581be631e18fdab08f416d4151364d75", "status": "draft", "title": "Events", "topics": ["mathematics", "probability", "events"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Events

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:events; revision 0.1.0-draft. Setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets. Expression: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Conditions required for a defined value (a case may test their violation): Both events belong to the same probability model. The numeric selector examples explicitly use six equally likely positions. Scope: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.

## Schema Version

0.1.0

## Id

math:concept:events

## Slug

events

## Type

concept

## Title

Events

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

- events

## Branches

- probability

## Expressive Job

- describe
- relate
- reason

## Purpose

How do overlapping outcome sets combine?

## Meaning

An event is a subset of a sample space. Combining events uses set operations: an intersection means both occur, a union means at least one occurs, and a complement means the event does not occur. Overlap must be subtracted once when adding two event probabilities.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:sample-spaces
  - math:concept:set
- depth:
  []

## Definition

- setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets.
- formal latex: P(A\cup B)=P(A)+P(B)-P(A\cap B)
- signature:
  - P: probability of its event argument
  - A\cup B: union: A or B or both
  - A\cap B: intersection: both A and B
  - A: first event in the declared joint probability model
  - B: second event in the declared joint probability model
- conditions:
  - Both events belong to the same probability model.
  - The numeric selector examples explicitly use six equally likely positions.
- domain notes: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:events

## Grammar

- pronunciation: Events
- expression latex: P(A\cup B)=P(A)+P(B)-P(A\cap B)
- formation rule: An event is a subset of a sample space. Combining events uses set operations: an intersection means both occur, a union means at least one occurs, and a complement means the event does not occur. Overlap must be subtracted once when adding two event probabilities.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: P
    - role: probability of its event argument
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A\cup B
    - role: union: A or B or both
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A\cap B
    - role: intersection: both A and B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: first event in the declared joint probability model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: second event in the declared joint probability model
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:events:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: P(A\cup B)=P(A)+P(B)-P(A\cap B)
      - scope ref: scope:events
  - scopes:
    - Item:
      - id: scope:events
      - kind: guidedConcept
      - domain condition: Both events belong to the same probability model. The numeric selector examples explicitly use six equally likely positions.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: An event selects elementary outcomes.
  - status: author-derived guided explanation; review pending
  - conditions: Both events belong to the same probability model. The numeric selector examples explicitly use six equally likely positions.
  - derivation: A,B\subseteq\Omega
- Item:
  - claim: Outcomes in both sets must not be counted twice.
  - status: author-derived guided explanation; review pending
  - conditions: Both events belong to the same probability model. The numeric selector examples explicitly use six equally likely positions.
  - derivation: A\cap B
- Item:
  - claim: Subtract the once-duplicated intersection weight.
  - status: author-derived guided explanation; review pending
  - conditions: Both events belong to the same probability model. The numeric selector examples explicitly use six equally likely positions.
  - derivation: P(A\cup B)=P(A)+P(B)-P(A\cap B)

## Examples

- Item:
  - id: math:example:events:case-1
  - title: Even or high
  - role: original_guided_example
  - question: Even or high
  - setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets.
  - assumptions:
    - Use exactly the stated case givens: Equal positions 1 through 6; A={2,4,6}, B={4,5,6}.
  - inputs:
    - description: Equal positions 1 through 6; A={2,4,6}, B={4,5,6}.
  - steps:
    - Item:
      - index: 1
      - expression: P(A)=3/6,\quad P(B)=3/6,\quad P(A\cap B)=2/6
      - reason: Count the two-event overlap at positions 4 and 6.
    - Item:
      - index: 2
      - expression: P(A\cup B)=3/6+3/6-2/6=4/6
      - reason: Subtract the duplicated outcome weights.
  - result:
    - conclusion: Union probability 2/3.
  - interpretation: The union comprises positions 2,4,5,6.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Union probability 2/3.
  - limits: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both events belong to the same probability model.
    - The numeric selector examples explicitly use six equally likely positions.
- Item:
  - id: math:example:events:case-2
  - title: Disjoint label groups
  - role: original_guided_example
  - question: Disjoint label groups
  - setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets.
  - assumptions:
    - Use exactly the stated case givens: Equal positions 1 through 6; A={1,2}, B={5,6}.
  - inputs:
    - description: Equal positions 1 through 6; A={1,2}, B={5,6}.
  - steps:
    - Item:
      - index: 1
      - expression: P(A\cap B)=0
      - reason: The two sets have no common outcome.
    - Item:
      - index: 2
      - expression: P(A\cup B)=2/6+2/6=2/3
      - reason: With zero overlap the probabilities add directly.
  - result:
    - conclusion: Union probability 2/3.
  - interpretation: Disjointness is different from independence: two positive-probability disjoint events cannot be independent.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Union probability 2/3.
  - limits: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both events belong to the same probability model.
    - The numeric selector examples explicitly use six equally likely positions.
- Item:
  - id: math:example:events:case-3
  - title: One event inside another
  - role: original_guided_example
  - question: One event inside another
  - setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets.
  - assumptions:
    - Use exactly the stated case givens: Equal positions 1 through 6; A={2}, B={2,4,6}.
  - inputs:
    - description: Equal positions 1 through 6; A={2}, B={2,4,6}.
  - steps:
    - Item:
      - index: 1
      - expression: P(A\cap B)=P(A)=1/6
      - reason: Every A outcome already lies in B.
    - Item:
      - index: 2
      - expression: P(A\cup B)=1/6+3/6-1/6=1/2
      - reason: The union reduces to the larger event B.
  - result:
    - conclusion: Union probability 1/2.
  - interpretation: Nested events show why adding their probabilities without overlap correction fails.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Union probability 1/2.
  - limits: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both events belong to the same probability model.
    - The numeric selector examples explicitly use six equally likely positions.
- Item:
  - id: math:example:events:case-4
  - title: Recover the overlap
  - role: original_guided_example
  - question: Recover the overlap
  - setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets.
  - assumptions:
    - Use exactly the stated case givens: Supplied P(A)=0.6, P(B)=0.5, P(A∪B)=0.8 in one valid probability model.
  - inputs:
    - description: Supplied P(A)=0.6, P(B)=0.5, P(A∪B)=0.8 in one valid probability model.
  - steps:
    - Item:
      - index: 1
      - expression: P(A\cap B)=P(A)+P(B)-P(A\cup B)
      - reason: Invert the union identity.
    - Item:
      - index: 2
      - expression: P(A\cap B)=0.6+0.5-0.8=0.3
      - reason: Recover the duplicated weight.
  - result:
    - conclusion: Intersection probability 0.3.
  - interpretation: The result lies between zero and both event probabilities, as a valid intersection must.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Intersection probability 0.3.
  - limits: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both events belong to the same probability model.
    - The numeric selector examples explicitly use six equally likely positions.
- Item:
  - id: math:example:events:case-5
  - title: An impossible event ledger
  - role: original_guided_example
  - question: An impossible event ledger
  - setting: A selector has six equally likely positions. One event includes the even numbers and another includes the three highest numbers. Count the shared positions before combining the two sets.
  - assumptions:
    - Use exactly the stated case givens: Proposed P(A)=0.7, P(B)=0.6 and P(A∩B)=0.1.
  - inputs:
    - description: Proposed P(A)=0.7, P(B)=0.6 and P(A∩B)=0.1.
  - steps:
    - Item:
      - index: 1
      - expression: P(A\cup B)=0.7+0.6-0.1=1.2
      - reason: The proposed entries force a union probability above one.
    - Item:
      - index: 2
      - expression: P(A\cap B)\geq0.7+0.6-1=0.3
      - reason: Normalization demands at least 0.3 overlap for these marginals.
  - result:
    - conclusion: The proposed ledger cannot be a probability model.
  - interpretation: A formula can diagnose inconsistent inputs rather than produce an admissible event probability.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The proposed ledger cannot be a probability model.
  - limits: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Both events belong to the same probability model.
    - The numeric selector examples explicitly use six equally likely positions.

## Glossary

- Item:
  - id: local-prep-events-event
  - title: Event
  - definition: A subset of outcomes whose occurrence is considered together.
  - example: Even selector positions form one event.
  - symbols:
    []
- Item:
  - id: local-prep-events-event-union
  - title: Event union
  - definition: The event that at least one of the supplied events occurs.
  - example: A∪B includes an outcome appearing in either or both sets.
  - symbols:
    []
- Item:
  - id: local-prep-events-event-complement
  - title: Event complement
  - definition: The outcomes of the declared sample space that are outside an event.
  - example: An event with probability 1/3 has complement probability 2/3.
  - symbols:
    - A^c

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:sample-spaces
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

- component id: component:events
- renderer id: events-visual-model
- renderer version: 1
- model id: events-visual-model
- model revision: 1
- expression id: ast:events:expression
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
      - case-1: Even or high
      - case-2: Disjoint label groups
      - case-3: One event inside another
      - case-4: Recover the overlap
      - case-5: An impossible event ledger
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
  - The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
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
  - prompt: How do overlapping outcome sets combine?
  - answer: An event is a subset of a sample space. Combining events uses set operations: an intersection means both occur, a union means at least one occurs, and a complement means the event does not occur. Overlap must be subtracted once when adding two event probabilities.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Even or high
  - mapping: The union comprises positions 2,4,5,6.
  - limitations: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
  - evidence kind: constructed_example
  - example ref: math:example:events:case-1
- Item:
  - context: Disjoint label groups
  - mapping: Disjointness is different from independence: two positive-probability disjoint events cannot be independent.
  - limitations: The union identity does not assume independence. The probabilities must refer to compatible events in the same model.
  - evidence kind: constructed_example
  - example ref: math:example:events:case-2

## Source Refs

- source:local-completion:events

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:events. [Original offline authoring: Events](). Locator: content/planning/local-physical-preparation-completion.json · events. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
