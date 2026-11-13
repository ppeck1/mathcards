---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:centrifugal-fields", "id": "math:concept:centrifugal-fields", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:centrifugal-fields", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "55898d2e588ae16006832b4728d25139cc83e41c93c3b58616de3fcb7e8b8448"}, "purpose": "Why is the rotating-frame effective potential lower farther from the axis?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "55898d2e588ae16006832b4728d25139cc83e41c93c3b58616de3fcb7e8b8448", "status": "draft", "title": "Centrifugal fields", "topics": ["mathematics", "physics", "centrifugal fields"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Centrifugal fields

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:centrifugal-fields; revision 0.1.0-draft. Setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential. Expression: $a_{\mathrm{cf}}=\Omega^2r,\qquad \phi_{\mathrm{cf}}=-\tfrac12\Omega^2r^2$. Conditions required for a defined value (a case may test their violation): Uniform frame angular speed and a fixed rotation axis. The potential describes the centrifugal contribution only. Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential. Scope: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.

## Schema Version

0.1.0

## Id

math:concept:centrifugal-fields

## Slug

centrifugal-fields

## Type

concept

## Title

Centrifugal fields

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

- centrifugal fields

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why is the rotating-frame effective potential lower farther from the axis?

## Meaning

A uniformly rotating reference frame includes a centrifugal apparent acceleration pointing away from its axis. For fixed angular speed, this field has a negative quadratic effective potential per unit mass; its negative radial gradient gives the outward acceleration.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:gravitational-fields
- depth:
  []

## Definition

- setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential.
- formal latex: a_{\mathrm{cf}}=\Omega^2r,\qquad \phi_{\mathrm{cf}}=-\tfrac12\Omega^2r^2
- signature:
  - a {\mathrm{cf}}: outward centrifugal apparent acceleration
  - \Omega: constant frame angular speed
  - r: distance from the rotation axis
  - \phi {\mathrm{cf}}: centrifugal effective potential per unit mass
- conditions:
  - Uniform frame angular speed and a fixed rotation axis.
  - The potential describes the centrifugal contribution only.
  - Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
- domain notes: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:centrifugal-fields

## Grammar

- pronunciation: Centrifugal fields
- expression latex: a_{\mathrm{cf}}=\Omega^2r,\qquad \phi_{\mathrm{cf}}=-\tfrac12\Omega^2r^2
- formation rule: A uniformly rotating reference frame includes a centrifugal apparent acceleration pointing away from its axis. For fixed angular speed, this field has a negative quadratic effective potential per unit mass; its negative radial gradient gives the outward acceleration.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: a_{\mathrm{cf}}
    - role: outward centrifugal apparent acceleration
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Omega
    - role: constant frame angular speed
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r
    - role: distance from the rotation axis
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \phi_{\mathrm{cf}}
    - role: centrifugal effective potential per unit mass
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:centrifugal-fields:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a_{\mathrm{cf}}=\Omega^2r,\qquad \phi_{\mathrm{cf}}=-\tfrac12\Omega^2r^2
      - scope ref: scope:centrifugal-fields
  - scopes:
    - Item:
      - id: scope:centrifugal-fields
      - kind: guidedConcept
      - domain condition: Uniform frame angular speed and a fixed rotation axis. The potential describes the centrifugal contribution only. Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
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
  - claim: The frame angular speed fixes the apparent field.
  - status: author-derived guided explanation; review pending
  - conditions: Uniform frame angular speed and a fixed rotation axis. The potential describes the centrifugal contribution only. Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
  - derivation: \Omega=\text{constant}
- Item:
  - claim: Apparent acceleration grows linearly with radius.
  - status: author-derived guided explanation; review pending
  - conditions: Uniform frame angular speed and a fixed rotation axis. The potential describes the centrifugal contribution only. Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
  - derivation: a_{\mathrm{cf}}=\Omega^2r
- Item:
  - claim: Its negative slope produces the outward acceleration.
  - status: author-derived guided explanation; review pending
  - conditions: Uniform frame angular speed and a fixed rotation axis. The potential describes the centrifugal contribution only. Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
  - derivation: -d\phi_{\mathrm{cf}}/dr=\Omega^2r

## Examples

