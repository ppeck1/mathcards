---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:boltzmann-machines:case-4", "id": "math:example:boltzmann-machines:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:boltzmann-machines", "example_id": "math:example:boltzmann-machines:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "183db8425379c1602af5bda85ac13c9661b82cb3ca0ec17284ec5369dd852569"}, "purpose": "How does an energy difference become a probability difference?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "183db8425379c1602af5bda85ac13c9661b82cb3ca0ec17284ec5369dd852569", "status": "draft", "title": "Shift all energies", "topics": ["mathematics", "computation", "boltzmann machines"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Shift all energies

Parent card: math:concept:boltzmann-machines; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:boltzmann-machines; revision 0.1.0-draft. Setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile. Expression: $P(s)=\frac{\exp(-E(s)/T)}{Z},\qquad Z=\sum_s\exp(-E(s)/T)$. Conditions required for a defined value (a case may test their violation): There are finitely many states and T is positive. Energies and temperature use compatible dimensionless units here. The distribution is specified directly; no sampling-convergence claim is assumed. Scope: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.

Case unit math:example:boltzmann-machines:case-4. Setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile. Inputs: {"description": "Energies 0 and ln(3) become 5 and 5+ln(3); T=1."}. Result: {"conclusion": "The probabilities do not change."}. Limits: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.

## Complete worked case

- id: math:example:boltzmann-machines:case-4
- title: Shift all energies
- role: original_guided_example
- question: Shift all energies
- setting: A two-state display alternates between a plain and a striped tile. Give the striped tile a higher model energy, calculate both weights, then watch the normalized share move toward the plain tile.
- assumptions:
  - Use exactly the stated case givens: Energies 0 and ln(3) become 5 and 5+ln(3); T=1.
- inputs:
  - description: Energies 0 and ln(3) become 5 and 5+ln(3); T=1.
- steps:
  - Item:
    - index: 1
    - expression: Weights become exp(−5) and exp(−5)/3
    - reason: The shift multiplies both weights by the same factor.
  - Item:
    - index: 2
    - expression: P(first)=exp(−5)/(4 exp(−5)/3)=3/4
    - reason: The factor cancels in normalization.
- result:
  - conclusion: The probabilities do not change.
- interpretation: Only energy differences affect these normalized probabilities.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The probabilities do not change.
- limits: A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - There are finitely many states and T is positive.
  - Energies and temperature use compatible dimensionless units here.
  - The distribution is specified directly; no sampling-convergence claim is assumed.

## Written exploration recipe

- component id: component:boltzmann-machines
- renderer id: boltzmann-machines-visual-model
- renderer version: 1
- model id: boltzmann-machines-visual-model
- model revision: 1
- expression id: ast:boltzmann-machines:expression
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
      - case-1: Favor a lower energy
      - case-2: Equal energies
      - case-3: Increase temperature
      - case-4: Shift all energies
      - case-5: Add a third state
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
  - A Boltzmann machine also requires a specified architecture and a learning procedure; this card introduces its finite probability law. This dimensionless model is not a measured thermodynamic or neural system.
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

- Source ID: source:local-completion:boltzmann-machines. [Original offline authoring: Boltzmann machines](). Locator: content/planning/local-systems-completion.json · boltzmann-machines. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
