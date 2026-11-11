---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:history-of-mathematics:case-4", "id": "math:example:history-of-mathematics:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:history-of-mathematics", "example_id": "math:example:history-of-mathematics:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "08d7664d623237a8e9af6e57fa822ff89bff264d158fd092c6b71395a7113d08"}, "purpose": "How can we compare mathematical records without inventing a story of priority?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "08d7664d623237a8e9af6e57fa822ff89bff264d158fd092c6b71395a7113d08", "status": "draft", "title": "Earliest surviving is not first", "topics": ["mathematics", "history", "history of mathematics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Earliest surviving is not first

Parent card: math:concept:history-of-mathematics; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:history-of-mathematics; revision 0.1.0-draft. Setting: A fictional archive contains two records of the same odd-number sum and a later retelling. Compare the mathematical reasoning separately from the evidence about provenance and transmission. Expression: $1+3+\cdots+(2n-1)=n^2\qquad(n\ge1)$. Conditions required for a defined value (a case may test their violation): Archive labels and documents are invented comparison cases. The identity concerns positive integer n. No names, dates, origins, or transmission claims about real traditions are supplied. Scope: The invented archive establishes no chronology or attribution about real people or cultures. A modern proof can help identify mathematical content while obscuring the original representation or purpose.

Case unit math:example:history-of-mathematics:case-4. Setting: A fictional archive contains two records of the same odd-number sum and a later retelling. Compare the mathematical reasoning separately from the evidence about provenance and transmission. Inputs: {"description": "Two fictional records have an independently established order A before B."}. Result: {"conclusion": "Priority remains narrower than first-ever invention."}. Limits: The invented archive establishes no chronology or attribution about real people or cultures. A modern proof can help identify mathematical content while obscuring the original representation or purpose.

## Complete worked case

- id: math:example:history-of-mathematics:case-4
- title: Earliest surviving is not first
- role: original_guided_example
- question: Earliest surviving is not first
- setting: A fictional archive contains two records of the same odd-number sum and a later retelling. Compare the mathematical reasoning separately from the evidence about provenance and transmission.
- assumptions:
  - Use exactly the stated case givens: Two fictional records have an independently established order A before B.
- inputs:
  - description: Two fictional records have an independently established order A before B.
- steps:
  - Item:
    - index: 1
    - expression: A shows the method was recorded by its attested context
    - reason: That is a positive evidence claim.
  - Item:
    - index: 2
    - expression: A does not rule out lost earlier records
    - reason: Absence from the archive is not proof of nonexistence.
- result:
  - conclusion: Priority remains narrower than first-ever invention.
- interpretation: A historical conclusion must match the reach of the surviving evidence.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Priority remains narrower than first-ever invention.
- limits: The invented archive establishes no chronology or attribution about real people or cultures. A modern proof can help identify mathematical content while obscuring the original representation or purpose.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Archive labels and documents are invented comparison cases.
  - The identity concerns positive integer n.
  - No names, dates, origins, or transmission claims about real traditions are supplied.

## Written exploration recipe

- component id: component:history-of-mathematics
- renderer id: history-of-mathematics-visual-model
- renderer version: 1
- model id: history-of-mathematics-visual-model
- model revision: 1
- expression id: ast:history-of-mathematics:expression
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
      - case-1: Check one identity case
      - case-2: A general algebraic proof
      - case-3: A geometric presentation
      - case-4: Earliest surviving is not first
      - case-5: A name is not provenance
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
  - The invented archive establishes no chronology or attribution about real people or cultures. A modern proof can help identify mathematical content while obscuring the original representation or purpose.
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

- Source ID: source:local-completion:history-of-mathematics. [Original offline authoring: History of mathematics](). Locator: content/planning/local-systems-completion.json · history-of-mathematics. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
