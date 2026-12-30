---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:maxwell-demon", "id": "math:concept:maxwell-demon", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:maxwell-demon", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "fd4574645a71cf3cf7d65d08bea3f7dcf73b9f677735f6d0fe51679938222a80"}, "purpose": "What happens when the controller’s memory is included in the cycle?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "fd4574645a71cf3cf7d65d08bea3f7dcf73b9f677735f6d0fe51679938222a80", "status": "draft", "title": "Maxwell’s demon", "topics": ["mathematics", "information", "maxwell demon"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Maxwell’s demon

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:maxwell-demon; revision 0.1.0-draft. Setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle. Expression: $u=k_{\mathrm B}T\ln2,\qquad W_{\mathrm{net}}\le u-u=0\ \text{in the stated ideal cycle}$. Conditions required for a defined value (a case may test their violation): The ideal engine starts with one unbiased binary position and a controller initially in a standard state. The reservoir is isothermal and the controller completes a cycle. The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply. Scope: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.

## Schema Version

0.1.0

## Id

math:concept:maxwell-demon

## Slug

maxwell-demon

## Type

concept

## Title

Maxwell’s demon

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

- maxwell demon

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

What happens when the controller’s memory is included in the cycle?

## Meaning

Maxwell’s demon is a thought-experiment family asking how information-guided control fits thermodynamics. A simplified one-particle engine can turn a known binary position into work, but a reusable controller must also account for its memory and environment. Measurement, feedback, and resetting are distinct processes.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:landauer-principle
  - math:concept:heat-balance
- depth:
  []

## Definition

- setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle.
- formal latex: u=k_{\mathrm B}T\ln2,\qquad W_{\mathrm{net}}\le u-u=0\ \text{in the stated ideal cycle}
- signature:
  - u: one-bit energy scale under the stated assumptions
  - k {\mathrm B}: Boltzmann constant
  - T: positive reservoir temperature
  - W {\mathrm{net}}: work extracted minus reset work supplied
- conditions:
  - The ideal engine starts with one unbiased binary position and a controller initially in a standard state.
  - The reservoir is isothermal and the controller completes a cycle.
  - The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
- domain notes: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:maxwell-demon

## Grammar

- pronunciation: Maxwell’s demon
- expression latex: u=k_{\mathrm B}T\ln2,\qquad W_{\mathrm{net}}\le u-u=0\ \text{in the stated ideal cycle}
- formation rule: Maxwell’s demon is a thought-experiment family asking how information-guided control fits thermodynamics. A simplified one-particle engine can turn a known binary position into work, but a reusable controller must also account for its memory and environment. Measurement, feedback, and resetting are distinct processes.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: u
    - role: one-bit energy scale under the stated assumptions
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k_{\mathrm B}
    - role: Boltzmann constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: positive reservoir temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: W_{\mathrm{net}}
    - role: work extracted minus reset work supplied
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:maxwell-demon:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: u=k_{\mathrm B}T\ln2,\qquad W_{\mathrm{net}}\le u-u=0\ \text{in the stated ideal cycle}
      - scope ref: scope:maxwell-demon
  - scopes:
    - Item:
      - id: scope:maxwell-demon
      - kind: guidedConcept
      - domain condition: The ideal engine starts with one unbiased binary position and a controller initially in a standard state. The reservoir is isothermal and the controller completes a cycle. The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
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
  - claim: The controller stores one binary position record.
  - status: author-derived guided explanation; review pending
  - conditions: The ideal engine starts with one unbiased binary position and a controller initially in a standard state. The reservoir is isothermal and the controller completes a cycle. The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
  - derivation: \mathrm{left}\ \text{or}\ \mathrm{right}
- Item:
  - claim: In the ideal one-particle model, available extracted work is bounded by u.
  - status: author-derived guided explanation; review pending
  - conditions: The ideal engine starts with one unbiased binary position and a controller initially in a standard state. The reservoir is isothermal and the controller completes a cycle. The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
  - derivation: W_{\mathrm{out}}\le u
