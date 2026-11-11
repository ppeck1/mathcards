---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:maxwell-demon:case-4", "id": "math:example:maxwell-demon:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:maxwell-demon", "example_id": "math:example:maxwell-demon:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "43b0eb23fc21d1ad6592a4e3ab9474854c40d8f94e8374ca7cbbf674bde4a37e"}, "purpose": "What happens when the controller’s memory is included in the cycle?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "43b0eb23fc21d1ad6592a4e3ab9474854c40d8f94e8374ca7cbbf674bde4a37e", "status": "draft", "title": "Copy is not reset", "topics": ["mathematics", "information", "maxwell demon"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Copy is not reset

Parent card: math:concept:maxwell-demon; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:maxwell-demon; revision 0.1.0-draft. Setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle. Expression: $u=k_{\mathrm B}T\ln2,\qquad W_{\mathrm{net}}\le u-u=0\ \text{in the stated ideal cycle}$. Conditions required for a defined value (a case may test their violation): The ideal engine starts with one unbiased binary position and a controller initially in a standard state. The reservoir is isothermal and the controller completes a cycle. The standard unbiased degenerate-memory reset assumptions of the companion Landauer lesson apply. Scope: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.

Case unit math:example:maxwell-demon:case-4. Setting: An ideal engine records whether a particle is on the left or right, extracts work using that record, then asks how to restore the controller to its initial state. Use one shared energy unit to compare both sides of the cycle. Inputs: {"description": "A standard blank record copies a particle-side bit reversibly."}. Result: {"conclusion": "Measurement and erasure are distinct operations."}. Limits: This is a bounded idealized engine example, not a general proof covering every demon protocol. Measurement need not have a universal fixed cost; correlations, memory Hamiltonians, nonequilibrium resources, and physical implementations require fuller accounting.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:maxwell-demon. [Original offline authoring: Maxwell’s demon](). Locator: content/planning/local-systems-completion.json · maxwell-demon. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
