---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:neuron-models:case-5", "id": "math:example:neuron-models:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:neuron-models", "example_id": "math:example:neuron-models:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "a1d75ecf40761c15615b58c1eadcbe44a830a8f73888e3e0ad65071da29c7735"}, "purpose": "How do integration, leakage, and a reset create a toy spike event?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "a1d75ecf40761c15615b58c1eadcbe44a830a8f73888e3e0ad65071da29c7735", "status": "draft", "title": "Large input does not count multiple events", "topics": ["mathematics", "computational-neuroscience", "neuron models"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Large input does not count multiple events

Parent card: math:concept:neuron-models; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:neuron-models; revision 0.1.0-draft. Setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero. Expression: $u_{t+1}=\alpha v_t+I_t,\quad s_{t+1}=\begin{cases}1&u_{t+1}\ge\theta\\0&u_{t+1}<\theta\end{cases},\quad v_{t+1}=(1-s_{t+1})u_{t+1}$. Conditions required for a defined value (a case may test their violation): The reset value is zero and threshold is positive. Retention lies between zero and one; the examples use nonnegative states and inputs. At equality with threshold the event occurs. At most one event is represented per update, regardless of overshoot. Scope: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.

Case unit math:example:neuron-models:case-5. Setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero. Inputs: {"description": "State0,input3,retention1,threshold1."}. Result: {"conclusion": "One modeled event this update."}. Limits: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.

## Complete worked case

- id: math:example:neuron-models:case-5
- title: Large input does not count multiple events
- role: original_guided_example
- question: Large input does not count multiple events
- setting: A model unit keeps part of its previous state and adds each new pulse. Compare the total with the threshold to decide whether the state carries forward or resets to zero.
- assumptions:
  - Use exactly the stated case givens: State0,input3,retention1,threshold1.
- inputs:
  - description: State0,input3,retention1,threshold1.
- steps:
  - Item:
    - index: 1
    - expression: Proposal3≥1
    - reason: The threshold condition is true.
  - Item:
    - index: 2
    - expression: The indicator is still1 and next state0
    - reason: The model stores one event and discards the overshoot.
- result:
  - conclusion: One modeled event this update.
- interpretation: This discrete rule cannot infer how many real spikes might occur within a physical time interval.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: One modeled event this update.
- limits: This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The reset value is zero and threshold is positive.
  - Retention lies between zero and one; the examples use nonnegative states and inputs.
  - At equality with threshold the event occurs.
  - At most one event is represented per update, regardless of overshoot.

## Written exploration recipe

- component id: component:neuron-models
- renderer id: neuron-models-visual-model
- renderer version: 1
- model id: neuron-models-visual-model
- model revision: 1
- expression id: ast:neuron-models:expression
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
      - case-1: No drive at rest
      - case-2: Accumulate two pulses
      - case-3: Leak a stored state
      - case-4: Equality triggers the event
      - case-5: Large input does not count multiple events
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
  - This discrete model omits action-potential waveform, refractory behavior, ion channels, conductance dynamics, spatial structure, and a physical time calibration. It must not be interpreted as a validated cell or clinical model.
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

- Source ID: source:local-completion:neuron-models. [Original offline authoring: Neuron models](). Locator: content/planning/local-systems-preparation-completion.json · neuron-models. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
