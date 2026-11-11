---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:quantum-theory", "id": "math:concept:quantum-theory", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:quantum-theory", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b81b786ccdf94a342318ada93f9a6a2e3e007be2d165755ae609574f36252857"}, "purpose": "How do complex state amplitudes become probabilities in a specified measurement basis?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b81b786ccdf94a342318ada93f9a6a2e3e007be2d165755ae609574f36252857", "status": "draft", "title": "Quantum theory", "topics": ["mathematics", "physics", "quantum theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Quantum theory

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:quantum-theory; revision 0.1.0-draft. Setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect. Expression: $\psi=\begin{pmatrix}a\\b\end{pmatrix},\qquad |a|^2+|b|^2=1,\qquad P(0)=|a|^2,\ P(1)=|b|^2$. Conditions required for a defined value (a case may test their violation): An ideal pure two-state system and a declared orthonormal projective measurement basis. Amplitudes are normalized; their squared complex magnitudes determine probabilities. No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied. Scope: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.

## Schema Version

0.1.0

## Id

math:concept:quantum-theory

## Slug

quantum-theory

## Type

concept

## Title

Quantum theory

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

- quantum theory

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

How do complex state amplitudes become probabilities in a specified measurement basis?

## Meaning

A bounded two-state quantum model represents a pure state by a normalized pair of complex amplitudes in a declared orthonormal measurement basis. The Born rule assigns squared amplitude magnitudes as outcome probabilities; a relative phase can matter when the measurement basis changes.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:probability-distribution
  - math:concept:inner-product
- depth:
  []

## Definition

- setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect.
- formal latex: \psi=\begin{pmatrix}a\\b\end{pmatrix},\qquad |a|^2+|b|^2=1,\qquad P(0)=|a|^2,\ P(1)=|b|^2
- signature:
  - \psi: pure two-state amplitude vector in the declared orthonormal basis
  - P: Born probability for the specified measurement outcome
  - i: imaginary unit with i²=−1
  - p +: probability of the plus-basis outcome in the final example
  - a: complex amplitude for basis outcome zero
  - b: complex amplitude for basis outcome one
  - |a|: complex magnitude of amplitude a
  - |b|: complex magnitude of amplitude b
  - ^T: transpose mark turning the displayed row coordinates into a column state vector
- conditions:
  - An ideal pure two-state system and a declared orthonormal projective measurement basis.
  - Amplitudes are normalized; their squared complex magnitudes determine probabilities.
  - No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
- domain notes: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:quantum-theory

## Grammar

- pronunciation: Quantum theory
- expression latex: \psi=\begin{pmatrix}a\\b\end{pmatrix},\qquad |a|^2+|b|^2=1,\qquad P(0)=|a|^2,\ P(1)=|b|^2
- formation rule: A bounded two-state quantum model represents a pure state by a normalized pair of complex amplitudes in a declared orthonormal measurement basis. The Born rule assigns squared amplitude magnitudes as outcome probabilities; a relative phase can matter when the measurement basis changes.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \psi
    - role: pure two-state amplitude vector in the declared orthonormal basis
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: Born probability for the specified measurement outcome
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: i
    - role: imaginary unit with i²=−1
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_+
    - role: probability of the plus-basis outcome in the final example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: complex amplitude for basis outcome zero
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: complex amplitude for basis outcome one
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: |a|
    - role: complex magnitude of amplitude a
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: |b|
    - role: complex magnitude of amplitude b
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: ^T
    - role: transpose mark turning the displayed row coordinates into a column state vector
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:quantum-theory:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \psi=\begin{pmatrix}a\\b\end{pmatrix},\qquad |a|^2+|b|^2=1,\qquad P(0)=|a|^2,\ P(1)=|b|^2
      - scope ref: scope:quantum-theory
  - scopes:
    - Item:
      - id: scope:quantum-theory
      - kind: guidedConcept
      - domain condition: An ideal pure two-state system and a declared orthonormal projective measurement basis. Amplitudes are normalized; their squared complex magnitudes determine probabilities. No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: The two complex amplitudes are coordinates relative to the chosen orthonormal basis.
  - status: author-derived guided explanation; review pending
  - conditions: An ideal pure two-state system and a declared orthonormal projective measurement basis. Amplitudes are normalized; their squared complex magnitudes determine probabilities. No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
  - derivation: \psi=(a,b)^T
- Item:
  - claim: The squared magnitudes must add to one.
  - status: author-derived guided explanation; review pending
  - conditions: An ideal pure two-state system and a declared orthonormal projective measurement basis. Amplitudes are normalized; their squared complex magnitudes determine probabilities. No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
  - derivation: |a|^2+|b|^2=1
