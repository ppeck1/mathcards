---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:information-overload:case-5", "id": "math:example:information-overload:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:information-overload", "example_id": "math:example:information-overload:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a27eb130cae9c4d5964321cd6270ecff64081e71ef55eadb811e175e033f6d92"}, "purpose": "When does an incoming stream outgrow a declared processing capacity?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a27eb130cae9c4d5964321cd6270ecff64081e71ef55eadb811e175e033f6d92", "status": "draft", "title": "Prioritize a queue", "topics": ["mathematics", "information", "information overload"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Prioritize a queue

Parent card: math:concept:information-overload; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:information-overload; revision 0.1.0-draft. Setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density. Expression: $B_{t+1}=\max(0,B_t+A_t-D_t)$. Conditions required for a defined value (a case may test their violation): Items are treated as interchangeable units of work. Capacity cannot process more items than are available; the maximum prevents a negative queue. The recurrence is a workflow model, not an empirical law of human attention. Scope: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.

Case unit math:example:information-overload:case-5. Setting: A reading desk receives article requests each day. Track arrivals and completed requests into a backlog, then compare reducing duplicates with merely increasing the display density. Inputs: {"description": "Six items arrive; capacity3; a rule selects three urgent-tagged items."}. Result: {"conclusion": "Backlog 3 under both FIFO and priority selection."}. Limits: No cognitive capacity, clinical threshold, or psychological effect is quantified. The simple queue omits variable task size, deadlines, errors, and whether an item matters to a reader.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:information-overload. [Original offline authoring: Information overload](). Locator: content/planning/local-systems-completion.json · information-overload. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
