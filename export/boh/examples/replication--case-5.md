---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:replication:case-5", "id": "math:example:replication:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:replication", "example_id": "math:example:replication:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6f120bc31e38326e84d076b2b0ae2c10f583d4f32e27ea9025c3b51d770c4f3a"}, "purpose": "Which repeated measurements actually add independent information?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6f120bc31e38326e84d076b2b0ae2c10f583d4f32e27ea9025c3b51d770c4f3a", "status": "draft", "title": "Copies are not extra independent replication", "topics": ["mathematics", "experimental-design", "replication"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Copies are not extra independent replication

Parent card: math:concept:replication; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:replication; revision 0.1.0-draft. Setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source. Expression: $\mathrm{SE}(\bar Y)=\sigma/\sqrt r$. Conditions required for a defined value (a case may test their violation): Independent unit-level outcomes with a common finite variance. The displayed σ is known and refers to the experimental-unit outcome. Duplicate-record examples deliberately use identical copies to expose dependence. Scope: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.

Case unit math:example:replication:case-5. Setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source. Inputs: {"description": "Three independent objects each generate two identical copied readings; unit-level σ=6."}. Result: {"conclusion": "Three independent replications, despite six records."}. Limits: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.

## Complete worked case

- id: math:example:replication:case-5
- title: Copies are not extra independent replication
- role: original_guided_example
- question: Copies are not extra independent replication
- setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source.
- assumptions:
  - Use exactly the stated case givens: Three independent objects each generate two identical copied readings; unit-level σ=6.
- inputs:
  - description: Three independent objects each generate two identical copied readings; unit-level σ=6.
- steps:
  - Item:
    - index: 1
    - expression: N_{\mathrm{readings}}=3(2)=6,\quad r=3
    - reason: Count records and independent units separately.
  - Item:
    - index: 2
    - expression: \mathrm{SE}=6/\sqrt3\approx3.4641\ne6/\sqrt6
    - reason: Copies do not change the three-unit mean or its variance.
- result:
  - conclusion: Three independent replications, despite six records.
- interpretation: Treating the copies as independent would understate uncertainty in this extreme shared-source example.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Three independent replications, despite six records.
- limits: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Independent unit-level outcomes with a common finite variance.
  - The displayed σ is known and refers to the experimental-unit outcome.
  - Duplicate-record examples deliberately use identical copies to expose dependence.

## Written exploration recipe

- component id: component:replication
- renderer id: replication-visual-model
- renderer version: 1
- model id: replication-visual-model
- model revision: 1
- expression id: ast:replication:expression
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
      - case-1: 1 independent units
      - case-2: 4 independent units
      - case-3: 9 independent units
      - case-4: Choose replication for a model precision
      - case-5: Copies are not extra independent replication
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
  - Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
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

- Source ID: source:local-completion:replication. [Original offline authoring: Replication](). Locator: content/planning/local-physical-preparation-completion.json · replication. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
