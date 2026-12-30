---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:neurons:case-5", "id": "math:example:neurons:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:neurons", "example_id": "math:example:neurons:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "34c4f0d64d2bd6f48835c300ad6183ef10e847c109c8432081d76da3c7d1ff05"}, "purpose": "What does a simple input-output abstraction keep, and what does it omit?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "34c4f0d64d2bd6f48835c300ad6183ef10e847c109c8432081d76da3c7d1ff05", "status": "draft", "title": "Combine two paths", "topics": ["mathematics", "computational-neuroscience", "neurons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Combine two paths

Parent card: math:concept:neurons; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:neurons; revision 0.1.0-draft. Setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it. Expression: $y=\max\left(0,\sum_i w_i x_i+b\right)$. Conditions required for a defined value (a case may test their violation): The rule is a static rate-like abstraction with declared numerical units. Signed weights describe this mathematical model, not measured synaptic identities. No voltage dynamics, spikes, conduction delays, or cell morphology is included. Scope: This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.

Case unit math:example:neurons:case-5. Setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it. Inputs: {"description": "Inputs2 and3; weights1 and−1; offset2."}. Result: {"conclusion": "Toy output1."}. Limits: This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.

## Complete worked case

- id: math:example:neurons:case-5
- title: Combine two paths
- role: original_guided_example
- question: Combine two paths
- setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it.
- assumptions:
  - Use exactly the stated case givens: Inputs2 and3; weights1 and−1; offset2.
- inputs:
  - description: Inputs2 and3; weights1 and−1; offset2.
- steps:
  - Item:
    - index: 1
    - expression: Weighted sum=1×2−1×3=−1
    - reason: The second path opposes the first.
  - Item:
    - index: 2
    - expression: Output=max(0,−1+2)=1
    - reason: Apply the shared offset after summing.
- result:
  - conclusion: Toy output1.
- interpretation: An input’s effect depends on the other contributions and the chosen baseline.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Toy output1.
- limits: This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The rule is a static rate-like abstraction with declared numerical units.
  - Signed weights describe this mathematical model, not measured synaptic identities.
  - No voltage dynamics, spikes, conduction delays, or cell morphology is included.

## Written exploration recipe

- component id: component:neurons
- renderer id: neurons-visual-model
- renderer version: 1
- model id: neurons-visual-model
- model revision: 1
- expression id: ast:neurons:expression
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
      - case-1: Below the offset threshold
      - case-2: Above the offset threshold
      - case-3: A negative influence
      - case-4: Offset without signal
      - case-5: Combine two paths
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
  - This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.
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

- Source ID: source:local-completion:neurons. [Original offline authoring: Neurons](). Locator: content/planning/local-systems-preparation-completion.json · neurons. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
