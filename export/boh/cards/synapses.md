---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:synapses", "id": "math:concept:synapses", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:synapses", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0cd1eb40c07ee3bbc089a7285e7a1eb783a1043a37a2f023d1396bb358a562d7"}, "purpose": "Why does a connection’s effect depend on both conductance and voltage?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0cd1eb40c07ee3bbc089a7285e7a1eb783a1043a37a2f023d1396bb358a562d7", "status": "draft", "title": "Synapses", "topics": ["mathematics", "computational-neuroscience", "synapses"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Synapses

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:synapses; revision 0.1.0-draft. Setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself. Expression: $I=g(E-V)$. Conditions required for a defined value (a case may test their violation): The conductance is treated as an instantaneous ohmic element. The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign. The declared values are normalized teaching units, not physiological reference values. Scope: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.

## Schema Version

0.1.0

## Id

math:concept:synapses

## Slug

synapses

## Type

concept

## Title

Synapses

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

- synapses

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

Why does a connection’s effect depend on both conductance and voltage?

## Meaning

A synapse is a site of interaction between a neuron and another cell. A simplified conductance description makes one dependency visible: a current contribution depends on conductance and the difference between reversal and membrane voltage. A large conductance does not imply a large current when that difference is zero.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:membrane-potentials
  - math:concept:linear-model
- depth:
  []

## Definition

- setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself.
- formal latex: I=g(E-V)
- signature:
  - I: model current, with inward current defined positive here
  - g: nonnegative conductance in declared model units
  - E: declared reversal voltage for this conductance
  - V: membrane voltage in the same coordinate as E
  - D: the signed driving difference E−V under the declared current convention
- conditions:
  - The conductance is treated as an instantaneous ohmic element.
  - The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign.
  - The declared values are normalized teaching units, not physiological reference values.
- domain notes: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:synapses

## Grammar

- pronunciation: Synapses
- expression latex: I=g(E-V)
- formation rule: A synapse is a site of interaction between a neuron and another cell. A simplified conductance description makes one dependency visible: a current contribution depends on conductance and the difference between reversal and membrane voltage. A large conductance does not imply a large current when that difference is zero.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: I
    - role: model current, with inward current defined positive here
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: g
    - role: nonnegative conductance in declared model units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: E
    - role: declared reversal voltage for this conductance
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V
    - role: membrane voltage in the same coordinate as E
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: D
    - role: the signed driving difference E−V under the declared current convention
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:synapses:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: I=g(E-V)
      - scope ref: scope:synapses
  - scopes:
    - Item:
      - id: scope:synapses
      - kind: guidedConcept
      - domain condition: The conductance is treated as an instantaneous ohmic element. The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign. The declared values are normalized teaching units, not physiological reference values.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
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
  - claim: Current depends on reversal voltage minus membrane voltage.
  - status: author-derived guided explanation; review pending
  - conditions: The conductance is treated as an instantaneous ohmic element. The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign. The declared values are normalized teaching units, not physiological reference values.
  - derivation: D=E-V
- Item:
  - claim: A nonnegative conductance sets the current magnitude for a fixed difference.
  - status: author-derived guided explanation; review pending
  - conditions: The conductance is treated as an instantaneous ohmic element. The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign. The declared values are normalized teaching units, not physiological reference values.
  - derivation: I=gD
- Item:
  - claim: At the reversal level this particular current contribution vanishes.
  - status: author-derived guided explanation; review pending
  - conditions: The conductance is treated as an instantaneous ohmic element. The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign. The declared values are normalized teaching units, not physiological reference values.
  - derivation: V=E\Longrightarrow I=0

## Examples

- Item:
  - id: math:example:synapses:case-1
  - title: Positive driving difference
  - role: original_guided_example
  - question: Positive driving difference
  - setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself.
  - assumptions:
    - Use exactly the stated case givens: g=2,E=0,V=−3.
  - inputs:
    - description: g=2,E=0,V=−3.
  - steps:
    - Item:
      - index: 1
      - expression: E−V=0−(−3)=3
      - reason: Subtract using the common voltage coordinate.
    - Item:
      - index: 2
      - expression: I=2×3=6
      - reason: Multiply by conductance.
  - result:
    - conclusion: Current+6 in the declared units.
  - interpretation: The positive sign follows this inward-positive convention.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Current+6 in the declared units.
  - limits: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The conductance is treated as an instantaneous ohmic element.
    - The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign.
    - The declared values are normalized teaching units, not physiological reference values.
- Item:
  - id: math:example:synapses:case-2
  - title: Negative driving difference
  - role: original_guided_example
  - question: Negative driving difference
  - setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself.
  - assumptions:
    - Use exactly the stated case givens: g=2,E=−5,V=−3.
  - inputs:
    - description: g=2,E=−5,V=−3.
  - steps:
    - Item:
      - index: 1
      - expression: E−V=−5−(−3)=−2
      - reason: The reversal level lies below the membrane voltage.
    - Item:
      - index: 2
      - expression: I=2×(−2)=−4
      - reason: Conductance preserves the sign of the difference.
  - result:
    - conclusion: Current−4.
  - interpretation: Current direction requires the reversal level as well as conductance.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Current−4.
  - limits: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The conductance is treated as an instantaneous ohmic element.
    - The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign.
    - The declared values are normalized teaching units, not physiological reference values.
