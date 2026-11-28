---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:surface-effects", "id": "math:concept:surface-effects", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:surface-effects", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "938ebe0170845a10fcfdcce86e42d58a0215b5ac8b89d3d4977a02afc260cd5b"}, "purpose": "Why does curvature change the pressure balance at an interface?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "938ebe0170845a10fcfdcce86e42d58a0215b5ac8b89d3d4977a02afc260cd5b", "status": "draft", "title": "Surface effects", "topics": ["mathematics", "thermodynamics", "surface effects"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Surface effects

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:surface-effects; revision 0.1.0-draft. Setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference. Expression: $\Delta p=p_{\mathrm{inside}}-p_{\mathrm{outside}}=2\gamma/r$. Conditions required for a defined value (a case may test their violation): One static convex spherical interface with uniform surface tension. Gravity, electric stress and viscous motion are neglected. A two-interface soap bubble is not the object modeled here. Scope: The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.

## Schema Version

0.1.0

## Id

math:concept:surface-effects

## Slug

surface-effects

## Type

concept

## Title

Surface effects

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-10T00:00:00Z

## Review

- mathematics: Original offline guided introduction; independent review pending.
- history: No online research or priority verification performed.
- interaction: Guided-stage navigation; not an executable quantitative model of the subject.

## Source Policy

Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.

## Aliases

- surface effects

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why does curvature change the pressure balance at an interface?

## Meaning

Surface tension couples interface curvature to pressure difference. For a static spherical interface with uniform tension, the inside pressure exceeds the outside pressure by twice the surface tension divided by radius. Geometry and interface count are essential assumptions.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:signed-accumulation
  - math:concept:gibbs-free-energy
- depth:
  []

## Definition

- setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference.
- formal latex: \Delta p=p_{\mathrm{inside}}-p_{\mathrm{outside}}=2\gamma/r
- signature:
  - \Delta p: inside-minus-outside pressure
  - \gamma: uniform surface tension
  - r: positive spherical interface radius
- conditions:
  - One static convex spherical interface with uniform surface tension.
  - Gravity, electric stress and viscous motion are neglected.
  - A two-interface soap bubble is not the object modeled here.
- domain notes: The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:surface-effects

## Grammar

- pronunciation: Surface effects
- expression latex: \Delta p=p_{\mathrm{inside}}-p_{\mathrm{outside}}=2\gamma/r
- formation rule: Surface tension couples interface curvature to pressure difference. For a static spherical interface with uniform tension, the inside pressure exceeds the outside pressure by twice the surface tension divided by radius. Geometry and interface count are essential assumptions.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \Delta p
    - role: inside-minus-outside pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \gamma
    - role: uniform surface tension
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r
    - role: positive spherical interface radius
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:surface-effects:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \Delta p=p_{\mathrm{inside}}-p_{\mathrm{outside}}=2\gamma/r
      - scope ref: scope:surface-effects
  - scopes:
    - Item:
      - id: scope:surface-effects
      - kind: guidedConcept
      - domain condition: One static convex spherical interface with uniform surface tension. Gravity, electric stress and viscous motion are neglected. A two-interface soap bubble is not the object modeled here.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: A sphere has two equal principal curvature radii.
  - status: author-derived guided explanation; review pending
  - conditions: One static convex spherical interface with uniform surface tension. Gravity, electric stress and viscous motion are neglected. A two-interface soap bubble is not the object modeled here.
  - derivation: 1/r+1/r=2/r
- Item:
  - claim: Uniform tension scales the summed curvature.
  - status: author-derived guided explanation; review pending
  - conditions: One static convex spherical interface with uniform surface tension. Gravity, electric stress and viscous motion are neglected. A two-interface soap bubble is not the object modeled here.
  - derivation: \gamma(2/r)
- Item:
  - claim: The convex inside pressure exceeds the outside pressure.
  - status: author-derived guided explanation; review pending
  - conditions: One static convex spherical interface with uniform surface tension. Gravity, electric stress and viscous motion are neglected. A two-interface soap bubble is not the object modeled here.
  - derivation: \Delta p=2\gamma/r

## Examples

