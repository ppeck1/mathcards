---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:network-learning", "id": "math:concept:network-learning", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:network-learning", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "11b18592df2311ee7b3ad865473b7ce952939a098b920f14a0241ce0dabd9ccf"}, "purpose": "How does an error change a connection weight in a tiny model?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "11b18592df2311ee7b3ad865473b7ce952939a098b920f14a0241ce0dabd9ccf", "status": "draft", "title": "Network learning", "topics": ["mathematics", "computation", "network learning"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Network learning

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:network-learning; revision 0.1.0-draft. Setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight. Expression: $\hat y=wx,\quad L=\tfrac12(\hat y-t)^2,\quad w'=w-\eta(\hat y-t)x$. Conditions required for a defined value (a case may test their violation): The model has one scalar weight and no bias term. The loss and gradient use one fixed input-target example. No population generalization or biological learning mechanism is inferred. Scope: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.

## Schema Version

0.1.0

## Id

math:concept:network-learning

## Slug

network-learning

## Type

concept

## Title

Network learning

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

- network learning

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

How does an error change a connection weight in a tiny model?

## Meaning

A learning rule changes model parameters using specified data and an objective. In one scalar linear unit with squared error, the loss gradient supplies a direction for updating its weight. A small step can reduce this one-example loss; a large step can increase it.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:gradient-descent
  - math:concept:artificial-neuron
- depth:
  []

## Definition

- setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight.
- formal latex: \hat y=wx,\quad L=\tfrac12(\hat y-t)^2,\quad w'=w-\eta(\hat y-t)x
- signature:
  - \hat y: predicted scalar output
  - w: trainable weight
  - x: input value
  - t: declared target output
  - L: half-squared error for this single example
  - \eta: nonnegative learning-rate parameter
  - w': updated weight, not a derivative in this guide
  - e: the signed prediction error wx−t
- conditions:
  - The model has one scalar weight and no bias term.
  - The loss and gradient use one fixed input-target example.
  - No population generalization or biological learning mechanism is inferred.
- domain notes: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:network-learning

## Grammar

- pronunciation: Network learning
- expression latex: \hat y=wx,\quad L=\tfrac12(\hat y-t)^2,\quad w'=w-\eta(\hat y-t)x
- formation rule: A learning rule changes model parameters using specified data and an objective. In one scalar linear unit with squared error, the loss gradient supplies a direction for updating its weight. A small step can reduce this one-example loss; a large step can increase it.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \hat y
    - role: predicted scalar output
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w
    - role: trainable weight
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: input value
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: t
    - role: declared target output
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: L
    - role: half-squared error for this single example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \eta
    - role: nonnegative learning-rate parameter
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w'
    - role: updated weight, not a derivative in this guide
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: e
    - role: the signed prediction error wx−t
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:network-learning:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \hat y=wx,\quad L=\tfrac12(\hat y-t)^2,\quad w'=w-\eta(\hat y-t)x
      - scope ref: scope:network-learning
  - scopes:
    - Item:
      - id: scope:network-learning
      - kind: guidedConcept
      - domain condition: The model has one scalar weight and no bias term. The loss and gradient use one fixed input-target example. No population generalization or biological learning mechanism is inferred.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.

## Properties

- Item:
  - claim: The weighted input produces a prediction and a signed error.
  - status: author-derived guided explanation; review pending
  - conditions: The model has one scalar weight and no bias term. The loss and gradient use one fixed input-target example. No population generalization or biological learning mechanism is inferred.
  - derivation: e=wx-t
- Item:
  - claim: Differentiate the loss with respect to the weight.
  - status: author-derived guided explanation; review pending
  - conditions: The model has one scalar weight and no bias term. The loss and gradient use one fixed input-target example. No population generalization or biological learning mechanism is inferred.
  - derivation: \frac{\partial L}{\partial w}=ex
- Item:
  - claim: Move against the gradient, then evaluate the new loss.
  - status: author-derived guided explanation; review pending
  - conditions: The model has one scalar weight and no bias term. The loss and gradient use one fixed input-target example. No population generalization or biological learning mechanism is inferred.
  - derivation: w'=w-\eta ex

## Examples

- Item:
  - id: math:example:network-learning:case-1
  - title: A moderate step
  - role: original_guided_example
  - question: A moderate step
  - setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight.
  - assumptions:
    - Use exactly the stated case givens: x=2,t=6,w=1,learning rate0.1.
  - inputs:
    - description: x=2,t=6,w=1,learning rate0.1.
  - steps:
    - Item:
      - index: 1
      - expression: Prediction2; error−4; gradient−4×2=−8
      - reason: Apply the scalar derivative.
    - Item:
      - index: 2
      - expression: New weight=1−0.1×(−8)=1.8; new loss=(3.6−6)²/2=2.88
      - reason: Recompute prediction and loss.
  - result:
    - conclusion: Loss falls from8 to2.88.
  - interpretation: A learning update changes a parameter, then its effect must be checked.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Loss falls from8 to2.88.
  - limits: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The model has one scalar weight and no bias term.
    - The loss and gradient use one fixed input-target example.
    - No population generalization or biological learning mechanism is inferred.
- Item:
  - id: math:example:network-learning:case-2
  - title: Already fitted
  - role: original_guided_example
  - question: Already fitted
  - setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight.
  - assumptions:
    - Use exactly the stated case givens: x=1,t=2,w=2,learning rate0.1.
  - inputs:
    - description: x=1,t=2,w=2,learning rate0.1.
  - steps:
    - Item:
      - index: 1
      - expression: Error=2×1−2=0
      - reason: The current prediction equals the target.
    - Item:
      - index: 2
      - expression: Gradient0; new weight2
      - reason: The update subtracts zero.
  - result:
    - conclusion: Loss remains0.
  - interpretation: A zero error gives no change under this rule.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Loss remains0.
  - limits: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The model has one scalar weight and no bias term.
    - The loss and gradient use one fixed input-target example.
    - No population generalization or biological learning mechanism is inferred.
