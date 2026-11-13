---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:electromagnetism", "id": "math:concept:electromagnetism", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electromagnetism", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ac1787e162829a058ecd6f4bd42e2a820f2142d01a742564e03046840c3ad4f5"}, "purpose": "How does changing magnetic flux connect to an electric circulation?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ac1787e162829a058ecd6f4bd42e2a820f2142d01a742564e03046840c3ad4f5", "status": "draft", "title": "Electromagnetism", "topics": ["mathematics", "physics", "electromagnetism"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Electromagnetism

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:electromagnetism; revision 0.1.0-draft. Setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf. Expression: $\overline{\mathcal E}=-\frac{\Delta\Phi_B}{\Delta t}$. Conditions required for a defined value (a case may test their violation): One stationary loop and a consistent loop-surface orientation. The example calculates an interval average, not a complete time-dependent field. Flux is supplied independently; no current or circuit-resistance prediction is made. Scope: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.

## Schema Version

0.1.0

## Id

math:concept:electromagnetism

## Slug

electromagnetism

## Type

concept

## Title

Electromagnetism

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

- electromagnetism

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does changing magnetic flux connect to an electric circulation?

## Meaning

Electromagnetism links electric and magnetic fields. Faraday induction gives one focused example: changing magnetic flux through an oriented stationary loop produces an electric-field circulation, with sign fixed by the loop and surface orientation.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf.
- formal latex: \overline{\mathcal E}=-\frac{\Delta\Phi_B}{\Delta t}
- signature:
  - \overline{\mathcal E}: time-averaged induced electromotive force
  - \Delta\Phi B: signed magnetic flux change through the oriented loop
  - \Delta t: positive elapsed time
  - \Phi B: magnetic flux through the chosen oriented surface
  - \mathbf B: magnetic field vector in the flux integral
  - d\mathbf A: oriented infinitesimal surface-area vector in the flux integral
- conditions:
  - One stationary loop and a consistent loop-surface orientation.
  - The example calculates an interval average, not a complete time-dependent field.
  - Flux is supplied independently; no current or circuit-resistance prediction is made.
- domain notes: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:electromagnetism

## Grammar

- pronunciation: Electromagnetism
- expression latex: \overline{\mathcal E}=-\frac{\Delta\Phi_B}{\Delta t}
- formation rule: Electromagnetism links electric and magnetic fields. Faraday induction gives one focused example: changing magnetic flux through an oriented stationary loop produces an electric-field circulation, with sign fixed by the loop and surface orientation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \overline{\mathcal E}
    - role: time-averaged induced electromotive force
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta\Phi_B
    - role: signed magnetic flux change through the oriented loop
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta t
    - role: positive elapsed time
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Phi_B
    - role: magnetic flux through the chosen oriented surface
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbf B
    - role: magnetic field vector in the flux integral
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: d\mathbf A
    - role: oriented infinitesimal surface-area vector in the flux integral
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:electromagnetism:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \overline{\mathcal E}=-\frac{\Delta\Phi_B}{\Delta t}
      - scope ref: scope:electromagnetism
  - scopes:
    - Item:
      - id: scope:electromagnetism
      - kind: guidedConcept
      - domain condition: One stationary loop and a consistent loop-surface orientation. The example calculates an interval average, not a complete time-dependent field. Flux is supplied independently; no current or circuit-resistance prediction is made.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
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
  - claim: Fix the surface normal and matching positive loop direction.
  - status: author-derived guided explanation; review pending
  - conditions: One stationary loop and a consistent loop-surface orientation. The example calculates an interval average, not a complete time-dependent field. Flux is supplied independently; no current or circuit-resistance prediction is made.
  - derivation: \Phi_B=\int\mathbf B\cdot d\mathbf A
- Item:
  - claim: Use endpoint flux difference over a positive time interval.
  - status: author-derived guided explanation; review pending
  - conditions: One stationary loop and a consistent loop-surface orientation. The example calculates an interval average, not a complete time-dependent field. Flux is supplied independently; no current or circuit-resistance prediction is made.
  - derivation: \Delta\Phi_B=\Phi_{B,2}-\Phi_{B,1}
- Item:
  - claim: The average emf has the opposite oriented flux-change sign.
  - status: author-derived guided explanation; review pending
  - conditions: One stationary loop and a consistent loop-surface orientation. The example calculates an interval average, not a complete time-dependent field. Flux is supplied independently; no current or circuit-resistance prediction is made.
  - derivation: \overline{\mathcal E}=-\Delta\Phi_B/\Delta t