- Item:
  - id: math:example:centrifugal-fields:case-1
  - title: Rotating-frame radius 0.5 m
  - role: original_guided_example
  - question: Rotating-frame radius 0.5 m
  - setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential.
  - assumptions:
    - Use exactly the stated case givens: Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=0.5 m, effective centrifugal potential zero on axis.
  - inputs:
    - description: Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=0.5 m, effective centrifugal potential zero on axis.
  - steps:
    - Item:
      - index: 1
      - expression: a_{\mathrm{cf}}=\Omega^2r=4(0.5)=2
      - reason: Calculate the apparent outward acceleration in the rotating frame.
    - Item:
      - index: 2
      - expression: \phi_{\mathrm{cf}}=-\tfrac12(4)(0.5)^2=-0.5
      - reason: Integrate the negative radial gradient to obtain potential per unit mass.
  - result:
    - conclusion: Apparent outward acceleration 2 m/s²; effective potential -0.5 J/kg.
  - interpretation: Centrifugal force is a frame-dependent apparent force. In an inertial frame, circular motion instead requires an inward centripetal acceleration supplied by interactions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Apparent outward acceleration 2 m/s²; effective potential -0.5 J/kg.
  - limits: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Uniform frame angular speed and a fixed rotation axis.
    - The potential describes the centrifugal contribution only.
    - Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
- Item:
  - id: math:example:centrifugal-fields:case-2
  - title: Rotating-frame radius 1 m
  - role: original_guided_example
  - question: Rotating-frame radius 1 m
  - setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential.
  - assumptions:
    - Use exactly the stated case givens: Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=1 m, effective centrifugal potential zero on axis.
  - inputs:
    - description: Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=1 m, effective centrifugal potential zero on axis.
  - steps:
    - Item:
      - index: 1
      - expression: a_{\mathrm{cf}}=\Omega^2r=4(1)=4
      - reason: Calculate the apparent outward acceleration in the rotating frame.
    - Item:
      - index: 2
      - expression: \phi_{\mathrm{cf}}=-\tfrac12(4)(1)^2=-2
      - reason: Integrate the negative radial gradient to obtain potential per unit mass.
  - result:
    - conclusion: Apparent outward acceleration 4 m/s²; effective potential -2 J/kg.
  - interpretation: Centrifugal force is a frame-dependent apparent force. In an inertial frame, circular motion instead requires an inward centripetal acceleration supplied by interactions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Apparent outward acceleration 4 m/s²; effective potential -2 J/kg.
  - limits: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Uniform frame angular speed and a fixed rotation axis.
    - The potential describes the centrifugal contribution only.
    - Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
- Item:
  - id: math:example:centrifugal-fields:case-3
  - title: Rotating-frame radius 1.5 m
  - role: original_guided_example
  - question: Rotating-frame radius 1.5 m
  - setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential.
  - assumptions:
    - Use exactly the stated case givens: Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=1.5 m, effective centrifugal potential zero on axis.
  - inputs:
    - description: Uniformly rotating frame with angular speed Ω=2 rad/s, radial coordinate r=1.5 m, effective centrifugal potential zero on axis.
  - steps:
    - Item:
      - index: 1
      - expression: a_{\mathrm{cf}}=\Omega^2r=4(1.5)=6
      - reason: Calculate the apparent outward acceleration in the rotating frame.
    - Item:
      - index: 2
      - expression: \phi_{\mathrm{cf}}=-\tfrac12(4)(1.5)^2=-4.5
      - reason: Integrate the negative radial gradient to obtain potential per unit mass.
  - result:
    - conclusion: Apparent outward acceleration 6 m/s²; effective potential -4.5 J/kg.
  - interpretation: Centrifugal force is a frame-dependent apparent force. In an inertial frame, circular motion instead requires an inward centripetal acceleration supplied by interactions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Apparent outward acceleration 6 m/s²; effective potential -4.5 J/kg.
  - limits: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Uniform frame angular speed and a fixed rotation axis.
    - The potential describes the centrifugal contribution only.
    - Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
- Item:
  - id: math:example:centrifugal-fields:case-4
  - title: Infer the angular speed
  - role: original_guided_example
  - question: Infer the angular speed
  - setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential.
  - assumptions:
    - Use exactly the stated case givens: Assigned rotating frame has outward apparent acceleration 8 m/s² at radius 2 m.
  - inputs:
    - description: Assigned rotating frame has outward apparent acceleration 8 m/s² at radius 2 m.
  - steps:
    - Item:
      - index: 1
      - expression: \Omega^2=a_{\mathrm{cf}}/r=8/2=4
      - reason: Invert the radius-to-acceleration relation.
    - Item:
      - index: 2
      - expression: |\Omega|=\sqrt4=2\ \mathrm{rad/s}
      - reason: Take the magnitude; acceleration alone does not select rotation direction.
  - result:
    - conclusion: Angular-speed magnitude 2 rad/s.
  - interpretation: Both opposite rotation senses have the same centrifugal acceleration magnitude because the relation depends on Ω².
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Angular-speed magnitude 2 rad/s.
  - limits: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Uniform frame angular speed and a fixed rotation axis.
    - The potential describes the centrifugal contribution only.
    - Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.
