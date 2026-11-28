---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:fugacity:case-4", "id": "math:example:fugacity:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:fugacity", "example_id": "math:example:fugacity:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1b0944a9c69c16bad4c47acdf5fd66d0f6602fd3c554f43858acb15d3beb36ed"}, "purpose": "How can a pressure-like variable retain the chemical-potential logarithm for a nonideal gas?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1b0944a9c69c16bad4c47acdf5fd66d0f6602fd3c554f43858acb15d3beb36ed", "status": "draft", "title": "Infer a coefficient from a free-energy shift", "topics": ["mathematics", "thermodynamics", "fugacity"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Infer a coefficient from a free-energy shift

Parent card: math:concept:fugacity; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:fugacity; revision 0.1.0-draft. Setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift. Expression: $f=\phi p,\qquad \mu-\mu^\circ=RT\ln(f/p^\circ)$. Conditions required for a defined value (a case may test their violation): A standard state is fixed consistently across the comparison. Pressure and fugacity are positive; ϕ is supplied independently for each state. No equation of state or phase-stability calculation is inferred. Scope: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.

Case unit math:example:fugacity:case-4. Setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift. Inputs: {"description": "Supplied gas state has p/p°=2 and μ−μ°=0 at fixed T; the same standard state defines μ−μ°=RT ln(f/p°)."}. Result: {"conclusion": "Required fugacity coefficient 0.5."}. Limits: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.

## Complete worked case

- id: math:example:fugacity:case-4
- title: Infer a coefficient from a free-energy shift
- role: original_guided_example
- question: Infer a coefficient from a free-energy shift
- setting: A fictional gas ledger supplies pressure and a fugacity coefficient for each independent state, then follows the corrected pressure into the free-energy shift.
- assumptions:
  - Use exactly the stated case givens: Supplied gas state has p/p°=2 and μ−μ°=0 at fixed T; the same standard state defines μ−μ°=RT ln(f/p°).
- inputs:
  - description: Supplied gas state has p/p°=2 and μ−μ°=0 at fixed T; the same standard state defines μ−μ°=RT ln(f/p°).
- steps:
  - Item:
    - index: 1
    - expression: \ln(f/p^\circ)=0\ \Rightarrow\ f/p^\circ=1
    - reason: An unchanged chemical potential fixes the fugacity ratio.
  - Item:
    - index: 2
    - expression: \phi=(f/p^\circ)/(p/p^\circ)=1/2=0.5
    - reason: Divide the inferred fugacity by mechanical pressure.
- result:
  - conclusion: Required fugacity coefficient 0.5.
- interpretation: The inverse calculation uses independently supplied free-energy information; pressure alone could not determine this coefficient.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Required fugacity coefficient 0.5.
- limits: Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - A standard state is fixed consistently across the comparison.
  - Pressure and fugacity are positive; ϕ is supplied independently for each state.
  - No equation of state or phase-stability calculation is inferred.

## Written exploration recipe

- component id: component:fugacity
- renderer id: fugacity-visual-model
- renderer version: 1
- model id: fugacity-visual-model
- model revision: 1
- expression id: ast:fugacity:expression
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
      - case-1: Pressure ratio 1, coefficient 0.8
      - case-2: Pressure ratio 2, coefficient 0.9
      - case-3: Pressure ratio 4, coefficient 1.1
      - case-4: Infer a coefficient from a free-energy shift
      - case-5: Check the ideal-gas limit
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
  - Assigned coefficients make these arithmetic examples self-contained. They do not constitute a real-gas correlation or validated material prediction.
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

- Source ID: source:local-completion:fugacity. [Original offline authoring: Fugacity](). Locator: content/planning/local-physical-completion.json · fugacity. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
