---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:neurobiological-measurement:case-5", "id": "math:example:neurobiological-measurement:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:neurobiological-measurement", "example_id": "math:example:neurobiological-measurement:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "db0df30fa5393b00ab05e30027d7997e37e48018b3ac7b68ad0e240b5b80d342"}, "purpose": "What can a recorded signal tell us about its hidden source?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "db0df30fa5393b00ab05e30027d7997e37e48018b3ac7b68ad0e240b5b80d342", "status": "draft", "title": "Sampling can miss change", "topics": ["mathematics", "computational-neuroscience", "neurobiological measurement"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Sampling can miss change

Parent card: math:concept:neurobiological-measurement; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:neurobiological-measurement; revision 0.1.0-draft. Setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source. Expression: $y=ax+b+\varepsilon$. Conditions required for a defined value (a case may test their violation): The linear observation law is a declared illustration. An inverse requires known nonzero gain and a known offset. Averaging error is justified only under additional stated error assumptions. Scope: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.

Case unit math:example:neurobiological-measurement:case-5. Setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source. Inputs: {"description": "Signal cos(2πt); sample only at integer times."}. Result: {"conclusion": "These samples do not distinguish oscillation from a constant."}. Limits: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.

## Complete worked case

- id: math:example:neurobiological-measurement:case-5
- title: Sampling can miss change
- role: original_guided_example
- question: Sampling can miss change
- setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source.
- assumptions:
  - Use exactly the stated case givens: Signal cos(2πt); sample only at integer times.
- inputs:
  - description: Signal cos(2πt); sample only at integer times.
- steps:
  - Item:
    - index: 1
    - expression: At t=0,1,2, the readings are1,1,1
    - reason: Every sample falls at the same phase.
  - Item:
    - index: 2
    - expression: A constant signal1 has the same sampled values
    - reason: The observed sequence fits more than one continuous signal.
- result:
  - conclusion: These samples do not distinguish oscillation from a constant.
- interpretation: Sampling design constrains the processes a recording can resolve.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: These samples do not distinguish oscillation from a constant.
- limits: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The linear observation law is a declared illustration.
  - An inverse requires known nonzero gain and a known offset.
  - Averaging error is justified only under additional stated error assumptions.

## Written exploration recipe

- component id: component:neurobiological-measurement
- renderer id: neurobiological-measurement-visual-model
- renderer version: 1
- model id: neurobiological-measurement-visual-model
- model revision: 1
- expression id: ast:neurobiological-measurement:expression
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
      - case-1: Known calibration
      - case-2: Unknown calibration
      - case-3: Two opposite errors
      - case-4: An uninformative sensor
      - case-5: Sampling can miss change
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
  - No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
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

- Source ID: source:local-completion:neurobiological-measurement. [Original offline authoring: Neurobiological measurement](). Locator: content/planning/local-systems-completion.json · neurobiological-measurement. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
