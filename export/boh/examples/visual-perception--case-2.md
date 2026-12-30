---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:visual-perception:case-2", "id": "math:example:visual-perception:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:visual-perception", "example_id": "math:example:visual-perception:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cc9fc5b201db6c35588d9d7d5739248aed159e220e67f1656cfe825e62e49ff6"}, "purpose": "Which visual distinctions survive a chosen feature summary?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cc9fc5b201db6c35588d9d7d5739248aed159e220e67f1656cfe825e62e49ff6", "status": "draft", "title": "Add the same offset", "topics": ["mathematics", "computational-neuroscience", "visual perception"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Add the same offset

Parent card: math:concept:visual-perception; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:visual-perception; revision 0.1.0-draft. Setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed. Expression: $d=x_L-x_R,\qquad b=\frac{x_L+x_R}{2}$. Conditions required for a defined value (a case may test their violation): Brightness values are declared scalar image measurements in common units. The difference and mean are hand-chosen features. No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred. Scope: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.

Case unit math:example:visual-perception:case-2. Setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed. Inputs: {"description": "Left and right brightness start at 3 and 1. Add 5 to both, giving 8 and 6."}. Result: {"conclusion": "Difference unchanged; mean increases."}. Limits: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.

## Complete worked case

- id: math:example:visual-perception:case-2
- title: Add the same offset
- role: original_guided_example
- question: Add the same offset
- setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed.
- assumptions:
  - Use exactly the stated case givens: Left and right brightness start at 3 and 1. Add 5 to both, giving 8 and 6.
- inputs:
  - description: Left and right brightness start at 3 and 1. Add 5 to both, giving 8 and 6.
- steps:
  - Item:
    - index: 1
    - expression: d=8−6=2
    - reason: The common offset cancels in subtraction.
  - Item:
    - index: 2
    - expression: b=(8+6)/2=7
    - reason: The average rises by five.
- result:
  - conclusion: Difference unchanged; mean increases.
- interpretation: A feature can be invariant to one transformation while another feature records it.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Difference unchanged; mean increases.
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
