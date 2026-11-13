---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:third-law:case-3", "id": "math:example:third-law:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:third-law", "example_id": "math:example:third-law:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "fd3508067a63d80f1cafd8d3376d9b0c2f286bf30c1e893a444b1b937e9a4c7a"}, "purpose": "How can an absolute entropy reference anchor an integral?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "fd3508067a63d80f1cafd8d3376d9b0c2f286bf30c1e893a444b1b937e9a4c7a", "status": "draft", "title": "Ordered-crystal model at 15 K", "topics": ["mathematics", "thermodynamics", "third law"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Ordered-crystal model at 15 K

Parent card: math:concept:third-law; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:third-law; revision 0.1.0-draft. Setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature. Expression: $S_m(T)=S_m(0)+\int_0^T\frac{C_{p,m}(\tau)}{\tau}\,d\tau,\qquad S_m(0)=0$. Conditions required for a defined value (a case may test their violation): Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference. The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range. No phase transition or residual entropy is included. Scope: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.

Case unit math:example:third-law:case-3. Setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature. Inputs: {"description": "Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=15 K."}. Result: {"conclusion": "Molar entropy 3.375 J/(mol K); model Cₚ,m=10.125 J/(mol K)."}. Limits: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.

## Complete worked case

- id: math:example:third-law:case-3
- title: Ordered-crystal model at 15 K
- role: original_guided_example
- question: Ordered-crystal model at 15 K
- setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature.
- assumptions:
  - Use exactly the stated case givens: Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=15 K.
- inputs:
  - description: Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=15 K.
- steps:
  - Item:
    - index: 1
    - expression: S_m(T)-S_m(0)=\int_0^T0.003\tau^2\,d\tau=0.003T^3/3
    - reason: Integrate heat capacity divided by temperature along a reversible equilibrium path.
  - Item:
    - index: 2
    - expression: S_m(15)=0+0.003(15)^3/3=3.375
    - reason: Apply the ideal third-law reference Sₘ(0)=0.
- result:
  - conclusion: Molar entropy 3.375 J/(mol K); model Cₚ,m=10.125 J/(mol K).
- interpretation: This is thermodynamic entropy with physical units. The cubic law is a declared low-temperature model, not a fit for an identified material.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Molar entropy 3.375 J/(mol K); model Cₚ,m=10.125 J/(mol K).
- limits: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference.
  - The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range.
  - No phase transition or residual entropy is included.

## Written exploration recipe

- component id: component:third-law
- renderer id: third-law-visual-model
- renderer version: 1
- model id: third-law-visual-model
- model revision: 1
- expression id: ast:third-law:expression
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
      - case-1: Ordered-crystal model at 5 K
      - case-2: Ordered-crystal model at 10 K
      - case-3: Ordered-crystal model at 15 K
      - case-4: Recover the cubic coefficient
      - case-5: A nonzero ground-state reference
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
  - The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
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

- Source ID: source:local-completion:third-law. [Original offline authoring: Third law](). Locator: content/planning/local-physical-completion.json · third-law. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
