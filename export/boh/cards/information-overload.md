---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:information-overload", "id": "math:concept:information-overload", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:information-overload", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a27eb130cae9c4d5964321cd6270ecff64081e71ef55eadb811e175e033f6d92"}, "purpose": "When does an incoming stream outgrow a declared processing capacity?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a27eb130cae9c4d5964321cd6270ecff64081e71ef55eadb811e175e033f6d92", "status": "draft", "title": "Information overload", "topics": ["mathematics", "information", "information overload"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Information overload

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:information-overload; revision 0.1.0-draft. Setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density. Expression: $B_{t+1}=\max(0,B_t+A_t-D_t)$. Conditions required for a defined value (a case may test their violation): Items are treated as interchangeable units of work. Capacity cannot process more items than are available; the maximum prevents a negative queue. The recurrence is a workflow model, not an empirical law of human attention. Scope: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.

## Schema Version

0.1.0

## Id

math:concept:information-overload

## Slug

information-overload

## Type

concept

## Title

Information overload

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

- information overload

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

When does an incoming stream outgrow a declared processing capacity?

## Meaning

Information overload describes a mismatch between incoming demands and the ability to select, interpret, or act on them. A queue model makes one limited part visible: unfinished items accumulate when arrivals exceed completions. Item count is not a measure of meaning, attention, or individual wellbeing.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:recurrence
  - math:concept:set
- depth:
  []

## Definition

- setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density.
- formal latex: B_{t+1}=\max(0,B_t+A_t-D_t)
- signature:
  - B t: unfinished items before the interval
  - A t: new arrivals in the interval
  - D t: available completion capacity
- conditions:
  - Items are treated as interchangeable units of work.
  - Capacity cannot process more items than are available; the maximum prevents a negative queue.
  - The recurrence is a workflow model, not an empirical law of human attention.
- domain notes: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:information-overload

## Grammar

- pronunciation: Information overload
- expression latex: B_{t+1}=\max(0,B_t+A_t-D_t)
- formation rule: Information overload describes a mismatch between incoming demands and the ability to select, interpret, or act on them. A queue model makes one limited part visible: unfinished items accumulate when arrivals exceed completions. Item count is not a measure of meaning, attention, or individual wellbeing.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: B_t
    - role: unfinished items before the interval
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A_t
    - role: new arrivals in the interval
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: D_t
    - role: available completion capacity
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:information-overload:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: B_{t+1}=\max(0,B_t+A_t-D_t)
      - scope ref: scope:information-overload
  - scopes:
    - Item:
      - id: scope:information-overload
      - kind: guidedConcept
      - domain condition: Items are treated as interchangeable units of work. Capacity cannot process more items than are available; the maximum prevents a negative queue. The recurrence is a workflow model, not an empirical law of human attention.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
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
  - claim: Combine the old backlog and new arrivals.
  - status: author-derived guided explanation; review pending
  - conditions: Items are treated as interchangeable units of work. Capacity cannot process more items than are available; the maximum prevents a negative queue. The recurrence is a workflow model, not an empirical law of human attention.
  - derivation: B_t+A_t
- Item:
  - claim: Remove no more than the available work.
  - status: author-derived guided explanation; review pending
  - conditions: Items are treated as interchangeable units of work. Capacity cannot process more items than are available; the maximum prevents a negative queue. The recurrence is a workflow model, not an empirical law of human attention.
  - derivation: \min(D_t,B_t+A_t)
- Item:
  - claim: The resulting queue is nonnegative.
  - status: author-derived guided explanation; review pending
  - conditions: Items are treated as interchangeable units of work. Capacity cannot process more items than are available; the maximum prevents a negative queue. The recurrence is a workflow model, not an empirical law of human attention.
  - derivation: B_{t+1}=\max(0,B_t+A_t-D_t)

## Examples

- Item:
  - id: math:example:information-overload:case-1
  - title: A growing backlog
  - role: original_guided_example
  - question: A growing backlog
  - setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density.
  - assumptions:
    - Use exactly the stated case givens: B=0,A=20,D=12.
  - inputs:
    - description: B=0,A=20,D=12.
  - steps:
    - Item:
      - index: 1
      - expression: Available=0+20=20
      - reason: Combine old and new work.
    - Item:
      - index: 2
      - expression: Next backlog=max(0,20−12)=8
      - reason: Apply capacity.
  - result:
    - conclusion: Eight items remain.
  - interpretation: Throughput below arrivals grows unfinished work.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Eight items remain.
  - limits: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Items are treated as interchangeable units of work.
    - Capacity cannot process more items than are available; the maximum prevents a negative queue.
    - The recurrence is a workflow model, not an empirical law of human attention.
- Item:
  - id: math:example:information-overload:case-2
  - title: Catch up partway
  - role: original_guided_example
  - question: Catch up partway
  - setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density.
  - assumptions:
    - Use exactly the stated case givens: B=8,A=5,D=10.
  - inputs:
    - description: B=8,A=5,D=10.
  - steps:
    - Item:
      - index: 1
      - expression: Available=8+5=13
      - reason: The old queue still matters.
    - Item:
      - index: 2
      - expression: Next backlog=max(0,13−10)=3
      - reason: Capacity exceeds new arrivals but not all available work.
  - result:
    - conclusion: Three items remain.
  - interpretation: A quieter day can reduce a previous backlog.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Three items remain.
  - limits: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Items are treated as interchangeable units of work.
    - Capacity cannot process more items than are available; the maximum prevents a negative queue.
    - The recurrence is a workflow model, not an empirical law of human attention.
