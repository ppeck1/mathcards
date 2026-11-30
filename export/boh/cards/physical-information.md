---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:physical-information", "id": "math:concept:physical-information", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:physical-information", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f16da7be50f56c2e03cf9cfdd7ee842d46b5c40e224f0f1998370431a721cb7d"}, "purpose": "How many distinctions can a physical memory actually preserve?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f16da7be50f56c2e03cf9cfdd7ee842d46b5c40e224f0f1998370431a721cb7d", "status": "draft", "title": "Physical information", "topics": ["mathematics", "information", "physical information"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Physical information

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:physical-information; revision 0.1.0-draft. Setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right. Expression: $H=\log_2 M\quad\text{for M equally likely distinguishable states}$. Conditions required for a defined value (a case may test their violation): The memory has a declared finite set of readable states. The log count assumes equal probabilities and perfect discrimination of those states. Noise and energetic costs require additional physical models. Scope: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.

## Schema Version

0.1.0

## Id

math:concept:physical-information

## Slug

physical-information

## Type

concept

## Title

Physical information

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

- physical information

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

How many distinctions can a physical memory actually preserve?

## Meaning

Information can be represented in distinguishable physical states, but a useful distinction depends on preparation, measurement, and noise. A finite uniform state model yields a simple bit count. Microscopic complexity or a continuously written coordinate does not automatically imply an unlimited reliable memory.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:entropy
  - math:concept:levels-of-organization
- depth:
  []

## Definition

- setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right.
- formal latex: H=\log_2 M\quad\text{for M equally likely distinguishable states}
- signature:
  - H: Shannon entropy in bits of the declared physical-state or readout distribution
  - M: number of distinguishable equally likely states
  - P: probability of a stated readout category under the declared uniform well model
- conditions:
  - The memory has a declared finite set of readable states.
  - The log count assumes equal probabilities and perfect discrimination of those states.
  - Noise and energetic costs require additional physical models.
- domain notes: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:physical-information

## Grammar

- pronunciation: Physical information
- expression latex: H=\log_2 M\quad\text{for M equally likely distinguishable states}
- formation rule: Information can be represented in distinguishable physical states, but a useful distinction depends on preparation, measurement, and noise. A finite uniform state model yields a simple bit count. Microscopic complexity or a continuously written coordinate does not automatically imply an unlimited reliable memory.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: H
    - role: Shannon entropy in bits of the declared physical-state or readout distribution
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: M
    - role: number of distinguishable equally likely states
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: probability of a stated readout category under the declared uniform well model
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:physical-information:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: H=\log_2 M\quad\text{for M equally likely distinguishable states}
      - scope ref: scope:physical-information
  - scopes:
    - Item:
      - id: scope:physical-information
      - kind: guidedConcept
      - domain condition: The memory has a declared finite set of readable states. The log count assumes equal probabilities and perfect discrimination of those states. Noise and energetic costs require additional physical models.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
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
  - claim: Count the prepared states distinguishable by the chosen reader.
  - status: author-derived guided explanation; review pending
  - conditions: The memory has a declared finite set of readable states. The log count assumes equal probabilities and perfect discrimination of those states. Noise and energetic costs require additional physical models.
  - derivation: M=4
- Item:
  - claim: A uniform four-state memory carries two binary distinctions.
  - status: author-derived guided explanation; review pending
  - conditions: The memory has a declared finite set of readable states. The log count assumes equal probabilities and perfect discrimination of those states. Noise and energetic costs require additional physical models.
  - derivation: \log_2 4=2
- Item:
  - claim: A coarse reader can discard distinctions the physical system still has.
  - status: author-derived guided explanation; review pending
  - conditions: The memory has a declared finite set of readable states. The log count assumes equal probabilities and perfect discrimination of those states. Noise and energetic costs require additional physical models.
  - derivation: \{1,2,3,4\}\longrightarrow\{L,R\}

## Examples

- Item:
  - id: math:example:physical-information:case-1
  - title: A binary memory
  - role: original_guided_example
  - question: A binary memory
  - setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right.
  - assumptions:
    - Use exactly the stated case givens: Two equally likely reliably distinguished states.
  - inputs:
    - description: Two equally likely reliably distinguished states.
  - steps:
    - Item:
      - index: 1
      - expression: M=2
      - reason: The reader distinguishes both alternatives.
    - Item:
      - index: 2
      - expression: H=log2(2)=1
      - reason: Apply the uniform-state count.
  - result:
    - conclusion: One bit.
  - interpretation: The bit count comes from distinctions, not a chosen material.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One bit.
  - limits: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The memory has a declared finite set of readable states.
    - The log count assumes equal probabilities and perfect discrimination of those states.
    - Noise and energetic costs require additional physical models.
- Item:
  - id: math:example:physical-information:case-2
  - title: Four readable wells
  - role: original_guided_example
  - question: Four readable wells
  - setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right.
  - assumptions:
    - Use exactly the stated case givens: Four equally likely wells, each uniquely read.
  - inputs:
    - description: Four equally likely wells, each uniquely read.
  - steps:
    - Item:
      - index: 1
      - expression: M=4
      - reason: Every prepared well has a distinct output.
    - Item:
      - index: 2
      - expression: H=log2(4)=2
      - reason: Two binary choices distinguish four states.
  - result:
    - conclusion: Two bits.
  - interpretation: More reliable states permit a larger finite message set.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Two bits.
  - limits: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The memory has a declared finite set of readable states.
    - The log count assumes equal probabilities and perfect discrimination of those states.
    - Noise and energetic costs require additional physical models.
