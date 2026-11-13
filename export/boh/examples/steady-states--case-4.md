---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:steady-states:case-4", "id": "math:example:steady-states:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:steady-states", "example_id": "math:example:steady-states:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "13b2c76fc8076a911f431b01e8e435d213705cddceac20785db505aafa69f1a7"}, "purpose": "Can a quantity stay constant while material keeps moving?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "13b2c76fc8076a911f431b01e8e435d213705cddceac20785db505aafa69f1a7", "status": "draft", "title": "Perturb the steady inventory", "topics": ["mathematics", "thermodynamics", "steady states"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Perturb the steady inventory

Parent card: math:concept:steady-states; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:steady-states; revision 0.1.0-draft. Setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount. Expression: $\frac{dn}{dt}=a-kn,\qquad n_*=a/k\quad(k>0)$. Conditions required for a defined value (a case may test their violation): Fixed nonnegative inflow, positive k and a linear loss law. The inventory is described by one well-mixed state variable. No chemical reaction, energy balance or process-safety model is included. Scope: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.

Case unit math:example:steady-states:case-4. Setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount. Inputs: {"description": "Inflow a=2 mol/s and k=1 s⁻¹ give n*=2 mol; inspect a temporary amount n=3 mol."}. Result: {"conclusion": "The positive deviation initially decreases at 1 mol/s."}. Limits: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.

## Complete worked case

- id: math:example:steady-states:case-4
- title: Perturb the steady inventory
- role: original_guided_example
- question: Perturb the steady inventory
- setting: A fictional well-mixed inventory receives a constant molar inflow and loses material at a rate proportional to its present amount.
- assumptions:
  - Use exactly the stated case givens: Inflow a=2 mol/s and k=1 s⁻¹ give n*=2 mol; inspect a temporary amount n=3 mol.
- inputs:
  - description: Inflow a=2 mol/s and k=1 s⁻¹ give n*=2 mol; inspect a temporary amount n=3 mol.
- steps:
  - Item:
    - index: 1
    - expression: dn/dt=2-1(3)=-1
    - reason: At the elevated amount, outflow exceeds inflow by 1 mol/s.
  - Item:
    - index: 2
    - expression: \frac{d(n-n_*)}{dt}=-k\cdot(n-n_*)
    - reason: The deviation obeys a restoring linear law.
- result:
  - conclusion: The positive deviation initially decreases at 1 mol/s.
- interpretation: This checks local behavior around the steady amount, not merely the equality of steady rates.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The positive deviation initially decreases at 1 mol/s.
- limits: This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Fixed nonnegative inflow, positive k and a linear loss law.
  - The inventory is described by one well-mixed state variable.
  - No chemical reaction, energy balance or process-safety model is included.

## Written exploration recipe

- component id: component:steady-states
- renderer id: steady-states-visual-model
- renderer version: 1
- model id: steady-states-visual-model
- model revision: 1
- expression id: ast:steady-states:expression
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
      - case-1: Inflow 2, loss coefficient 1
      - case-2: Inflow 4, loss coefficient 2
      - case-3: Inflow 0, loss coefficient 1
      - case-4: Perturb the steady inventory
      - case-5: Zero loss has no finite positive-inflow steady state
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
  - This first-order balance illustrates a stable steady amount but does not model all state variables of a physical installation.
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

- Source ID: source:local-completion:steady-states. [Original offline authoring: Steady states](). Locator: content/planning/local-physical-completion.json · steady-states. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
