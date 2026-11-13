---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:neurobiological-measurement", "id": "math:concept:neurobiological-measurement", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:neurobiological-measurement", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "db0df30fa5393b00ab05e30027d7997e37e48018b3ac7b68ad0e240b5b80d342"}, "purpose": "What can a recorded signal tell us about its hidden source?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "db0df30fa5393b00ab05e30027d7997e37e48018b3ac7b68ad0e240b5b80d342", "status": "draft", "title": "Neurobiological measurement", "topics": ["mathematics", "computational-neuroscience", "neurobiological measurement"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Neurobiological measurement

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:neurobiological-measurement; revision 0.1.0-draft. Setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source. Expression: $y=ax+b+\varepsilon$. Conditions required for a defined value (a case may test their violation): The linear observation law is a declared illustration. An inverse requires known nonzero gain and a known offset. Averaging error is justified only under additional stated error assumptions. Scope: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.

## Schema Version

0.1.0

## Id

math:concept:neurobiological-measurement

## Slug

neurobiological-measurement

## Type

concept

## Title

Neurobiological measurement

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

- neurobiological measurement

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

What can a recorded signal tell us about its hidden source?

## Meaning

A measurement is produced by both a biological source and an instrument or observation process. A simple calibration model separates gain, offset, and noise. Recovering a source from a reading requires assumptions about that process; identical readings can have different explanations.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-model
  - math:concept:population-sample
- depth:
  []

## Definition

- setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source.
- formal latex: y=ax+b+\varepsilon
- signature:
  - y: recorded value
  - x: source quantity
  - a: instrument gain
  - b: instrument offset
  - \varepsilon: measurement error
- conditions:
  - The linear observation law is a declared illustration.
  - An inverse requires known nonzero gain and a known offset.
  - Averaging error is justified only under additional stated error assumptions.
- domain notes: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:neurobiological-measurement

## Grammar

- pronunciation: Neurobiological measurement
- expression latex: y=ax+b+\varepsilon
- formation rule: A measurement is produced by both a biological source and an instrument or observation process. A simple calibration model separates gain, offset, and noise. Recovering a source from a reading requires assumptions about that process; identical readings can have different explanations.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: y
    - role: recorded value
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: source quantity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: instrument gain
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: instrument offset
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \varepsilon
    - role: measurement error
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:neurobiological-measurement:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: y=ax+b+\varepsilon
      - scope ref: scope:neurobiological-measurement
  - scopes:
    - Item:
      - id: scope:neurobiological-measurement
      - kind: guidedConcept
      - domain condition: The linear observation law is a declared illustration. An inverse requires known nonzero gain and a known offset. Averaging error is justified only under additional stated error assumptions.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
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
  - claim: Gain scales a source and offset shifts its readout.
  - status: author-derived guided explanation; review pending
  - conditions: The linear observation law is a declared illustration. An inverse requires known nonzero gain and a known offset. Averaging error is justified only under additional stated error assumptions.
  - derivation: y=ax+b
- Item:
  - claim: The measured value can differ from the noiseless readout.
  - status: author-derived guided explanation; review pending
  - conditions: The linear observation law is a declared illustration. An inverse requires known nonzero gain and a known offset. Averaging error is justified only under additional stated error assumptions.
  - derivation: \varepsilon=y-(ax+b)
- Item:
  - claim: Known calibration permits a model-based source estimate.
  - status: author-derived guided explanation; review pending
  - conditions: The linear observation law is a declared illustration. An inverse requires known nonzero gain and a known offset. Averaging error is justified only under additional stated error assumptions.
  - derivation: \hat x=(y-b)/a

## Examples

- Item:
  - id: math:example:neurobiological-measurement:case-1
  - title: Known calibration
  - role: original_guided_example
  - question: Known calibration
  - setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source.
  - assumptions:
    - Use exactly the stated case givens: x=3,a=2,b=1,error0.
  - inputs:
    - description: x=3,a=2,b=1,error0.
  - steps:
    - Item:
      - index: 1
      - expression: y=2×3+1=7
      - reason: Apply the observation law.
    - Item:
      - index: 2
      - expression: (7−1)/2=3
      - reason: Invert the known nonzero gain.
  - result:
    - conclusion: Source3 is recovered in the noiseless model.
  - interpretation: A reading has meaning through calibration.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Source3 is recovered in the noiseless model.
  - limits: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The linear observation law is a declared illustration.
    - An inverse requires known nonzero gain and a known offset.
    - Averaging error is justified only under additional stated error assumptions.
- Item:
  - id: math:example:neurobiological-measurement:case-2
  - title: Unknown calibration
  - role: original_guided_example
  - question: Unknown calibration
  - setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source.
  - assumptions:
    - Use exactly the stated case givens: Observed y=7; error0.
  - inputs:
    - description: Observed y=7; error0.
  - steps:
    - Item:
      - index: 1
      - expression: a=2,b=1,x=3 gives7
      - reason: One parameter combination fits.
    - Item:
      - index: 2
      - expression: a=1,b=0,x=7 also gives7
      - reason: A different calibration fits the same reading.
  - result:
    - conclusion: The source is not identified.
  - interpretation: One number cannot determine several unknowns without more information.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The source is not identified.
  - limits: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The linear observation law is a declared illustration.
    - An inverse requires known nonzero gain and a known offset.
    - Averaging error is justified only under additional stated error assumptions.
