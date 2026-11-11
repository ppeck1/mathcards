---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:state-functions:case-5", "id": "math:example:state-functions:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:state-functions", "example_id": "math:example:state-functions:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3833c1e6d2a8130e7964c5c19a36cb88b1e2d423278e5dfeb2f7864d3d829b19"}, "purpose": "Which changes depend only on endpoints rather than on the route?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3833c1e6d2a8130e7964c5c19a36cb88b1e2d423278e5dfeb2f7864d3d829b19", "status": "draft", "title": "Same state change, different transfers", "topics": ["mathematics", "thermodynamics", "state functions"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Same state change, different transfers

Parent card: math:concept:state-functions; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:state-functions; revision 0.1.0-draft. Setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ. Expression: $\Delta U_{A\to B}=U_B-U_A,\qquad\oint dU=0$. Conditions required for a defined value (a case may test their violation): States and the system boundary are consistently specified. The ledger uses one common energy reference. Path examples illustrate necessary energy bookkeeping without asserting a realizable path. Scope: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.

Case unit math:example:state-functions:case-5. Setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ. Inputs: {"description": "Two proposed paths have (Q,Wout)=(25,5) J and (40,20) J under ΔU=Q−Wout."}. Result: {"conclusion": "Same ΔU=20 J, with different Q and Wout."}. Limits: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.

## Complete worked case

- id: math:example:state-functions:case-5
- title: Same state change, different transfers
- role: original_guided_example
- question: Same state change, different transfers
- setting: A hypothetical thermodynamic ledger gives internal energies to three states A, B and C. Direct and indirect routes connect the same endpoints while transfer ledgers can differ.
- assumptions:
  - Use exactly the stated case givens: Two proposed paths have (Q,Wout)=(25,5) J and (40,20) J under ΔU=Q−Wout.
- inputs:
  - description: Two proposed paths have (Q,Wout)=(25,5) J and (40,20) J under ΔU=Q−Wout.
- steps:
  - Item:
    - index: 1
    - expression: \Delta U_1=25-5=20\ \mathrm J
    - reason: Apply the stated first-law transfer convention to path one.
  - Item:
    - index: 2
    - expression: \Delta U_2=40-20=20\ \mathrm J
    - reason: Path two shares the state change despite larger heat and work.
- result:
  - conclusion: Same ΔU=20 J, with different Q and Wout.
- interpretation: Heat and work are not determined by the endpoint change separately; these ledgers do not establish the paths’ thermodynamic feasibility.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Same ΔU=20 J, with different Q and Wout.
- limits: This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - States and the system boundary are consistently specified.
  - The ledger uses one common energy reference.
  - Path examples illustrate necessary energy bookkeeping without asserting a realizable path.

## Written exploration recipe

- component id: component:state-functions
- renderer id: state-functions-visual-model
- renderer version: 1
- model id: state-functions-visual-model
- model revision: 1
- expression id: ast:state-functions:expression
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
      - case-1: Direct endpoint change
      - case-2: Pass through a third state
      - case-3: Return to the initial state
      - case-4: Recover an endpoint value
      - case-5: Same state change, different transfers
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
  - This is a state-function accounting illustration, not a complete state equation, proof of path feasibility or assertion that heat is stored as a state property.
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

- Source ID: source:local-completion:state-functions. [Original offline authoring: State functions](). Locator: content/planning/local-physical-preparation-completion.json · state-functions. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
