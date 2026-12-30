---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:vector-coding", "id": "math:concept:vector-coding", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vector-coding", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3f07fdfcdeb6f9febace176af5b2d561d96ccc26fe08d8b1b897514c671f0260"}, "purpose": "How do several directional responses combine into one vector?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3f07fdfcdeb6f9febace176af5b2d561d96ccc26fe08d8b1b897514c671f0260", "status": "draft", "title": "Vector coding", "topics": ["mathematics", "computational-neuroscience", "vector coding"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Vector coding

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:vector-coding; revision 0.1.0-draft. Setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels. Expression: $\mathbf v=\sum_i r_i\mathbf u_i=(r_E-r_W,\ r_N-r_S)$. Conditions required for a defined value (a case may test their violation): Preferred directions are the four cardinal unit vectors. Responses are nonnegative declared weights. This is a chosen linear decoder, not a measured motor or sensory decoding law. Scope: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.

## Schema Version

0.1.0

## Id

math:concept:vector-coding

## Slug

vector-coding

## Type

concept

## Title

Vector coding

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

- vector coding

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How do several directional responses combine into one vector?

## Meaning

A population-vector model combines responses associated with preferred directions. Each response weights a direction vector; the sum supplies a resulting magnitude and direction. Cancellation is possible, and an output vector need not identify the unique response pattern that produced it.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:vector
  - math:concept:linear-combination
- depth:
  []

## Definition

- setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels.
- formal latex: \mathbf v=\sum_i r_i\mathbf u_i=(r_E-r_W,\ r_N-r_S)
- signature:
  - \mathbf v: resultant vector
  - r i: nonnegative response weight
  - \mathbf u i: unit preferred-direction vector
- conditions:
  - Preferred directions are the four cardinal unit vectors.
  - Responses are nonnegative declared weights.
  - This is a chosen linear decoder, not a measured motor or sensory decoding law.
- domain notes: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:vector-coding

## Grammar

- pronunciation: Vector coding
- expression latex: \mathbf v=\sum_i r_i\mathbf u_i=(r_E-r_W,\ r_N-r_S)
- formation rule: A population-vector model combines responses associated with preferred directions. Each response weights a direction vector; the sum supplies a resulting magnitude and direction. Cancellation is possible, and an output vector need not identify the unique response pattern that produced it.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mathbf v
    - role: resultant vector
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r_i
    - role: nonnegative response weight
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbf u_i
    - role: unit preferred-direction vector
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:vector-coding:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mathbf v=\sum_i r_i\mathbf u_i=(r_E-r_W,\ r_N-r_S)
      - scope ref: scope:vector-coding
  - scopes:
    - Item:
      - id: scope:vector-coding
      - kind: guidedConcept
      - domain condition: Preferred directions are the four cardinal unit vectors. Responses are nonnegative declared weights. This is a chosen linear decoder, not a measured motor or sensory decoding law.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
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
  - claim: A response sets the length of its preferred-direction arrow.
  - status: author-derived guided explanation; review pending
  - conditions: Preferred directions are the four cardinal unit vectors. Responses are nonnegative declared weights. This is a chosen linear decoder, not a measured motor or sensory decoding law.
  - derivation: r_i\mathbf u_i
- Item:
  - claim: Opposite responses subtract along each axis.
  - status: author-derived guided explanation; review pending
  - conditions: Preferred directions are the four cardinal unit vectors. Responses are nonnegative declared weights. This is a chosen linear decoder, not a measured motor or sensory decoding law.
  - derivation: v_x=r_E-r_W,\quad v_y=r_N-r_S
- Item:
  - claim: A zero resultant has no defined pointing direction.
  - status: author-derived guided explanation; review pending
  - conditions: Preferred directions are the four cardinal unit vectors. Responses are nonnegative declared weights. This is a chosen linear decoder, not a measured motor or sensory decoding law.
  - derivation: \mathbf v=(v_x,v_y)

## Examples

- Item:
  - id: math:example:vector-coding:case-1
  - title: Mostly east
  - role: original_guided_example
  - question: Mostly east
  - setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels.
  - assumptions:
    - Use exactly the stated case givens: Responses (E,N,W,S)=(3,1,0,0).
  - inputs:
    - description: Responses (E,N,W,S)=(3,1,0,0).
  - steps:
    - Item:
      - index: 1
      - expression: vx=3−0=3
      - reason: Subtract the western contribution.
    - Item:
      - index: 2
      - expression: vy=1−0=1
      - reason: Subtract the southern contribution.
  - result:
    - conclusion: Resultant (3,1).
  - interpretation: Both sensors contribute to the combined direction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Resultant (3,1).
  - limits: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Preferred directions are the four cardinal unit vectors.
    - Responses are nonnegative declared weights.
    - This is a chosen linear decoder, not a measured motor or sensory decoding law.
- Item:
  - id: math:example:vector-coding:case-2
  - title: Opposing signals
  - role: original_guided_example
  - question: Opposing signals
  - setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels.
  - assumptions:
    - Use exactly the stated case givens: The east, north, west and south responses are (2, 0, 2, 0), respectively.
  - inputs:
    - description: The east, north, west and south responses are (2, 0, 2, 0), respectively.
  - steps:
    - Item:
      - index: 1
      - expression: vx=2−2=0
      - reason: Equal east and west cancel.
    - Item:
      - index: 2
      - expression: vy=0−0=0
      - reason: No vertical contribution remains.
  - result:
    - conclusion: Resultant (0,0).
  - interpretation: Zero output can coexist with strong opposing responses.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Resultant (0,0).
  - limits: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Preferred directions are the four cardinal unit vectors.
    - Responses are nonnegative declared weights.
    - This is a chosen linear decoder, not a measured motor or sensory decoding law.
