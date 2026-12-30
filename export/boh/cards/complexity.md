---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:complexity", "id": "math:concept:complexity", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:complexity", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "4573fe23efec550eef68a0cff3fd405ff7cf84f44101320478e4239d3e136596"}, "purpose": "Which input growth changes a counted workload most?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "4573fe23efec550eef68a0cff3fd405ff7cf84f44101320478e4239d3e136596", "status": "draft", "title": "Complexity", "topics": ["mathematics", "computation", "complexity"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Complexity

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:complexity; revision 0.1.0-draft. Setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count. Expression: $T(n)=n,\qquad B(n)=\lfloor\log_2 n\rfloor+1\quad(n\ge1)$. Conditions required for a defined value (a case may test their violation): A sequential search compares one key at a time; its worst case inspects every key. Binary search uses distinct sorted keys and one comparison with each chosen midpoint. The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs. Scope: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.

## Schema Version

0.1.0

## Id

math:concept:complexity

## Slug

complexity

## Type

concept

## Title

Complexity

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

- complexity

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

Which input growth changes a counted workload most?

## Meaning

Computational complexity compares resources as a function of input size under a declared computational model. Counting key comparisons can expose scaling differences without pretending to predict wall-clock time. A worst-case bound describes the hardest allowed input, not every run.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-search
  - math:concept:binary-search
- depth:
  []

## Definition

- setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count.
- formal latex: T(n)=n,\qquad B(n)=\lfloor\log_2 n\rfloor+1\quad(n\ge1)
- signature:
  - n: positive number of distinct sorted catalog keys
  - T: worst-case key-comparison count for the declared sequential lookup
  - B: worst-case midpoint-comparison count for the declared binary lookup
  - \lfloor\log 2n\rfloor: round the base-two logarithm downward
  - T {\mathrm{actual}}: actual comparison count on the particular sequential-search instance
- conditions:
  - A sequential search compares one key at a time; its worst case inspects every key.
  - Binary search uses distinct sorted keys and one comparison with each chosen midpoint.
  - The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
- domain notes: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:complexity

## Grammar

- pronunciation: Complexity
- expression latex: T(n)=n,\qquad B(n)=\lfloor\log_2 n\rfloor+1\quad(n\ge1)
- formation rule: Computational complexity compares resources as a function of input size under a declared computational model. Counting key comparisons can expose scaling differences without pretending to predict wall-clock time. A worst-case bound describes the hardest allowed input, not every run.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: n
    - role: positive number of distinct sorted catalog keys
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: worst-case key-comparison count for the declared sequential lookup
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: worst-case midpoint-comparison count for the declared binary lookup
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \lfloor\log_2n\rfloor
    - role: round the base-two logarithm downward
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T_{\mathrm{actual}}
    - role: actual comparison count on the particular sequential-search instance
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:complexity:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: T(n)=n,\qquad B(n)=\lfloor\log_2 n\rfloor+1\quad(n\ge1)
      - scope ref: scope:complexity
  - scopes:
    - Item:
      - id: scope:complexity
      - kind: guidedConcept
      - domain condition: A sequential search compares one key at a time; its worst case inspects every key. Binary search uses distinct sorted keys and one comparison with each chosen midpoint. The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.

## Properties

- Item:
  - claim: Input size alone does not specify what work is measured.
  - status: author-derived guided explanation; review pending
  - conditions: A sequential search compares one key at a time; its worst case inspects every key. Binary search uses distinct sorted keys and one comparison with each chosen midpoint. The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
  - derivation: n=\text{number of keys}
- Item:
  - claim: Different lookup rules inspect different numbers of keys.
  - status: author-derived guided explanation; review pending
  - conditions: A sequential search compares one key at a time; its worst case inspects every key. Binary search uses distinct sorted keys and one comparison with each chosen midpoint. The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
  - derivation: T(n)=n,\quad B(n)=\lfloor\log_2n\rfloor+1
- Item:
  - claim: A best-position hit may finish before its worst-case bound.
  - status: author-derived guided explanation; review pending
  - conditions: A sequential search compares one key at a time; its worst case inspects every key. Binary search uses distinct sorted keys and one comparison with each chosen midpoint. The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
  - derivation: T_{\mathrm{actual}}\le T(n)

## Examples

- Item:
  - id: math:example:complexity:case-1
  - title: Eight keys
  - role: original_guided_example
  - question: Eight keys
  - setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count.
  - assumptions:
    - Use exactly the stated case givens: A sorted list contains8 distinct keys.
  - inputs:
    - description: A sorted list contains8 distinct keys.
  - steps:
    - Item:
      - index: 1
      - expression: T(8)=8
      - reason: A sequential worst case checks all eight.
    - Item:
      - index: 2
      - expression: B(8)=floor(log2(8))+1=4
      - reason: The binary worst case uses four midpoint comparisons.
  - result:
    - conclusion: Counts 8 versus 4.
  - interpretation: The comparison assumes the sorted list already exists.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Counts 8 versus 4.
  - limits: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A sequential search compares one key at a time; its worst case inspects every key.
    - Binary search uses distinct sorted keys and one comparison with each chosen midpoint.
    - The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
