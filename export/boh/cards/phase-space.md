---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:phase-space", "id": "math:concept:phase-space", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:phase-space", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7cb5e870bc7aec3f9ecb68a160a905dba07549c85d51f8797f6b1f29c57bbe5f"}, "purpose": "An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity.", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7cb5e870bc7aec3f9ecb68a160a905dba07549c85d51f8797f6b1f29c57bbe5f", "status": "draft", "title": "Phase space: position and velocity", "topics": ["mathematics", "dynamics", "modeling", "phase space"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Phase space: position and velocity

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:phase-space; revision 0.1.0-draft. Setting: An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity. Expression: $\dot x=v,\quad\dot v=-\omega^2x,\quad x(t)=A\cos(\omega t),\quad v(t)=-A\omega\sin(\omega t)$. Conditions required for a defined value (a case may test their violation): The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used. Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s. State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales. For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0. Scope: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.

## Schema Version

0.1.0

## Id

math:concept:phase-space

## Slug

phase-space

## Type

concept

## Title

Phase space: position and velocity

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-11T00:00:00Z

## Review

- mathematics: Original derivation; independent review pending
- history: No sources browsed or priority claims made
- interaction: Implemented quantitative model with independent reference fixtures; device review pending

## Source Policy

Original offline mathematical construction. Finite examples and independent arithmetic fixtures do not certify general theories or establish historical or book-page claims.

## Aliases

- phase space

## Branches

- dynamics
- modeling

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity.

## Meaning

A phase space is a space of complete system states for a declared dynamical model. A harmonic cart needs position x and velocity v; position alone does not determine its future. The phase plane (x,v) has axes with different physical units. For the stated initial state (A,0), x=A cos(ωt) and v=−Aω sin(ωt). The ellipse is a diagram of states, not the physical orbit of a cart moving on a line.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:vector
  - math:concept:continuous-flow
  - math:concept:vector-rotation
- depth:
  []

## Definition

- setting: An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity.
- formal latex: \dot x=v,\quad\dot v=-\omega^2x,\quad x(t)=A\cos(\omega t),\quad v(t)=-A\omega\sin(\omega t)
- signature:
  - t: Elapsed physical time in seconds
  - A: Maximum displacement amplitude in metres
  - ω: Angular frequency in radians per second
  - x(t): Cart position in metres
  - v(t): Signed cart velocity in metres per second
  - Δt: Common comparison look-ahead interval in seconds
- conditions:
  - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
  - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
  - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
  - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
- domain notes: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
- proof status: Definition and original bounded derivations. Finite fixtures are not a proof for arbitrary objects.
- source refs:
  - source:essential-space:phase-space

## Grammar

- pronunciation: Phase space: position and velocity
- expression latex: \dot x=v,\quad\dot v=-\omega^2x,\quad x(t)=A\cos(\omega t),\quad v(t)=-A\omega\sin(\omega t)
- formation rule: A phase space is a space of complete system states for a declared dynamical model. A harmonic cart needs position x and velocity v; position alone does not determine its future. The phase plane (x,v) has axes with different physical units. For the stated initial state (A,0), x=A cos(ωt) and v=−Aω sin(ωt). The ellipse is a diagram of states, not the physical orbit of a cart moving on a line.
- precedence: Use the declared representation, grouping, units and graph conventions before evaluation.
- symbols:
  - Item:
    - token: t
    - role: Elapsed physical time in seconds
    - type: Declared model input or measured mathematical result
  - Item:
    - token: A
    - role: Maximum displacement amplitude in metres
    - type: Declared model input or measured mathematical result
  - Item:
    - token: ω
    - role: Angular frequency in radians per second
    - type: Declared model input or measured mathematical result
  - Item:
    - token: x(t)
    - role: Cart position in metres
    - type: Declared model input or measured mathematical result
  - Item:
    - token: v(t)
    - role: Signed cart velocity in metres per second
    - type: Declared model input or measured mathematical result
  - Item:
    - token: Δt
    - role: Common comparison look-ahead interval in seconds
    - type: Declared model input or measured mathematical result
- ast:
  - id: ast:phase-space:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:time
      - kind: variable
      - type: Declared model input
      - symbol: time
      - scope ref: scope:phase-space
    - Item:
      - id: n:amplitude
      - kind: variable
      - type: Declared model input
      - symbol: amplitude
      - scope ref: scope:phase-space
    - Item:
      - id: n:frequency
      - kind: variable
      - type: Declared model input
      - symbol: frequency
      - scope ref: scope:phase-space
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Bounded mathematical relation
      - ref: \dot x=v,\quad\dot v=-\omega^2x,\quad x(t)=A\cos(\omega t),\quad v(t)=-A\omega\sin(\omega t)
    - Item:
      - id: n:partial-0
      - kind: apply
      - type: Declared model result
      - function: n:rule
      - argument: n:time
    - Item:
      - id: n:partial-1
      - kind: apply
      - type: Declared model result
      - function: n:partial-0
      - argument: n:amplitude
    - Item:
      - id: n:output
      - kind: apply
      - type: Declared model result
      - function: n:partial-1
      - argument: n:frequency
  - scopes:
    - Item:
      - id: scope:phase-space
      - kind: modelExpression
      - free variables:
        - time
        - amplitude
        - frequency
      - external parameters:
        - Fixed basis or graph; stated model laws
      - domain condition: The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used. Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s. State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales. For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
- parse errors:
  - Item:
    - input: Use an unsupported parameter or ignore the declared representation
    - status: model mismatch
    - reason: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
- ast coverage: Typed application outline; the provider implements the bounded relation rather than evaluating formula text.
- output symbol bindings:
  - t: time
  - A: amplitude
  - ω: frequency
  - x(t): output
  - v(t): velocity
  - Δt: lookAhead

## Properties

- Item:
  - claim: Differentiating the exact position gives the displayed velocity.
  - conditions: The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used. Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s. State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales. For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - derivation: \frac{d}{dt}\bigl(A\cos(\omega t)\bigr)=-A\omega\sin(\omega t)
  - status: Original definition or stated-model consequence; independent review pending
  - example ref: math:example:phase-space:case-1
- Item:
  - claim: The two normalized phase coordinates satisfy an ellipse invariant.
  - conditions: The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used. Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s. State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales. For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - derivation: \frac{x^2}{A^2}+\frac{v^2}{A^2\omega^2}=1
  - status: Original definition or stated-model consequence; independent review pending
  - example ref: math:example:phase-space:case-1
- Item:
  - claim: The flow of any state in this harmonic model gives a future position.
  - conditions: The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used. Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s. State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales. For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - derivation: x_+=x\cos(\omega\Delta t)+\frac v\omega\sin(\omega\Delta t)
  - status: Original definition or stated-model consequence; independent review pending
  - example ref: math:example:phase-space:case-1
- Item:
  - claim: Opposite velocities at the same position generally have different futures.
  - conditions: The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used. Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s. State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales. For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - derivation: x_+-\widetilde x_+=\frac{2v}{\omega}\sin(\omega\Delta t)
  - status: Original definition or stated-model consequence; independent review pending
  - example ref: math:example:phase-space:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify source and notation history before making priority assertions.
- reader text: No historical attribution or exact-edition book page was checked offline.

## Connections

- Item:
  - target: math:concept:vector
  - type: uses
  - conditions: Use the linked lesson only under its own declared conditions.
  - reason: Preparation for this bounded mathematical construction.
  - target status: available
  - evidence status: Original editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:continuous-flow
  - type: uses
  - conditions: Use the linked lesson only under its own declared conditions.
  - reason: Preparation for this bounded mathematical construction.
  - target status: available
  - evidence status: Original editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:vector-rotation
  - type: uses
  - conditions: Use the linked lesson only under its own declared conditions.
  - reason: Preparation for this bounded mathematical construction.
  - target status: available
  - evidence status: Original editorial mathematical connection; independent review pending
  - source refs:
    []

## Examples

- Item:
  - id: math:example:phase-space:case-1
  - title: Start at a turning point
  - role: original_worked_derivation
  - question: Start at a turning point
  - setting: An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity.
  - assumptions:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - inputs:
    - time: 0
    - amplitude: 1
    - frequency: 1
  - steps:
    - Item:
      - index: 1
      - expression: A = 1 m; ω = 1 rad/s; t ≈ 0 s; ωt ≈ 0 rad
      - reason: Start from x(0)=A and v(0)=0, then use the stated time and angular frequency.
    - Item:
      - index: 2
      - expression: x ≈ 1 cos(0) ≈ 1 m; v ≈ −1 sin(0) ≈ 0 m/s
      - reason: The displayed decimals are rounded. Positive velocity moves toward increasing rail position; negative velocity moves toward decreasing position.
    - Item:
      - index: 3
      - expression: After 0.25 s: green x ≈ 0.968912 m; opposite-velocity x ≈ 0.968912 m
      - reason: Hold the current position and ω fixed, reverse only v for the comparison, and evolve both states by the same interval.
  - result:
    - approximate: 1
  - interpretation: At this turning point velocity is zero, so the two comparison states coincide.
  - independent check:
    - method: Independent 75-digit Decimal Taylor evaluation of sine and cosine for the harmonic state and its 0.25-second comparison; tools/essential_space_reference.py.
    - expected: 1.0
  - limits: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
  - preset:
    - time: 0
    - amplitude: 1
    - frequency: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
- Item:
  - id: math:example:phase-space:case-2
  - title: Cross the center moving left
  - role: original_worked_derivation
  - question: Cross the center moving left
  - setting: An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity.
  - assumptions:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - inputs:
    - time: 1.5707963267948966
    - amplitude: 1
    - frequency: 1
  - steps:
    - Item:
      - index: 1
      - expression: A = 1 m; ω = 1 rad/s; t ≈ 1.5708 s; ωt ≈ 1.5708 rad
      - reason: Start from x(0)=A and v(0)=0, then use the stated time and angular frequency.
    - Item:
      - index: 2
      - expression: x ≈ 1 cos(1.5708) ≈ 0 m; v ≈ −1 sin(1.5708) ≈ −1 m/s
      - reason: The displayed decimals are rounded. Positive velocity moves toward increasing rail position; negative velocity moves toward decreasing position.
    - Item:
      - index: 3
      - expression: After 0.25 s: green x ≈ −0.247404 m; opposite-velocity x ≈ 0.247404 m
      - reason: Hold the current position and ω fixed, reverse only v for the comparison, and evolve both states by the same interval.
  - result:
    - approximate: 0
  - interpretation: The cart is near the center moving left; reversing its velocity changes the future position from negative to positive.
  - independent check:
    - method: Independent 75-digit Decimal Taylor evaluation of sine and cosine for the harmonic state and its 0.25-second comparison; tools/essential_space_reference.py.
    - expected: 1.9231321691639753e-17
  - limits: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
  - preset:
    - time: 1.5707963267948966
    - amplitude: 1
    - frequency: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
- Item:
  - id: math:example:phase-space:case-3
  - title: Cross the center moving right
  - role: original_worked_derivation
  - question: Cross the center moving right
  - setting: An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity.
  - assumptions:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - inputs:
    - time: 4.71238898038469
    - amplitude: 1
    - frequency: 1
  - steps:
    - Item:
      - index: 1
      - expression: A = 1 m; ω = 1 rad/s; t ≈ 4.71239 s; ωt ≈ 4.71239 rad
      - reason: Start from x(0)=A and v(0)=0, then use the stated time and angular frequency.
    - Item:
      - index: 2
      - expression: x ≈ 1 cos(4.71239) ≈ 0 m; v ≈ −1 sin(4.71239) ≈ 1 m/s
      - reason: The displayed decimals are rounded. Positive velocity moves toward increasing rail position; negative velocity moves toward decreasing position.
    - Item:
      - index: 3
      - expression: After 0.25 s: green x ≈ 0.247404 m; opposite-velocity x ≈ −0.247404 m
      - reason: Hold the current position and ω fixed, reverse only v for the comparison, and evolve both states by the same interval.
  - result:
    - approximate: 0
  - interpretation: The cart is near the same center moving right; its future position is positive, while the opposite-velocity comparison goes left.
  - independent check:
    - method: Independent 75-digit Decimal Taylor evaluation of sine and cosine for the harmonic state and its 0.25-second comparison; tools/essential_space_reference.py.
    - expected: 1.4230603492508073e-16
  - limits: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
  - preset:
    - time: 4.71238898038469
    - amplitude: 1
    - frequency: 1
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
- Item:
  - id: math:example:phase-space:case-4
  - title: A faster, wider motion
  - role: original_worked_derivation
  - question: A faster, wider motion
  - setting: An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity.
  - assumptions:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - inputs:
    - time: 0.7853981633974483
    - amplitude: 2
    - frequency: 2
  - steps:
    - Item:
      - index: 1
      - expression: A = 2 m; ω = 2 rad/s; t ≈ 0.785398 s; ωt ≈ 1.5708 rad
      - reason: Start from x(0)=A and v(0)=0, then use the stated time and angular frequency.
    - Item:
      - index: 2
      - expression: x ≈ 2 cos(1.5708) ≈ 0 m; v ≈ −4 sin(1.5708) ≈ −4 m/s
      - reason: The displayed decimals are rounded. Positive velocity moves toward increasing rail position; negative velocity moves toward decreasing position.
    - Item:
      - index: 3
      - expression: After 0.25 s: green x ≈ −0.958851 m; opposite-velocity x ≈ 0.958851 m
      - reason: Hold the current position and ω fixed, reverse only v for the comparison, and evolve both states by the same interval.
  - result:
    - approximate: 0
  - interpretation: The speed is near −4 m/s at the center. The larger state ellipse uses the unchanged position and velocity scales.
  - independent check:
    - method: Independent 75-digit Decimal Taylor evaluation of sine and cosine for the harmonic state and its 0.25-second comparison; tools/essential_space_reference.py.
    - expected: 3.8462643383279506e-17
  - limits: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
  - preset:
    - time: 0.7853981633974483
    - amplitude: 2
    - frequency: 2
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
- Item:
  - id: math:example:phase-space:case-5
  - title: Small amplitude at the time boundary
  - role: original_worked_derivation
  - question: Small amplitude at the time boundary
  - setting: An ideal harmonic cart slides along one straight rail. Change amplitude, angular frequency and elapsed time. Compare the green state (x,v) with the gold state (x,−v), then compare their positions after the same 0.25 seconds. The rail shows physical position, while the phase plane combines position and velocity.
  - assumptions:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - inputs:
    - time: 8
    - amplitude: 0.25
    - frequency: 0.5
  - steps:
    - Item:
      - index: 1
      - expression: A = 0.25 m; ω = 0.5 rad/s; t ≈ 8 s; ωt ≈ 4 rad
      - reason: Start from x(0)=A and v(0)=0, then use the stated time and angular frequency.
    - Item:
      - index: 2
      - expression: x ≈ 0.25 cos(4) ≈ −0.163411 m; v ≈ −0.125 sin(4) ≈ 0.0946003 m/s
      - reason: The displayed decimals are rounded. Positive velocity moves toward increasing rail position; negative velocity moves toward decreasing position.
    - Item:
      - index: 3
      - expression: After 0.25 s: green x ≈ −0.138547 m; opposite-velocity x ≈ −0.185724 m
      - reason: Hold the current position and ω fixed, reverse only v for the comparison, and evolve both states by the same interval.
  - result:
    - approximate: -0.163411
  - interpretation: At phase 4 radians the cart is left of center but moving toward increasing position. Both control boundaries still follow the declared harmonic model.
  - independent check:
    - method: Independent 75-digit Decimal Taylor evaluation of sine and cosine for the harmonic state and its 0.25-second comparison; tools/essential_space_reference.py.
    - expected: -0.16341090521590299
  - limits: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
  - preset:
    - time: 8
    - amplitude: 0.25
    - frequency: 0.5
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
    - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
    - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
    - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.

## Interactive

- component id: component:phase-space
- renderer id: phase-space-visual-model
- renderer version: 1
- model id: phase-space-visual-model
- model revision: 1
- expression id: ast:phase-space:expression
- interaction status: implemented
- description: A phase space is a space of complete system states for a declared dynamical model. A harmonic cart needs position x and velocity v; position alone does not determine its future. The phase plane (x,v) has axes with different physical units. For the stated initial state (A,0), x=A cos(ωt) and v=−Aω sin(ωt). The ellipse is a diagram of states, not the physical orbit of a cart moving on a line.
- controls:
  - Item:
    - id: time
    - type: number
    - default: 1
    - min: 0
    - max: 8
    - step: 0.02
  - Item:
    - id: amplitude
    - type: number
    - default: 1
    - min: 0.25
    - max: 2
    - step: 0.02
  - Item:
    - id: frequency
    - type: number
    - default: 1
    - min: 0.5
    - max: 2
    - step: 0.02
- expected cases:
  - Item:
    - input:
      - time: 0
      - amplitude: 0.25
      - frequency: 0.5
    - status: valid
    - output: 0.25
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 0.25
      - frequency: 0.5
    - status: valid
    - output: 0.1767766952966369
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 0.25
      - frequency: 0.5
    - status: valid
    - output: 2.980783042290994e-17
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 0.25
      - frequency: 0.5
    - status: valid
    - output: -0.1767766952966369
  - Item:
    - input:
      - time: 8
      - amplitude: 0.25
      - frequency: 0.5
    - status: valid
    - output: -0.16341090521590299
  - Item:
    - input:
      - time: 0
      - amplitude: 0.25
      - frequency: 1
    - status: valid
    - output: 0.25
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 0.25
      - frequency: 1
    - status: valid
    - output: 4.807830422909938e-18
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 0.25
      - frequency: 1
    - status: valid
    - output: -0.25
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 0.25
      - frequency: 1
    - status: valid
    - output: 3.5576508731270184e-17
  - Item:
    - input:
      - time: 8
      - amplitude: 0.25
      - frequency: 1
    - status: valid
    - output: -0.036375008452153385
  - Item:
    - input:
      - time: 0
      - amplitude: 0.25
      - frequency: 2
    - status: valid
    - output: 0.25
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 0.25
      - frequency: 2
    - status: valid
    - output: -0.25
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 0.25
      - frequency: 2
    - status: valid
    - output: 0.25
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 0.25
      - frequency: 2
    - status: valid
    - output: -0.25
  - Item:
    - input:
      - time: 8
      - amplitude: 0.25
      - frequency: 2
    - status: valid
    - output: -0.23941487008084616
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: 0.5
    - status: valid
    - output: 1
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 1
      - frequency: 0.5
    - status: valid
    - output: 0.7071067811865476
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 1
      - frequency: 0.5
    - status: valid
    - output: 1.1923132169163976e-16
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 1
      - frequency: 0.5
    - status: valid
    - output: -0.7071067811865476
  - Item:
    - input:
      - time: 8
      - amplitude: 1
      - frequency: 0.5
    - status: valid
    - output: -0.6536436208636119
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: 1
    - status: valid
    - output: 1
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 1
      - frequency: 1
    - status: valid
    - output: 1.9231321691639753e-17
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 1
      - frequency: 1
    - status: valid
    - output: -1
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 1
      - frequency: 1
    - status: valid
    - output: 1.4230603492508073e-16
  - Item:
    - input:
      - time: 8
      - amplitude: 1
      - frequency: 1
    - status: valid
    - output: -0.14550003380861354
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: 2
    - status: valid
    - output: 1
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 1
      - frequency: 2
    - status: valid
    - output: -1
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 1
      - frequency: 2
    - status: valid
    - output: 1
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 1
      - frequency: 2
    - status: valid
    - output: -1
  - Item:
    - input:
      - time: 8
      - amplitude: 1
      - frequency: 2
    - status: valid
    - output: -0.9576594803233847
  - Item:
    - input:
      - time: 0
      - amplitude: 2
      - frequency: 0.5
    - status: valid
    - output: 2
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 2
      - frequency: 0.5
    - status: valid
    - output: 1.4142135623730951
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 2
      - frequency: 0.5
    - status: valid
    - output: 2.384626433832795e-16
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 2
      - frequency: 0.5
    - status: valid
    - output: -1.4142135623730951
  - Item:
    - input:
      - time: 8
      - amplitude: 2
      - frequency: 0.5
    - status: valid
    - output: -1.3072872417272239
  - Item:
    - input:
      - time: 0
      - amplitude: 2
      - frequency: 1
    - status: valid
    - output: 2
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 2
      - frequency: 1
    - status: valid
    - output: 3.8462643383279506e-17
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 2
      - frequency: 1
    - status: valid
    - output: -2
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 2
      - frequency: 1
    - status: valid
    - output: 2.8461206985016147e-16
  - Item:
    - input:
      - time: 8
      - amplitude: 2
      - frequency: 1
    - status: valid
    - output: -0.2910000676172271
  - Item:
    - input:
      - time: 0
      - amplitude: 2
      - frequency: 2
    - status: valid
    - output: 2
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 2
      - frequency: 2
    - status: valid
    - output: -2
  - Item:
    - input:
      - time: 3.141592653589793
      - amplitude: 2
      - frequency: 2
    - status: valid
    - output: 2
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 2
      - frequency: 2
    - status: valid
    - output: -2
  - Item:
    - input:
      - time: 8
      - amplitude: 2
      - frequency: 2
    - status: valid
    - output: -1.9153189606467693
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: 1
    - status: valid
    - output: 1
  - Item:
    - input:
      - time: 1.5707963267948966
      - amplitude: 1
      - frequency: 1
    - status: valid
    - output: 1.9231321691639753e-17
  - Item:
    - input:
      - time: 4.71238898038469
      - amplitude: 1
      - frequency: 1
    - status: valid
    - output: 1.4230603492508073e-16
  - Item:
    - input:
      - time: 0.7853981633974483
      - amplitude: 2
      - frequency: 2
    - status: valid
    - output: 3.8462643383279506e-17
  - Item:
    - input:
      - time: 8
      - amplitude: 0.25
      - frequency: 0.5
    - status: valid
    - output: -0.16341090521590299
  - Item:
    - input:
      - time: -0.01
      - amplitude: 1
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: 8.01
      - amplitude: 1
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: true
      - amplitude: 1
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: 2
      - amplitude: 1
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: null
      - amplitude: 1
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 0.24
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 2.01
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: true
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 2
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: null
      - frequency: 1
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: 0.49
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: 2.01
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: true
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: 2
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: null
    - status: invalid_parameters
  - Item:
    - input:
      - time: 0
      - amplitude: 1
      - frequency: 0.25
    - status: invalid_parameters
- compute: \dot x=v,\quad\dot v=-\omega^2x,\quad x(t)=A\cos(\omega t),\quad v(t)=-A\omega\sin(\omega t)
- numeric tolerance: 2e-11
- invariants:
  - The model is exact undamped harmonic motion with x(0)=A and v(0)=0. No driving or numerical integration is used.
  - Amplitude A is 0.25–2 m, angular frequency ω is 0.5–2 rad/s and time t is 0–8 s.
  - State coordinates are position in metres and velocity in metres per second; the two plotted axes have distinct fixed scales.
  - For the opposite-velocity comparison, hold x and ω fixed and advance both states by the same Δt=0.25 s. They coincide at turning points where v=0.
  - The host owns time and interpolation; the provider is deterministic and clock-free.
  - Current and pinned quantities use the same fixed axes.
- limits:
  - This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
- fallback: Read the five worked examples and exact stated model without animation.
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
  - prompt: What does the primary output mean?
  - answer: The cart position x(t), measured in metres along the physical straight rail.
- Item:
  - prompt: Does the finite display prove the whole subject?
  - answer: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.

## Representations

- Item:
  - kind: geometry
  - description: The physical cart on its straight rail, its position-velocity state on fixed phase-plane axes, and the two positions reached after a common 0.25-second interval.
- Item:
  - kind: graph
  - description: Cart position against elapsed time for the selected amplitude and angular frequency; the Geometry view separately shows velocity and the phase state.
- Item:
  - kind: substitution
  - description: \dot x=v,\quad\dot v=-\omega^2x,\quad x(t)=A\cos(\omega t),\quad v(t)=-A\omega\sin(\omega t)

## Applications

- Item:
  - context: Start at a turning point
  - mapping: The comparison states coincide at this turning point.
  - limitations: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
  - evidence kind: constructed_example
  - example ref: math:example:phase-space:case-1
- Item:
  - context: Cross the center moving left
  - mapping: Its opposite-velocity state is at the same position but moves right.
  - limitations: This is one explicitly defined second-order model represented by two first-order state coordinates. The phase ellipse is not a two-dimensional physical orbit. Damping, forcing, other dimensions, general state-space reconstruction and empirical cart data are not modeled.
  - evidence kind: constructed_example
  - example ref: math:example:phase-space:case-2

## Source Refs

- source:essential-space:phase-space

## Review Gaps

- Independent mathematical and teaching review.
- Primary-source and exact-edition verification.
- Browser, phone and assistive-technology review.

## Change Log

- Local essential-space lesson: real quantitative controls, connected story and two measured views.

## Glossary

- Item:
  - id: essential-space-phase-space-phase-space
  - title: Harmonic-cart state plane
  - definition: For this ideal harmonic cart, the ordered pair of position and velocity is the complete state. The two coordinate axes have different units; the ellipse is a curve of states rather than the cart’s physical path.
  - example: For the harmonic cart, the ordered pair (position,velocity) is a state.
  - symbols:
    []
- Item:
  - id: essential-space-phase-space-state-coordinate
  - title: State coordinate
  - definition: One component of the specified complete state, with its own meaning and unit.
  - example: Metres and metres per second are different coordinate units.
  - symbols:
    []
- Item:
  - id: essential-space-phase-space-phase-trajectory
  - title: Phase trajectory
  - definition: A sequence or curve of states evolving under a model, not necessarily a path in physical space.
  - example: The cart moves on a line while its state traces an ellipse.
  - symbols:
    []
- Item:
  - id: essential-space-phase-space-same-position
  - title: Same position, different state
  - definition: Equal positions can be paired with different velocities and therefore different model futures.
  - example: At x=0, velocities−1 and+1 m/s move in opposite directions.
  - symbols:
    []
- Item:
  - id: essential-space-phase-space-harmonic-invariant
  - title: Harmonic state invariant
  - definition: A relation preserved along the exact undamped harmonic trajectory under the declared initial conditions.
  - example: x²/A²+v²/(A²ω²) remains one.
  - symbols:
    []

## Referenced source registry

- Source ID: source:essential-space:phase-space. [Original offline construction: Phase space: position and velocity](). Locator: src/essential-space.js; tools/essential_space_reference.py. Verification: Original offline author derivation with an independent arithmetic implementation. No external source or exact-edition page was consulted; independent mathematical and teaching review remains open.. Rights: Original scenarios, worked examples and code-native graphics; no external exercise, illustration or dataset reproduced.