- Item:
  - id: math:example:physical-information:case-3
  - title: A coarse reader
  - role: original_guided_example
  - question: A coarse reader
  - setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right.
  - assumptions:
    - Use exactly the stated case givens: Four uniform wells; wells1,2 reportL and3,4 reportR.
  - inputs:
    - description: Four uniform wells; wells1,2 reportL and3,4 reportR.
  - steps:
    - Item:
      - index: 1
      - expression: P(L)=P(R)=1/2
      - reason: Each category combines two equally likely states.
    - Item:
      - index: 2
      - expression: Readout entropy=1 bit
      - reason: The reader reports only one binary distinction.
  - result:
    - conclusion: One bit is accessible through this readout.
  - interpretation: Physical possibilities and reported information are different quantities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One bit is accessible through this readout.
  - limits: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The memory has a declared finite set of readable states.
    - The log count assumes equal probabilities and perfect discrimination of those states.
    - Noise and energetic costs require additional physical models.
- Item:
  - id: math:example:physical-information:case-4
  - title: An uninformative reader
  - role: original_guided_example
  - question: An uninformative reader
  - setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right.
  - assumptions:
    - Use exactly the stated case givens: All four wells report the same outputX.
  - inputs:
    - description: All four wells report the same outputX.
  - steps:
    - Item:
      - index: 1
      - expression: P(X)=1
      - reason: The output never changes with the well.
    - Item:
      - index: 2
      - expression: H(output)=0
      - reason: A certain output has no uncertainty.
  - result:
    - conclusion: The readout carries no well distinction.
  - interpretation: A complicated physical device can still provide an uninformative measurement.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The readout carries no well distinction.
  - limits: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The memory has a declared finite set of readable states.
    - The log count assumes equal probabilities and perfect discrimination of those states.
    - Noise and energetic costs require additional physical models.
- Item:
  - id: math:example:physical-information:case-5
  - title: A reversible logical change
  - role: original_guided_example
  - question: A reversible logical change
  - setting: A model memory bead can occupy four labeled wells. Compare a reader that resolves every well with one that only reports left or right.
  - assumptions:
    - Use exactly the stated case givens: Binary states0,1; apply NOT.
  - inputs:
    - description: Binary states0,1; apply NOT.
  - steps:
    - Item:
      - index: 1
      - expression: 0→1 and1→0
      - reason: Each input has a different output.
    - Item:
      - index: 2
      - expression: Applying NOT again restores the input
      - reason: The map is one-to-one.
  - result:
    - conclusion: No logical distinction is erased by NOT.
  - interpretation: Logical reversibility alone does not specify an actual device’s heat or speed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No logical distinction is erased by NOT.
  - limits: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The memory has a declared finite set of readable states.
    - The log count assumes equal probabilities and perfect discrimination of those states.
    - Noise and energetic costs require additional physical models.

## Glossary

- Item:
  - id: local-physical-information-distinguishable-state
  - title: Distinguishable state
  - definition: A state that can be resolved from alternatives by the specified preparation and readout.
  - example: A reader that identifies all four wells has four distinguishable states.
  - symbols:
    []
- Item:
  - id: local-physical-information-readout-resolution
  - title: Readout resolution
  - definition: The distinctions a measurement system reports.
  - example: Left/right output merges pairs of wells.
  - symbols:
    []
- Item:
  - id: local-physical-information-logical-reversibility
  - title: Logical reversibility
  - definition: The property that an output uniquely determines the permitted input.
  - example: NOT on one bit is reversible.
  - symbols:
    []
- Item:
  - id: local-physical-information-physical-encoding
  - title: Physical encoding
  - definition: A rule associating logical values with physical configurations.
  - example: The bead’s well number encodes a symbol.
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
  - target: math:concept:entropy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:levels-of-organization
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:physical-information
- renderer id: physical-information-visual-model
- renderer version: 1
- model id: physical-information-visual-model
- model revision: 1
- expression id: ast:physical-information:expression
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
      - case-1: A binary memory
      - case-2: Four readable wells
      - case-3: A coarse reader
      - case-4: An uninformative reader
      - case-5: A reversible logical change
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
  - No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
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
  - prompt: How many distinctions can a physical memory actually preserve?
  - answer: Information can be represented in distinguishable physical states, but a useful distinction depends on preparation, measurement, and noise. A finite uniform state model yields a simple bit count. Microscopic complexity or a continuously written coordinate does not automatically imply an unlimited reliable memory.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A binary memory
  - mapping: The bit count comes from distinctions, not a chosen material.
  - limitations: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
  - evidence kind: constructed_example
  - example ref: math:example:physical-information:case-1
- Item:
  - context: Four readable wells
  - mapping: More reliable states permit a larger finite message set.
  - limitations: No claim is made that every microscopic state is experimentally accessible or that exact real-number coordinates store infinite usable bits. Logical state counting does not determine dissipation, reliability, or quantum behavior.
  - evidence kind: constructed_example
  - example ref: math:example:physical-information:case-2

## Source Refs

- source:local-completion:physical-information

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:physical-information. [Original offline authoring: Physical information](). Locator: content/planning/local-systems-completion.json · physical-information. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