- Item:
  - id: math:example:information-overload:case-3
  - title: Capacity exceeds work
  - role: original_guided_example
  - question: Capacity exceeds work
  - setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density.
  - assumptions:
    - Use exactly the stated case givens: B=2,A=3,D=10.
  - inputs:
    - description: B=2,A=3,D=10.
  - steps:
    - Item:
      - index: 1
      - expression: Available=5
      - reason: Only five items can be processed.
    - Item:
      - index: 2
      - expression: Next backlog=max(0,5−10)=0
      - reason: Do not represent unused capacity as negative work.
  - result:
    - conclusion: No items remain.
  - interpretation: The queue floor is part of the model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No items remain.
  - limits: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Items are treated as interchangeable units of work.
    - Capacity cannot process more items than are available; the maximum prevents a negative queue.
    - The recurrence is a workflow model, not an empirical law of human attention.
- Item:
  - id: math:example:information-overload:case-4
  - title: Remove duplicates
  - role: original_guided_example
  - question: Remove duplicates
  - setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density.
  - assumptions:
    - Use exactly the stated case givens: Twenty arriving records include ten exact duplicates of other records; retain one of each pair.
  - inputs:
    - description: Twenty arriving records include ten exact duplicates of other records; retain one of each pair.
  - steps:
    - Item:
      - index: 1
      - expression: Raw arrival count=20
      - reason: The display initially counts every record.
    - Item:
      - index: 2
      - expression: Deduplicated arrival count=10
      - reason: The declared exact-match rule merges ten pairs.
  - result:
    - conclusion: Ten distinct retained records.
  - interpretation: Reducing record count does not by itself establish retained semantic value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ten distinct retained records.
  - limits: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Items are treated as interchangeable units of work.
    - Capacity cannot process more items than are available; the maximum prevents a negative queue.
    - The recurrence is a workflow model, not an empirical law of human attention.
- Item:
  - id: math:example:information-overload:case-5
  - title: Prioritize a queue
  - role: original_guided_example
  - question: Prioritize a queue
  - setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density.
  - assumptions:
    - Use exactly the stated case givens: Six items arrive; capacity3; a rule selects three urgent-tagged items.
  - inputs:
    - description: Six items arrive; capacity3; a rule selects three urgent-tagged items.
  - steps:
    - Item:
      - index: 1
      - expression: Completed3 leaves6−3=3
      - reason: Selection does not change the count arithmetic.
    - Item:
      - index: 2
      - expression: Which three remain depends on the priority rule
      - reason: A queue size alone omits content.
  - result:
    - conclusion: Backlog 3 under both FIFO and priority selection.
  - interpretation: An improved workflow needs a purpose and selection criteria, not only a smaller number.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Backlog 3 under both FIFO and priority selection.
  - limits: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Items are treated as interchangeable units of work.
    - Capacity cannot process more items than are available; the maximum prevents a negative queue.
    - The recurrence is a workflow model, not an empirical law of human attention.

## Glossary

- Item:
  - id: local-information-overload-backlog
  - title: Backlog
  - definition: Work that has arrived but remains unfinished.
  - example: Eight article requests remain after processing twelve of twenty.
  - symbols:
    []
- Item:
  - id: local-information-overload-throughput
  - title: Throughput
  - definition: The amount actually processed during a stated interval.
  - example: A desk completes twelve requests in one day.
  - symbols:
    []
- Item:
  - id: local-information-overload-deduplication
  - title: Deduplication
  - definition: Merging records judged to represent the same item under a stated rule.
  - example: Ten exact duplicate pairs become ten retained records.
  - symbols:
    []
- Item:
  - id: local-information-overload-selection-rule
  - title: Selection rule
  - definition: A criterion for choosing which available items receive attention or processing.
  - example: Urgent tags can determine processing order.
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
  - target: math:concept:recurrence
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

- component id: component:information-overload
- renderer id: information-overload-visual-model
- renderer version: 1
- model id: information-overload-visual-model
- model revision: 1
- expression id: ast:information-overload:expression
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
      - case-1: A growing backlog
      - case-2: Catch up partway
      - case-3: Capacity exceeds work
      - case-4: Remove duplicates
      - case-5: Prioritize a queue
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
  - No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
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
  - prompt: When does an incoming stream outgrow a declared processing capacity?
  - answer: Information overload describes a mismatch between incoming demands and the ability to select, interpret, or act on them. A queue model makes one limited part visible: unfinished items accumulate when arrivals exceed completions. Item count is not a measure of meaning, attention, or individual wellbeing.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A growing backlog
  - mapping: Throughput below arrivals grows unfinished work.
  - limitations: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
  - evidence kind: constructed_example
  - example ref: math:example:information-overload:case-1
- Item:
  - context: Catch up partway
  - mapping: A quieter day can reduce a previous backlog.
  - limitations: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.
  - evidence kind: constructed_example
  - example ref: math:example:information-overload:case-2

## Source Refs

- source:local-completion:information-overload

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:information-overload. [Original offline authoring: Information overload](). Locator: content/planning/local-systems-completion.json · information-overload. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
