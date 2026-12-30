---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:membrane-potentials:case-2", "id": "math:example:membrane-potentials:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:membrane-potentials", "example_id": "math:example:membrane-potentials:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0c1ceb7d7226cb2ce52d0cdd827315cfa56d8366bb03eff954c4f99547a89b22"}, "purpose": "How does a passive voltage approach a resting level?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0c1ceb7d7226cb2ce52d0cdd827315cfa56d8366bb03eff954c4f99547a89b22", "status": "draft", "title": "One time constant", "topics": ["mathematics", "computational-neuroscience", "membrane potentials"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# One time constant

Parent card: math:concept:membrane-potentials; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:membrane-potentials; revision 0.1.0-draft. Setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two. Expression: $V(t)=E+(V_0-E)\exp(-t/\tau)$. Conditions required for a defined value (a case may test their violation): A passive single compartment has constant equilibrium and positive time constant. Values are declared teaching parameters, not reference ranges for a cell type. Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent. Scope: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.

Case unit math:example:membrane-potentials:case-2. Setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two. Inputs: {"description": "Voltage starts at −80 millivolts and approaches −60 millivolts. Use τ = 10 and t = 10 in matching time units."}. Result: {"conclusion": "Voltage is about −67.36."}. Limits: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.

## Complete worked case

- id: math:example:membrane-potentials:case-2
- title: One time constant
- role: original_guided_example
- question: One time constant
- setting: A model membrane has a resting voltage of −60 millivolts. Compare the remaining voltage gap at the start, after one time constant and after two.
- assumptions:
  - Use exactly the stated case givens: Voltage starts at −80 millivolts and approaches −60 millivolts. Use τ = 10 and t = 10 in matching time units.
- inputs:
  - description: Voltage starts at −80 millivolts and approaches −60 millivolts. Use τ = 10 and t = 10 in matching time units.
- steps:
  - Item:
    - index: 1
    - expression: t/τ=1; exp(−1)≈0.3679
    - reason: One time constant leaves about 36.8 percent of the gap.
  - Item:
    - index: 2
    - expression: V≈−60−20×0.3679=−67.36
    - reason: The negative gap remains negative.
- result:
  - conclusion: Voltage is about −67.36.
- interpretation: The model approaches equilibrium without reaching it in this finite step.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Voltage is about −67.36.
- limits: This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - A passive single compartment has constant equilibrium and positive time constant.
  - Values are declared teaching parameters, not reference ranges for a cell type.
  - Active ion channels, spikes, spatial propagation, and synaptic conductance changes are absent.

## Written exploration recipe

- component id: component:membrane-potentials
- renderer id: membrane-potentials-visual-model
- renderer version: 1
- model id: membrane-potentials-visual-model
- model revision: 1
- expression id: ast:membrane-potentials:expression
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
      - case-1: At the starting moment
      - case-2: One time constant
      - case-3: Two time constants
      - case-4: Start at equilibrium
      - case-5: A slower membrane model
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
  - This passive relaxation is not an action-potential model or a diagnostic interpretation. A formula fit does not identify an actual membrane mechanism without experimental evidence.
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

- Source ID: source:local-completion:membrane-potentials. [Original offline authoring: Membrane potentials](). Locator: content/planning/local-systems-completion.json · membrane-potentials. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
