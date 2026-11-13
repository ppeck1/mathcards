---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:neural-oscillators", "id": "math:concept:neural-oscillators", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:neural-oscillators", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "231aefeda9e86f1528d9e61768c13b238c784b71661d83b221b82bba516c3172"}, "purpose": "Which changes alter an oscillation’s height, timing, or repetition rate?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "231aefeda9e86f1528d9e61768c13b238c784b71661d83b221b82bba516c3172", "status": "draft", "title": "Neural oscillators", "topics": ["mathematics", "computational-neuroscience", "neural oscillators"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Neural oscillators

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:neural-oscillators; revision 0.1.0-draft. Setting: Two ideal traces run beside one another. Adjust their phase offset while keeping amplitude and frequency fixed, then compare aligned peaks with opposite peaks. Expression: $x(t)=A\cos(\omega t+\phi),\qquad P=2\pi/\omega$. Conditions required for a defined value (a case may test their violation): The traces are ideal stationary sinusoids. Angular phase is in radians and time units are consistent. A zero-amplitude trace has no observable phase in this model. Scope: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.

## Schema Version

0.1.0

## Id

math:concept:neural-oscillators

## Slug

neural-oscillators

## Type

concept

## Title

Neural oscillators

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

- neural oscillators

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

Which changes alter an oscillation’s height, timing, or repetition rate?

## Meaning

Oscillatory neural signals are studied at several scales. A sinusoid separates three mathematical properties that can otherwise be confused: amplitude, frequency, and phase. This model describes a waveform, not a claim that a frequency band determines a mental state.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:wave-interference
- depth:
  []

## Definition

- setting: Two ideal traces run beside one another. Adjust their phase offset while keeping amplitude and frequency fixed, then compare aligned peaks with opposite peaks.
- formal latex: x(t)=A\cos(\omega t+\phi),\qquad P=2\pi/\omega
- signature:
  - A: nonnegative amplitude
  - \omega: positive angular frequency
  - \phi: phase offset
  - P: period
  - x: the model waveform assigning a signal value to time t
  - x 1: the first ideal cosine waveform with its explicitly declared phase offset
  - x 2: the second ideal cosine waveform with its explicitly declared phase offset
- conditions:
  - The traces are ideal stationary sinusoids.
  - Angular phase is in radians and time units are consistent.
  - A zero-amplitude trace has no observable phase in this model.
- domain notes: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:neural-oscillators

## Grammar

- pronunciation: Neural oscillators
- expression latex: x(t)=A\cos(\omega t+\phi),\qquad P=2\pi/\omega
- formation rule: Oscillatory neural signals are studied at several scales. A sinusoid separates three mathematical properties that can otherwise be confused: amplitude, frequency, and phase. This model describes a waveform, not a claim that a frequency band determines a mental state.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: A
    - role: nonnegative amplitude
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \omega
    - role: positive angular frequency
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \phi
    - role: phase offset
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: period
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: the model waveform assigning a signal value to time t
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_1
    - role: the first ideal cosine waveform with its explicitly declared phase offset
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_2
    - role: the second ideal cosine waveform with its explicitly declared phase offset
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:neural-oscillators:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x(t)=A\cos(\omega t+\phi),\qquad P=2\pi/\omega
      - scope ref: scope:neural-oscillators
  - scopes:
    - Item:
      - id: scope:neural-oscillators
      - kind: guidedConcept
      - domain condition: The traces are ideal stationary sinusoids. Angular phase is in radians and time units are consistent. A zero-amplitude trace has no observable phase in this model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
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
  - claim: Amplitude scales values around the zero baseline.
  - status: author-derived guided explanation; review pending
  - conditions: The traces are ideal stationary sinusoids. Angular phase is in radians and time units are consistent. A zero-amplitude trace has no observable phase in this model.
  - derivation: |x(t)|\le A
- Item:
  - claim: Angular frequency sets a full-cycle duration.
  - status: author-derived guided explanation; review pending
  - conditions: The traces are ideal stationary sinusoids. Angular phase is in radians and time units are consistent. A zero-amplitude trace has no observable phase in this model.
  - derivation: P=2\pi/\omega
