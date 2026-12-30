---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:calculus:case-4", "id": "math:example:calculus:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:calculus", "example_id": "math:example:calculus:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "329e6d3a8f0390983b02722455c5f790646008bf42d41de1543311caeb44975c"}, "purpose": "How are an instantaneous rate and an accumulated change connected?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "329e6d3a8f0390983b02722455c5f790646008bf42d41de1543311caeb44975c", "status": "draft", "title": "Motion that cancels", "topics": ["mathematics", "analysis", "calculus"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Motion that cancels

Parent card: math:concept:calculus; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:calculus; revision 0.1.0-draft. Setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement. Expression: $F^{\prime}(t)=v(t),\qquad\int_a^b v(t)\,dt=F(b)-F(a)$. Conditions required for a defined value (a case may test their violation): For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b). Instantaneous acceleration is used only where v is differentiable. Distance integrates absolute velocity, while displacement integrates signed velocity. Units must be compatible. Scope: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.

Case unit math:example:calculus:case-4. Setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement. Inputs: {"description": "The velocity is v(t) = t − 1 metres per second for t from 0 to 2 seconds. Compare displacement and distance."}. Result: {"conclusion": "\\int_0^2|t-1|\\,dt=1/2+1/2=1"}. Limits: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.

## Complete worked case

- id: math:example:calculus:case-4
- title: Motion that cancels
- role: original_guided_example
- question: Motion that cancels
- setting: A cart travels along a straight track. Its signed velocity records both speed and direction. Use the slope to find acceleration and the accumulated signed area to find displacement.
- assumptions:
  - Use exactly the stated case givens: The velocity is v(t) = t − 1 metres per second for t from 0 to 2 seconds. Compare displacement and distance.
- inputs:
  - description: The velocity is v(t) = t − 1 metres per second for t from 0 to 2 seconds. Compare displacement and distance.
- steps:
  - Item:
    - index: 1
    - expression: \int_0^2(t-1)\,dt=[t^2/2-t]_0^2=0
    - reason: Split absolute-velocity area at the sign change t = 1.
  - Item:
    - index: 2
    - expression: \int_0^2|t-1|\,dt=1/2+1/2=1
    - reason: Net displacement is zero while total distance is one in the compatible units.
- result:
  - conclusion: \int_0^2|t-1|\,dt=1/2+1/2=1
- interpretation: Net displacement is zero while total distance is one in the compatible units.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \int_0^2|t-1|\,dt=1/2+1/2=1
- limits: The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - For the stated fundamental-theorem application, v is continuous on [a,b], F is continuous on [a,b] and differentiable on (a,b), and its derivative equals v on (a,b).
  - Instantaneous acceleration is used only where v is differentiable.
  - Distance integrates absolute velocity, while displacement integrates signed velocity.
  - Units must be compatible.

## Written exploration recipe

- component id: component:calculus
- renderer id: calculus-visual-model
- renderer version: 1
- model id: calculus-visual-model
- model revision: 1
- expression id: ast:calculus:expression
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
      - case-1: A constant rate
      - case-2: An increasing rate
      - case-3: The local rate of the rate
      - case-4: Motion that cancels
      - case-5: A tangent from shrinking secants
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
  - The stated continuous case does not settle integration of arbitrary discontinuous functions or justify exchanging limits without further conditions.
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

- Source ID: source:local-completion:calculus. [Original offline authoring: Calculus](). Locator: content/planning/local-math-preparation-completion.json · calculus. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
