---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:sensorimotor-integration", "id": "math:concept:sensorimotor-integration", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:sensorimotor-integration", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "feb15c541e6b9edb115d638b67c438481b6a7663859dcd8b83ff054a830f3c77"}, "purpose": "How can a predicted position and a sensed position guide one correction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "feb15c541e6b9edb115d638b67c438481b6a7663859dcd8b83ff054a830f3c77", "status": "draft", "title": "Sensorimotor integration", "topics": ["mathematics", "computational-neuroscience", "sensorimotor integration"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Sensorimotor integration

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:sensorimotor-integration; revision 0.1.0-draft. Setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both. Expression: $\hat x=wz+(1-w)p,\qquad u=K\cdot(r-\hat x)$. Conditions required for a defined value (a case may test their violation): Prediction and measurement refer to the same coordinate and moment. The illustrative blend is chosen, not inferred from sensor uncertainty. No delays, plant dynamics, saturation, or stability guarantee are included. Scope: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.

## Schema Version

0.1.0

## Id

math:concept:sensorimotor-integration

## Slug

sensorimotor-integration

## Type

concept

## Title

Sensorimotor integration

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

- sensorimotor integration

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a predicted position and a sensed position guide one correction?

## Meaning

Sensorimotor integration concerns how sensory information and action-related signals contribute to behavior. A simple estimator-controller separates two operations: combine a prediction with a measurement, then use the estimated error to choose a correction. Its weights and gains are assumptions rather than measured physiology.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:expected-value
  - math:concept:recurrence
- depth:
  []

## Definition

- setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both.
- formal latex: \hat x=wz+(1-w)p,\qquad u=K\cdot(r-\hat x)
- signature:
  - \hat x: estimated position
  - w: measurement weight between zero and one
  - z: sensed position
  - p: predicted position
  - r: target position
  - K: control gain
  - u: correction command
- conditions:
  - Prediction and measurement refer to the same coordinate and moment.
  - The illustrative blend is chosen, not inferred from sensor uncertainty.
  - No delays, plant dynamics, saturation, or stability guarantee are included.
- domain notes: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:sensorimotor-integration

## Grammar

- pronunciation: Sensorimotor integration
- expression latex: \hat x=wz+(1-w)p,\qquad u=K\cdot(r-\hat x)
- formation rule: Sensorimotor integration concerns how sensory information and action-related signals contribute to behavior. A simple estimator-controller separates two operations: combine a prediction with a measurement, then use the estimated error to choose a correction. Its weights and gains are assumptions rather than measured physiology.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \hat x
    - role: estimated position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w
    - role: measurement weight between zero and one
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: z
    - role: sensed position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: predicted position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r
    - role: target position
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: K
    - role: control gain
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: u
    - role: correction command
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:sensorimotor-integration:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \hat x=wz+(1-w)p,\qquad u=K\cdot(r-\hat x)
      - scope ref: scope:sensorimotor-integration
  - scopes:
    - Item:
      - id: scope:sensorimotor-integration
      - kind: guidedConcept
      - domain condition: Prediction and measurement refer to the same coordinate and moment. The illustrative blend is chosen, not inferred from sensor uncertainty. No delays, plant dynamics, saturation, or stability guarantee are included.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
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
  - claim: Weight prediction and sensed position in a common coordinate.
  - status: author-derived guided explanation; review pending
  - conditions: Prediction and measurement refer to the same coordinate and moment. The illustrative blend is chosen, not inferred from sensor uncertainty. No delays, plant dynamics, saturation, or stability guarantee are included.
  - derivation: \hat x=wz+(1-w)p
- Item:
  - claim: Subtract the estimated position from the target.
  - status: author-derived guided explanation; review pending
  - conditions: Prediction and measurement refer to the same coordinate and moment. The illustrative blend is chosen, not inferred from sensor uncertainty. No delays, plant dynamics, saturation, or stability guarantee are included.
  - derivation: e=r-\hat x
