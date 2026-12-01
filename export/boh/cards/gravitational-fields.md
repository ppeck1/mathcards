---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:gravitational-fields", "id": "math:concept:gravitational-fields", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:gravitational-fields", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7c2b40cd10016fa318cb3d3dc9da5bdf74a2e98bb0e987f51fc1bbb2263e01d4"}, "purpose": "How does a height coordinate become energy and force?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7c2b40cd10016fa318cb3d3dc9da5bdf74a2e98bb0e987f51fc1bbb2263e01d4", "status": "draft", "title": "Gravitational fields", "topics": ["mathematics", "physics", "gravitational fields"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Gravitational fields

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:gravitational-fields; revision 0.1.0-draft. Setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope. Expression: $\phi(z)=gz,\qquad U=m\phi,\qquad F_z=-mg$. Conditions required for a defined value (a case may test their violation): Local uniform field with a declared potential zero and upward z coordinate. The object is modeled as a point mass for this energy comparison. Changes of g with position are neglected. Scope: This local model is not a global inverse-square orbit or planetary-gravity calculation.

## Schema Version

0.1.0

## Id

math:concept:gravitational-fields

## Slug

gravitational-fields

## Type

concept

## Title

Gravitational fields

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

- gravitational fields

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

How does a height coordinate become energy and force?

## Meaning

A gravitational potential assigns energy per unit mass to position. In a local uniform field, potential rises linearly with upward height and the force points toward lower potential; only potential differences affect work.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope.
- formal latex: \phi(z)=gz,\qquad U=m\phi,\qquad F_z=-mg
- signature:
  - \phi: gravitational potential energy per unit mass
  - g: positive magnitude of local downward gravitational acceleration
  - z: upward height relative to a reference
  - m: object mass
  - U: gravitational potential energy
  - F z: force component along the upward coordinate
- conditions:
  - Local uniform field with a declared potential zero and upward z coordinate.
  - The object is modeled as a point mass for this energy comparison.
  - Changes of g with position are neglected.
- domain notes: This local model is not a global inverse-square orbit or planetary-gravity calculation.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:gravitational-fields

## Grammar

- pronunciation: Gravitational fields
- expression latex: \phi(z)=gz,\qquad U=m\phi,\qquad F_z=-mg
- formation rule: A gravitational potential assigns energy per unit mass to position. In a local uniform field, potential rises linearly with upward height and the force points toward lower potential; only potential differences affect work.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \phi
    - role: gravitational potential energy per unit mass
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: g
    - role: positive magnitude of local downward gravitational acceleration
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: z
    - role: upward height relative to a reference
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: object mass
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U
    - role: gravitational potential energy
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F_z
    - role: force component along the upward coordinate
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:gravitational-fields:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \phi(z)=gz,\qquad U=m\phi,\qquad F_z=-mg
      - scope ref: scope:gravitational-fields
  - scopes:
    - Item:
      - id: scope:gravitational-fields
      - kind: guidedConcept
      - domain condition: Local uniform field with a declared potential zero and upward z coordinate. The object is modeled as a point mass for this energy comparison. Changes of g with position are neglected.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This local model is not a global inverse-square orbit or planetary-gravity calculation.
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
  - claim: Potential differences use a declared spatial coordinate.
  - status: author-derived guided explanation; review pending
  - conditions: Local uniform field with a declared potential zero and upward z coordinate. The object is modeled as a point mass for this energy comparison. Changes of g with position are neglected.
  - derivation: \phi(z)-\phi(0)=gz
- Item:
  - claim: Multiply energy per mass by the mass.
  - status: author-derived guided explanation; review pending
  - conditions: Local uniform field with a declared potential zero and upward z coordinate. The object is modeled as a point mass for this energy comparison. Changes of g with position are neglected.
  - derivation: U=m\phi
- Item:
  - claim: Force points opposite the potential gradient.
  - status: author-derived guided explanation; review pending
  - conditions: Local uniform field with a declared potential zero and upward z coordinate. The object is modeled as a point mass for this energy comparison. Changes of g with position are neglected.
  - derivation: F_z=-dU/dz=-mg

## Examples