- Item:
  - claim: The measurement basis selects which amplitudes determine its outcome probabilities.
  - status: author-derived guided explanation; review pending
  - conditions: An ideal pure two-state system and a declared orthonormal projective measurement basis. Amplitudes are normalized; their squared complex magnitudes determine probabilities. No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
  - derivation: P(0)=|a|^2,\quad P(1)=|b|^2

## Examples

- Item:
  - id: math:example:quantum-theory:case-1
  - title: Real amplitudes with unequal probabilities
  - role: original_guided_example
  - question: Real amplitudes with unequal probabilities
  - setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect.
  - assumptions:
    - Use exactly the stated case givens: Assigned normalized amplitudes a=√3/2, b=1/2 in the zero/one orthonormal basis.
  - inputs:
    - description: Assigned normalized amplitudes a=√3/2, b=1/2 in the zero/one orthonormal basis.
  - steps:
    - Item:
      - index: 1
      - expression: |a|^2+|b|^2=3/4+1/4=1
      - reason: Check normalization before applying the probabilities.
    - Item:
      - index: 2
      - expression: P(0)=3/4,\quad P(1)=1/4
      - reason: Square the amplitude magnitudes in this basis.
  - result:
    - conclusion: Outcome probabilities 0.75 and 0.25.
  - interpretation: Amplitudes are not the same quantities as probabilities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Outcome probabilities 0.75 and 0.25.
  - limits: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An ideal pure two-state system and a declared orthonormal projective measurement basis.
    - Amplitudes are normalized; their squared complex magnitudes determine probabilities.
    - No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
- Item:
  - id: math:example:quantum-theory:case-2
  - title: A complex phase in one coefficient
  - role: original_guided_example
  - question: A complex phase in one coefficient
  - setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect.
  - assumptions:
    - Use exactly the stated case givens: Assigned amplitudes a=1/√2, b=i/√2.
  - inputs:
    - description: Assigned amplitudes a=1/√2, b=i/√2.
  - steps:
    - Item:
      - index: 1
      - expression: |b|^2=|i/\sqrt2|^2=1/2
      - reason: Complex magnitude squared is nonnegative; it is not the algebraic square b²=−1/2.
    - Item:
      - index: 2
      - expression: P(0)=1/2,\quad P(1)=1/2
      - reason: Apply the two Born weights.
  - result:
    - conclusion: Equal original-basis outcome probabilities.
  - interpretation: This original-basis measurement does not determine the relative phase by itself.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Equal original-basis outcome probabilities.
  - limits: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An ideal pure two-state system and a declared orthonormal projective measurement basis.
    - Amplitudes are normalized; their squared complex magnitudes determine probabilities.
    - No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
- Item:
  - id: math:example:quantum-theory:case-3
  - title: A basis state boundary
  - role: original_guided_example
  - question: A basis state boundary
  - setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect.
  - assumptions:
    - Use exactly the stated case givens: Assigned a=0, b=1.
  - inputs:
    - description: Assigned a=0, b=1.
  - steps:
    - Item:
      - index: 1
      - expression: |a|^2+|b|^2=0+1=1
      - reason: A zero amplitude is compatible with a normalized state.
    - Item:
      - index: 2
      - expression: P(0)=0,\quad P(1)=1
      - reason: The specified basis measurement has a definite outcome.
  - result:
    - conclusion: Outcome one is certain in this measurement basis.
  - interpretation: A different basis measurement can have different probabilities even for this same state.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Outcome one is certain in this measurement basis.
  - limits: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An ideal pure two-state system and a declared orthonormal projective measurement basis.
    - Amplitudes are normalized; their squared complex magnitudes determine probabilities.
    - No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
- Item:
  - id: math:example:quantum-theory:case-4
  - title: Recover one possible amplitude pair
  - role: original_guided_example
  - question: Recover one possible amplitude pair
  - setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect.
  - assumptions:
    - Use exactly the stated case givens: Desired original-basis probabilities are P(0)=0.36 and P(1)=0.64; choose nonnegative real amplitudes as one convention.
  - inputs:
    - description: Desired original-basis probabilities are P(0)=0.36 and P(1)=0.64; choose nonnegative real amplitudes as one convention.
  - steps:
    - Item:
      - index: 1
      - expression: a=\sqrt{0.36}=0.6,\quad b=\sqrt{0.64}=0.8
      - reason: Take nonnegative roots only because that additional phase convention was chosen.
    - Item:
      - index: 2
      - expression: 0.6^2+0.8^2=0.36+0.64=1
      - reason: Verify normalization.
  - result:
    - conclusion: One compatible pair is (0.6,0.8).
  - interpretation: Probabilities alone do not fix phases, so many complex amplitude pairs yield the same two probabilities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One compatible pair is (0.6,0.8).
  - limits: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An ideal pure two-state system and a declared orthonormal projective measurement basis.
    - Amplitudes are normalized; their squared complex magnitudes determine probabilities.
    - No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.
