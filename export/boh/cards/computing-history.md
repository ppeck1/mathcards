---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:computing-history", "id": "math:concept:computing-history", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:computing-history", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "aa428eabd47826fd095eaf6286fee975ca3ccef04b1f2e8a2edb19b146912bdb"}, "purpose": "What changes when a procedure becomes an executable representation?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "aa428eabd47826fd095eaf6286fee975ca3ccef04b1f2e8a2edb19b146912bdb", "status": "draft", "title": "Computing history", "topics": ["mathematics", "computation", "computing history"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Computing history

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:computing-history; revision 0.1.0-draft. Setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations. Expression: $\mathrm{output}=F(\mathrm{program},\mathrm{input},\mathrm{initial\ state})$. Conditions required for a defined value (a case may test their violation): The exhibits are generic comparison models, not claims about named artifacts. A program, an input, and a state must be specified to compare runs. Historical priority or chronology requires independently checked records. Scope: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.

## Schema Version

0.1.0

## Id

math:concept:computing-history

## Slug

computing-history

## Type

concept

## Title

Computing history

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

- computing history

## Branches

- computation

## Expressive Job

- describe
- relate
- reason

## Purpose

What changes when a procedure becomes an executable representation?

## Meaning

A history of computing can compare how devices represent data, control sequences, and stored instructions without assuming one single line of progress. Evidence about a particular machine must distinguish what it was designed to do, what was built, and what surviving records show it actually did.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-search
  - math:concept:electronic-computation
- depth:
  []

## Definition

- setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations.
- formal latex: \mathrm{output}=F(\mathrm{program},\mathrm{input},\mathrm{initial\ state})
- signature:
  - F: the declared execution map taking a program, input, and initial state to an output
  - f: the toy square procedure, defined on the example integers by f(x)=x×x
- conditions:
  - The exhibits are generic comparison models, not claims about named artifacts.
  - A program, an input, and a state must be specified to compare runs.
  - Historical priority or chronology requires independently checked records.
- domain notes: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:computing-history

## Grammar

- pronunciation: Computing history
- expression latex: \mathrm{output}=F(\mathrm{program},\mathrm{input},\mathrm{initial\ state})
- formation rule: A history of computing can compare how devices represent data, control sequences, and stored instructions without assuming one single line of progress. Evidence about a particular machine must distinguish what it was designed to do, what was built, and what surviving records show it actually did.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: F
    - role: the declared execution map taking a program, input, and initial state to an output
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f
    - role: the toy square procedure, defined on the example integers by f(x)=x×x
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:computing-history:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mathrm{output}=F(\mathrm{program},\mathrm{input},\mathrm{initial\ state})
      - scope ref: scope:computing-history
  - scopes:
    - Item:
      - id: scope:computing-history
      - kind: guidedConcept
      - domain condition: The exhibits are generic comparison models, not claims about named artifacts. A program, an input, and a state must be specified to compare runs. Historical priority or chronology requires independently checked records.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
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
  - claim: Separate recorded values from instructions that operate on values.
  - status: author-derived guided explanation; review pending
  - conditions: The exhibits are generic comparison models, not claims about named artifacts. A program, an input, and a state must be specified to compare runs. Historical priority or chronology requires independently checked records.
  - derivation: \mathrm{table}[3]=9
- Item:
  - claim: Specify the sequence and permitted operations.
  - status: author-derived guided explanation; review pending
  - conditions: The exhibits are generic comparison models, not claims about named artifacts. A program, an input, and a state must be specified to compare runs. Historical priority or chronology requires independently checked records.
  - derivation: \mathrm{square}(x)=x\cdot x
- Item:
  - claim: An archived specification and an observed run support different claims.
  - status: author-derived guided explanation; review pending
  - conditions: The exhibits are generic comparison models, not claims about named artifacts. A program, an input, and a state must be specified to compare runs. Historical priority or chronology requires independently checked records.
  - derivation: \mathrm{specified\ behavior}\ne\mathrm{observed\ run}

## Examples

- Item:
  - id: math:example:computing-history:case-1
  - title: Table versus procedure
  - role: original_guided_example
  - question: Table versus procedure
  - setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations.
  - assumptions:
    - Use exactly the stated case givens: A table lists squares for inputs 1, 2, 3; procedure f(x)=x×x computes a square.
  - inputs:
    - description: A table lists squares for inputs 1, 2, 3; procedure f(x)=x×x computes a square.
  - steps:
    - Item:
      - index: 1
      - expression: table[3]=9; f(3)=3×3=9
      - reason: Both representations answer a listed case.
    - Item:
      - index: 2
      - expression: table[4] is absent; f(4)=4×4=16
      - reason: The procedure specifies an unlisted case within its domain.
  - result:
    - conclusion: Equal output does not mean equal representation.
  - interpretation: A historical comparison should ask how the result was generated.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Equal output does not mean equal representation.
  - limits: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The exhibits are generic comparison models, not claims about named artifacts.
    - A program, an input, and a state must be specified to compare runs.
    - Historical priority or chronology requires independently checked records.
- Item:
  - id: math:example:computing-history:case-2
  - title: Data versus instructions
  - role: original_guided_example
  - question: Data versus instructions
  - setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations.
  - assumptions:
    - Use exactly the stated case givens: A register contains the bits0011; one convention reads an integer, another reads an operation code.
  - inputs:
    - description: A register contains the bits0011; one convention reads an integer, another reads an operation code.
  - steps:
    - Item:
      - index: 1
      - expression: 0011 as an unsigned integer is3
      - reason: The data interpretation follows a stated convention.
    - Item:
      - index: 2
      - expression: 0011 as an instruction depends on the declared instruction set
      - reason: The bit pattern alone does not specify a command.
  - result:
    - conclusion: Interpretation needs architecture context.
  - interpretation: Surviving bits need their encoding rules to be understood.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Interpretation needs architecture context.
  - limits: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The exhibits are generic comparison models, not claims about named artifacts.
    - A program, an input, and a state must be specified to compare runs.
    - Historical priority or chronology requires independently checked records.