- Item:
  - id: math:example:surface-effects:case-1
  - title: One-interface sphere, radius 1 mm
  - role: original_guided_example
  - question: One-interface sphere, radius 1 mm
  - setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical static convex spherical interface: surface tension γ=0.05 N/m, radius r=1 mm=0.001 m; one interface.
  - inputs:
    - description: Hypothetical static convex spherical interface: surface tension γ=0.05 N/m, radius r=1 mm=0.001 m; one interface.
  - steps:
    - Item:
      - index: 1
      - expression: 2\gamma=2(0.05)=0.1
      - reason: Use the one-spherical-interface Laplace numerator in N/m.
    - Item:
      - index: 2
      - expression: \Delta p=0.1/0.001\approx100
      - reason: Divide by radius in meters to obtain pressure in N/m².
  - result:
    - conclusion: Inside-minus-outside pressure ≈100 Pa.
  - interpretation: A smaller curvature radius requires a larger pressure difference in this idealized static model. A two-interface soap film would require a different expression.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Inside-minus-outside pressure ≈100 Pa.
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
- Item:
  - id: math:example:surface-effects:case-2
  - title: One-interface sphere, radius 2 mm
  - role: original_guided_example
  - question: One-interface sphere, radius 2 mm
  - setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical static convex spherical interface: surface tension γ=0.05 N/m, radius r=2 mm=0.002 m; one interface.
  - inputs:
    - description: Hypothetical static convex spherical interface: surface tension γ=0.05 N/m, radius r=2 mm=0.002 m; one interface.
  - steps:
    - Item:
      - index: 1
      - expression: 2\gamma=2(0.05)=0.1
      - reason: Use the one-spherical-interface Laplace numerator in N/m.
    - Item:
      - index: 2
      - expression: \Delta p=0.1/0.002\approx50
      - reason: Divide by radius in meters to obtain pressure in N/m².
  - result:
    - conclusion: Inside-minus-outside pressure ≈50 Pa.
  - interpretation: A smaller curvature radius requires a larger pressure difference in this idealized static model. A two-interface soap film would require a different expression.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Inside-minus-outside pressure ≈50 Pa.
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
- Item:
  - id: math:example:surface-effects:case-3
  - title: One-interface sphere, radius 3 mm
  - role: original_guided_example
  - question: One-interface sphere, radius 3 mm
  - setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical static convex spherical interface: surface tension γ=0.05 N/m, radius r=3 mm=0.003 m; one interface.
  - inputs:
    - description: Hypothetical static convex spherical interface: surface tension γ=0.05 N/m, radius r=3 mm=0.003 m; one interface.
  - steps:
    - Item:
      - index: 1
      - expression: 2\gamma=2(0.05)=0.1
      - reason: Use the one-spherical-interface Laplace numerator in N/m.
    - Item:
      - index: 2
      - expression: \Delta p=0.1/0.003\approx33.3333
      - reason: Divide by radius in meters to obtain pressure in N/m².
  - result:
    - conclusion: Inside-minus-outside pressure ≈33.3333 Pa.
  - interpretation: A smaller curvature radius requires a larger pressure difference in this idealized static model. A two-interface soap film would require a different expression.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Inside-minus-outside pressure ≈33.3333 Pa.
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
- Item:
  - id: math:example:surface-effects:case-4
  - title: Infer a radius from a pressure difference
  - role: original_guided_example
  - question: Infer a radius from a pressure difference
  - setting: A fictional single-interface droplet comparison holds surface tension fixed while radius changes, so curvature maps directly into a pressure difference.
  - assumptions:
    - Use exactly the stated case givens: One static spherical interface with γ=0.05 N/m has supplied inside-minus-outside Δp=40 Pa.
  - inputs:
    - description: One static spherical interface with γ=0.05 N/m has supplied inside-minus-outside Δp=40 Pa.
  - steps:
    - Item:
      - index: 1
      - expression: r=2\gamma/\Delta p
      - reason: Invert the one-interface Laplace formula.
    - Item:
      - index: 2
      - expression: r=0.10/40=0.0025\ \mathrm m
      - reason: Use SI units before converting the radius.
  - result:
    - conclusion: Radius 2.5 mm in the assumed spherical model.
  - interpretation: The inverse radius requires the one-interface geometry and supplied uniform surface tension.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Radius 2.5 mm in the assumed spherical model.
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
- Item:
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

## Glossary

- Item:
  - id: local-surface-effects-surface-tension
  - title: Surface tension
  - definition: Interfacial free-energy cost per area, also expressed as force per length in the simple equilibrium interface model.
  - example: The assigned value 0.05 N/m scales the curvature pressure.
  - symbols:
    []
- Item:
  - id: local-surface-effects-laplace-jump
  - title: Laplace pressure jump
  - definition: A pressure difference associated with interface curvature and surface tension.
  - example: A one-interface sphere uses Δp=2γ/r.
  - symbols:
    []
- Item:
  - id: local-surface-effects-principal-curvature
  - title: Principal curvature
  - definition: One of the two independent local curvatures of a surface.
  - example: A sphere has equal principal curvatures 1/r.
  - symbols:
    []

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:signed-accumulation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:gibbs-free-energy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: Why does curvature change the pressure balance at an interface?
  - answer: Surface tension couples interface curvature to pressure difference. For a static spherical interface with uniform tension, the inside pressure exceeds the outside pressure by twice the surface tension divided by radius. Geometry and interface count are essential assumptions.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: One-interface sphere, radius 1 mm
  - mapping: A smaller curvature radius requires a larger pressure difference in this idealized static model. A two-interface soap film would require a different expression.
  - limitations: The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.
  - evidence kind: constructed_example
  - example ref: math:example:surface-effects:case-1
- Item:
  - context: One-interface sphere, radius 2 mm
  - mapping: A smaller curvature radius requires a larger pressure difference in this idealized static model. A two-interface soap film would require a different expression.
  - limitations: The calculation is not a droplet-stability, wetting, capillarity or real-fluid design analysis.
  - evidence kind: constructed_example
  - example ref: math:example:surface-effects:case-2

## Source Refs

- source:local-completion:surface-effects

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:surface-effects. [Original offline authoring: Surface effects](). Locator: content/planning/local-physical-completion.json · surface-effects. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