- Item:
  - id: math:example:complexity:case-2
  - title: A larger catalog
  - role: original_guided_example
  - question: A larger catalog
  - setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count.
  - assumptions:
    - Use exactly the stated case givens: A sorted list contains1024 distinct keys.
  - inputs:
    - description: A sorted list contains1024 distinct keys.
  - steps:
    - Item:
      - index: 1
      - expression: T(1024)=1024
      - reason: The linear bound grows with every key.
    - Item:
      - index: 2
      - expression: B(1024)=floor(log2(1024))+1=11
      - reason: Ten halvings plus the stated final comparison give the bound.
  - result:
    - conclusion: Counts 1024 versus 11.
  - interpretation: These operation counts are not measured milliseconds.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Counts 1024 versus 11.
  - limits: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A sequential search compares one key at a time; its worst case inspects every key.
    - Binary search uses distinct sorted keys and one comparison with each chosen midpoint.
    - The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
- Item:
  - id: math:example:complexity:case-3
  - title: Double the input
  - role: original_guided_example
  - question: Double the input
  - setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count.
  - assumptions:
    - Use exactly the stated case givens: Compare worst-case key comparisons for sequential and binary search on sorted lists of 8 and 16 distinct keys.
  - inputs:
    - description: Compare worst-case key comparisons for sequential and binary search on sorted lists of 8 and 16 distinct keys.
  - steps:
    - Item:
      - index: 1
      - expression: T grows8→16
      - reason: The worst-case sequential count doubles.
    - Item:
      - index: 2
      - expression: B grows4→5
      - reason: One more midpoint comparison suffices in the worst case.
  - result:
    - conclusion: Different growth rates.
  - interpretation: Scaling behavior is clearer than judging algorithms from one small timing.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Different growth rates.
  - limits: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A sequential search compares one key at a time; its worst case inspects every key.
    - Binary search uses distinct sorted keys and one comparison with each chosen midpoint.
    - The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
- Item:
  - id: math:example:complexity:case-4
  - title: A best-position hit
  - role: original_guided_example
  - question: A best-position hit
  - setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count.
  - assumptions:
    - Use exactly the stated case givens: Sequential search on8 keys; the requested key is first.
  - inputs:
    - description: Sequential search on8 keys; the requested key is first.
  - steps:
    - Item:
      - index: 1
      - expression: Actual comparisons=1
      - reason: The search stops at its first match.
    - Item:
      - index: 2
      - expression: 1≤T(8)=8
      - reason: The worst-case count remains valid.
  - result:
    - conclusion: This run uses1 comparison.
  - interpretation: A maximum is not a prediction that every input incurs the maximum.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: This run uses1 comparison.
  - limits: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A sequential search compares one key at a time; its worst case inspects every key.
    - Binary search uses distinct sorted keys and one comparison with each chosen midpoint.
    - The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.
- Item:
  - id: math:example:complexity:case-5
  - title: A different task
  - role: original_guided_example
  - question: A different task
  - setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count.
  - assumptions:
    - Use exactly the stated case givens: Inspect every unordered pair among5 items, rather than look up one key.
  - inputs:
    - description: Inspect every unordered pair among5 items, rather than look up one key.
  - steps:
    - Item:
      - index: 1
      - expression: Pairs=5×4/2=10
      - reason: Every pair has two ordered listings, so divide by two.
    - Item:
      - index: 2
      - expression: One sequential lookup uses at most5 key comparisons
      - reason: The tasks require different outputs.
  - result:
    - conclusion: Ten pair inspections versus at most five lookup comparisons.
  - interpretation: Do not rank algorithms by counts unless they solve the same task under compatible assumptions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Ten pair inspections versus at most five lookup comparisons.
  - limits: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A sequential search compares one key at a time; its worst case inspects every key.
    - Binary search uses distinct sorted keys and one comparison with each chosen midpoint.
    - The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs.

## Glossary

- Item:
  - id: local-complexity-preparation-input-size
  - title: Input size
  - definition: The stated measure describing how large an instance is.
  - example: The catalog size is its number of keys.
  - symbols:
    []
- Item:
  - id: local-complexity-preparation-primitive-operation
  - title: Primitive operation
  - definition: One basic action counted as a unit in the chosen model.
  - example: A midpoint key comparison is counted as one.
  - symbols:
    []
- Item:
  - id: local-complexity-preparation-worst-case-bound
  - title: Worst-case bound
  - definition: A limit covering the most expensive allowed input of a given size.
  - example: Sequential lookup needs at most n comparisons.
  - symbols:
    []
- Item:
  - id: local-complexity-preparation-scaling
  - title: Scaling
  - definition: How a resource count changes with the input-size parameter.
  - example: Doubling n adds one comparison to the stated power-of-two binary examples.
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
  - target: math:concept:linear-search
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:binary-search
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:complexity
- renderer id: complexity-visual-model
- renderer version: 1
- model id: complexity-visual-model
- model revision: 1
- expression id: ast:complexity:expression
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
      - case-1: Eight keys
      - case-2: A larger catalog
      - case-3: Double the input
      - case-4: A best-position hit
      - case-5: A different task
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
  - A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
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
  - prompt: Which input growth changes a counted workload most?
  - answer: Computational complexity compares resources as a function of input size under a declared computational model. Counting key comparisons can expose scaling differences without pretending to predict wall-clock time. A worst-case bound describes the hardest allowed input, not every run.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Eight keys
  - mapping: The comparison assumes the sorted list already exists.
  - limitations: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
  - evidence kind: constructed_example
  - example ref: math:example:complexity:case-1
- Item:
  - context: A larger catalog
  - mapping: These operation counts are not measured milliseconds.
  - limitations: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.
  - evidence kind: constructed_example
  - example ref: math:example:complexity:case-2

## Source Refs

- source:local-completion:complexity

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:complexity. [Original offline authoring: Complexity](). Locator: content/planning/local-systems-preparation-completion.json · complexity. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
