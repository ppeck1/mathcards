---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:visual-perception:case-5", "id": "math:example:visual-perception:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:visual-perception", "example_id": "math:example:visual-perception:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f76b2a7ad0e85be812c870ee1bc7169b227b594b20b5205f2c0d597224c02260"}, "purpose": "Which visual distinctions survive a chosen feature summary?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f76b2a7ad0e85be812c870ee1bc7169b227b594b20b5205f2c0d597224c02260", "status": "draft", "title": "Magnitude loses direction", "topics": ["mathematics", "computational-neuroscience", "visual perception"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Magnitude loses direction

Parent card: math:concept:visual-perception; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:visual-perception; revision 0.1.0-draft. Setting: A tiny image strip has a left and a right patch. Move their brightness together or reverse their order, and compare the difference arrow with the average-brightness bar. Expression: $d=x_L-x_R,\qquad b=\frac{x_L+x_R}{2}$. Conditions required for a defined value (a case may test their violation): Brightness values are declared scalar image measurements in common units. The difference and mean are hand-chosen features. No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred. Scope: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.

Case unit math:example:visual-perception:case-5. Setting: A tiny image strip has a left and a right patch. Move their brightness together or reverse their order, and compare the difference arrow with the average-brightness bar. Inputs: {"description": "Compare pairs (3,1) and (1,3)."}. Result: {"conclusion": "Same magnitude, opposite orientations."}. Limits: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.

## Complete worked case

- id: math:example:visual-perception:case-5
- title: Magnitude loses direction
- role: original_guided_example
- question: Magnitude loses direction
- setting: A tiny image strip has a left and a right patch. Move their brightness together or reverse their order, and compare the difference arrow with the average-brightness bar.
- assumptions:
  - Use exactly the stated case givens: Compare pairs (3,1) and (1,3).
- inputs:
  - description: Compare pairs (3,1) and (1,3).
- steps:
  - Item:
    - index: 1
    - expression: Their signed differences are2 and−2
    - reason: The original feature distinguishes the order.
  - Item:
    - index: 2
    - expression: Both absolute differences equal2
    - reason: The magnitude map merges the two cases.
- result:
  - conclusion: Same magnitude, opposite orientations.
- interpretation: A representation useful for strength can omit information needed for direction.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Same magnitude, opposite orientations.
- limits: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Brightness values are declared scalar image measurements in common units.
  - The difference and mean are hand-chosen features.
  - No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.

## Written exploration recipe

- component id: component:visual-perception
- renderer id: visual-perception-visual-model
- renderer version: 1
- model id: visual-perception-visual-model
- model revision: 1
- expression id: ast:visual-perception:expression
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
      - case-1: A left-bright edge
      - case-2: Add the same offset
      - case-3: Reverse the order
      - case-4: Uniform brightness
      - case-5: Magnitude loses direction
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
  - Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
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

- Source ID: source:local-completion:visual-perception. [Original offline authoring: Visual perception](). Locator: content/planning/local-systems-preparation-completion.json · visual-perception. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
