---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:vestibulo-ocular-reflex:case-5", "id": "math:example:vestibulo-ocular-reflex:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vestibulo-ocular-reflex", "example_id": "math:example:vestibulo-ocular-reflex:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9ceebbc95f23753a412e4f95a37b0e783295699a23d330a698f2d94870683f6d"}, "purpose": "How can opposite eye motion stabilize a gaze direction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9ceebbc95f23753a412e4f95a37b0e783295699a23d330a698f2d94870683f6d", "status": "draft", "title": "Reverse direction", "topics": ["mathematics", "computational-neuroscience", "vestibulo ocular reflex"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Reverse direction

Parent card: math:concept:vestibulo-ocular-reflex; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:vestibulo-ocular-reflex; revision 0.1.0-draft. Setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction. Expression: $g=h+e,\qquad e=-kh,\qquad g=(1-k)h$. Conditions required for a defined value (a case may test their violation): All velocities are one-dimensional and share a sign convention and units. The gain is a teaching parameter, not a diagnostic reference value. No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled. Scope: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.

Case unit math:example:vestibulo-ocular-reflex:case-5. Setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction. Inputs: {"description": "h=−10,k=1."}. Result: {"conclusion": "Residual 0."}. Limits: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.

## Complete worked case

- id: math:example:vestibulo-ocular-reflex:case-5
- title: Reverse direction
- role: original_guided_example
- question: Reverse direction
- setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction.
- assumptions:
  - Use exactly the stated case givens: h=−10,k=1.
- inputs:
  - description: h=−10,k=1.
- steps:
  - Item:
    - index: 1
    - expression: e=−1×(−10)=10
    - reason: The compensating eye motion reverses too.
  - Item:
    - index: 2
    - expression: g=−10+10=0
    - reason: Cancellation respects the same coordinate convention.
- result:
  - conclusion: Residual 0.
- interpretation: The relationship concerns relative sign, not one special turning direction.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Residual 0.
- limits: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All velocities are one-dimensional and share a sign convention and units.
  - The gain is a teaching parameter, not a diagnostic reference value.
  - No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.

## Written exploration recipe

- component id: component:vestibulo-ocular-reflex
- renderer id: vestibulo-ocular-reflex-visual-model
- renderer version: 1
- model id: vestibulo-ocular-reflex-visual-model
- model revision: 1
- expression id: ast:vestibulo-ocular-reflex:expression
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
      - case-1: Exact cancellation
      - case-2: Partial cancellation
      - case-3: Overcompensation
      - case-4: No head motion
      - case-5: Reverse direction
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
  - The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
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

- Source ID: source:local-completion:vestibulo-ocular-reflex. [Original offline authoring: Vestibulo-ocular reflex](). Locator: content/planning/local-systems-completion.json · vestibulo-ocular-reflex. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