## Examples

- Item:
  - id: math:example:electromagnetism:case-1
  - title: Flux change 1 mWb
  - role: original_guided_example
  - question: Flux change 1 mWb
  - setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf.
  - assumptions:
    - Use exactly the stated case givens: One stationary oriented loop; signed magnetic flux change ΔΦB=1 mWb=0.001 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation.
  - inputs:
    - description: One stationary oriented loop; signed magnetic flux change ΔΦB=1 mWb=0.001 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta\Phi_B=1\times10^{-3}=0.001
      - reason: Convert milliwebers to webers before dividing by seconds.
    - Item:
      - index: 2
      - expression: \overline{\mathcal E}=-(0.001)/0.1=-0.01
      - reason: Apply the averaged induction relation and the selected orientation sign.
  - result:
    - conclusion: Average induced emf -0.01 V.
  - interpretation: The minus sign expresses the orientation relation between induction and flux change. A zero net flux change gives zero average emf over the interval, not necessarily zero instantaneous emf throughout it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Average induced emf -0.01 V.
  - limits: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One stationary loop and a consistent loop-surface orientation.
    - The example calculates an interval average, not a complete time-dependent field.
    - Flux is supplied independently; no current or circuit-resistance prediction is made.
- Item:
  - id: math:example:electromagnetism:case-2
  - title: Flux change 2 mWb
  - role: original_guided_example
  - question: Flux change 2 mWb
  - setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf.
  - assumptions:
    - Use exactly the stated case givens: One stationary oriented loop; signed magnetic flux change ΔΦB=2 mWb=0.002 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation.
  - inputs:
    - description: One stationary oriented loop; signed magnetic flux change ΔΦB=2 mWb=0.002 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta\Phi_B=2\times10^{-3}=0.002
      - reason: Convert milliwebers to webers before dividing by seconds.
    - Item:
      - index: 2
      - expression: \overline{\mathcal E}=-(0.002)/0.1=-0.02
      - reason: Apply the averaged induction relation and the selected orientation sign.
  - result:
    - conclusion: Average induced emf -0.02 V.
  - interpretation: The minus sign expresses the orientation relation between induction and flux change. A zero net flux change gives zero average emf over the interval, not necessarily zero instantaneous emf throughout it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Average induced emf -0.02 V.
  - limits: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One stationary loop and a consistent loop-surface orientation.
    - The example calculates an interval average, not a complete time-dependent field.
    - Flux is supplied independently; no current or circuit-resistance prediction is made.
- Item:
  - id: math:example:electromagnetism:case-3
  - title: Flux change -1 mWb
  - role: original_guided_example
  - question: Flux change -1 mWb
  - setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf.
  - assumptions:
    - Use exactly the stated case givens: One stationary oriented loop; signed magnetic flux change ΔΦB=-1 mWb=-0.001 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation.
  - inputs:
    - description: One stationary oriented loop; signed magnetic flux change ΔΦB=-1 mWb=-0.001 Wb over Δt=0.1 s; positive loop direction fixed by the chosen orientation.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta\Phi_B=-1\times10^{-3}=-0.001
      - reason: Convert milliwebers to webers before dividing by seconds.
    - Item:
      - index: 2
      - expression: \overline{\mathcal E}=-(-0.001)/0.1=0.01
      - reason: Apply the averaged induction relation and the selected orientation sign.
  - result:
    - conclusion: Average induced emf 0.01 V.
  - interpretation: The minus sign expresses the orientation relation between induction and flux change. A zero net flux change gives zero average emf over the interval, not necessarily zero instantaneous emf throughout it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Average induced emf 0.01 V.
  - limits: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One stationary loop and a consistent loop-surface orientation.
    - The example calculates an interval average, not a complete time-dependent field.
    - Flux is supplied independently; no current or circuit-resistance prediction is made.
- Item:
  - id: math:example:electromagnetism:case-4
  - title: Recover the net flux change
  - role: original_guided_example
  - question: Recover the net flux change
  - setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf.
  - assumptions:
    - Use exactly the stated case givens: One stationary oriented loop has supplied average emf −0.02 V over a positive interval 0.15 s.
  - inputs:
    - description: One stationary oriented loop has supplied average emf −0.02 V over a positive interval 0.15 s.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta\Phi_B=-\overline{\mathcal E}\Delta t
      - reason: Invert the averaged Faraday relation.
    - Item:
      - index: 2
      - expression: \Delta\Phi_B=-(-0.02)(0.15)=0.003\ \mathrm{Wb}
      - reason: Apply the orientation sign and volt-second units.
  - result:
    - conclusion: Net magnetic-flux increase +3 mWb.
  - interpretation: An average emf determines the net change over the interval, not the detailed waveform within it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Net magnetic-flux increase +3 mWb.
  - limits: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One stationary loop and a consistent loop-surface orientation.
    - The example calculates an interval average, not a complete time-dependent field.
    - Flux is supplied independently; no current or circuit-resistance prediction is made.
