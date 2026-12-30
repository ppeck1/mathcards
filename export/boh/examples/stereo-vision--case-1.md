---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:stereo-vision:case-1", "id": "math:example:stereo-vision:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:stereo-vision", "example_id": "math:example:stereo-vision:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "406ec7d521dfc4ad58b5a51ca98c2786e0336e775fdd5bbc95cffd4daf067253"}, "purpose": "How does the gap between two images reveal depth?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "406ec7d521dfc4ad58b5a51ca98c2786e0336e775fdd5bbc95cffd4daf067253", "status": "draft", "title": "A first depth", "topics": ["mathematics", "computational-neuroscience", "stereo vision"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A first depth

Parent card: math:concept:stereo-vision; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:stereo-vision; revision 0.1.0-draft. Setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart. Expression: $Z=\frac{fB}{d}$. Conditions required for a defined value (a case may test their violation): The two ideal pinhole cameras are calibrated and rectified. Both image points correspond to the same physical point. Disparity is positive; focal length and baseline are positive. Scope: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.

Case unit math:example:stereo-vision:case-1. Setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart. Inputs: {"description": "Focal length f = 2 image units, camera spacing B = 3 length units and disparity d = 1 image unit."}. Result: {"conclusion": "Depth = 6 length units."}. Limits: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.

## Complete worked case

- id: math:example:stereo-vision:case-1
- title: A first depth
- role: original_guided_example
- question: What depth gives a gap of one image unit?
- setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart.
- assumptions:
  - Use exactly the stated case givens: Focal length f = 2 image units, camera spacing B = 3 length units and disparity d = 1 image unit.
- inputs:
  - description: Focal length f = 2 image units, camera spacing B = 3 length units and disparity d = 1 image unit.
- steps:
  - Item:
    - index: 1
    - expression: fB = 2 × 3 = 6
    - reason: Match the same marker in both views. The product of focal length and camera spacing sets the depth scale.
  - Item:
    - index: 2
    - expression: Z = 6 / 1 = 6
    - reason: Divide the scale by the gap of one image unit.
- result:
  - conclusion: Depth = 6 length units.
- interpretation: A gap of 1 gives a depth of 6. With the cameras fixed, a smaller gap puts the marker farther away.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Depth = 6 length units.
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
