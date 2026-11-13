---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:surface-effects:case-5", "id": "math:example:surface-effects:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:surface-effects", "example_id": "math:example:surface-effects:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "938ebe0170845a10fcfdcce86e42d58a0215b5ac8b89d3d4977a02afc260cd5b"}, "purpose": "Why does curvature change the pressure balance at an interface?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "938ebe0170845a10fcfdcce86e42d58a0215b5ac8b89d3d4977a02afc260cd5b", "status": "draft", "title": "Count the two interfaces of a thin film", "topics": ["mathematics", "thermodynamics", "surface effects"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Count the two interfaces of a thin film

Parent card: math:concept:surface-effects; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:surface-effects; revision 0.1.0-draft. Setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference. Expression: $\Delta p=p_{\mathrm{inside}}-p_{\mathrm{outside}}=2\gamma/r$. Conditions required for a defined value (a case may test their violation): One static convex spherical interface with uniform surface tension. Gravity, electric stress and viscous motion are neglected. A two-interface soap bubble is not the object modeled here. Scope: The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.

Case unit math:example:surface-effects:case-5. Setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference. Inputs: {"description": "Compare an ideal single interface and a thin spherical soap film with two interfaces, both at r=0.002 m and γ=0.05 N/m."}. Result: {"conclusion": "50 Pa for one interface, approximately 100 Pa for the ideal thin film."}. Limits: The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.

## Complete worked case

- id: math:example:surface-effects:case-5
- title: Count the two interfaces of a thin film
- role: original_guided_example
- question: Count the two interfaces of a thin film
- setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference.
- assumptions:
  - Use exactly the stated case givens: Compare an ideal single interface and a thin spherical soap film with two interfaces, both at r=0.002 m and γ=0.05 N/m.
- inputs:
  - description: Compare an ideal single interface and a thin spherical soap film with two interfaces, both at r=0.002 m and γ=0.05 N/m.
- steps:
  - Item:
    - index: 1
    - expression: \Delta p_{\mathrm{one}}=2(0.05)/0.002=50
    - reason: Calculate the one-interface jump in Pa.
  - Item:
    - index: 2
    - expression: \Delta p_{\mathrm{two}}\approx4(0.05)/0.002=100
    - reason: Add two nearly equal-radius interface jumps for the thin-film approximation.
- result:
  - conclusion: 50 Pa for one interface, approximately 100 Pa for the ideal thin film.
- interpretation: Geometry changes the equation. Applying the one-interface result to a two-interface film would miss a factor of two.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 50 Pa for one interface, approximately 100 Pa for the ideal thin film.
- limits: The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - One static convex spherical interface with uniform surface tension.
  - Gravity, electric stress and viscous motion are neglected.
  - A two-interface soap bubble is not the object modeled here.

## Written exploration recipe

- component id: component:surface-effects
- renderer id: surface-effects-visual-model
- renderer version: 1
- model id: surface-effects-visual-model
- model revision: 1
- expression id: ast:surface-effects:expression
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
      - case-1: One-interface sphere, radius 1 mm
      - case-2: One-interface sphere, radius 2 mm
      - case-3: One-interface sphere, radius 3 mm
      - case-4: Infer a radius from a pressure difference
      - case-5: Count the two interfaces of a thin film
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
  - The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.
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

- Source ID: source:local-completion:surface-effects. [Original offline authoring: Surface effects](). Locator: content/planning/local-physical-completion.json · surface-effects. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