- Item:
  - claim: Resetting the unbiased record requires at least u of work in the stated model.
  - status: author-derived guided explanation; review pending
  - conditions: The ideal engine starts with one unbiased binary position and a controller initially in a standard state. The reservoir is isothermal and the controller completes a cycle. The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
  - derivation: W_{\mathrm{reset}}\ge u

## Examples

- Item:
  - id: math:example:maxwell-demon:case-1
  - title: One ideal cycle
  - role: original_guided_example
  - question: One ideal cycle
  - setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle.
  - assumptions:
    - Use exactly the stated case givens: Let u = kBT ln 2. The engine delivers at most u of work. Resetting one unbiased bit requires at least u.
  - inputs:
    - description: Let u = kBT ln 2. The engine delivers at most u of work. Resetting one unbiased bit requires at least u.
  - steps:
    - Item:
      - index: 1
      - expression: Wout≤u
      - reason: Use the stated engine bound.
    - Item:
      - index: 2
      - expression: Wnet=Wout−Wreset≤u−u=0
      - reason: Include the controller restoration cost.
  - result:
    - conclusion: No positive net work from this ideal cycle alone.
  - interpretation: Counting only the extraction step omits part of the apparatus.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No positive net work from this ideal cycle alone.
  - limits: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ideal engine starts with one unbiased binary position and a controller initially in a standard state.
    - The reservoir is isothermal and the controller completes a cycle.
    - The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
- Item:
  - id: math:example:maxwell-demon:case-2
  - title: Two independent records
  - role: original_guided_example
  - question: Two independent records
  - setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle.
  - assumptions:
    - Use exactly the stated case givens: Let u = kBT ln 2. Reset two independent unbiased bits at temperature T, with minimum work u per bit.
  - inputs:
    - description: Let u = kBT ln 2. Reset two independent unbiased bits at temperature T, with minimum work u per bit.
  - steps:
    - Item:
      - index: 1
      - expression: Record entropy=2 bits
      - reason: Independence makes the uncertainties add.
    - Item:
      - index: 2
      - expression: Ideal reset work≥2u
      - reason: Apply the stated one-bit scale to both bits.
  - result:
    - conclusion: At least2u under these assumptions.
  - interpretation: Memory size and its actual uncertainty both matter.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: At least2u under these assumptions.
  - limits: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ideal engine starts with one unbiased binary position and a controller initially in a standard state.
    - The reservoir is isothermal and the controller completes a cycle.
    - The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
- Item:
  - id: math:example:maxwell-demon:case-3
  - title: Keep the record
  - role: original_guided_example
  - question: Keep the record
  - setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle.
  - assumptions:
    - Use exactly the stated case givens: A finite memory has room for4 binary records; no erasure is performed.
  - inputs:
    - description: A finite memory has room for4 binary records; no erasure is performed.
  - steps:
    - Item:
      - index: 1
      - expression: After4 recorded decisions all four slots are occupied
      - reason: The records have not disappeared.
    - Item:
      - index: 2
      - expression: A fifth fresh record needs more storage or reuse
      - reason: The apparatus has not returned to its original state.
  - result:
    - conclusion: This is not a repeatable closed controller cycle.
  - interpretation: Delaying reset changes the bookkeeping rather than proving a perpetual engine.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: This is not a repeatable closed controller cycle.
  - limits: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ideal engine starts with one unbiased binary position and a controller initially in a standard state.
    - The reservoir is isothermal and the controller completes a cycle.
    - The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
