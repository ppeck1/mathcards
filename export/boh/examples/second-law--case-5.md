---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:second-law:case-5", "id": "math:example:second-law:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:second-law", "example_id": "math:example:second-law:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "97e00b3d3215791d7cd1fae072ee0af0710f406fb5e61615be951532ac203be3"}, "purpose": "Which energy-balanced heat transfers satisfy total entropy accounting?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "97e00b3d3215791d7cd1fae072ee0af0710f406fb5e61615be951532ac203be3", "status": "draft", "title": "The reverse transfer without another channel", "topics": ["mathematics", "thermodynamics", "second law"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# The reverse transfer without another channel

Parent card: math:concept:second-law; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:second-law; revision 0.1.0-draft. Setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model. Expression: $\Delta S_{\mathrm{total}}=Q\left(\frac1{T_c}-\frac1{T_h}\right)\geq0\quad(T_h>T_c,\ Q\geq0)$. Conditions required for a defined value (a case may test their violation): The combined reservoirs form the isolated system for this heat-only transfer illustration. Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted. Thermodynamic entropy has physical units and is distinct from Shannon information in bits. Scope: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.

Case unit math:example:second-law:case-5. Setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model. Inputs: {"description": "Propose moving 100 J from 200 K to 400 K in an isolated two-reservoir heat-only process."}. Result: {"conclusion": "The proposed isolated heat-only direction is inadmissible."}. Limits: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.

## Complete worked case

- id: math:example:second-law:case-5
- title: The reverse transfer without another channel
- role: original_guided_example
- question: The reverse transfer without another channel
- setting: A hypothetical pair of thermal reservoirs exchanges a stated heat amount. Their separate entropy changes are followed into a combined entropy balance, with no machinery or transfer-rate model.
- assumptions:
  - Use exactly the stated case givens: Propose moving 100 J from 200 K to 400 K in an isolated two-reservoir heat-only process.
- inputs:
  - description: Propose moving 100 J from 200 K to 400 K in an isolated two-reservoir heat-only process.
- steps:
  - Item:
    - index: 1
    - expression: \Delta S_{\mathrm{cold}}=-100/200=-0.5,\quad\Delta S_{\mathrm{hot}}=100/400=0.25
    - reason: Use the actual proposed direction.
  - Item:
    - index: 2
    - expression: \Delta S_{\mathrm{total}}=-0.25\ \mathrm{J/K}<0
    - reason: The combined change violates the stated second-law condition.
- result:
  - conclusion: The proposed isolated heat-only direction is inadmissible.
- interpretation: A work-driven heat pump needs a different complete energy and entropy accounting; it is not described by this forbidden heat-only proposal.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The proposed isolated heat-only direction is inadmissible.
- limits: The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The combined reservoirs form the isolated system for this heat-only transfer illustration.
  - Reservoir temperatures are positive and fixed; no work or other entropy-transfer channel is omitted.
  - Thermodynamic entropy has physical units and is distinct from Shannon information in bits.

## Written exploration recipe

- component id: component:second-law
- renderer id: second-law-visual-model
- renderer version: 1
- model id: second-law-visual-model
- model revision: 1
- expression id: ast:second-law:expression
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
      - case-1: Heat descends a temperature gradient
      - case-2: A smaller heat transfer
      - case-3: No transfer in the ledger
      - case-4: Recover a cold temperature
      - case-5: The reverse transfer without another channel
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
  - The reservoir arithmetic is not a transient heat-transfer simulation. An entropy sign alone does not provide a rate or validate a real apparatus.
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

- Source ID: source:local-completion:second-law. [Original offline authoring: Second law](). Locator: content/planning/local-physical-preparation-completion.json · second-law. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