- Item:
  - id: math:example:quantum-theory:case-5
  - title: Change the measurement basis
  - role: original_guided_example
  - question: Change the measurement basis
  - setting: A hypothetical two-state unit has outcome labels zero and one. Its amplitude pair feeds a normalization check and two Born probabilities, then a different-basis measurement reveals a phase difference that the original counts cannot detect.
  - assumptions:
    - Use exactly the stated case givens: Compare ψ+=(1,1)/√2 and ψ−=(1,−1)/√2; plus-basis amplitude is (a+b)/√2.
  - inputs:
    - description: Compare ψ+=(1,1)/√2 and ψ−=(1,−1)/√2; plus-basis amplitude is (a+b)/√2.
  - steps:
    - Item:
      - index: 1
      - expression: p_+(\psi_+)=|(1/\sqrt2+1/\sqrt2)/\sqrt2|^2=1
      - reason: The two equal-sign contributions reinforce in the plus-basis projection.
    - Item:
      - index: 2
      - expression: p_+(\psi_-)=|(1/\sqrt2-1/\sqrt2)/\sqrt2|^2=0
      - reason: The opposite signs cancel in that different basis.
  - result:
    - conclusion: The same original-basis probabilities 1/2,1/2 coexist with plus-basis probabilities 1 and 0.
  - interpretation: A relative phase changes predictions when the basis changes; the amplitude model contains more information than one basis’s probability list.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The same original-basis probabilities 1/2,1/2 coexist with plus-basis probabilities 1 and 0.
  - limits: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An ideal pure two-state system and a declared orthonormal projective measurement basis.
    - Amplitudes are normalized; their squared complex magnitudes determine probabilities.
    - No dynamics, entanglement, mixed-state model or experimental preparation procedure is supplied.

## Glossary

- Item:
  - id: local-prep-quantum-theory-quantum-amplitude
  - title: Quantum probability amplitude
  - definition: A complex state coefficient whose squared magnitude gives a basis-outcome probability under the Born rule.
  - example: Amplitude a=√3/2 gives outcome-zero probability 3/4.
  - symbols:
    []
- Item:
  - id: local-prep-quantum-theory-complex-magnitude
  - title: Complex magnitude
  - definition: For z=u+iv, the nonnegative magnitude satisfies |z|²=u²+v².
  - example: The magnitude squared of i/√2 is 1/2.
  - symbols:
    - |a|
    - |b|
- Item:
  - id: local-prep-quantum-theory-measurement-basis
  - title: Measurement basis
  - definition: The specified orthonormal state directions defining the outcomes of the modeled projective measurement.
  - example: The original zero/one basis differs from the plus/minus basis.
  - symbols:
    []
- Item:
  - id: local-prep-quantum-theory-relative-phase
  - title: Relative phase
  - definition: The phase difference between state coefficients, which can affect probabilities in another measurement basis.
  - example: The pairs (1,1)/√2 and (1,−1)/√2 have equal original-basis probabilities but different plus-basis probabilities.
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
  - target: math:concept:probability-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:inner-product
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:quantum-theory
- renderer id: quantum-theory-visual-model
- renderer version: 1
- model id: quantum-theory-visual-model
- model revision: 1
- expression id: ast:quantum-theory:expression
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
      - case-1: Real amplitudes with unequal probabilities
      - case-2: A complex phase in one coefficient
      - case-3: A basis state boundary
      - case-4: Recover one possible amplitude pair
      - case-5: Change the measurement basis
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
  - This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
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
  - prompt: How do complex state amplitudes become probabilities in a specified measurement basis?
  - answer: A bounded two-state quantum model represents a pure state by a normalized pair of complex amplitudes in a declared orthonormal measurement basis. The Born rule assigns squared amplitude magnitudes as outcome probabilities; a relative phase can matter when the measurement basis changes.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Real amplitudes with unequal probabilities
  - mapping: Amplitudes are not the same quantities as probabilities.
  - limitations: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
  - evidence kind: constructed_example
  - example ref: math:example:quantum-theory:case-1
- Item:
  - context: A complex phase in one coefficient
  - mapping: This original-basis measurement does not determine the relative phase by itself.
  - limitations: This is a normalized pure two-state Born-rule introduction, not a full account of quantum theory, a quantum-computer simulation or an experimentally verified device model.
  - evidence kind: constructed_example
  - example ref: math:example:quantum-theory:case-2

## Source Refs

- source:local-completion:quantum-theory

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:quantum-theory. [Original offline authoring: Quantum theory](). Locator: content/planning/local-physical-preparation-completion.json · quantum-theory. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
