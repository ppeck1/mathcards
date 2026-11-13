---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:molecular-thermodynamics:case-1", "id": "math:example:molecular-thermodynamics:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:molecular-thermodynamics", "example_id": "math:example:molecular-thermodynamics:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e7da55fcb0157680f8de470b1e301c0450e571d610afce4ef4a9af01b71aad82"}, "purpose": "How can molecular state weights produce a physical free energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e7da55fcb0157680f8de470b1e301c0450e571d610afce4ef4a9af01b71aad82", "status": "draft", "title": "1 independent fixed-site units", "topics": ["mathematics", "thermodynamics", "molecular thermodynamics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# 1 independent fixed-site units

Parent card: math:concept:molecular-thermodynamics; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:molecular-thermodynamics; revision 0.1.0-draft. Setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution. Expression: $z=1+e^{-\varepsilon/(k_BT)},\quad Z_N=z^N,\quad F_{\mathrm{int}}=-k_BT\ln Z_N$. Conditions required for a defined value (a case may test their violation): Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε. Canonical equilibrium at common positive temperature. Translational, rotational and interaction contributions are omitted rather than silently included. Scope: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.

Case unit math:example:molecular-thermodynamics:case-1. Setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution. Inputs: {"description": "Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=1; only these internal degrees of freedom are modeled."}. Result: {"conclusion": "Internal F/(kBT)≈-0.313262; internal U/ε≈0.268941."}. Limits: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.

## Complete worked case

- id: math:example:molecular-thermodynamics:case-1
- title: 1 independent fixed-site units
- role: original_guided_example
- question: 1 independent fixed-site units
- setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution.
- assumptions:
  - Use exactly the stated case givens: Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=1; only these internal degrees of freedom are modeled.
- inputs:
  - description: Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=1; only these internal degrees of freedom are modeled.
- steps:
  - Item:
    - index: 1
    - expression: Z_N=(1+e^{-1})^{1}\approx1.36788
    - reason: Multiply identical independent single-unit partition factors.
  - Item:
    - index: 2
    - expression: F_{\mathrm{int}}/(k_BT)=-1\ln(1+e^{-1})\approx-0.313262
    - reason: Take the logarithm to obtain the internal Helmholtz free energy.
- result:
  - conclusion: Internal F/(kBT)≈-0.313262; internal U/ε≈0.268941.
- interpretation: The fixed-site distinguishable model omits translation and inter-unit interactions; no gas partition factor or 1/N! term is implied.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Internal F/(kBT)≈-0.313262; internal U/ε≈0.268941.
- limits: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε.
  - Canonical equilibrium at common positive temperature.
  - Translational, rotational and interaction contributions are omitted rather than silently included.

## Written exploration recipe

- component id: component:molecular-thermodynamics
- renderer id: molecular-thermodynamics-visual-model
- renderer version: 1
- model id: molecular-thermodynamics-visual-model
- model revision: 1
- expression id: ast:molecular-thermodynamics:expression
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
      - case-1: 1 independent fixed-site units
      - case-2: 2 independent fixed-site units
      - case-3: 4 independent fixed-site units
      - case-4: Recover the fixed-site unit count
      - case-5: Shift every energy reference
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
  - The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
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

- Source ID: source:local-completion:molecular-thermodynamics. [Original offline authoring: Molecular thermodynamics](). Locator: content/planning/local-physical-preparation-completion.json · molecular-thermodynamics. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
