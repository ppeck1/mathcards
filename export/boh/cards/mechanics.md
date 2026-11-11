---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:mechanics", "id": "math:concept:mechanics", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:mechanics", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2942ffc0030f1a92df2447c4a1f34cf942a7384d32471a77c32dbab1ea1be4d2"}, "purpose": "How do force, motion and energy describe the same simple trajectory?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2942ffc0030f1a92df2447c4a1f34cf942a7384d32471a77c32dbab1ea1be4d2", "status": "draft", "title": "Mechanics", "topics": ["mathematics", "physics", "mechanics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Mechanics

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:mechanics; revision 0.1.0-draft. Setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check. Expression: $F=ma,\quad v_f=v_i+a\Delta t,\quad W_{\mathrm{net}}=\Delta K=\tfrac12m(v_f^2-v_i^2)$. Conditions required for a defined value (a case may test their violation): One-dimensional point model, inertial frame and constant positive mass. The numeric paths assume constant net force and nonrelativistic speeds. Only modeled mechanical kinetic energy and net work are compared. Scope: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.

## Schema Version

0.1.0

## Id

math:concept:mechanics

## Slug

mechanics

## Type

concept

## Title

Mechanics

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

- mechanics

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

How do force, motion and energy describe the same simple trajectory?

## Meaning

Classical point-particle mechanics relates net force to acceleration in an inertial frame. For constant mass and a constant one-dimensional net force, velocity and displacement are explicit, and net work matches the change in kinetic energy.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-model
  - math:concept:gravitational-fields
- depth:
  []

## Definition

- setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check.
- formal latex: F=ma,\quad v_f=v_i+a\Delta t,\quad W_{\mathrm{net}}=\Delta K=\tfrac12m(v_f^2-v_i^2)
- signature:
  - F: signed constant net force in one dimension
  - m: constant positive mass
  - a: signed acceleration
  - \Delta t: positive elapsed time
  - \Delta x: signed displacement
  - W {\mathrm{net}}: net mechanical work on the object
  - \Delta K: kinetic-energy change
  - v i: initial signed velocity
  - v f: final signed velocity
- conditions:
  - One-dimensional point model, inertial frame and constant positive mass.
  - The numeric paths assume constant net force and nonrelativistic speeds.
  - Only modeled mechanical kinetic energy and net work are compared.
- domain notes: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:mechanics

## Grammar

- pronunciation: Mechanics
- expression latex: F=ma,\quad v_f=v_i+a\Delta t,\quad W_{\mathrm{net}}=\Delta K=\tfrac12m(v_f^2-v_i^2)
- formation rule: Classical point-particle mechanics relates net force to acceleration in an inertial frame. For constant mass and a constant one-dimensional net force, velocity and displacement are explicit, and net work matches the change in kinetic energy.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: F
    - role: signed constant net force in one dimension
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: constant positive mass
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: signed acceleration
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta t
    - role: positive elapsed time
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta x
    - role: signed displacement
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: W_{\mathrm{net}}
    - role: net mechanical work on the object
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta K
    - role: kinetic-energy change
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: v_i
    - role: initial signed velocity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: v_f
    - role: final signed velocity
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:mechanics:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: F=ma,\quad v_f=v_i+a\Delta t,\quad W_{\mathrm{net}}=\Delta K=\tfrac12m(v_f^2-v_i^2)
      - scope ref: scope:mechanics
  - scopes:
    - Item:
      - id: scope:mechanics
      - kind: guidedConcept
      - domain condition: One-dimensional point model, inertial frame and constant positive mass. The numeric paths assume constant net force and nonrelativistic speeds. Only modeled mechanical kinetic energy and net work are compared.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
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
  - claim: All force contributions must be combined before using F=ma.
  - status: author-derived guided explanation; review pending
  - conditions: One-dimensional point model, inertial frame and constant positive mass. The numeric paths assume constant net force and nonrelativistic speeds. Only modeled mechanical kinetic energy and net work are compared.
  - derivation: a=F/m
- Item:
  - claim: A constant acceleration changes velocity linearly with time.
  - status: author-derived guided explanation; review pending
  - conditions: One-dimensional point model, inertial frame and constant positive mass. The numeric paths assume constant net force and nonrelativistic speeds. Only modeled mechanical kinetic energy and net work are compared.
  - derivation: v_f=v_i+a\Delta t
- Item:
  - claim: The trajectory’s net work equals its kinetic-energy change.
  - status: author-derived guided explanation; review pending
  - conditions: One-dimensional point model, inertial frame and constant positive mass. The numeric paths assume constant net force and nonrelativistic speeds. Only modeled mechanical kinetic energy and net work are compared.
  - derivation: W_{\mathrm{net}}=\Delta K

