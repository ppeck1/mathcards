---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:heat-engines:case-5", "id": "math:example:heat-engines:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:heat-engines", "example_id": "math:example:heat-engines:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "684aac337471a6bcebcd1da3f28422a7378fd1215e831c6645e7e8983c89d965"}, "purpose": "How do reservoir temperatures limit heat-to-work conversion?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "684aac337471a6bcebcd1da3f28422a7378fd1215e831c6645e7e8983c89d965", "status": "draft", "title": "A proposed efficiency violates the temperature ceiling", "topics": ["mathematics", "physics", "heat engines"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A proposed efficiency violates the temperature ceiling

Parent card: math:concept:heat-engines; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:heat-engines; revision 0.1.0-draft. Setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work. Expression: $\eta=\frac{W_{\mathrm{out}}}{Q_h}\leq1-\frac{T_c}{T_h}$. Conditions required for a defined value (a case may test their violation): A cyclic engine operates only between two fixed thermal reservoirs. 0<Tc<Th and all temperatures use kelvin. Equality represents the reversible ideal limit, not an ordinary device. Scope: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.

Case unit math:example:heat-engines:case-5. Setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work. Inputs: {"description": "A proposed engine between 600 K and 300 K claims 700 J net work from 1000 J hot-reservoir heat per cycle."}. Result: {"conclusion": "The claim is incompatible with this two-reservoir cyclic model."}. Limits: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.

## Complete worked case

- id: math:example:heat-engines:case-5
- title: A proposed efficiency violates the temperature ceiling
- role: original_guided_example
- question: A proposed efficiency violates the temperature ceiling
- setting: A fictional cycle receives 1000 J from a 600 K reservoir. The cold-reservoir temperature feeds a bound on the fraction that can emerge as work.
- assumptions:
  - Use exactly the stated case givens: A proposed engine between 600 K and 300 K claims 700 J net work from 1000 J hot-reservoir heat per cycle.
- inputs:
  - description: A proposed engine between 600 K and 300 K claims 700 J net work from 1000 J hot-reservoir heat per cycle.
- steps:
  - Item:
    - index: 1
    - expression: \eta_{\mathrm{claim}}=700/1000=0.7
    - reason: Calculate the claimed efficiency.
  - Item:
    - index: 2
    - expression: \eta_{\mathrm{max}}=1-300/600=0.5<0.7
    - reason: Compare with the two-reservoir reversible bound.
- result:
  - conclusion: The claim is incompatible with this two-reservoir cyclic model.
- interpretation: Balancing 1000 J input against 700 J work and 300 J rejected heat is not sufficient; the second-law bound also matters.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The claim is incompatible with this two-reservoir cyclic model.
- limits: No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - A cyclic engine operates only between two fixed thermal reservoirs.
  - 0<Tc<Th and all temperatures use kelvin.
  - Equality represents the reversible ideal limit, not an ordinary device.

## Written exploration recipe

- component id: component:heat-engines
- renderer id: heat-engines-visual-model
- renderer version: 1
- model id: heat-engines-visual-model
- model revision: 1
- expression id: ast:heat-engines:expression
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
      - case-1: Cold reservoir 150 K
      - case-2: Cold reservoir 225 K
      - case-3: Cold reservoir 300 K
      - case-4: Infer a cold-reservoir temperature
      - case-5: A proposed efficiency violates the temperature ceiling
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
  - No real engine dimensions, rates, power levels or construction procedure follow from this equilibrium thermodynamic bound.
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

- Source ID: source:local-completion:heat-engines. [Original offline authoring: Heat engines](). Locator: content/planning/local-physical-completion.json · heat-engines. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