- Item:
  - id: math:example:vector-coding:case-3
  - title: A diagonal
  - role: original_guided_example
  - question: A diagonal
  - setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels.
  - assumptions:
    - Use exactly the stated case givens: The east, north, west and south responses are (1, 1, 0, 0), respectively.
  - inputs:
    - description: The east, north, west and south responses are (1, 1, 0, 0), respectively.
  - steps:
    - Item:
      - index: 1
      - expression: vx=1; vy=1
      - reason: Equal perpendicular components remain.
    - Item:
      - index: 2
      - expression: Length=√(1²+1²)=√2
      - reason: Use the Euclidean length of the resultant.
  - result:
    - conclusion: Direction is northeast.
  - interpretation: The resultant length is not the sum of the two input lengths.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Direction is northeast.
  - limits: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Preferred directions are the four cardinal unit vectors.
    - Responses are nonnegative declared weights.
    - This is a chosen linear decoder, not a measured motor or sensory decoding law.
- Item:
  - id: math:example:vector-coding:case-4
  - title: Scale all responses
  - role: original_guided_example
  - question: Scale all responses
  - setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels.
  - assumptions:
    - Use exactly the stated case givens: Start with (E, N, W, S) = (1, 1, 0, 0). Multiply each response by 3.
  - inputs:
    - description: Start with (E, N, W, S) = (1, 1, 0, 0). Multiply each response by 3.
  - steps:
    - Item:
      - index: 1
      - expression: Resultant changes from (1,1) to (3,3)
      - reason: Linearity scales both components equally.
    - Item:
      - index: 2
      - expression: 3/3=1/1
      - reason: The component ratio stays the same.
  - result:
    - conclusion: Magnitude triples; direction stays northeast.
  - interpretation: Magnitude and direction encode different aspects of the model output.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Magnitude triples; direction stays northeast.
  - limits: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Preferred directions are the four cardinal unit vectors.
    - Responses are nonnegative declared weights.
    - This is a chosen linear decoder, not a measured motor or sensory decoding law.
- Item:
  - id: math:example:vector-coding:case-5
  - title: Two patterns, one vector
  - role: original_guided_example
  - question: Two patterns, one vector
  - setting: Four sensors point east, north, west and south. Subtract opposing responses to find the horizontal and vertical components. Compare a diagonal response with a pair that cancels.
  - assumptions:
    - Use exactly the stated case givens: In east, north, west, south order, compare pattern A = (1, 0, 0, 0) with pattern B = (3, 0, 2, 0).
  - inputs:
    - description: In east, north, west, south order, compare pattern A = (1, 0, 0, 0) with pattern B = (3, 0, 2, 0).
  - steps:
    - Item:
      - index: 1
      - expression: A gives (1−0,0)=(1,0)
      - reason: The first pattern has one active direction.
    - Item:
      - index: 2
      - expression: B gives (3−2,0)=(1,0)
      - reason: Extra opposing activity cancels.
  - result:
    - conclusion: Both produce (1,0).
  - interpretation: The linear summary does not uniquely reconstruct the full population.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Both produce (1,0).
  - limits: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Preferred directions are the four cardinal unit vectors.
    - Responses are nonnegative declared weights.
    - This is a chosen linear decoder, not a measured motor or sensory decoding law.

## Glossary

- Item:
  - id: local-vector-coding-preferred-direction
  - title: Preferred direction
  - definition: The direction associated with a unit in a population code.
  - example: One sensor is assigned the east unit vector.
  - symbols:
    []
- Item:
  - id: local-vector-coding-population-vector
  - title: Population vector
  - definition: The weighted sum of preferred-direction vectors.
  - example: East3 plus north1 gives (3,1).
  - symbols:
    []
- Item:
  - id: local-vector-coding-resultant
  - title: Resultant
  - definition: The vector obtained by summing component vectors.
  - example: Opposing equal arrows have a zero resultant.
  - symbols:
    []
- Item:
  - id: local-vector-coding-decoder
  - title: Decoder
  - definition: A specified mapping from a representation to a readout.
  - example: The model subtracts opposing responses to form two coordinates.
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
  - target: math:concept:vector
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:linear-combination
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:vector-coding
- renderer id: vector-coding-visual-model
- renderer version: 1
- model id: vector-coding-visual-model
- model revision: 1
- expression id: ast:vector-coding:expression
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
      - case-1: Mostly east
      - case-2: Opposing signals
      - case-3: A diagonal
      - case-4: Scale all responses
      - case-5: Two patterns, one vector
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
  - Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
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
  - prompt: How do several directional responses combine into one vector?
  - answer: A population-vector model combines responses associated with preferred directions. Each response weights a direction vector; the sum supplies a resulting magnitude and direction. Cancellation is possible, and an output vector need not identify the unique response pattern that produced it.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Mostly east
  - mapping: Both sensors contribute to the combined direction.
  - limitations: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
  - evidence kind: constructed_example
  - example ref: math:example:vector-coding:case-1
- Item:
  - context: Opposing signals
  - mapping: Zero output can coexist with strong opposing responses.
  - limitations: Weights, tuning curves, and neural noise would require a different declared model. The chosen decoder does not prove how a biological population encodes movement or perception.
  - evidence kind: constructed_example
  - example ref: math:example:vector-coding:case-2

## Source Refs

- source:local-completion:vector-coding

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:vector-coding. [Original offline authoring: Vector coding](). Locator: content/planning/local-systems-completion.json · vector-coding. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
