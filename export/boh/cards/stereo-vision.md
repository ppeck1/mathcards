---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:stereo-vision", "id": "math:concept:stereo-vision", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:stereo-vision", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "406ec7d521dfc4ad58b5a51ca98c2786e0336e775fdd5bbc95cffd4daf067253"}, "purpose": "How does the gap between two images reveal depth?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "406ec7d521dfc4ad58b5a51ca98c2786e0336e775fdd5bbc95cffd4daf067253", "status": "draft", "title": "Stereo vision", "topics": ["mathematics", "computational-neuroscience", "stereo vision"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Stereo vision

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:stereo-vision; revision 0.1.0-draft. Setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart. Expression: $Z=\frac{fB}{d}$. Conditions required for a defined value (a case may test their violation): The two ideal pinhole cameras are calibrated and rectified. Both image points correspond to the same physical point. Disparity is positive; focal length and baseline are positive. Scope: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.

## Schema Version

0.1.0

## Id

math:concept:stereo-vision

## Slug

stereo-vision

## Type

concept

## Title

Stereo vision

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-10T00:00:00Z

## Review

- mathematics: Original offline guided introduction; independent review pending.
- history: No online research or priority verification performed.
- interaction: Guided-stage navigation; not an executable quantitative model of the subject.

## Source Policy

Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.

## Aliases

- stereo vision

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How does the gap between two images reveal depth?

## Meaning

Stereo geometry compares corresponding image points from two viewpoints. In an ideal rectified pinhole setup, depth is focal length times baseline divided by disparity. The equation depends on calibration and correct correspondence; it is not a complete explanation of visual perception.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:ratio-scale
  - math:concept:perspective-projection
- depth:
  []

## Definition

- setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart.
- formal latex: Z=\frac{fB}{d}
- signature:
  - Z: depth from the camera reference plane
  - f: focal length in image-coordinate units
  - B: distance between camera centers
  - d: positive disparity in the same image units as f
- conditions:
  - The two ideal pinhole cameras are calibrated and rectified.
  - Both image points correspond to the same physical point.
  - Disparity is positive; focal length and baseline are positive.
- domain notes: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:stereo-vision

## Grammar

- pronunciation: Stereo vision
- expression latex: Z=\frac{fB}{d}
- formation rule: Stereo geometry compares corresponding image points from two viewpoints. In an ideal rectified pinhole setup, depth is focal length times baseline divided by disparity. The equation depends on calibration and correct correspondence; it is not a complete explanation of visual perception.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: Z
    - role: depth from the camera reference plane
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f
    - role: focal length in image-coordinate units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: distance between camera centers
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: d
    - role: positive disparity in the same image units as f
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:stereo-vision:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: Z=\frac{fB}{d}
      - scope ref: scope:stereo-vision
  - scopes:
    - Item:
      - id: scope:stereo-vision
      - kind: guidedConcept
      - domain condition: The two ideal pinhole cameras are calibrated and rectified. Both image points correspond to the same physical point. Disparity is positive; focal length and baseline are positive.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: Find the same marker in both views and measure the horizontal gap.
  - status: author-derived guided explanation; review pending
  - conditions: The two ideal pinhole cameras are calibrated and rectified. Both image points correspond to the same physical point. Disparity is positive; focal length and baseline are positive.
  - derivation: d=u_L-u_R
- Item:
  - claim: Multiply the focal length by the distance between the cameras and divide by the disparity.
  - status: author-derived guided explanation; review pending
  - conditions: The two ideal pinhole cameras are calibrated and rectified. Both image points correspond to the same physical point. Disparity is positive; focal length and baseline are positive.
  - derivation: fB
- Item:
  - claim: With the same cameras and a correct match, halving a positive disparity doubles the depth.
  - status: author-derived guided explanation; review pending
  - conditions: The two ideal pinhole cameras are calibrated and rectified. Both image points correspond to the same physical point. Disparity is positive; focal length and baseline are positive.
  - derivation: Z=fB/d

## Examples