- Item:
  - id: math:example:centrifugal-fields:case-5
  - title: Check the potential gradient
  - role: original_guided_example
  - question: Check the potential gradient
  - setting: A hypothetical rotating-coordinate map holds angular speed fixed and compares radius with apparent acceleration and effective potential.
  - assumptions:
    - Use exactly the stated case givens: At Ω=2 rad/s, compare effective potentials at r=1 and r=2 m.
  - inputs:
    - description: At Ω=2 rad/s, compare effective potentials at r=1 and r=2 m.
  - steps:
    - Item:
      - index: 1
      - expression: \phi_{\mathrm{cf}}(2)-\phi_{\mathrm{cf}}(1)=-8-(-2)=-6\ \mathrm{J/kg}
      - reason: The effective potential decreases outward.
    - Item:
      - index: 2
      - expression: \int_1^2a_{\mathrm{cf}}\,dr=\int_1^2 4r\,dr=6\ \mathrm{J/kg}
      - reason: The outward apparent-field work per mass is minus that potential change.
  - result:
    - conclusion: Effective potential drops 6 J/kg, matching +6 J/kg apparent-field work.
  - interpretation: This is a rotating-coordinate work relation; it does not assert that a new physical interaction supplies free energy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Effective potential drops 6 J/kg, matching +6 J/kg apparent-field work.
  - limits: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Uniform frame angular speed and a fixed rotation axis.
    - The potential describes the centrifugal contribution only.
    - Coriolis acceleration for motion relative to the rotating frame is not included in this scalar potential.

## Glossary

- Item:
  - id: local-centrifugal-fields-centrifugal-apparent
  - title: Centrifugal apparent force
  - definition: A frame-dependent outward inertial term in rotating coordinates.
  - example: At fixed Ω its acceleration is Ω²r.
  - symbols:
    []
- Item:
  - id: local-centrifugal-fields-centripetal
  - title: Centripetal acceleration
  - definition: The inward acceleration associated with curved circular motion in an inertial description.
  - example: An actual interaction must supply inward acceleration for circular motion.
  - symbols:
    []
- Item:
  - id: local-centrifugal-fields-rotating-effective-potential
  - title: Rotating-frame effective potential
  - definition: A potential used to represent conservative apparent-force contributions in a specified rotating frame.
  - example: The centrifugal part is −Ω²r²/2 per unit mass.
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
  - target: math:concept:gravitational-fields
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:centrifugal-fields
- renderer id: centrifugal-fields-visual-model
- renderer version: 1
- model id: centrifugal-fields-visual-model
- model revision: 1
- expression id: ast:centrifugal-fields:expression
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
      - case-1: Rotating-frame radius 0.5 m
      - case-2: Rotating-frame radius 1 m
      - case-3: Rotating-frame radius 1.5 m
      - case-4: Infer the angular speed
      - case-5: Check the potential gradient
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
  - The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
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
  - prompt: Why is the rotating-frame effective potential lower farther from the axis?
  - answer: A uniformly rotating reference frame includes a centrifugal apparent acceleration pointing away from its axis. For fixed angular speed, this field has a negative quadratic effective potential per unit mass; its negative radial gradient gives the outward acceleration.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Rotating-frame radius 0.5 m
  - mapping: Centrifugal force is a frame-dependent apparent force. In an inertial frame, circular motion instead requires an inward centripetal acceleration supplied by interactions.
  - limitations: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
  - evidence kind: constructed_example
  - example ref: math:example:centrifugal-fields:case-1
- Item:
  - context: Rotating-frame radius 1 m
  - mapping: Centrifugal force is a frame-dependent apparent force. In an inertial frame, circular motion instead requires an inward centripetal acceleration supplied by interactions.
  - limitations: The example is a reference-frame calculation, not a rotating-device design. Other real forces and velocity-dependent apparent terms may also matter.
  - evidence kind: constructed_example
  - example ref: math:example:centrifugal-fields:case-2

## Source Refs

- source:local-completion:centrifugal-fields

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:centrifugal-fields. [Original offline authoring: Centrifugal fields](). Locator: content/planning/local-physical-completion.json · centrifugal-fields. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