- Item:
  - claim: The chosen control gain maps error to command.
  - status: author-derived guided explanation; review pending
  - conditions: Prediction and measurement refer to the same coordinate and moment. The illustrative blend is chosen, not inferred from sensor uncertainty. No delays, plant dynamics, saturation, or stability guarantee are included.
  - derivation: u=Ke

## Examples

- Item:
  - id: math:example:sensorimotor-integration:case-1
  - title: Equal weighting
  - role: original_guided_example
  - question: Equal weighting
  - setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both.
  - assumptions:
    - Use exactly the stated case givens: p=6,z=8,w=0.5,r=10,K=1.
  - inputs:
    - description: p=6,z=8,w=0.5,r=10,K=1.
  - steps:
    - Item:
      - index: 1
      - expression: Estimate=0.5×8+0.5×6=7
      - reason: Combine the two positions.
    - Item:
      - index: 2
      - expression: u=1×(10−7)=3
      - reason: Use estimated rather than sensed error.
  - result:
    - conclusion: Correction 3.
  - interpretation: The controller acts on the integrated estimate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Correction 3.
  - limits: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Prediction and measurement refer to the same coordinate and moment.
    - The illustrative blend is chosen, not inferred from sensor uncertainty.
    - No delays, plant dynamics, saturation, or stability guarantee are included.
- Item:
  - id: math:example:sensorimotor-integration:case-2
  - title: Trust only the measurement
  - role: original_guided_example
  - question: Trust only the measurement
  - setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both.
  - assumptions:
    - Use exactly the stated case givens: Prediction p = 6, measurement z = 8, target r = 10 and gain K = 1. Give the measurement weight w = 1.
  - inputs:
    - description: Prediction p = 6, measurement z = 8, target r = 10 and gain K = 1. Give the measurement weight w = 1.
  - steps:
    - Item:
      - index: 1
      - expression: Estimate=1×8+0×6=8
      - reason: The prediction contributes nothing.
    - Item:
      - index: 2
      - expression: u=10−8=2
      - reason: The sensed position is closer to target.
  - result:
    - conclusion: Correction 2.
  - interpretation: Changing the weight changes the action without changing either input.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Correction 2.
  - limits: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Prediction and measurement refer to the same coordinate and moment.
    - The illustrative blend is chosen, not inferred from sensor uncertainty.
    - No delays, plant dynamics, saturation, or stability guarantee are included.
- Item:
  - id: math:example:sensorimotor-integration:case-3
  - title: Trust only prediction
  - role: original_guided_example
  - question: Trust only prediction
  - setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both.
  - assumptions:
    - Use exactly the stated case givens: Prediction p = 6, measurement z = 8, target r = 10 and gain K = 1. Give the measurement weight w = 0.
  - inputs:
    - description: Prediction p = 6, measurement z = 8, target r = 10 and gain K = 1. Give the measurement weight w = 0.
  - steps:
    - Item:
      - index: 1
      - expression: Estimate=0×8+1×6=6
      - reason: The measurement contributes nothing.
    - Item:
      - index: 2
      - expression: u=10−6=4
      - reason: The prediction leaves a larger error.
  - result:
    - conclusion: Correction 4.
  - interpretation: Ignoring a sensor is a model choice, not an automatically correct strategy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Correction 4.
  - limits: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Prediction and measurement refer to the same coordinate and moment.
    - The illustrative blend is chosen, not inferred from sensor uncertainty.
    - No delays, plant dynamics, saturation, or stability guarantee are included.
- Item:
  - id: math:example:sensorimotor-integration:case-4
  - title: Change control gain
  - role: original_guided_example
  - question: Change control gain
  - setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both.
  - assumptions:
    - Use exactly the stated case givens: p=6,z=8,w=0.5,r=10; K=2.
  - inputs:
    - description: p=6,z=8,w=0.5,r=10; K=2.
  - steps:
    - Item:
      - index: 1
      - expression: Estimate=7 and error=3
      - reason: The estimator is unchanged.
    - Item:
      - index: 2
      - expression: u=2×3=6
      - reason: Only the control gain doubles.
  - result:
    - conclusion: Correction 6.
  - interpretation: Estimator weights and controller gains have different roles.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Correction 6.
  - limits: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Prediction and measurement refer to the same coordinate and moment.
    - The illustrative blend is chosen, not inferred from sensor uncertainty.
    - No delays, plant dynamics, saturation, or stability guarantee are included.