- Item:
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
- Item:
  - id: math:example:stereo-vision:case-2
  - title: Double disparity
  - role: original_guided_example
  - question: If the image gap doubles, does the depth double too?
  - setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart.
  - assumptions:
    - Use exactly the stated case givens: Keep f = 2 and B = 3. The same marker now has disparity d = 2 image units.
  - inputs:
    - description: Keep f = 2 and B = 3. The same marker now has disparity d = 2 image units.
  - steps:
    - Item:
      - index: 1
      - expression: fB = 2 × 3 = 6
      - reason: The matched images are twice as far apart. The camera spacing and focal length stay fixed.
    - Item:
      - index: 2
      - expression: Z = 6 / 2 = 3
      - reason: The same scale is divided by a gap twice as large.
  - result:
    - conclusion: Depth = 3 length units.
  - interpretation: Doubling the disparity from 1 to 2 halves the depth from 6 to 3.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Depth = 3 length units.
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
- Item:
  - id: math:example:stereo-vision:case-3
  - title: Wider baseline
  - role: original_guided_example
  - question: What if the cameras move twice as far apart and the gap stays at 1?
  - setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart.
  - assumptions:
    - Use exactly the stated case givens: Focal length f = 2, camera spacing B = 6 and disparity d = 1.
  - inputs:
    - description: Focal length f = 2, camera spacing B = 6 and disparity d = 1.
  - steps:
    - Item:
      - index: 1
      - expression: fB = 2 × 6 = 12
      - reason: The distance between the cameras, called the baseline, doubles from 3 to 6.
    - Item:
      - index: 2
      - expression: Z = 12 / 1 = 12
      - reason: Divide the larger scale by the same one-unit gap.
  - result:
    - conclusion: Depth = 12 length units.
  - interpretation: The same image gap now corresponds to twice the depth. Comparing gaps alone only works when the calibration stays fixed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Depth = 12 length units.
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
- Item:
  - id: math:example:stereo-vision:case-4
  - title: Zero disparity
  - role: original_guided_example
  - question: Can we find a finite depth if the image positions line up?
  - setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart.
  - assumptions:
    - Use exactly the stated case givens: Focal length f = 2 and camera spacing B = 3. The two positions coincide, so d = 0.
  - inputs:
    - description: Focal length f = 2 and camera spacing B = 3. The two positions coincide, so d = 0.
  - steps:
    - Item:
      - index: 1
      - expression: fB = 2 × 3 = 6
      - reason: The calibrated scale is still 6, but the two views show no horizontal gap.
    - Item:
      - index: 2
      - expression: 6 / 0
      - reason: Division by zero is undefined. The finite-depth rule needs a positive gap.
  - result:
    - conclusion: No finite depth.
  - interpretation: As a positive gap approaches zero, the calculated depth grows without bound. A zero gap gives no finite distance.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No finite depth.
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
- Item:
  - id: math:example:stereo-vision:case-5
  - title: An incorrect match
  - role: original_guided_example
  - question: Can a plausible gap give the wrong answer?
  - setting: Two cameras look at one marker. The horizontal gap between its two image positions is called disparity. Compare the first two examples with the cameras fixed, then see what changes when the cameras move apart.
  - assumptions:
    - Use exactly the stated case givens: With f = 2 and B = 3, two different markers appear one image unit apart.
  - inputs:
    - description: With f = 2 and B = 3, two different markers appear one image unit apart.
  - steps:
    - Item:
      - index: 1
      - expression: fB = 2 × 3 = 6
      - reason: The calibration is known, but the circle and square are different markers.
    - Item:
      - index: 2
      - expression: 6 / 1 = 6
      - reason: The arithmetic gives 6. The gap compares different objects, so it is not a disparity for either marker.
  - result:
    - conclusion: No supported depth estimate.
  - interpretation: The two images must depict the same point. The number 6 cannot locate either of these markers.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No supported depth estimate.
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

## Glossary

- Item:
  - id: local-stereo-vision-disparity
  - title: Disparity
  - definition: The difference between matched point positions in two rectified images.
  - example: Positions4 and3 give disparity1.
  - symbols:
    []
- Item:
  - id: local-stereo-vision-baseline
  - title: Baseline
  - definition: The separation of the two camera centers.
  - example: The toy cameras are three length units apart.
  - symbols:
    []
- Item:
  - id: local-stereo-vision-rectification
  - title: Rectification
  - definition: A transformation aligning corresponding search directions between two views.
  - example: The toy views compare horizontal positions.
  - symbols:
    []
- Item:
  - id: local-stereo-vision-correspondence
  - title: Correspondence
  - definition: An association between observations of the same physical feature.
  - example: Both marked pixels must depict one marker.
  - symbols:
    []

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:ratio-scale
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:perspective-projection
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: How does the gap between two images reveal depth?
  - answer: Stereo geometry compares corresponding image points from two viewpoints. In an ideal rectified pinhole setup, depth is focal length times baseline divided by disparity. The equation depends on calibration and correct correspondence; it is not a complete explanation of visual perception.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A first depth
  - mapping: A gap of 1 gives a depth of 6. With the cameras fixed, a smaller gap puts the marker farther away.
  - limitations: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.
  - evidence kind: constructed_example
  - example ref: math:example:stereo-vision:case-1
- Item:
  - context: Double disparity
  - mapping: Doubling the disparity from 1 to 2 halves the depth from 6 to 3.
  - limitations: Occlusion, lens distortion, noisy calibration, and correspondence uncertainty are omitted. The geometric computation does not establish a biological mechanism for stereo perception.
  - evidence kind: constructed_example
  - example ref: math:example:stereo-vision:case-2

## Source Refs

- source:local-completion:stereo-vision

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:stereo-vision. [Original offline authoring: Stereo vision](). Locator: content/planning/local-systems-completion.json · stereo-vision. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
