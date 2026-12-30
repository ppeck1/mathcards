---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:solutions:case-2", "id": "math:example:solutions:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:solutions", "example_id": "math:example:solutions:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9382ffd877e0ce2910dd4ff65e6bbb356ebd1b0fe5dbda831ad210bead4844e3"}, "purpose": "How can a mixture describe composition without confusing mass and moles?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9382ffd877e0ce2910dd4ff65e6bbb356ebd1b0fe5dbda831ad210bead4844e3", "status": "draft", "title": "1 mol A with 3 mol B", "topics": ["mathematics", "thermodynamics", "solutions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# 1 mol A with 3 mol B

Parent card: math:concept:solutions; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:solutions; revision 0.1.0-draft. Setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses. Expression: $x_A=\frac{n_A}{n_A+n_B},\qquad x_B=1-x_A$. Conditions required for a defined value (a case may test their violation): Positive total mole amount; each component amount is nonnegative. A homogeneous phase is declared for the mixtures, not established by the fraction calculation. Pure endpoints are limiting compositions rather than two-component solutions. Scope: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.

Case unit math:example:solutions:case-2. Setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses. Inputs: {"description": "Declared homogeneous binary state with nA=1 mol and nB=3 mol."}. Result: {"conclusion": "Mole fractions (0.25, 0.75); their sum is one."}. Limits: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.

## Complete worked case

- id: math:example:solutions:case-2
- title: 1 mol A with 3 mol B
- role: original_guided_example
- question: 1 mol A with 3 mol B
- setting: A mixture contains two liquids. Use their amounts in moles to find each liquid’s share of the total. Compare equal amounts in moles with equal masses.
- assumptions:
  - Use exactly the stated case givens: Declared homogeneous binary state with nA=1 mol and nB=3 mol.
- inputs:
  - description: Declared homogeneous binary state with nA=1 mol and nB=3 mol.
- steps:
  - Item:
    - index: 1
    - expression: n=1+3=4
    - reason: Add constituent mole amounts in a common unit.
  - Item:
    - index: 2
    - expression: x_A=1/4=0.25,\quad x_B=3/4=0.75
    - reason: Divide each component amount by the positive total.
- result:
  - conclusion: Mole fractions (0.25, 0.75); their sum is one.
- interpretation: These fractions describe composition only; they do not establish ideal behavior or a stable single phase.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Mole fractions (0.25, 0.75); their sum is one.
- limits: Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Positive total mole amount; each component amount is nonnegative.
  - A homogeneous phase is declared for the mixtures, not established by the fraction calculation.
  - Pure endpoints are limiting compositions rather than two-component solutions.

## Written exploration recipe

- component id: component:solutions
- renderer id: solutions-visual-model
- renderer version: 1
- model id: solutions-visual-model
- model revision: 1
- expression id: ast:solutions:expression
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
      - case-1: 1 mol A with 1 mol B
      - case-2: 1 mol A with 3 mol B
      - case-3: 3 mol A with 1 mol B
      - case-4: Equal masses do not mean equal mole fractions
      - case-5: Choose amounts for a target composition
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
  - Composition arithmetic does not determine solubility, miscibility, reaction, density or ideality.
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

- Source ID: source:local-completion:solutions. [Original offline authoring: Solutions](). Locator: content/planning/local-physical-completion.json · solutions. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