## Examples

- Item:
  - id: math:example:mechanics:case-1
  - title: Accelerate from rest
  - role: original_guided_example
  - question: Accelerate from rest
  - setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check.
  - assumptions:
    - Use exactly the stated case givens: One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=4 N, initial velocity vi=0 m/s, interval Δt=3 s.
  - inputs:
    - description: One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=4 N, initial velocity vi=0 m/s, interval Δt=3 s.
  - steps:
    - Item:
      - index: 1
      - expression: a=4/2=2,\quad v_f=0+(2)(3)=6
      - reason: Apply net force over mass and the constant-acceleration velocity relation.
    - Item:
      - index: 2
      - expression: \Delta x=0(3)+\tfrac12(2)(3)^2=9,\quad W=F\Delta x=36
      - reason: Compute signed displacement in meters and net work in joules.
  - result:
    - conclusion: Acceleration 2 m/s²; final velocity 6 m/s; net work 36 J = kinetic-energy change 36 J.
  - interpretation: The force is the net modeled force; no individual drive, drag or device structure is inferred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Acceleration 2 m/s²; final velocity 6 m/s; net work 36 J = kinetic-energy change 36 J.
  - limits: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One-dimensional point model, inertial frame and constant positive mass.
    - The numeric paths assume constant net force and nonrelativistic speeds.
    - Only modeled mechanical kinetic energy and net work are compared.
- Item:
  - id: math:example:mechanics:case-2
  - title: A braking net force
  - role: original_guided_example
  - question: A braking net force
  - setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check.
  - assumptions:
    - Use exactly the stated case givens: One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=-4 N, initial velocity vi=6 m/s, interval Δt=2 s.
  - inputs:
    - description: One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=-4 N, initial velocity vi=6 m/s, interval Δt=2 s.
  - steps:
    - Item:
      - index: 1
      - expression: a=-4/2=-2,\quad v_f=6+(-2)(2)=2
      - reason: Apply net force over mass and the constant-acceleration velocity relation.
    - Item:
      - index: 2
      - expression: \Delta x=6(2)+\tfrac12(-2)(2)^2=8,\quad W=F\Delta x=-32
      - reason: Compute signed displacement in meters and net work in joules.
  - result:
    - conclusion: Acceleration -2 m/s²; final velocity 2 m/s; net work -32 J = kinetic-energy change -32 J.
  - interpretation: The force is the net modeled force; no individual drive, drag or device structure is inferred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Acceleration -2 m/s²; final velocity 2 m/s; net work -32 J = kinetic-energy change -32 J.
  - limits: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One-dimensional point model, inertial frame and constant positive mass.
    - The numeric paths assume constant net force and nonrelativistic speeds.
    - Only modeled mechanical kinetic energy and net work are compared.
- Item:
  - id: math:example:mechanics:case-3
  - title: Zero net force
  - role: original_guided_example
  - question: Zero net force
  - setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check.
  - assumptions:
    - Use exactly the stated case givens: One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=0 N, initial velocity vi=3 m/s, interval Δt=2 s.
  - inputs:
    - description: One-dimensional inertial-frame point model: constant mass m=2 kg, constant net force F=0 N, initial velocity vi=3 m/s, interval Δt=2 s.
  - steps:
    - Item:
      - index: 1
      - expression: a=0/2=0,\quad v_f=3+(0)(2)=3
      - reason: Apply net force over mass and the constant-acceleration velocity relation.
    - Item:
      - index: 2
      - expression: \Delta x=3(2)+\tfrac12(0)(2)^2=6,\quad W=F\Delta x=0
      - reason: Compute signed displacement in meters and net work in joules.
  - result:
    - conclusion: Acceleration 0 m/s²; final velocity 3 m/s; net work 0 J = kinetic-energy change 0 J.
  - interpretation: The force is the net modeled force; no individual drive, drag or device structure is inferred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Acceleration 0 m/s²; final velocity 3 m/s; net work 0 J = kinetic-energy change 0 J.
  - limits: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One-dimensional point model, inertial frame and constant positive mass.
    - The numeric paths assume constant net force and nonrelativistic speeds.
    - Only modeled mechanical kinetic energy and net work are compared.
