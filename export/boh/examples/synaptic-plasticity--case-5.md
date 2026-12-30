---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:synaptic-plasticity:case-5", "id": "math:example:synaptic-plasticity:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:synaptic-plasticity", "example_id": "math:example:synaptic-plasticity:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9c7213725fd7f7c436e4bc2f68f0ba9e6d4f8595264c466e6c769487dfaffd04"}, "purpose": "How does a bounded co-activity rule change a model connection?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9c7213725fd7f7c436e4bc2f68f0ba9e6d4f8595264c466e6c769487dfaffd04", "status": "draft", "title": "Same averages, different pairing", "topics": ["mathematics", "computational-neuroscience", "synaptic plasticity"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Same averages, different pairing

Parent card: math:concept:synaptic-plasticity; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:synaptic-plasticity; revision 0.1.0-draft. Setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit. Expression: $w'=\min(1,\max(0,w+\eta xy))$. Conditions required for a defined value (a case may test their violation): Weights are restricted to the closed interval from zero to one. Activities and update scale are nonnegative. For a sequence, apply the update to each pair in the stated order. The rule is a toy co-activity rule, not a calibrated physiological law. Scope: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.

Case unit math:example:synaptic-plasticity:case-5. Setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit. Inputs: {"description": "Start w=0,scale0.1; compare pairs (1,0),(0,1) with pairs (1,1),(0,0)."}. Result: {"conclusion": "Both sequences average0.5 in each activity, but updates differ."}. Limits: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.

## Complete worked case

- id: math:example:synaptic-plasticity:case-5
- title: Same averages, different pairing
- role: original_guided_example
- question: Same averages, different pairing
- setting: A model connection has a strength between zero and one. Compare pairs of activity readings and calculate the proposed increase, including a case that reaches the upper limit.
- assumptions:
  - Use exactly the stated case givens: Start w=0,scale0.1; compare pairs (1,0),(0,1) with pairs (1,1),(0,0).
- inputs:
  - description: Start w=0,scale0.1; compare pairs (1,0),(0,1) with pairs (1,1),(0,0).
- steps:
  - Item:
    - index: 1
    - expression: First sequence has products0,0 and final weight0
    - reason: No simultaneous co-activity occurs.
  - Item:
    - index: 2
    - expression: Second has products1,0 and final weight0.1
    - reason: One paired coincidence occurs; clipping is inactive.
- result:
  - conclusion: Both sequences average0.5 in each activity, but updates differ.
- interpretation: A product of paired values is not determined by their separate means.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Both sequences average0.5 in each activity, but updates differ.
- limits: This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Weights are restricted to the closed interval from zero to one.
  - Activities and update scale are nonnegative.
  - For a sequence, apply the update to each pair in the stated order.
  - The rule is a toy co-activity rule, not a calibrated physiological law.

## Written exploration recipe

- component id: component:synaptic-plasticity
- renderer id: synaptic-plasticity-visual-model
- renderer version: 1
- model id: synaptic-plasticity-visual-model
- model revision: 1
- expression id: ast:synaptic-plasticity:expression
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
      - case-1: A strengthening pair
      - case-2: No presynaptic activity
      - case-3: Freeze the update scale
      - case-4: Reach the upper bound
      - case-5: Same averages, different pairing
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
  - This rule omits weakening, spike timing, biochemical mechanisms, and cell-type differences. It is not evidence that a measured synapse learns from this product or saturates at the chosen numerical bound.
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

- Source ID: source:local-completion:synaptic-plasticity. [Original offline authoring: Synaptic plasticity](). Locator: content/planning/local-systems-preparation-completion.json · synaptic-plasticity. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