- Item:
  - id: math:example:synapses:case-3
  - title: At reversal
  - role: original_guided_example
  - question: At reversal
  - setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself.
  - assumptions:
    - Use exactly the stated case givens: g=5,E=V=−2.
  - inputs:
    - description: g=5,E=V=−2.
  - steps:
    - Item:
      - index: 1
      - expression: E−V=0
      - reason: The two voltages coincide.
    - Item:
      - index: 2
      - expression: I=5×0=0
      - reason: A positive conductance can have zero current.
  - result:
    - conclusion: Current 0.
  - interpretation: A zero current does not prove the connection is absent.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Current 0.
  - limits: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The conductance is treated as an instantaneous ohmic element.
    - The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign.
    - The declared values are normalized teaching units, not physiological reference values.
- Item:
  - id: math:example:synapses:case-4
  - title: Zero conductance
  - role: original_guided_example
  - question: Zero conductance
  - setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself.
  - assumptions:
    - Use exactly the stated case givens: g=0,E=1,V=−2.
  - inputs:
    - description: g=0,E=1,V=−2.
  - steps:
    - Item:
      - index: 1
      - expression: E−V=3
      - reason: A driving difference is present.
    - Item:
      - index: 2
      - expression: I=0×3=0
      - reason: The zero conductance removes this contribution.
  - result:
    - conclusion: Current 0.
  - interpretation: Different parameter combinations can explain the same current reading.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Current 0.
  - limits: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The conductance is treated as an instantaneous ohmic element.
    - The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign.
    - The declared values are normalized teaching units, not physiological reference values.
- Item:
  - id: math:example:synapses:case-5
  - title: Cross the reversal level
  - role: original_guided_example
  - question: Cross the reversal level
  - setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself.
  - assumptions:
    - Use exactly the stated case givens: Fix g=1,E=0; compare V=−2 and V=2.
  - inputs:
    - description: Fix g=1,E=0; compare V=−2 and V=2.
  - steps:
    - Item:
      - index: 1
      - expression: At−2, I=1×(0+2)=2
      - reason: The first operating point is below reversal.
    - Item:
      - index: 2
      - expression: At2, I=1×(0−2)=−2
      - reason: The second is above reversal.
  - result:
    - conclusion: The modeled current reverses sign.
  - interpretation: The same declared conductance need not have one current direction at every membrane voltage.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The modeled current reverses sign.
  - limits: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The conductance is treated as an instantaneous ohmic element.
    - The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign.
    - The declared values are normalized teaching units, not physiological reference values.

## Glossary

- Item:
  - id: local-synapses-preparation-conductance
  - title: Conductance
  - definition: The coefficient relating current to a driving voltage difference in an ohmic model.
  - example: Conductance2 multiplies difference3 to give current6.
  - symbols:
    []
- Item:
  - id: local-synapses-preparation-reversal-voltage
  - title: Reversal voltage
  - definition: The voltage at which the modeled conductance contributes zero current.
  - example: When V equals E the difference vanishes.
  - symbols:
    []
- Item:
  - id: local-synapses-preparation-driving-difference
  - title: Driving difference
  - definition: The signed difference between the reference reversal voltage and current membrane voltage under this convention.
  - example: E−V determines the current sign.
  - symbols:
    []
- Item:
  - id: local-synapses-preparation-operating-point
  - title: Operating point
  - definition: The current set of model conditions at which an input-output relation is evaluated.
  - example: Changing V while fixing E and g can reverse the current.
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
  - target: math:concept:membrane-potentials
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:linear-model
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:synapses
- renderer id: synapses-visual-model
- renderer version: 1
- model id: synapses-visual-model
- model revision: 1
- expression id: ast:synapses:expression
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
      - case-1: Positive driving difference
      - case-2: Negative driving difference
      - case-3: At reversal
      - case-4: Zero conductance
      - case-5: Cross the reversal level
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
  - The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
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
  - prompt: Why does a connection’s effect depend on both conductance and voltage?
  - answer: A synapse is a site of interaction between a neuron and another cell. A simplified conductance description makes one dependency visible: a current contribution depends on conductance and the difference between reversal and membrane voltage. A large conductance does not imply a large current when that difference is zero.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Positive driving difference
  - mapping: The positive sign follows this inward-positive convention.
  - limitations: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
  - evidence kind: constructed_example
  - example ref: math:example:synapses:case-1
- Item:
  - context: Negative driving difference
  - mapping: Current direction requires the reversal level as well as conductance.
  - limitations: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
  - evidence kind: constructed_example
  - example ref: math:example:synapses:case-2

## Source Refs

- source:local-completion:synapses

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:synapses. [Original offline authoring: Synapses](). Locator: content/planning/local-systems-preparation-completion.json · synapses. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