- Item:
  - id: math:example:sensorimotor-integration:case-5
  - title: A biased sensor
  - role: original_guided_example
  - question: A biased sensor
  - setting: A reaching model predicts position 6 and senses position 8 on the way to a target at 10. Compare the remaining error when the model trusts the prediction, the measurement or a blend of both.
  - assumptions:
    - Use exactly the stated case givens: p=6,z=10,w=0.5,r=10,K=1; true position declared6.
  - inputs:
    - description: p=6,z=10,w=0.5,r=10,K=1; true position declared6.
  - steps:
    - Item:
      - index: 1
      - expression: Estimate=0.5×10+0.5×6=8
      - reason: The biased measurement pulls the estimate upward.
    - Item:
      - index: 2
      - expression: u=2, but true position error is10−6=4
      - reason: Compare the command with the declared true error.
  - result:
    - conclusion: The estimated error is too small.
  - interpretation: Blending does not guarantee accuracy when an input is biased.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The estimated error is too small.
  - limits: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Prediction and measurement refer to the same coordinate and moment.
    - The illustrative blend is chosen, not inferred from sensor uncertainty.
    - No delays, plant dynamics, saturation, or stability guarantee are included.

## Glossary

- Item:
  - id: local-sensorimotor-integration-state-estimate
  - title: State estimate
  - definition: A model’s current approximation of a quantity used for action.
  - example: The blended position is7.
  - symbols:
    []
- Item:
  - id: local-sensorimotor-integration-sensory-weight
  - title: Sensory weight
  - definition: The coefficient assigned to a sensory measurement in an estimator.
  - example: Weight1 ignores the prediction.
  - symbols:
    []
- Item:
  - id: local-sensorimotor-integration-control-gain
  - title: Control gain
  - definition: A factor translating estimated error into a command.
  - example: Gain2 doubles a given error command.
  - symbols:
    []
- Item:
  - id: local-sensorimotor-integration-sensor-bias
  - title: Sensor bias
  - definition: A systematic difference between a sensor reading and the quantity it represents.
  - example: A declared position6 is read as10.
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
  - target: math:concept:expected-value
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:recurrence
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:sensorimotor-integration
- renderer id: sensorimotor-integration-visual-model
- renderer version: 1
- model id: sensorimotor-integration-visual-model
- model revision: 1
- expression id: ast:sensorimotor-integration:expression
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
      - case-1: Equal weighting
      - case-2: Trust only the measurement
      - case-3: Trust only prediction
      - case-4: Change control gain
      - case-5: A biased sensor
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
  - This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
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
  - prompt: How can a predicted position and a sensed position guide one correction?
  - answer: Sensorimotor integration concerns how sensory information and action-related signals contribute to behavior. A simple estimator-controller separates two operations: combine a prediction with a measurement, then use the estimated error to choose a correction. Its weights and gains are assumptions rather than measured physiology.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Equal weighting
  - mapping: The controller acts on the integrated estimate.
  - limitations: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
  - evidence kind: constructed_example
  - example ref: math:example:sensorimotor-integration:case-1
- Item:
  - context: Trust only the measurement
  - mapping: Changing the weight changes the action without changing either input.
  - limitations: This single-step arithmetic does not establish closed-loop stability or a biological integration law. The toy command is not a prescription for human movement or a safe robot controller.
  - evidence kind: constructed_example
  - example ref: math:example:sensorimotor-integration:case-2

## Source Refs

- source:local-completion:sensorimotor-integration

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:sensorimotor-integration. [Original offline authoring: Sensorimotor integration](). Locator: content/planning/local-systems-completion.json · sensorimotor-integration. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
