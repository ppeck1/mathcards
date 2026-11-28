---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:knowledge-organization:case-5", "id": "math:example:knowledge-organization:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:knowledge-organization", "example_id": "math:example:knowledge-organization:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "c642665f6487a80e10676ed6fdeed0957244082f4b181751ea5d6f50be4a9123"}, "purpose": "How can the same item belong to several useful routes through a collection?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "c642665f6487a80e10676ed6fdeed0957244082f4b181751ea5d6f50be4a9123", "status": "draft", "title": "Hierarchy versus cross-link", "topics": ["mathematics", "information", "knowledge organization"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Hierarchy versus cross-link

Parent card: math:concept:knowledge-organization; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:knowledge-organization; revision 0.1.0-draft. Setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice. Expression: $R\subseteq I\times T,\qquad \mathrm{AND}=A\cap B,\quad\mathrm{OR}=A\cup B$. Conditions required for a defined value (a case may test their violation): Tags have stated meanings and stable item identifiers. Search AND and OR operate on sets, not duplicate-bearing lists. Related-to links need not obey the no-cycle rule of a strict hierarchy. Scope: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.

Case unit math:example:knowledge-organization:case-5. Setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice. Inputs: {"description": "A broader-than B and B broader-than C; related links also connect C to A."}. Result: {"conclusion": "Use typed relations."}. Limits: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.

## Complete worked case

- id: math:example:knowledge-organization:case-5
- title: Hierarchy versus cross-link
- role: original_guided_example
- question: Hierarchy versus cross-link
- setting: An atlas desk tags three lesson cards with algebra and geometry. Follow an intersecting search into the shared card, then widen it to either field without counting the shared card twice.
- assumptions:
  - Use exactly the stated case givens: A broader-than B and B broader-than C; related links also connect C to A.
- inputs:
  - description: A broader-than B and B broader-than C; related links also connect C to A.
- steps:
  - Item:
    - index: 1
    - expression: A strict broader-than cycle would contradict strict ordering
    - reason: The hierarchy must avoid returning to an ancestor.
  - Item:
    - index: 2
    - expression: A related-to triangle can be useful
    - reason: Association is a different relation from strict containment.
- result:
  - conclusion: Use typed relations.
- interpretation: A map should not turn every useful connection into a parent-child claim.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Use typed relations.
- limits: A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Tags have stated meanings and stable item identifiers.
  - Search AND and OR operate on sets, not duplicate-bearing lists.
  - Related-to links need not obey the no-cycle rule of a strict hierarchy.

## Written exploration recipe

- component id: component:knowledge-organization
- renderer id: knowledge-organization-visual-model
- renderer version: 1
- model id: knowledge-organization-visual-model
- model revision: 1
- expression id: ast:knowledge-organization:expression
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
      - case-1: Find a shared lesson
      - case-2: Broaden the search
      - case-3: Count overlapping categories
      - case-4: Rename a concept
      - case-5: Hierarchy versus cross-link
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
  - A useful classification is editorial and task-dependent; it does not certify a universal map of all knowledge. Set membership and cross-links require ongoing review as definitions and content change.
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

- Source ID: source:local-completion:knowledge-organization. [Original offline authoring: Knowledge organization](). Locator: content/planning/local-systems-completion.json · knowledge-organization. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
