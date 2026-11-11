---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:stereo-vision:case-5", "id": "math:example:stereo-vision:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:stereo-vision", "example_id": "math:example:stereo-vision:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "212cea2672a450b75fdb85c47e41819ef36ab49e20d34078feee2e041a674195"}, "purpose": "Why does a smaller disparity suggest a more distant point?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "212cea2672a450b75fdb85c47e41819ef36ab49e20d34078feee2e041a674195", "status": "draft", "title": "An incorrect match", "topics": ["mathematics", "computational-neuroscience", "stereo vision"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An incorrect match

Parent card: math:concept:stereo-vision; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:stereo-vision; revision 0.1.0-draft. Setting: Two aligned toy cameras view the same marker. Move the marker’s matching image positions and follow their separation into a depth bar. Expression: $Z=\frac{fB}{d}$. Conditions required for a defined value (a case may test their violation): The two ideal pinhole cameras are calibrated and rectified. Both image points correspond to the same physical point. Disparity is positive; focal length and baseline are positive. Scope: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.

Case unit math:example:stereo-vision:case-5. Setting: Two aligned toy cameras view the same marker. Move the marker’s matching image positions and follow their separation into a depth bar. Inputs: {"description": "Image positions yield d=1 but depict different objects."}. Result: {"conclusion": "The computed number is not a supported depth estimate."}. Limits: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.

## Complete worked case

- id: math:example:stereo-vision:case-5
- title: An incorrect match
- role: original_guided_example
- question: An incorrect match
- setting: Two aligned toy cameras view the same marker. Move the marker’s matching image positions and follow their separation into a depth bar.
- assumptions:
  - Use exactly the stated case givens: Image positions yield d=1 but depict different objects.
- inputs:
  - description: Image positions yield d=1 but depict different objects.
- steps:
  - Item:
    - index: 1
    - expression: The algebra would return Z=6
    - reason: The numerical inputs fit the expression.
  - Item:
    - index: 2
    - expression: The correspondence condition fails
    - reason: The two rays are not justified as images of the same point.
- result:
  - conclusion: The computed number is not a supported depth estimate.
- interpretation: Checking a model’s input meaning comes before interpreting its output.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The computed number is not a supported depth estimate.
- limits: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The two ideal pinhole cameras are calibrated and rectified.
  - Both image points correspond to the same physical point.
  - Disparity is positive; focal length and baseline are positive.

## Written exploration recipe

- component id: component:stereo-vision
- renderer id: stereo-vision-visual-model
- renderer version: 1
- model id: stereo-vision-visual-model
- model revision: 1
- expression id: ast:stereo-vision:expression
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
      - case-1: A first depth
      - case-2: Double disparity
      - case-3: Wider baseline
      - case-4: Zero disparity
      - case-5: An incorrect match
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
  - Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.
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

- Source ID: source:local-completion:stereo-vision. [Original offline authoring: Stereo vision](). Locator: content/planning/local-systems-completion.json · stereo-vision. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
