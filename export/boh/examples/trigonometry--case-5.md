---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:trigonometry:case-5", "id": "math:example:trigonometry:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:trigonometry", "example_id": "math:example:trigonometry:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9c108c18522f36f0a948d836f5eaa0cb608f9c378f4755c8174a88941d271158"}, "purpose": "How does a rotating arm divide its length between horizontal reach and height?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9c108c18522f36f0a948d836f5eaa0cb608f9c378f4755c8174a88941d271158", "status": "draft", "title": "A measured right triangle", "topics": ["mathematics", "geometry", "trigonometry"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A measured right triangle

Parent card: math:concept:trigonometry; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:trigonometry; revision 0.1.0-draft. Setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job. Expression: $d=L\cos\theta,\quad h=L\sin\theta,\quad\tan\theta=\sin\theta/\cos\theta$. Conditions required for a defined value (a case may test their violation): Angles are in radians. The floor model is Euclidean. Tangent requires cosine not equal to zero. Right-triangle ratios refer to the selected acute angle. Scope: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.

Case unit math:example:trigonometry:case-5. Setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job. Inputs: {"description": "Opposite side 3, adjacent side 4, hypotenuse 5 for acute theta."}. Result: {"conclusion": "\\tan\\theta=(3/5)/(4/5)=3/4"}. Limits: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.

## Complete worked case

- id: math:example:trigonometry:case-5
- title: A measured right triangle
- role: original_guided_example
- question: A measured right triangle
- setting: A hinged arm of length ten rotates above a flat floor. The same angle determines its height and horizontal reach, so each formula has a visible geometric job.
- assumptions:
  - Use exactly the stated case givens: Opposite side 3, adjacent side 4, hypotenuse 5 for acute theta.
- inputs:
  - description: Opposite side 3, adjacent side 4, hypotenuse 5 for acute theta.
- steps:
  - Item:
    - index: 1
    - expression: \sin\theta=3/5,\quad\cos\theta=4/5
    - reason: Divide the two normalized projections.
  - Item:
    - index: 2
    - expression: \tan\theta=(3/5)/(4/5)=3/4
    - reason: The same ratios describe an arm of any proportional size.
- result:
  - conclusion: \tan\theta=(3/5)/(4/5)=3/4
- interpretation: The same ratios describe an arm of any proportional size.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \tan\theta=(3/5)/(4/5)=3/4
- limits: The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Angles are in radians.
  - The floor model is Euclidean.
  - Tangent requires cosine not equal to zero.
  - Right-triangle ratios refer to the selected acute angle.

## Written exploration recipe

- component id: component:trigonometry
- renderer id: trigonometry-visual-model
- renderer version: 1
- model id: trigonometry-visual-model
- model revision: 1
- expression id: ast:trigonometry:expression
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
      - case-1: Arm along the floor
      - case-2: A one-sixth-pi angle
      - case-3: Equal projections
      - case-4: A vertical arm
      - case-5: A measured right triangle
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
  - The examples use exact first-quadrant values; inverse functions, periodic identities, and non-Euclidean triangle trigonometry require further treatment.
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

- Source ID: source:local-completion:trigonometry. [Original offline authoring: Trigonometry](). Locator: content/planning/local-math-preparation-completion.json · trigonometry. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
