---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:complexity:case-5", "id": "math:example:complexity:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:complexity", "example_id": "math:example:complexity:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e62e1e271f33970bbded0d6ddcb881cde1f12aba7e83ada6799c7725c03f6a48"}, "purpose": "Which input growth changes a counted workload most?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e62e1e271f33970bbded0d6ddcb881cde1f12aba7e83ada6799c7725c03f6a48", "status": "draft", "title": "A different task", "topics": ["mathematics", "computation", "complexity"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A different task

Parent card: math:concept:complexity; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:complexity; revision 0.1.0-draft. Setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count. Expression: $T(n)=n,\qquad B(n)=\lfloor\log_2 n\rfloor+1\quad(n\ge1)$. Conditions required for a defined value (a case may test their violation): A sequential search compares one key at a time; its worst case inspects every key. Binary search uses distinct sorted keys and one comparison with each chosen midpoint. The count treats a key comparison as one operation and omits sorting, storage access, and string-length costs. Scope: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.

Case unit math:example:complexity:case-5. Setting: A catalog desk compares sequential and binary lookup in a sorted list. Count key comparisons, double the list, and keep the algorithm’s assumptions beside each count. Inputs: {"description": "Inspect every unordered pair among5 items, rather than look up one key."}. Result: {"conclusion": "Ten pair inspections versus at most five lookup comparisons."}. Limits: A comparison model does not account for all implementation costs. These examples do not establish lower bounds for every search model, complexity-class separations, or measured performance on a real device.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:complexity. [Original offline authoring: Complexity](). Locator: content/planning/local-systems-preparation-completion.json · complexity. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
