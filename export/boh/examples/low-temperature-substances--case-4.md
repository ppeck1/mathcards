---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:low-temperature-substances:case-4", "id": "math:example:low-temperature-substances:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:low-temperature-substances", "example_id": "math:example:low-temperature-substances:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cf22dc7a22b516a3688455a8fce53e9d32af13ab4dd22fe2391b87b2ab3fd856"}, "purpose": "Why can two different temperature powers contribute to the same heat capacity?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cf22dc7a22b516a3688455a8fce53e9d32af13ab4dd22fe2391b87b2ab3fd856", "status": "draft", "title": "Recover both heat-capacity coefficients", "topics": ["mathematics", "thermodynamics", "low temperature substances"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Recover both heat-capacity coefficients

Parent card: math:concept:low-temperature-substances; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:low-temperature-substances; revision 0.1.0-draft. Setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal. Expression: $C_{p,m}=\gamma T+\beta T^3$. Conditions required for a defined value (a case may test their violation): Assigned low-temperature metal approximation within the displayed range. No phase transition, magnetic anomaly or superconducting contribution is included. Pressure-volume differences between heat capacities are neglected within this toy use. Scope: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.

Case unit math:example:low-temperature-substances:case-4. Setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal. Inputs: {"description": "Assigned two-term model: molar heat capacity is 0.028 J/(mol K) at 2 K and 0.104 J/(mol K) at 4 K."}. Result: {"conclusion": "β=0.001 J/(mol K⁴), γ=0.01 J/(mol K²)."}. Limits: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.

## Complete worked case

- id: math:example:low-temperature-substances:case-4
- title: Recover both heat-capacity coefficients
- role: original_guided_example
- question: Recover both heat-capacity coefficients
- setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal.
- assumptions:
  - Use exactly the stated case givens: Assigned two-term model: molar heat capacity is 0.028 J/(mol K) at 2 K and 0.104 J/(mol K) at 4 K.
- inputs:
  - description: Assigned two-term model: molar heat capacity is 0.028 J/(mol K) at 2 K and 0.104 J/(mol K) at 4 K.
- steps:
  - Item:
    - index: 1
    - expression: 0.028/2=\gamma+4\beta=0.014,\quad0.104/4=\gamma+16\beta=0.026
    - reason: Divide each observation by its temperature to make two linear coefficient equations.
  - Item:
    - index: 2
    - expression: \beta=(0.026-0.014)/12=0.001,\quad\gamma=0.014-4(0.001)=0.01
    - reason: Subtract the equations and recover both coefficients in their stated units.
- result:
  - conclusion: β=0.001 J/(mol K⁴), γ=0.01 J/(mol K²).
- interpretation: Two assigned points identify two coefficients within this shape; they do not independently validate the shape.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: β=0.001 J/(mol K⁴), γ=0.01 J/(mol K²).
- limits: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Assigned low-temperature metal approximation within the displayed range.
  - No phase transition, magnetic anomaly or superconducting contribution is included.
  - Pressure-volume differences between heat capacities are neglected within this toy use.

## Written exploration recipe

- component id: component:low-temperature-substances
- renderer id: low-temperature-substances-visual-model
- renderer version: 1
- model id: low-temperature-substances-visual-model
- model revision: 1
- expression id: ast:low-temperature-substances:expression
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
      - case-1: Low-temperature model at 2 K
      - case-2: Low-temperature model at 4 K
      - case-3: Low-temperature model at 6 K
      - case-4: Recover both heat-capacity coefficients
      - case-5: Find the crossover temperature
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
  - The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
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

- Source ID: source:local-completion:low-temperature-substances. [Original offline authoring: Low-temperature substances](). Locator: content/planning/local-physical-completion.json · low-temperature-substances. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
