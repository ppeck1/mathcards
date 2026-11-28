---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:sample-spaces:case-5", "id": "math:example:sample-spaces:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:sample-spaces", "example_id": "math:example:sample-spaces:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5fc6a2f4d5397e771a917d96485e798653c047bb8b09462a9ef273882b3562a2"}, "purpose": "Which possible outcomes belong to this probability model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5fc6a2f4d5397e771a917d96485e798653c047bb8b09462a9ef273882b3562a2", "status": "draft", "title": "Impossible and certain events", "topics": ["mathematics", "probability", "sample spaces"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Impossible and certain events

Parent card: math:concept:sample-spaces; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:sample-spaces; revision 0.1.0-draft. Setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights. Expression: $P(A)=\sum_{\omega\in A}p_\omega,\qquad \sum_{\omega\in\Omega}p_\omega=1$. Conditions required for a defined value (a case may test their violation): The sample space is finite in these examples. Weights are assigned by the model, not inferred from the number of labels. Equiprobability is used only when explicitly declared. Scope: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.

Case unit math:example:sample-spaces:case-5. Setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights. Inputs: {"description": "Any normalized finite probability model; compare the empty event with the full sample space."}. Result: {"conclusion": "Empty event probability 0; full-space probability 1."}. Limits: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.

## Complete worked case

- id: math:example:sample-spaces:case-5
- title: Impossible and certain events
- role: original_guided_example
- question: Impossible and certain events
- setting: An archive models two independently balanced label choices as ordered outcomes, then checks what changes when a different model supplies unequal outcome weights.
- assumptions:
  - Use exactly the stated case givens: Any normalized finite probability model; compare the empty event with the full sample space.
- inputs:
  - description: Any normalized finite probability model; compare the empty event with the full sample space.
- steps:
  - Item:
    - index: 1
    - expression: P(\varnothing)=0
    - reason: The empty event contains no weights to add.
  - Item:
    - index: 2
    - expression: P(\Omega)=\sum_{\omega\in\Omega}p_\omega=1
    - reason: The full event collects the entire normalized weight.
- result:
  - conclusion: Empty event probability 0; full-space probability 1.
- interpretation: These boundary values follow from the declared probability model, not repeated observations.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Empty event probability 0; full-space probability 1.
- limits: A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The sample space is finite in these examples.
  - Weights are assigned by the model, not inferred from the number of labels.
  - Equiprobability is used only when explicitly declared.

## Written exploration recipe

- component id: component:sample-spaces
- renderer id: sample-spaces-visual-model
- renderer version: 1
- model id: sample-spaces-visual-model
- model revision: 1
- expression id: ast:sample-spaces:expression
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
      - case-1: Exactly one head
      - case-2: A single marked tile
      - case-3: Three balanced switches
      - case-4: Unequal weights defeat simple counting
      - case-5: Impossible and certain events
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
  - A finite outcome list does not prove equal likelihood or describe every possible real-world detail.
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

- Source ID: source:local-completion:sample-spaces. [Original offline authoring: Sample spaces](). Locator: content/planning/local-physical-preparation-completion.json · sample-spaces. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