- Item:
  - id: math:example:gravitational-fields:case-1
  - title: Height 1 m
  - role: original_guided_example
  - question: Height 1 m
  - setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope.
  - assumptions:
    - Use exactly the stated case givens: Assigned local uniform gravitational field g=10 m/s² downward; reference potential at z=0; object mass m=2 kg; z=1 m upward.
  - inputs:
    - description: Assigned local uniform gravitational field g=10 m/s² downward; reference potential at z=0; object mass m=2 kg; z=1 m upward.
  - steps:
    - Item:
      - index: 1
      - expression: \phi=gz=10(1)=10
      - reason: Compute potential energy per mass in J/kg.
    - Item:
      - index: 2
      - expression: U=m\phi=2(10)=20
      - reason: Scale the specific potential by object mass.
  - result:
    - conclusion: Potential φ=10 J/kg; energy U=20 J.
  - interpretation: The local downward force is −mg=−20 N along the upward coordinate. Adding a constant to the potential would not change this force.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Potential φ=10 J/kg; energy U=20 J.
  - limits: This local model is not a global inverse-square orbit or planetary-gravity calculation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Local uniform field with a declared potential zero and upward z coordinate.
    - The object is modeled as a point mass for this energy comparison.
    - Changes of g with position are neglected.
- Item:
  - id: math:example:gravitational-fields:case-2
  - title: Height 2 m
  - role: original_guided_example
  - question: Height 2 m
  - setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope.
  - assumptions:
    - Use exactly the stated case givens: Assigned local uniform gravitational field g=10 m/s² downward; reference potential at z=0; object mass m=2 kg; z=2 m upward.
  - inputs:
    - description: Assigned local uniform gravitational field g=10 m/s² downward; reference potential at z=0; object mass m=2 kg; z=2 m upward.
  - steps:
    - Item:
      - index: 1
      - expression: \phi=gz=10(2)=20
      - reason: Compute potential energy per mass in J/kg.
    - Item:
      - index: 2
      - expression: U=m\phi=2(20)=40
      - reason: Scale the specific potential by object mass.
  - result:
    - conclusion: Potential φ=20 J/kg; energy U=40 J.
  - interpretation: The local downward force is −mg=−20 N along the upward coordinate. Adding a constant to the potential would not change this force.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Potential φ=20 J/kg; energy U=40 J.
  - limits: This local model is not a global inverse-square orbit or planetary-gravity calculation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Local uniform field with a declared potential zero and upward z coordinate.
    - The object is modeled as a point mass for this energy comparison.
    - Changes of g with position are neglected.
- Item:
  - id: math:example:gravitational-fields:case-3
  - title: Height 3 m
  - role: original_guided_example
  - question: Height 3 m
  - setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope.
  - assumptions:
    - Use exactly the stated case givens: Assigned local uniform gravitational field g=10 m/s² downward; reference potential at z=0; object mass m=2 kg; z=3 m upward.
  - inputs:
    - description: Assigned local uniform gravitational field g=10 m/s² downward; reference potential at z=0; object mass m=2 kg; z=3 m upward.
  - steps:
    - Item:
      - index: 1
      - expression: \phi=gz=10(3)=30
      - reason: Compute potential energy per mass in J/kg.
    - Item:
      - index: 2
      - expression: U=m\phi=2(30)=60
      - reason: Scale the specific potential by object mass.
  - result:
    - conclusion: Potential φ=30 J/kg; energy U=60 J.
  - interpretation: The local downward force is −mg=−20 N along the upward coordinate. Adding a constant to the potential would not change this force.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Potential φ=30 J/kg; energy U=60 J.
  - limits: This local model is not a global inverse-square orbit or planetary-gravity calculation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Local uniform field with a declared potential zero and upward z coordinate.
    - The object is modeled as a point mass for this energy comparison.
    - Changes of g with position are neglected.
- Item:
  - id: math:example:gravitational-fields:case-4
  - title: Recover mass from an energy difference
  - role: original_guided_example
  - question: Recover mass from an energy difference
  - setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope.
  - assumptions:
    - Use exactly the stated case givens: Local assigned g=10 m/s²; lifting a point object by 3 m changes its potential energy by 60 J.
  - inputs:
    - description: Local assigned g=10 m/s²; lifting a point object by 3 m changes its potential energy by 60 J.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta\phi=g\Delta z=10(3)=30\ \mathrm{J/kg}
      - reason: Compute potential difference independent of object mass.
    - Item:
      - index: 2
      - expression: m=\Delta U/\Delta\phi=60/30=2\ \mathrm{kg}
      - reason: Invert the energy-per-mass relation.
  - result:
    - conclusion: Object mass 2 kg in this local model.
  - interpretation: The calculation uses potential differences, so an additive potential zero does not matter.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Object mass 2 kg in this local model.
  - limits: This local model is not a global inverse-square orbit or planetary-gravity calculation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Local uniform field with a declared potential zero and upward z coordinate.
    - The object is modeled as a point mass for this energy comparison.
    - Changes of g with position are neglected.