- Item:
  - id: math:example:computing-history:case-3
  - title: Fixed rule versus program
  - role: original_guided_example
  - question: Fixed rule versus program
  - setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations.
  - assumptions:
    - Use exactly the stated case givens: Machine A always adds; machine B accepts add or multiply instructions; input2,3.
  - inputs:
    - description: Machine A always adds; machine B accepts add or multiply instructions; input2,3.
  - steps:
    - Item:
      - index: 1
      - expression: Machine A adds: 2+3=5
      - reason: A fixed operation constrains the task.
    - Item:
      - index: 2
      - expression: Machine B gives 2+3=5 or 2×3=6 according to its instruction
      - reason: Changing a represented instruction changes the operation.
  - result:
    - conclusion: Programmability is an architectural property.
  - interpretation: A changeable instruction can matter even when one run matches a fixed machine.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Programmability is an architectural property.
  - limits: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The exhibits are generic comparison models, not claims about named artifacts.
    - A program, an input, and a state must be specified to compare runs.
    - Historical priority or chronology requires independently checked records.
- Item:
  - id: math:example:computing-history:case-4
  - title: Design versus demonstration
  - role: original_guided_example
  - question: Design versus demonstration
  - setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations.
  - assumptions:
    - Use exactly the stated case givens: A document specifies addition; a surviving run records only2+3=5.
  - inputs:
    - description: A document specifies addition; a surviving run records only2+3=5.
  - steps:
    - Item:
      - index: 1
      - expression: The specification states a family of permitted inputs
      - reason: It describes intended behavior.
    - Item:
      - index: 2
      - expression: One run checks one input pair
      - reason: The observed evidence covers fewer cases.
  - result:
    - conclusion: Do not infer full reliability from one surviving run.
  - interpretation: Design claims and operating evidence require separate labels.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Do not infer full reliability from one surviving run.
  - limits: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The exhibits are generic comparison models, not claims about named artifacts.
    - A program, an input, and a state must be specified to compare runs.
    - Historical priority or chronology requires independently checked records.
- Item:
  - id: math:example:computing-history:case-5
  - title: Reconstruct a computation
  - role: original_guided_example
  - question: Reconstruct a computation
  - setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations.
  - assumptions:
    - Use exactly the stated case givens: Two records give output7 but one omits the initial accumulator.
  - inputs:
    - description: Two records give output7 but one omits the initial accumulator.
  - steps:
    - Item:
      - index: 1
      - expression: With initial state0, adding3 and4 gives7
      - reason: A complete record explains the result.
    - Item:
      - index: 2
      - expression: With initial state2, the same additions give9
      - reason: A missing starting state changes reconstruction.
  - result:
    - conclusion: Input, procedure, and starting state all matter.
  - interpretation: Reproducible history includes enough context to interpret a run.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Input, procedure, and starting state all matter.
  - limits: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The exhibits are generic comparison models, not claims about named artifacts.
    - A program, an input, and a state must be specified to compare runs.
    - Historical priority or chronology requires independently checked records.

## Glossary

- Item:
  - id: local-computing-history-programmability
  - title: Programmability
  - definition: The ability to change a procedure by supplying a represented instruction sequence.
  - example: One model accepts either an add or multiply instruction.
  - symbols:
    []
- Item:
  - id: local-computing-history-architecture
  - title: Architecture
  - definition: The specified organization and operations of a computing model.
  - example: An instruction set defines how operation codes are interpreted.
  - symbols:
    []
- Item:
  - id: local-computing-history-execution-record
  - title: Execution record
  - definition: Evidence describing the inputs, procedure, state, and outputs of a run.
  - example: An addition log includes the initial accumulator.
  - symbols:
    []
- Item:
  - id: local-computing-history-primary-record
  - title: Primary record
  - definition: Evidence directly associated with the event or artifact being investigated.
  - example: An original machine specification differs from a later summary.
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
  - target: math:concept:linear-search
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:electronic-computation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:computing-history
- renderer id: computing-history-visual-model
- renderer version: 1
- model id: computing-history-visual-model
- model revision: 1
- expression id: ast:computing-history:expression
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
      - case-1: Table versus procedure
      - case-2: Data versus instructions
      - case-3: Fixed rule versus program
      - case-4: Design versus demonstration
      - case-5: Reconstruct a computation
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
  - No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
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
  - prompt: What changes when a procedure becomes an executable representation?
  - answer: A history of computing can compare how devices represent data, control sequences, and stored instructions without assuming one single line of progress. Evidence about a particular machine must distinguish what it was designed to do, what was built, and what surviving records show it actually did.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Table versus procedure
  - mapping: A historical comparison should ask how the result was generated.
  - limitations: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
  - evidence kind: constructed_example
  - example ref: math:example:computing-history:case-1
- Item:
  - context: Data versus instructions
  - mapping: Surviving bits need their encoding rules to be understood.
  - limitations: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.
  - evidence kind: constructed_example
  - example ref: math:example:computing-history:case-2

## Source Refs

- source:local-completion:computing-history

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:computing-history. [Original offline authoring: Computing history](). Locator: content/planning/local-systems-completion.json · computing-history. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