- Item:
  - claim: A phase difference changes relative peak positions.
  - status: author-derived guided explanation; review pending
  - conditions: The traces are ideal stationary sinusoids. Angular phase is in radians and time units are consistent. A zero-amplitude trace has no observable phase in this model.
  - derivation: \Delta\phi=\phi_2-\phi_1

## Examples

- Item:
  - id: math:example:neural-oscillators:case-1
  - title: An aligned pair
  - role: original_guided_example
  - question: An aligned pair
  - setting: Two ideal traces run beside one another. Adjust their phase offset while keeping amplitude and frequency fixed, then compare aligned peaks with opposite peaks.
  - assumptions:
    - Use exactly the stated case givens: A=1,ω=1,φ1=φ2=0.
  - inputs:
    - description: A=1,ω=1,φ1=φ2=0.
  - steps:
    - Item:
      - index: 1
      - expression: x_1(0)=cos0=1; x_2(0)=1
      - reason: Both start at the same peak.
    - Item:
      - index: 2
      - expression: Δφ=0
      - reason: Their offsets coincide throughout this ideal model.
  - result:
    - conclusion: The two traces align.
  - interpretation: Equal phase does not require a causal connection between traces.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The two traces align.
  - limits: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The traces are ideal stationary sinusoids.
    - Angular phase is in radians and time units are consistent.
    - A zero-amplitude trace has no observable phase in this model.
- Item:
  - id: math:example:neural-oscillators:case-2
  - title: Opposite phase
  - role: original_guided_example
  - question: Opposite phase
  - setting: Two ideal traces run beside one another. Adjust their phase offset while keeping amplitude and frequency fixed, then compare aligned peaks with opposite peaks.
  - assumptions:
    - Use exactly the stated case givens: A=1,ω=1,φ1=0,φ2=π.
  - inputs:
    - description: A=1,ω=1,φ1=0,φ2=π.
  - steps:
    - Item:
      - index: 1
      - expression: x_1(0)=1; x_2(0)=−1
      - reason: One begins at a peak and the other at a trough.
    - Item:
      - index: 2
      - expression: cos(t+π)=−cos(t)
      - reason: Their values oppose at every time.
  - result:
    - conclusion: Phase differenceπ.
  - interpretation: Relative phase can change while frequency remains the same.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Phase differenceπ.
  - limits: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The traces are ideal stationary sinusoids.
    - Angular phase is in radians and time units are consistent.
    - A zero-amplitude trace has no observable phase in this model.
- Item:
  - id: math:example:neural-oscillators:case-3
  - title: Double frequency
  - role: original_guided_example
  - question: Double frequency
  - setting: Two ideal traces run beside one another. Adjust their phase offset while keeping amplitude and frequency fixed, then compare aligned peaks with opposite peaks.
  - assumptions:
    - Use exactly the stated case givens: A=1,φ=0; increaseω from1 to2.
  - inputs:
    - description: A=1,φ=0; increaseω from1 to2.
  - steps:
    - Item:
      - index: 1
      - expression: Old period=2π
      - reason: One phase cycle takes2π time units.
    - Item:
      - index: 2
      - expression: New period=2π/2=π
      - reason: Twice the angular frequency halves the period.
  - result:
    - conclusion: Cycles repeat twice as quickly.
  - interpretation: Frequency and amplitude control different waveform properties.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Cycles repeat twice as quickly.
  - limits: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The traces are ideal stationary sinusoids.
    - Angular phase is in radians and time units are consistent.
    - A zero-amplitude trace has no observable phase in this model.