- Item:
  - id: math:example:gravitational-fields:case-5
  - title: Change the potential zero
  - role: original_guided_example
  - question: Change the potential zero
  - setting: A fictional two-kilogram object is compared at several heights in an assigned local uniform field. Height feeds specific potential, then energy, while the force direction follows the negative slope.
  - assumptions:
    - Use exactly the stated case givens: Let φ(z)=10z J/kg and define φ′(z)=10z+100 J/kg; object mass is 2 kg.
  - inputs:
    - description: Let φ(z)=10z J/kg and define φ′(z)=10z+100 J/kg; object mass is 2 kg.
  - steps:
    - Item:
      - index: 1
      - expression: d\phi^\prime/dz=d\phi/dz=10
      - reason: An additive constant does not alter the gradient.
    - Item:
      - index: 2
      - expression: F_z=-m\,d\phi^\prime/dz=-2(10)=-20\ \mathrm N
      - reason: Both references produce the same downward force.
  - result:
    - conclusion: Force is unchanged, while every energy value shifts by 200 J.
  - interpretation: Absolute potential values are reference dependent; forces and energy differences are not.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Force is unchanged, while every energy value shifts by 200 J.
  - limits: This local model is not a global inverse-square orbit or planetary-gravity calculation.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Local uniform field with a declared potential zero and upward z coordinate.
    - The object is modeled as a point mass for this energy comparison.
    - Changes of g with position are neglected.

## Glossary

- Item:
  - id: local-gravitational-fields-specific-potential
  - title: Specific gravitational potential
  - definition: Gravitational potential energy divided by the affected mass.
  - example: At 2 m in a 10 m/s² field, φ=20 J/kg.
  - symbols:
    []
- Item:
  - id: local-gravitational-fields-potential-zero
  - title: Potential reference zero
  - definition: An arbitrary additive reference for a potential without changing its gradient.
  - example: Choosing φ=0 at the floor fixes energies but not forces.
  - symbols:
    []
- Item:
  - id: local-gravitational-fields-uniform-gravity
  - title: Uniform gravitational field
  - definition: An approximation with constant acceleration vector over the region.
  - example: The toy field keeps g=10 m/s² at every displayed height.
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

[]

## Interactive

- component id: component:gravitational-fields
- renderer id: gravitational-fields-visual-model
- renderer version: 1
- model id: gravitational-fields-visual-model
- model revision: 1
- expression id: ast:gravitational-fields:expression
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
      - case-1: Height 1 m
      - case-2: Height 2 m
      - case-3: Height 3 m
      - case-4: Recover mass from an energy difference
      - case-5: Change the potential zero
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
  - This local model is not a global inverse-square orbit or planetary-gravity calculation.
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
  - prompt: How does a height coordinate become energy and force?
  - answer: A gravitational potential assigns energy per unit mass to position. In a local uniform field, potential rises linearly with upward height and the force points toward lower potential; only potential differences affect work.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Height 1 m
  - mapping: The local downward force is −mg=−20 N along the upward coordinate. Adding a constant to the potential would not change this force.
  - limitations: This local model is not a global inverse-square orbit or planetary-gravity calculation.
  - evidence kind: constructed_example
  - example ref: math:example:gravitational-fields:case-1
- Item:
  - context: Height 2 m
  - mapping: The local downward force is −mg=−20 N along the upward coordinate. Adding a constant to the potential would not change this force.
  - limitations: This local model is not a global inverse-square orbit or planetary-gravity calculation.
  - evidence kind: constructed_example
  - example ref: math:example:gravitational-fields:case-2

## Source Refs

- source:local-completion:gravitational-fields

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:gravitational-fields. [Original offline authoring: Gravitational fields](). Locator: content/planning/local-physical-completion.json · gravitational-fields. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
