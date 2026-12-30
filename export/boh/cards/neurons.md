---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:neurons", "id": "math:concept:neurons", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:neurons", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "34c4f0d64d2bd6f48835c300ad6183ef10e847c109c8432081d76da3c7d1ff05"}, "purpose": "What does a simple input-output abstraction keep, and what does it omit?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "34c4f0d64d2bd6f48835c300ad6183ef10e847c109c8432081d76da3c7d1ff05", "status": "draft", "title": "Neurons", "topics": ["mathematics", "computational-neuroscience", "neurons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Neurons

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:neurons; revision 0.1.0-draft. Setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it. Expression: $y=\max\left(0,\sum_i w_i x_i+b\right)$. Conditions required for a defined value (a case may test their violation): The rule is a static rate-like abstraction with declared numerical units. Signed weights describe this mathematical model, not measured synaptic identities. No voltage dynamics, spikes, conduction delays, or cell morphology is included. Scope: This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.

## Schema Version

0.1.0

## Id

math:concept:neurons

## Slug

neurons

## Type

concept

## Title

Neurons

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

- neurons

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

What does a simple input-output abstraction keep, and what does it omit?

## Meaning

A biological neuron is a cell whose activity depends on membrane processes and interactions with other cells. A rectified input-output rule is one deliberately limited abstraction: it adds signed input contributions and reports zero below a chosen threshold offset. The arithmetic is not a simulated action potential or a validated biological response law.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:artificial-neuron
  - math:concept:neural-summation
- depth:
  []

## Definition

- setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it.
- formal latex: y=\max\left(0,\sum_i w_i x_i+b\right)
- signature:
  - y: nonnegative output of the declared toy unit
  - w i: signed model input weight
  - x i: declared input signal value
  - b: model offset added to the input sum
  - z: sum of signed weighted inputs before the offset
  - a: offset-adjusted drive before rectification
- conditions:
  - The rule is a static rate-like abstraction with declared numerical units.
  - Signed weights describe this mathematical model, not measured synaptic identities.
  - No voltage dynamics, spikes, conduction delays, or cell morphology is included.
- domain notes: This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:neurons

## Grammar

- pronunciation: Neurons
- expression latex: y=\max\left(0,\sum_i w_i x_i+b\right)
- formation rule: A biological neuron is a cell whose activity depends on membrane processes and interactions with other cells. A rectified input-output rule is one deliberately limited abstraction: it adds signed input contributions and reports zero below a chosen threshold offset. The arithmetic is not a simulated action potential or a validated biological response law.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: y
    - role: nonnegative output of the declared toy unit
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w_i
    - role: signed model input weight
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_i
    - role: declared input signal value
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: model offset added to the input sum
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: z
    - role: sum of signed weighted inputs before the offset
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: offset-adjusted drive before rectification
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:neurons:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: y=\max\left(0,\sum_i w_i x_i+b\right)
      - scope ref: scope:neurons
  - scopes:
    - Item:
      - id: scope:neurons
      - kind: guidedConcept
      - domain condition: The rule is a static rate-like abstraction with declared numerical units. Signed weights describe this mathematical model, not measured synaptic identities. No voltage dynamics, spikes, conduction delays, or cell morphology is included.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.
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
  - claim: Multiply each input by its declared signed weight.
  - status: author-derived guided explanation; review pending
  - conditions: The rule is a static rate-like abstraction with declared numerical units. Signed weights describe this mathematical model, not measured synaptic identities. No voltage dynamics, spikes, conduction delays, or cell morphology is included.
  - derivation: z=\sum_i w_i x_i
- Item:
  - claim: The offset shifts where the summed drive becomes positive.
  - status: author-derived guided explanation; review pending
  - conditions: The rule is a static rate-like abstraction with declared numerical units. Signed weights describe this mathematical model, not measured synaptic identities. No voltage dynamics, spikes, conduction delays, or cell morphology is included.
  - derivation: a=z+b
- Item:
  - claim: Keep positive drive and replace negative drive with zero.
  - status: author-derived guided explanation; review pending
  - conditions: The rule is a static rate-like abstraction with declared numerical units. Signed weights describe this mathematical model, not measured synaptic identities. No voltage dynamics, spikes, conduction delays, or cell morphology is included.
  - derivation: y=\max(0,a)

## Examples