- Item:
  - id: math:example:electromagnetism:case-5
  - title: Zero net change can hide variation
  - role: original_guided_example
  - question: Zero net change can hide variation
  - setting: A hypothetical one-loop field ledger supplies the net signed flux change during a tenth of a second. The reader converts units and follows the change into average emf.
  - assumptions:
    - Use exactly the stated case givens: In a stationary oriented loop, flux rises by 1 mWb in the first 0.1 s and falls by 1 mWb in the next 0.1 s.
  - inputs:
    - description: In a stationary oriented loop, flux rises by 1 mWb in the first 0.1 s and falls by 1 mWb in the next 0.1 s.
  - steps:
    - Item:
      - index: 1
      - expression: \overline{\mathcal E}_1=-0.001/0.1=-0.01,\quad\overline{\mathcal E}_2=+0.01
      - reason: Calculate the two opposite interval-average emfs in volts.
    - Item:
      - index: 2
      - expression: \overline{\mathcal E}_{\mathrm{total}}=-0/0.2=0
      - reason: The total endpoint flux change is zero.
  - result:
    - conclusion: Nonzero opposite subinterval emfs, but zero average over the full interval.
  - interpretation: An endpoint average does not imply the instantaneous induced field vanished throughout the interval.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Nonzero opposite subinterval emfs, but zero average over the full interval.
  - limits: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One stationary loop and a consistent loop-surface orientation.
    - The example calculates an interval average, not a complete time-dependent field.
    - Flux is supplied independently; no current or circuit-resistance prediction is made.

## Glossary

- Item:
  - id: local-electromagnetism-magnetic-flux
  - title: Magnetic flux
  - definition: The surface integral of magnetic field projected onto an oriented surface normal.
  - example: A net 1 mWb change is 0.001 Wb in the supplied ledger.
  - symbols:
    []
- Item:
  - id: local-electromagnetism-emf
  - title: Electromotive force
  - definition: Energy per unit charge associated here with electric-field circulation around the loop.
  - example: One weber per second corresponds to one volt of induced emf.
  - symbols:
    []
- Item:
  - id: local-electromagnetism-loop-orientation
  - title: Loop orientation
  - definition: A consistent choice relating traversal direction around a loop to its surface normal.
  - example: Reversing the chosen orientation reverses both flux and emf signs.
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

[]

## Interactive

- component id: component:electromagnetism
- renderer id: electromagnetism-visual-model
- renderer version: 1
- model id: electromagnetism-visual-model
- model revision: 1
- expression id: ast:electromagnetism:expression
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
      - case-1: Flux change 1 mWb
      - case-2: Flux change 2 mWb
      - case-3: Flux change -1 mWb
      - case-4: Recover the net flux change
      - case-5: Zero net change can hide variation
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
  - This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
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
  - prompt: How does changing magnetic flux connect to an electric circulation?
  - answer: Electromagnetism links electric and magnetic fields. Faraday induction gives one focused example: changing magnetic flux through an oriented stationary loop produces an electric-field circulation, with sign fixed by the loop and surface orientation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Flux change 1 mWb
  - mapping: The minus sign expresses the orientation relation between induction and flux change. A zero net flux change gives zero average emf over the interval, not necessarily zero instantaneous emf throughout it.
  - limitations: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
  - evidence kind: constructed_example
  - example ref: math:example:electromagnetism:case-1
- Item:
  - context: Flux change 2 mWb
  - mapping: The minus sign expresses the orientation relation between induction and flux change. A zero net flux change gives zero average emf over the interval, not necessarily zero instantaneous emf throughout it.
  - limitations: This induction introduction is not the full Maxwell system, a circuit simulation or an instruction to build an electrical apparatus.
  - evidence kind: constructed_example
  - example ref: math:example:electromagnetism:case-2

## Source Refs

- source:local-completion:electromagnetism

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:electromagnetism. [Original offline authoring: Electromagnetism](). Locator: content/planning/local-physical-completion.json · electromagnetism. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