- Item:
  - id: math:example:network-learning:case-3
  - title: An uninformative zero input
  - role: original_guided_example
  - question: An uninformative zero input
  - setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight.
  - assumptions:
    - Use exactly the stated case givens: x=0,t=3,w=2.
  - inputs:
    - description: x=0,t=3,w=2.
  - steps:
    - Item:
      - index: 1
      - expression: Prediction=2×0=0; error−3
      - reason: The target is not matched.
    - Item:
      - index: 2
      - expression: Gradient=−3×0=0; loss=9/2=4.5
      - reason: Changing the weight cannot change a zero-input output in this no-bias model.
  - result:
    - conclusion: The loss remains4.5.
  - interpretation: An error alone does not guarantee this parameter can fix the example.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The loss remains4.5.
  - limits: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The model has one scalar weight and no bias term.
    - The loss and gradient use one fixed input-target example.
    - No population generalization or biological learning mechanism is inferred.
- Item:
  - id: math:example:network-learning:case-4
  - title: An exact step for this example
  - role: original_guided_example
  - question: An exact step for this example
  - setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight.
  - assumptions:
    - Use exactly the stated case givens: x=2,t=6,w=1,learning rate0.25.
  - inputs:
    - description: x=2,t=6,w=1,learning rate0.25.
  - steps:
    - Item:
      - index: 1
      - expression: Gradient=−8
      - reason: Use the same initial error.
    - Item:
      - index: 2
      - expression: New weight=1−0.25×(−8)=3; prediction6
      - reason: This step reaches the one-example optimum.
  - result:
    - conclusion: New loss0.
  - interpretation: The successful step size is specific to the supplied input scale and objective.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: New loss0.
  - limits: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The model has one scalar weight and no bias term.
    - The loss and gradient use one fixed input-target example.
    - No population generalization or biological learning mechanism is inferred.
- Item:
  - id: math:example:network-learning:case-5
  - title: Overshoot
  - role: original_guided_example
  - question: Overshoot
  - setting: A toy estimator predicts parcel load from one sensor reading. Compare its prediction with a target, follow the error through the gradient, and then recompute the prediction after updating the weight.
  - assumptions:
    - Use exactly the stated case givens: x=2,t=6,w=1,learning rate1.
  - inputs:
    - description: x=2,t=6,w=1,learning rate1.
  - steps:
    - Item:
      - index: 1
      - expression: New weight=1−1×(−8)=9
      - reason: The larger step travels beyond the optimum.
    - Item:
      - index: 2
      - expression: New prediction18; loss=(18−6)²/2=72
      - reason: Re-evaluate rather than assuming descent.
  - result:
    - conclusion: Loss rises from8 to72.
  - interpretation: A negative-gradient direction does not guarantee improvement for an arbitrary step length.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Loss rises from8 to72.
  - limits: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The model has one scalar weight and no bias term.
    - The loss and gradient use one fixed input-target example.
    - No population generalization or biological learning mechanism is inferred.

## Glossary

- Item:
  - id: local-network-learning-preparation-training-pair
  - title: Training pair
  - definition: An input and target used by a learning objective.
  - example: Sensor2 is paired with target6.
  - symbols:
    []
- Item:
  - id: local-network-learning-preparation-trainable-parameter
  - title: Trainable parameter
  - definition: A model value changed by the specified learning procedure.
  - example: The weight moves from1 to1.8.
  - symbols:
    []
- Item:
  - id: local-network-learning-preparation-loss-gradient
  - title: Loss gradient
  - definition: The derivative of the declared loss with respect to a parameter.
  - example: For this scalar unit it is error times input.
  - symbols:
    []
- Item:
  - id: local-network-learning-preparation-overshoot
  - title: Overshoot
  - definition: A step that passes a useful target region far enough to worsen the objective.
  - example: Learning rate1 moves the weight to9 and increases loss.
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
  - target: math:concept:gradient-descent
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:artificial-neuron
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:network-learning
- renderer id: network-learning-visual-model
- renderer version: 1
- model id: network-learning-visual-model
- model revision: 1
- expression id: ast:network-learning:expression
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
      - case-1: A moderate step
      - case-2: Already fitted
      - case-3: An uninformative zero input
      - case-4: An exact step for this example
      - case-5: Overshoot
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
  - A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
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
  - prompt: How does an error change a connection weight in a tiny model?
  - answer: A learning rule changes model parameters using specified data and an objective. In one scalar linear unit with squared error, the loss gradient supplies a direction for updating its weight. A small step can reduce this one-example loss; a large step can increase it.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A moderate step
  - mapping: A learning update changes a parameter, then its effect must be checked.
  - limitations: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
  - evidence kind: constructed_example
  - example ref: math:example:network-learning:case-1
- Item:
  - context: Already fitted
  - mapping: A zero error gives no change under this rule.
  - limitations: A one-example linear update is not a complete neural-network training method, a guarantee of generalization, or evidence of a physiological plasticity rule.
  - evidence kind: constructed_example
  - example ref: math:example:network-learning:case-2

## Source Refs

- source:local-completion:network-learning

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:network-learning. [Original offline authoring: Network learning](). Locator: content/planning/local-systems-preparation-completion.json · network-learning. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
