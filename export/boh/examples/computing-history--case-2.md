---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:computing-history:case-2", "id": "math:example:computing-history:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:computing-history", "example_id": "math:example:computing-history:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "aa428eabd47826fd095eaf6286fee975ca3ccef04b1f2e8a2edb19b146912bdb"}, "purpose": "What changes when a procedure becomes an executable representation?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "aa428eabd47826fd095eaf6286fee975ca3ccef04b1f2e8a2edb19b146912bdb", "status": "draft", "title": "Data versus instructions", "topics": ["mathematics", "computation", "computing history"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Data versus instructions

Parent card: math:concept:computing-history; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:computing-history; revision 0.1.0-draft. Setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations. Expression: $\mathrm{output}=F(\mathrm{program},\mathrm{input},\mathrm{initial\ state})$. Conditions required for a defined value (a case may test their violation): The exhibits are generic comparison models, not claims about named artifacts. A program, an input, and a state must be specified to compare runs. Historical priority or chronology requires independently checked records. Scope: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.

Case unit math:example:computing-history:case-2. Setting: A museum team compares three labeled exhibits: a lookup table, a fixed-rule calculator, and a stored-program model. For each arithmetic task, identify whether the result comes from a recorded answer or a sequence of executable operations. Inputs: {"description": "A register contains the bits0011; one convention reads an integer, another reads an operation code."}. Result: {"conclusion": "Interpretation needs architecture context."}. Limits: No named invention, priority, date, or linear chronology is established by these generic examples. The distinction between representations does not rank cultures or devices on a universal progress scale.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:computing-history. [Original offline authoring: Computing history](). Locator: content/planning/local-systems-completion.json · computing-history. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