- Item:
  - id: math:example:neural-oscillators:case-4
  - title: Zero amplitude
  - role: original_guided_example
  - question: Zero amplitude
  - setting: Two ideal traces run beside one another. Adjust their phase offset while keeping amplitude and frequency fixed, then compare aligned peaks with opposite peaks.
  - assumptions:
    - Use exactly the stated case givens: A=0,ω=1; compare phases0 andπ/2.
  - inputs:
    - description: A=0,ω=1; compare phases0 andπ/2.
  - steps:
    - Item:
      - index: 1
      - expression: 0×cos(t)=0
      - reason: The first trace vanishes.
    - Item:
      - index: 2
      - expression: 0×cos(t+π/2)=0
      - reason: The second trace also vanishes.
  - result:
    - conclusion: Both measured waveforms are zero.
  - interpretation: A phase parameter is not observable from a zero-amplitude trace.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Both measured waveforms are zero.
  - limits: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The traces are ideal stationary sinusoids.
    - Angular phase is in radians and time units are consistent.
    - A zero-amplitude trace has no observable phase in this model.
- Item:
  - id: math:example:neural-oscillators:case-5
  - title: Wrap phase
  - role: original_guided_example
  - question: Wrap phase
  - setting: Two ideal traces run beside one another. Adjust their phase offset while keeping amplitude and frequency fixed, then compare aligned peaks with opposite peaks.
  - assumptions:
    - Use exactly the stated case givens: A=1,ω=1; phases0 and2π.
  - inputs:
    - description: A=1,ω=1; phases0 and2π.
  - steps:
    - Item:
      - index: 1
      - expression: cos(t+2π)=cos(t)
      - reason: Cosine repeats after one full phase cycle.
    - Item:
      - index: 2
      - expression: Δφ=2π is equivalent to0 modulo2π
      - reason: Compare phase as a circular quantity.
  - result:
    - conclusion: The traces coincide.
  - interpretation: A numeric phase difference must account for periodicity.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The traces coincide.
  - limits: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The traces are ideal stationary sinusoids.
    - Angular phase is in radians and time units are consistent.
    - A zero-amplitude trace has no observable phase in this model.

## Glossary

- Item:
  - id: local-neural-oscillators-oscillatory-phase
  - title: Oscillatory phase
  - definition: A position within a repeating cycle, interpreted modulo a full turn.
  - example: Offsets0 and2π describe the same cosine timing.
  - symbols:
    []
- Item:
  - id: local-neural-oscillators-angular-frequency
  - title: Angular frequency
  - definition: The rate at which phase increases in radians per time unit.
  - example: Angular frequency2 gives periodπ.
  - symbols:
    []
- Item:
  - id: local-neural-oscillators-phase-difference
  - title: Phase difference
  - definition: The relative cycle offset between two oscillations.
  - example: A differenceπ puts ideal cosines in opposite phase.
  - symbols:
    []
- Item:
  - id: local-neural-oscillators-waveform
  - title: Waveform
  - definition: The shape of a signal’s value as a function of time.
  - example: A cosine is one ideal waveform.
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
  - target: math:concept:wave-interference
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:neural-oscillators
- renderer id: neural-oscillators-visual-model
- renderer version: 1
- model id: neural-oscillators-visual-model
- model revision: 1
- expression id: ast:neural-oscillators:expression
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
      - case-1: An aligned pair
      - case-2: Opposite phase
      - case-3: Double frequency
      - case-4: Zero amplitude
      - case-5: Wrap phase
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
  - Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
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
  - prompt: Which changes alter an oscillation’s height, timing, or repetition rate?
  - answer: Oscillatory neural signals are studied at several scales. A sinusoid separates three mathematical properties that can otherwise be confused: amplitude, frequency, and phase. This model describes a waveform, not a claim that a frequency band determines a mental state.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: An aligned pair
  - mapping: Equal phase does not require a causal connection between traces.
  - limitations: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
  - evidence kind: constructed_example
  - example ref: math:example:neural-oscillators:case-1
- Item:
  - context: Opposite phase
  - mapping: Relative phase can change while frequency remains the same.
  - limitations: Real neural oscillations can be noisy, transient, nonsinusoidal, and spatially mixed. Matching frequency or phase alone does not prove functional significance or causal coupling.
  - evidence kind: constructed_example
  - example ref: math:example:neural-oscillators:case-2

## Source Refs

- source:local-completion:neural-oscillators

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:neural-oscillators. [Original offline authoring: Neural oscillators](). Locator: content/planning/local-systems-completion.json · neural-oscillators. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
