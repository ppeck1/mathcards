---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:communication-history:case-5", "id": "math:example:communication-history:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:communication-history", "example_id": "math:example:communication-history:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "263f971ff5a71026bc4403dfd0ab024fe1f2cda3f31f4e5d8b9889e0e04c88b5"}, "purpose": "What changes when a message moves through a different medium?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "263f971ff5a71026bc4403dfd0ab024fe1f2cda3f31f4e5d8b9889e0e04c88b5", "status": "draft", "title": "Bound a chronology claim", "topics": ["mathematics", "information", "communication history"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Bound a chronology claim

Parent card: math:concept:communication-history; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:communication-history; revision 0.1.0-draft. Setting: A fictional archive receives the same four-choice status report as spoken words, ink marks, and electrical pulses. Separate the shared message choices from the different requirements for storing and interpreting each record. Expression: $\mathrm{message}\longrightarrow\mathrm{encoding}\longrightarrow\mathrm{medium}\longrightarrow\mathrm{interpretation}$. Conditions required for a defined value (a case may test their violation): The archive is a comparison exercise, not an account of a named culture or invention. A codebook is shared before decoding. Information counts below assume four equally likely message choices. Scope: The lesson makes no origin, date, inventor, or universal historical sequence claim. A finite symbol count measures uncertainty in a chosen model, not the full meaning or cultural value of communication.

Case unit math:example:communication-history:case-5. Setting: A fictional archive receives the same four-choice status report as spoken words, ink marks, and electrical pulses. Separate the shared message choices from the different requirements for storing and interpreting each record. Inputs: {"description": "A surviving object is labeled earlier than another by an independently supplied ordering."}. Result: {"conclusion": "Earlier surviving evidence is not proof of origin."}. Limits: The lesson makes no origin, date, inventor, or universal historical sequence claim. A finite symbol count measures uncertainty in a chosen model, not the full meaning or cultural value of communication.

## Complete worked case

- id: math:example:communication-history:case-5
- title: Bound a chronology claim
- role: original_guided_example
- question: Bound a chronology claim
- setting: A fictional archive receives the same four-choice status report as spoken words, ink marks, and electrical pulses. Separate the shared message choices from the different requirements for storing and interpreting each record.
- assumptions:
  - Use exactly the stated case givens: A surviving object is labeled earlier than another by an independently supplied ordering.
- inputs:
  - description: A surviving object is labeled earlier than another by an independently supplied ordering.
- steps:
  - Item:
    - index: 1
    - expression: The ordering compares these two surviving records
    - reason: It is evidence about this collection.
  - Item:
    - index: 2
    - expression: Absent records may once have existed
    - reason: The collection does not establish the first-ever use.
- result:
  - conclusion: Earlier surviving evidence is not proof of origin.
- interpretation: Priority claims need more than an ordered exhibit list.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Earlier surviving evidence is not proof of origin.
- limits: The lesson makes no origin, date, inventor, or universal historical sequence claim. A finite symbol count measures uncertainty in a chosen model, not the full meaning or cultural value of communication.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The archive is a comparison exercise, not an account of a named culture or invention.
  - A codebook is shared before decoding.
  - Information counts below assume four equally likely message choices.

## Written exploration recipe

- component id: component:communication-history
- renderer id: communication-history-visual-model
- renderer version: 1
- model id: communication-history-visual-model
- model revision: 1
- expression id: ast:communication-history:expression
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
      - case-1: One message, two carriers
      - case-2: A durable unread record
      - case-3: Speed is not durability
      - case-4: Copied words lose context
      - case-5: Bound a chronology claim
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
  - The lesson makes no origin, date, inventor, or universal historical sequence claim. A finite symbol count measures uncertainty in a chosen model, not the full meaning or cultural value of communication.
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

- Source ID: source:local-completion:communication-history. [Original offline authoring: Communication history](). Locator: content/planning/local-systems-completion.json · communication-history. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
