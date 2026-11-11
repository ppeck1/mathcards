---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:heat-and-work:case-5", "id": "math:example:heat-and-work:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:heat-and-work", "example_id": "math:example:heat-and-work:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6367256153674246b3d0127cfe805c1b2931a814237328d4c9660e93146da4be"}, "purpose": "Why must transferred heat and boundary work retain their path and signs?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6367256153674246b3d0127cfe805c1b2931a814237328d4c9660e93146da4be", "status": "draft", "title": "Compare path-dependent heat ledgers", "topics": ["mathematics", "thermodynamics", "heat and work"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Compare path-dependent heat ledgers

Parent card: math:concept:heat-and-work; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:heat-and-work; revision 0.1.0-draft. Setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus. Expression: $W_{\mathrm{out}}=\int p_{\mathrm{ext}}\,dV,\qquad W_{\mathrm{out}}=p_{\mathrm{ext}}\Delta V\ \text{for constant }p_{\mathrm{ext}}$. Conditions required for a defined value (a case may test their violation): Only the stated simple pressure-volume boundary-work mode is modeled. Constant external pressure is supplied for the numeric cases. One kPa·L equals one joule; heat in and work out are positive conventions. Scope: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.

Case unit math:example:heat-and-work:case-5. Setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus. Inputs: {"description": "Both proposed paths have ΔU=10 J; one has Wout=0 and the other Wout=5 J, with ΔU=Q−Wout."}. Result: {"conclusion": "Heat inputs 10 and 15 J for the two ledgers."}. Limits: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.

## Complete worked case

- id: math:example:heat-and-work:case-5
- title: Compare path-dependent heat ledgers
- role: original_guided_example
- question: Compare path-dependent heat ledgers
- setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus.
- assumptions:
  - Use exactly the stated case givens: Both proposed paths have ΔU=10 J; one has Wout=0 and the other Wout=5 J, with ΔU=Q−Wout.
- inputs:
  - description: Both proposed paths have ΔU=10 J; one has Wout=0 and the other Wout=5 J, with ΔU=Q−Wout.
- steps:
  - Item:
    - index: 1
    - expression: Q_1=10+0=10\ \mathrm J
    - reason: Recover heat input for the first transfer ledger.
  - Item:
    - index: 2
    - expression: Q_2=10+5=15\ \mathrm J
    - reason: The other path requires different heat for the same endpoint energy change.
- result:
  - conclusion: Heat inputs 10 and 15 J for the two ledgers.
- interpretation: Endpoint energy does not determine heat independently of work, and the first law alone does not certify either path.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Heat inputs 10 and 15 J for the two ledgers.
- limits: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Only the stated simple pressure-volume boundary-work mode is modeled.
  - Constant external pressure is supplied for the numeric cases.
  - One kPa·L equals one joule; heat in and work out are positive conventions.

## Written exploration recipe

- component id: component:heat-and-work
- renderer id: heat-and-work-visual-model
- renderer version: 1
- model id: heat-and-work-visual-model
- model revision: 1
- expression id: ast:heat-and-work:expression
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
      - case-1: Expansion against fixed pressure
      - case-2: Compression at the same pressure
      - case-3: No opposing pressure in the idealization
      - case-4: Infer a volume change
      - case-5: Compare path-dependent heat ledgers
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
  - These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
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

- Source ID: source:local-completion:heat-and-work. [Original offline authoring: Heat and work](). Locator: content/planning/local-physical-preparation-completion.json · heat-and-work. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