- Item:
  - id: math:example:neurobiological-measurement:case-3
  - title: Two opposite errors
  - role: original_guided_example
  - question: Two opposite errors
  - setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source.
  - assumptions:
    - Use exactly the stated case givens: True noiseless readout7; errors−1 and+1.
  - inputs:
    - description: True noiseless readout7; errors−1 and+1.
  - steps:
    - Item:
      - index: 1
      - expression: Readings are6 and8
      - reason: Apply each declared error.
    - Item:
      - index: 2
      - expression: (6+8)/2=7
      - reason: This particular pair cancels exactly.
  - result:
    - conclusion: Average7 for this pair.
  - interpretation: Cancellation in one constructed pair does not guarantee all repeated measurements cancel.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Average7 for this pair.
  - limits: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The linear observation law is a declared illustration.
    - An inverse requires known nonzero gain and a known offset.
    - Averaging error is justified only under additional stated error assumptions.
- Item:
  - id: math:example:neurobiological-measurement:case-4
  - title: An uninformative sensor
  - role: original_guided_example
  - question: An uninformative sensor
  - setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source.
  - assumptions:
    - Use exactly the stated case givens: Gain a=0,offset1,error0.
  - inputs:
    - description: Gain a=0,offset1,error0.
  - steps:
    - Item:
      - index: 1
      - expression: y=0×x+1=1
      - reason: Every source produces the same readout.
    - Item:
      - index: 2
      - expression: (y−b)/a would divide by zero
      - reason: There is no inverse under this model.
  - result:
    - conclusion: Source cannot be recovered.
  - interpretation: A display can be precise yet contain no information about the desired quantity.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Source cannot be recovered.
  - limits: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The linear observation law is a declared illustration.
    - An inverse requires known nonzero gain and a known offset.
    - Averaging error is justified only under additional stated error assumptions.
- Item:
  - id: math:example:neurobiological-measurement:case-5
  - title: Sampling can miss change
  - role: original_guided_example
  - question: Sampling can miss change
  - setting: An ideal sensor converts a source level into a displayed value. Trace a known calibration through the display, then remove the calibration to see why the same reading no longer identifies one source.
  - assumptions:
    - Use exactly the stated case givens: Signal cos(2πt); sample only at integer times.
  - inputs:
    - description: Signal cos(2πt); sample only at integer times.
  - steps:
    - Item:
      - index: 1
      - expression: At t=0,1,2, the readings are1,1,1
      - reason: Every sample falls at the same phase.
    - Item:
      - index: 2
      - expression: A constant signal1 has the same sampled values
      - reason: The observed sequence fits more than one continuous signal.
  - result:
    - conclusion: These samples do not distinguish oscillation from a constant.
  - interpretation: Sampling design constrains the processes a recording can resolve.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: These samples do not distinguish oscillation from a constant.
  - limits: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The linear observation law is a declared illustration.
    - An inverse requires known nonzero gain and a known offset.
    - Averaging error is justified only under additional stated error assumptions.

## Glossary

- Item:
  - id: local-neurobiological-measurement-calibration
  - title: Calibration
  - definition: Establishing how instrument output relates to a reference quantity under specified conditions.
  - example: Known gain2 and offset1 map source3 to reading7.
  - symbols:
    []
- Item:
  - id: local-neurobiological-measurement-observation-model
  - title: Observation model
  - definition: A relation describing how hidden or target quantities generate measurements.
  - example: The readout includes gain, offset, and error.
  - symbols:
    []
- Item:
  - id: local-neurobiological-measurement-identifiability
  - title: Identifiability
  - definition: Whether distinct permitted model explanations can be distinguished by the observations.
  - example: Unknown gain and source can produce the same reading.
  - symbols:
    []
- Item:
  - id: local-neurobiological-measurement-aliasing
  - title: Aliasing
  - definition: Different varying signals producing indistinguishable samples under a sampling scheme.
  - example: Integer samples cannot separate cos(2πt) from constant1.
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
  - target: math:concept:linear-model
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:population-sample
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:neurobiological-measurement
- renderer id: neurobiological-measurement-visual-model
- renderer version: 1
- model id: neurobiological-measurement-visual-model
- model revision: 1
- expression id: ast:neurobiological-measurement:expression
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
      - case-1: Known calibration
      - case-2: Unknown calibration
      - case-3: Two opposite errors
      - case-4: An uninformative sensor
      - case-5: Sampling can miss change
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
  - No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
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
  - prompt: What can a recorded signal tell us about its hidden source?
  - answer: A measurement is produced by both a biological source and an instrument or observation process. A simple calibration model separates gain, offset, and noise. Recovering a source from a reading requires assumptions about that process; identical readings can have different explanations.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Known calibration
  - mapping: A reading has meaning through calibration.
  - limitations: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
  - evidence kind: constructed_example
  - example ref: math:example:neurobiological-measurement:case-1
- Item:
  - context: Unknown calibration
  - mapping: One number cannot determine several unknowns without more information.
  - limitations: No real instrument accuracy, signal modality, biological parameter, or experimental result is specified. Association between a recording and behavior alone does not establish a causal mechanism.
  - evidence kind: constructed_example
  - example ref: math:example:neurobiological-measurement:case-2

## Source Refs

- source:local-completion:neurobiological-measurement

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:neurobiological-measurement. [Original offline authoring: Neurobiological measurement](). Locator: content/planning/local-systems-completion.json · neurobiological-measurement. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