- Item:
  - id: math:example:maxwell-demon:case-4
  - title: Copy is not reset
  - role: original_guided_example
  - question: Copy is not reset
  - setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle.
  - assumptions:
    - Use exactly the stated case givens: A standard blank record copies a particle-side bit reversibly.
  - inputs:
    - description: A standard blank record copies a particle-side bit reversibly.
  - steps:
    - Item:
      - index: 1
      - expression: The joint states (0,0) and (1,0) become (0,0) and (1,1)
      - reason: The combined map preserves the two input distinctions.
    - Item:
      - index: 2
      - expression: No many-to-one reset has occurred in this copying step
      - reason: A universal fixed erasure cost cannot be assigned merely because a measurement happened.
  - result:
    - conclusion: Measurement and erasure are distinct operations.
  - interpretation: Actual measurement costs depend on the complete physical implementation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Measurement and erasure are distinct operations.
  - limits: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ideal engine starts with one unbiased binary position and a controller initially in a standard state.
    - The reservoir is isothermal and the controller completes a cycle.
    - The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.
- Item:
  - id: math:example:maxwell-demon:case-5
  - title: An inefficient controller
  - role: original_guided_example
  - question: An inefficient controller
  - setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle.
  - assumptions:
    - Use exactly the stated case givens: In units of u = kBT ln 2, the engine delivers 0.8u of work and resetting costs 1.2u.
  - inputs:
    - description: In units of u = kBT ln 2, the engine delivers 0.8u of work and resetting costs 1.2u.
  - steps:
    - Item:
      - index: 1
      - expression: Wnet=0.8u−1.2u
      - reason: Subtract supplied work from extracted work.
    - Item:
      - index: 2
      - expression: Wnet=−0.4u
      - reason: Losses make this cycle consume net work.
  - result:
    - conclusion: Net work−0.4u.
  - interpretation: The ideal bound is not a promise of equality in a real apparatus.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Net work−0.4u.
  - limits: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The ideal engine starts with one unbiased binary position and a controller initially in a standard state.
    - The reservoir is isothermal and the controller completes a cycle.
    - The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply.

## Glossary

- Item:
  - id: local-maxwell-demon-feedback-engine
  - title: Feedback engine
  - definition: An engine whose control depends on a recorded observation.
  - example: A side record determines an ideal partition motion.
  - symbols:
    []
- Item:
  - id: local-maxwell-demon-controller-cycle
  - title: Controller cycle
  - definition: A sequence returning the controller to its initial physical and logical conditions.
  - example: Stored records must be accounted for before reusing memory.
  - symbols:
    []
- Item:
  - id: local-maxwell-demon-information-record
  - title: Information record
  - definition: A physical state correlated with a distinction about another system.
  - example: One memory bit tracks particle side.
  - symbols:
    []
- Item:
  - id: local-maxwell-demon-work-accounting
  - title: Work accounting
  - definition: Including all specified work transfers under one sign convention.
  - example: Subtract reset work from feedback-extracted work.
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
  - target: math:concept:landauer-principle
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:heat-balance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:maxwell-demon
- renderer id: maxwell-demon-visual-model
- renderer version: 1
- model id: maxwell-demon-visual-model
- model revision: 1
- expression id: ast:maxwell-demon:expression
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
      - case-1: One ideal cycle
      - case-2: Two independent records
      - case-3: Keep the record
      - case-4: Copy is not reset
      - case-5: An inefficient controller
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
  - This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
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
  - prompt: What happens when the controller’s memory is included in the cycle?
  - answer: Maxwell’s demon is a thought-experiment family asking how information-guided control fits thermodynamics. A simplified one-particle engine can turn a known binary position into work, but a reusable controller must also account for its memory and environment. Measurement, feedback, and resetting are distinct processes.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: One ideal cycle
  - mapping: Counting only the extraction step omits part of the apparatus.
  - limitations: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
  - evidence kind: constructed_example
  - example ref: math:example:maxwell-demon:case-1
- Item:
  - context: Two independent records
  - mapping: Memory size and its actual uncertainty both matter.
  - limitations: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.
  - evidence kind: constructed_example
  - example ref: math:example:maxwell-demon:case-2

## Source Refs

- source:local-completion:maxwell-demon

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:maxwell-demon. [Original offline authoring: Maxwell’s demon](). Locator: content/planning/local-systems-completion.json · maxwell-demon. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
