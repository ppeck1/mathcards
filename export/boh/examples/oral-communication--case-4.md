---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:oral-communication:case-4", "id": "math:example:oral-communication:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:oral-communication", "example_id": "math:example:oral-communication:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "12ee2126485a5c420ddb6ab1147b90138a55c6f82e99ee5aa6c4de7e20d9ec8d"}, "purpose": "How can repetition and clarification help a spoken message?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "12ee2126485a5c420ddb6ab1147b90138a55c6f82e99ee5aa6c4de7e20d9ec8d", "status": "draft", "title": "Detect without correcting", "topics": ["mathematics", "information", "oral communication"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Detect without correcting

Parent card: math:concept:oral-communication; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:oral-communication; revision 0.1.0-draft. Setting: Two hikers agree that yes means take the bridge and no means take the trail. Compare one spoken choice, repeated votes, and a clarifying question when the words are ambiguous. Expression: $M=2^b$. Conditions required for a defined value (a case may test their violation): Counting examples use a finite agreed message set. The three-repeat correction example assumes at most one binary substitution error. No measured human hearing or language error rates are asserted. Scope: A binary substitution model omits pronunciation, attention, social context, and semantic misunderstandings. No historical origin of speech or general human communication-capacity claim is made.

Case unit math:example:oral-communication:case-4. Setting: Two hikers agree that yes means take the bridge and no means take the trail. Compare one spoken choice, repeated votes, and a clarifying question when the words are ambiguous. Inputs: {"description": "Send a bit twice; receive01; at most one substitution."}. Result: {"conclusion": "An error is detected, not corrected."}. Limits: A binary substitution model omits pronunciation, attention, social context, and semantic misunderstandings. No historical origin of speech or general human communication-capacity claim is made.

## Complete worked case

- id: math:example:oral-communication:case-4
- title: Detect without correcting
- role: original_guided_example
- question: Detect without correcting
- setting: Two hikers agree that yes means take the bridge and no means take the trail. Compare one spoken choice, repeated votes, and a clarifying question when the words are ambiguous.
- assumptions:
  - Use exactly the stated case givens: Send a bit twice; receive01; at most one substitution.
- inputs:
  - description: Send a bit twice; receive01; at most one substitution.
- steps:
  - Item:
    - index: 1
    - expression: The two copies disagree
    - reason: At least one differs from a repeated original.
  - Item:
    - index: 2
    - expression: Original00 or11 could each yield01 with one error
    - reason: Neither candidate is uniquely selected.
- result:
  - conclusion: An error is detected, not corrected.
- interpretation: Redundancy can reveal uncertainty without resolving it.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: An error is detected, not corrected.
- limits: A binary substitution model omits pronunciation, attention, social context, and semantic misunderstandings. No historical origin of speech or general human communication-capacity claim is made.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Counting examples use a finite agreed message set.
  - The three-repeat correction example assumes at most one binary substitution error.
  - No measured human hearing or language error rates are asserted.

## Written exploration recipe

- component id: component:oral-communication
- renderer id: oral-communication-visual-model
- renderer version: 1
- model id: oral-communication-visual-model
- model revision: 1
- expression id: ast:oral-communication:expression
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
      - case-1: Two route choices
      - case-2: Four meeting places
      - case-3: Correct one wrong repetition
      - case-4: Detect without correcting
      - case-5: Ask a useful question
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
  - A binary substitution model omits pronunciation, attention, social context, and semantic misunderstandings. No historical origin of speech or general human communication-capacity claim is made.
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

- Source ID: source:local-completion:oral-communication. [Original offline authoring: Oral communication](). Locator: content/planning/local-systems-completion.json · oral-communication. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
