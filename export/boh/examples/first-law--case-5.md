---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:first-law:case-5", "id": "math:example:first-law:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:first-law", "example_id": "math:example:first-law:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e957a89f2356250171c9f361ce918fcff7d4acdc0bf98c5653c1aa1c58bb2712"}, "purpose": "How does a signed transfer ledger account for the change in stored energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e957a89f2356250171c9f361ce918fcff7d4acdc0bf98c5653c1aa1c58bb2712", "status": "draft", "title": "Reject an inconsistent ledger", "topics": ["mathematics", "thermodynamics", "first law"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Reject an inconsistent ledger

Parent card: math:concept:first-law; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:first-law; revision 0.1.0-draft. Setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total. Expression: $\Delta U=Q-W_{\mathrm{out}}$. Conditions required for a defined value (a case may test their violation): Closed system with no mass crossing the boundary. Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger. All relevant work modes are included in Wout. Scope: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.

Case unit math:example:first-law:case-5. Setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total. Inputs: {"description": "A closed system takes in 30 J of heat, does 10 J of work and reports ΔU = 25 J. Neglect kinetic and potential energy changes."}. Result: {"conclusion": "The ledger is incomplete or inconsistent by 5 J."}. Limits: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.

## Complete worked case

- id: math:example:first-law:case-5
- title: Reject an inconsistent ledger
- role: original_guided_example
- question: Reject an inconsistent ledger
- setting: A fictional closed-system ledger follows signed heat and work entries into an internal-energy change, then solves a missing entry and rejects an inconsistent total.
- assumptions:
  - Use exactly the stated case givens: A closed system takes in 30 J of heat, does 10 J of work and reports ΔU = 25 J. Neglect kinetic and potential energy changes.
- inputs:
  - description: A closed system takes in 30 J of heat, does 10 J of work and reports ΔU = 25 J. Neglect kinetic and potential energy changes.
- steps:
  - Item:
    - index: 1
    - expression: Q-W_{\mathrm{out}}=30-10=20\ \mathrm J
    - reason: Compute the change required by the recorded transfers.
  - Item:
    - index: 2
    - expression: 25\ne20
    - reason: The proposed stored-energy change does not match the transfers.
- result:
  - conclusion: The ledger is incomplete or inconsistent by 5 J.
- interpretation: A missing transfer, boundary mismatch or incorrect measurement must be resolved before interpreting the model; energy conservation is not optional.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The ledger is incomplete or inconsistent by 5 J.
- limits: An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Closed system with no mass crossing the boundary.
  - Kinetic and gravitational potential changes are neglected or separately excluded from this internal-energy ledger.
  - All relevant work modes are included in Wout.

## Written exploration recipe

- component id: component:first-law
- renderer id: first-law-visual-model
- renderer version: 1
- model id: first-law-visual-model
- model revision: 1
- expression id: ast:first-law:expression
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
      - case-1: Heat in and work out
      - case-2: Heat leaves while work is delivered
      - case-3: Work input without heat
      - case-4: Recover required heat
      - case-5: Reject an inconsistent ledger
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
  - An energy balance is necessary but does not by itself establish second-law feasibility, temperature change, reaction rate or a real device operating condition.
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

- Source ID: source:local-completion:first-law. [Original offline authoring: First law](). Locator: content/planning/local-physical-preparation-completion.json · first-law. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