- Item:
  - id: math:example:neurons:case-1
  - title: Below the offset threshold
  - role: original_guided_example
  - question: Below the offset threshold
  - setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it.
  - assumptions:
    - Use exactly the stated case givens: One input x=1,w=1,b=−2.
  - inputs:
    - description: One input x=1,w=1,b=−2.
  - steps:
    - Item:
      - index: 1
      - expression: Drive=1×1−2=−1
      - reason: Compute the weighted input plus offset.
    - Item:
      - index: 2
      - expression: Output=max(0,−1)=0
      - reason: Apply the declared rectifier.
  - result:
    - conclusion: Toy output0.
  - interpretation: An input can be present while this model output is zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Toy output0.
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
- Item:
  - id: math:example:neurons:case-2
  - title: Above the offset threshold
  - role: original_guided_example
  - question: Above the offset threshold
  - setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it.
  - assumptions:
    - Use exactly the stated case givens: One input x=3,w=1,b=−2.
  - inputs:
    - description: One input x=3,w=1,b=−2.
  - steps:
    - Item:
      - index: 1
      - expression: Drive=3−2=1
      - reason: The same offset now leaves positive drive.
    - Item:
      - index: 2
      - expression: Output=max(0,1)=1
      - reason: The positive value passes through.
  - result:
    - conclusion: Toy output1.
  - interpretation: Changing an input alters the output only through the declared rule.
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
- Item:
  - id: math:example:neurons:case-3
  - title: A negative influence
  - role: original_guided_example
  - question: A negative influence
  - setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it.
  - assumptions:
    - Use exactly the stated case givens: One input x=3,w=−1,b=4.
  - inputs:
    - description: One input x=3,w=−1,b=4.
  - steps:
    - Item:
      - index: 1
      - expression: Drive=−1×3+4=1
      - reason: The negative contribution reduces the offset.
    - Item:
      - index: 2
      - expression: Output=max(0,1)=1
      - reason: The remaining drive is positive.
  - result:
    - conclusion: Toy output1.
  - interpretation: A negative influence need not force the final output to zero.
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
- Item:
  - id: math:example:neurons:case-4
  - title: Offset without signal
  - role: original_guided_example
  - question: Offset without signal
  - setting: A model unit adds its weighted inputs and an offset. It reports zero whenever the sum is negative. Compare an input below the threshold with one above it.
  - assumptions:
    - Use exactly the stated case givens: One input x=0,w=5,b=2.
  - inputs:
    - description: One input x=0,w=5,b=2.
  - steps:
    - Item:
      - index: 1
      - expression: Drive=5×0+2=2
      - reason: The signal contribution vanishes but the offset remains.
    - Item:
      - index: 2
      - expression: Output=max(0,2)=2
      - reason: Rectification preserves the offset-driven value.
  - result:
    - conclusion: Toy output2.
  - interpretation: A nonzero baseline can produce activity in this abstraction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Toy output2.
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
- Item:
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

## Glossary

- Item:
  - id: local-neurons-preparation-neuron-abstraction
  - title: Neuron abstraction
  - definition: A simplified mathematical description retaining selected aspects of a cell’s behavior.
  - example: A rectifier retains a threshold-like input-output relation but no spikes.
  - symbols:
    []
- Item:
  - id: local-neurons-preparation-signed-input-weight
  - title: Signed input weight
  - definition: A model coefficient specifying whether an input adds to or subtracts from a summed drive.
  - example: Weight−1 makes a positive input a negative contribution.
  - symbols:
    []
- Item:
  - id: local-neurons-preparation-rectification
  - title: Rectification
  - definition: Replacing a negative value with zero while retaining nonnegative values.
  - example: Drive−1 becomes output0.
  - symbols:
    []
- Item:
  - id: local-neurons-preparation-model-offset
  - title: Model offset
  - definition: An additive parameter shifting a model’s input-output relation.
  - example: Offset2 can produce output2 at zero input.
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
  - target: math:concept:artificial-neuron
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:neural-summation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: What does a simple input-output abstraction keep, and what does it omit?
  - answer: A biological neuron is a cell whose activity depends on membrane processes and interactions with other cells. A rectified input-output rule is one deliberately limited abstraction: it adds signed input contributions and reports zero below a chosen threshold offset. The arithmetic is not a simulated action potential or a validated biological response law.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Below the offset threshold
  - mapping: An input can be present while this model output is zero.
  - limitations: This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.
  - evidence kind: constructed_example
  - example ref: math:example:neurons:case-1
- Item:
  - context: Above the offset threshold
  - mapping: Changing an input alters the output only through the declared rule.
  - limitations: This rate-like toy cannot predict an individual cell’s firing, membrane voltage, physiology, disease, or treatment response. Biological statements require original-source review.
  - evidence kind: constructed_example
  - example ref: math:example:neurons:case-2

## Source Refs

- source:local-completion:neurons

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:neurons. [Original offline authoring: Neurons](). Locator: content/planning/local-systems-preparation-completion.json · neurons. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