- Item:
  - id: math:example:mechanics:case-4
  - title: Recover a constant net force
  - role: original_guided_example
  - question: Recover a constant net force
  - setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check.
  - assumptions:
    - Use exactly the stated case givens: Constant mass 2 kg changes velocity from 1 to 5 m/s in 2 s in an inertial-frame model.
  - inputs:
    - description: Constant mass 2 kg changes velocity from 1 to 5 m/s in 2 s in an inertial-frame model.
  - steps:
    - Item:
      - index: 1
      - expression: a=(5-1)/2=2\ \mathrm{m/s^2}
      - reason: Recover acceleration from the velocity change.
    - Item:
      - index: 2
      - expression: F=ma=2(2)=4\ \mathrm N
      - reason: Invert the constant-mass Newton relation.
  - result:
    - conclusion: Required constant net force 4 N.
  - interpretation: The result is a net-force requirement in this ideal model, not a real actuator rating.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required constant net force 4 N.
  - limits: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One-dimensional point model, inertial frame and constant positive mass.
    - The numeric paths assume constant net force and nonrelativistic speeds.
    - Only modeled mechanical kinetic energy and net work are compared.
- Item:
  - id: math:example:mechanics:case-5
  - title: An inconsistent force-free claim
  - role: original_guided_example
  - question: An inconsistent force-free claim
  - setting: A fictional two-kilogram point cart has an assigned constant net force over a short interval. The same trajectory feeds both a motion calculation and a work-energy check.
  - assumptions:
    - Use exactly the stated case givens: A constant-mass 2 kg point object is claimed to speed from 1 to 3 m/s with zero net work in an inertial frame.
  - inputs:
    - description: A constant-mass 2 kg point object is claimed to speed from 1 to 3 m/s with zero net work in an inertial frame.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta K=\tfrac12(2)(3^2-1^2)=8\ \mathrm J
      - reason: Compute the stated kinetic-energy increase.
    - Item:
      - index: 2
      - expression: W_{\mathrm{net}}=0\ne\Delta K
      - reason: The work-energy relation rejects the proposed complete ledger.
  - result:
    - conclusion: The claimed model description is inconsistent.
  - interpretation: An omitted interaction, different frame, changing mass or incorrect observation would require a revised model rather than ignoring the mismatch.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The claimed model description is inconsistent.
  - limits: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One-dimensional point model, inertial frame and constant positive mass.
    - The numeric paths assume constant net force and nonrelativistic speeds.
    - Only modeled mechanical kinetic energy and net work are compared.

## Glossary

- Item:
  - id: local-prep-mechanics-inertial-frame
  - title: Inertial reference frame
  - definition: A reference frame in which the stated classical force law applies without extra apparent-force terms.
  - example: The toy cart’s F=ma is asserted in an inertial frame.
  - symbols:
    []
- Item:
  - id: local-prep-mechanics-net-force
  - title: Net force
  - definition: The vector sum of all forces included in the declared model.
  - example: A +4 N net force on 2 kg gives +2 m/s² acceleration.
  - symbols:
    []
- Item:
  - id: local-prep-mechanics-kinetic-energy
  - title: Classical kinetic energy
  - definition: The motion energy mv²/2 for the constant-mass nonrelativistic point model.
  - example: Changing 2 kg from 1 to 3 m/s increases kinetic energy by 8 J.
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
  - target: math:concept:linear-model
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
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

- component id: component:mechanics
- renderer id: mechanics-visual-model
- renderer version: 1
- model id: mechanics-visual-model
- model revision: 1
- expression id: ast:mechanics:expression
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
      - case-1: Accelerate from rest
      - case-2: A braking net force
      - case-3: Zero net force
      - case-4: Recover a constant net force
      - case-5: An inconsistent force-free claim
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
  - This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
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
  - prompt: How do force, motion and energy describe the same simple trajectory?
  - answer: Classical point-particle mechanics relates net force to acceleration in an inertial frame. For constant mass and a constant one-dimensional net force, velocity and displacement are explicit, and net work matches the change in kinetic energy.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Accelerate from rest
  - mapping: The force is the net modeled force; no individual drive, drag or device structure is inferred.
  - limitations: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
  - evidence kind: constructed_example
  - example ref: math:example:mechanics:case-1
- Item:
  - context: A braking net force
  - mapping: The force is the net modeled force; no individual drive, drag or device structure is inferred.
  - limitations: This guide is not a multibody dynamics simulation, structural calculation, apparatus instruction or treatment of relativistic or variable-mass mechanics.
  - evidence kind: constructed_example
  - example ref: math:example:mechanics:case-2

## Source Refs

- source:local-completion:mechanics

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:mechanics. [Original offline authoring: Mechanics](). Locator: content/planning/local-physical-preparation-completion.json · mechanics. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
