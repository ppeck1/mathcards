---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:heat-conduction", "id": "math:concept:heat-conduction", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:heat-conduction", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e4b7301ce7e37450439b88f06e247666a74592377bfac549c995bb985d9cabb7"}, "purpose": "How does a larger face-temperature difference change the heat passing through each second?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e4b7301ce7e37450439b88f06e247666a74592377bfac549c995bb985d9cabb7", "status": "draft", "title": "Heat conduction through a wall", "topics": ["mathematics", "thermodynamics", "measurement", "heat conduction through a wall"], "type": "reference", "updated": "2026-11-28T00:00:00Z", "version": "0.1.0-draft"}
---

# Heat conduction through a wall

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:heat-conduction; revision 0.1.0-draft. Setting: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer. Expression: $\dot{Q}=\frac{kA\Delta T}{L},\qquad T_h=T_c+\Delta T,\qquad T_c=293\,\mathrm{K}$. Conditions required for a defined value (a case may test their violation): This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure. Scope: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.

## Schema Version

0.1.0

## Id

math:concept:heat-conduction

## Slug

heat-conduction

## Type

concept

## Title

Heat conduction through a wall

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-28T00:00:00Z

## Review

- mathematics: Original bounded derivation with independent rational fixtures; independent human review pending.
- history: No historical priority assertions or exact-edition book verification.
- interaction: Dedicated quantitative model with connected story and distinct Geometry/Graph; browser and device review pending.

## Source Policy

Original bounded teaching scenarios and diagrams. Formula-level primary references support the stated physical relationships; their inspection does not verify independent lesson review or exact B07 book-page coverage.

## Aliases

- heat conduction through a wall

## Branches

- thermodynamics
- measurement

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

How does a larger face-temperature difference change the heat passing through each second?

## Meaning

Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.

## Prerequisites

- required:
  - math:concept:dimensional-analysis
- helpful:
  - math:concept:heat-balance
  - math:concept:heat-and-work
  - math:concept:steady-states
- depth:
  []

## Definition

- setting: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.
- formal latex: \dot{Q}=\frac{kA\Delta T}{L},\qquad T_h=T_c+\Delta T,\qquad T_c=293\,\mathrm{K}
- signature:
  - ΔT: Maintained face-temperature difference
  - k: Thermal conductivity
  - A: Wall face area
  - L: Wall thickness
  - Q̇: Total steady heat rate
  - T h: Hot face absolute temperature
  - T c: Cold face absolute temperature
- conditions:
  - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- domain notes: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- proof status: Original bounded derivation checked with independent rational references; independent subject and teaching review remains pending.
- source refs:
  - source:thermal-dynamics:heat-conduction

## Grammar

- pronunciation: Heat conduction through a wall
- expression latex: \dot{Q}=\frac{kA\Delta T}{L},\qquad T_h=T_c+\Delta T,\qquad T_c=293\,\mathrm{K}
- formation rule: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
- precedence: Preserve physical units and distinguish rates, energies, ratios and absolute temperatures.
- symbols:
  - Item:
    - token: ΔT
    - role: Maintained face-temperature difference
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: k
    - role: Thermal conductivity
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: A
    - role: Wall face area
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: L
    - role: Wall thickness
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: Q̇
    - role: Total steady heat rate
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: T_h
    - role: Hot face absolute temperature
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: T_c
    - role: Cold face absolute temperature
    - type: Declared input or actual computed physical quantity
- ast:
  - id: ast:heat-conduction:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:deltaT
      - kind: variable
      - type: Declared physical input in K
      - symbol: ΔT
      - scope ref: scope:heat-conduction
    - Item:
      - id: n:conductivity
      - kind: variable
      - type: Declared physical input in W/(m·K)
      - symbol: k
      - scope ref: scope:heat-conduction
    - Item:
      - id: n:area
      - kind: variable
      - type: Declared physical input in m²
      - symbol: A
      - scope ref: scope:heat-conduction
    - Item:
      - id: n:thickness
      - kind: variable
      - type: Declared physical input in m
      - symbol: L
      - scope ref: scope:heat-conduction
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded physical rule
      - ref: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
    - Item:
      - id: n:bound-deltaT
      - kind: apply
      - type: Physical primary result in W
      - function: n:rule
      - argument: n:deltaT
    - Item:
      - id: n:bound-conductivity
      - kind: apply
      - type: Physical primary result in W
      - function: n:bound-deltaT
      - argument: n:conductivity
    - Item:
      - id: n:bound-area
      - kind: apply
      - type: Physical primary result in W
      - function: n:bound-conductivity
      - argument: n:area
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical primary result in W
      - function: n:bound-area
      - argument: n:thickness
  - scopes:
    - Item:
      - id: scope:heat-conduction
      - kind: modelExpression
      - free variables:
        - ΔT
        - k
        - A
        - L
      - domain condition: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- parse errors:
  - Item:
    - input: An undeclared input or out-of-range physical value
    - status: unsupported parameter
    - reason: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- ast coverage: Typed application outline for the declared finite family, not a general physical equation interpreter.
- output symbol bindings:
  - ΔT: deltaT
  - k: conductivity
  - A: area
  - L: thickness
  - Q̇: output
  - T h: hotTemperature
  - T c: coldTemperature

## Properties

- Item:
  - claim: Thickness changes the rate inversely.
  - conditions: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - derivation: At fixed conductivity, face area and temperature difference, doubling thickness doubles thermal resistance and halves the steady heat rate.
  - status: author-derived for stated conditions; independent mathematical review pending
  - example ref: math:example:heat-conduction:case-1
- Item:
  - claim: Heat rate differs from surface heat flux.
  - conditions: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - derivation: Surface heat flux is total heat rate divided by wall face area. Doubling the area doubles total rate while leaving surface heat flux and the temperature gradient unchanged.
  - status: author-derived for stated conditions; independent mathematical review pending
  - example ref: math:example:heat-conduction:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify exact-edition book-page attribution before extending source claims.
- reader text: This lesson makes no historical priority claim. Its scenario, computations and diagrams are original constructions.

## Connections

- Item:
  - target: math:concept:heat-balance
  - type: supports
  - conditions: Apply each connected lesson under its own stated conditions.
  - reason: Heat conduction through a wall provides a quantitative bridge to heat balance.
  - target status: available
  - evidence status: editorial bounded connection
  - source refs:
    []
- Item:
  - target: math:concept:heat-and-work
  - type: supports
  - conditions: Apply each connected lesson under its own stated conditions.
  - reason: Heat conduction through a wall provides a quantitative bridge to heat and work.
  - target status: available
  - evidence status: editorial bounded connection
  - source refs:
    []
- Item:
  - target: math:concept:steady-states
  - type: supports
  - conditions: Apply each connected lesson under its own stated conditions.
  - reason: Heat conduction through a wall provides a quantitative bridge to steady states.
  - target status: available
  - evidence status: editorial bounded connection
  - source refs:
    []

## Examples

- Item:
  - id: math:example:heat-conduction:case-1
  - title: A thermostat-held panel
  - role: applied_model
  - question: How does a larger face-temperature difference change the heat passing through each second?
  - setting: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.
  - assumptions:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - inputs:
    - deltaT: 20
    - conductivity: 2
    - area: 0.5
    - thickness: 0.2
  - steps:
    - Item:
      - index: 1
      - expression: ΔT = 20; k = 2; A = 0.5; L = 0.2
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: R_th ≈ 0.2 K/W; Q̇ ≈ 100 W
      - reason: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
  - result:
    - approximate: 100 W
  - interpretation: 100 W is one hundred joules transferred each second, not the heat stored in the wall.
  - independent check:
    - method: Derive total thermal resistance with exact rational arithmetic, then divide the maintained temperature difference by that resistance. Independently divide the total heat rate by face area to check surface heat flux.
    - expected: 100
  - limits: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - preset:
    - deltaT: 20
    - conductivity: 2
    - area: 0.5
    - thickness: 0.2
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- Item:
  - id: math:example:heat-conduction:case-2
  - title: Equal face temperatures
  - role: applied_model
  - question: How does a larger face-temperature difference change the heat passing through each second?
  - setting: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.
  - assumptions:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - inputs:
    - deltaT: 0
    - conductivity: 2
    - area: 0.5
    - thickness: 0.2
  - steps:
    - Item:
      - index: 1
      - expression: ΔT = 0; k = 2; A = 0.5; L = 0.2
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: R_th ≈ 0.2 K/W; Q̇ ≈ 0 W
      - reason: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
  - result:
    - approximate: 0 W
  - interpretation: No temperature gradient means zero steady heat rate.
  - independent check:
    - method: Derive total thermal resistance with exact rational arithmetic, then divide the maintained temperature difference by that resistance. Independently divide the total heat rate by face area to check surface heat flux.
    - expected: 0
  - limits: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - preset:
    - deltaT: 0
    - conductivity: 2
    - area: 0.5
    - thickness: 0.2
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- Item:
  - id: math:example:heat-conduction:case-3
  - title: Double the thickness
  - role: applied_model
  - question: How does a larger face-temperature difference change the heat passing through each second?
  - setting: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.
  - assumptions:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - inputs:
    - deltaT: 20
    - conductivity: 2
    - area: 0.5
    - thickness: 0.4
  - steps:
    - Item:
      - index: 1
      - expression: ΔT = 20; k = 2; A = 0.5; L = 0.4
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: R_th ≈ 0.4 K/W; Q̇ ≈ 50 W
      - reason: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
  - result:
    - approximate: 50 W
  - interpretation: The same face area and temperature difference now transfer 50 W, half the original rate.
  - independent check:
    - method: Derive total thermal resistance with exact rational arithmetic, then divide the maintained temperature difference by that resistance. Independently divide the total heat rate by face area to check surface heat flux.
    - expected: 50
  - limits: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - preset:
    - deltaT: 20
    - conductivity: 2
    - area: 0.5
    - thickness: 0.4
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- Item:
  - id: math:example:heat-conduction:case-4
  - title: Double the face area
  - role: applied_model
  - question: How does a larger face-temperature difference change the heat passing through each second?
  - setting: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.
  - assumptions:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - inputs:
    - deltaT: 20
    - conductivity: 2
    - area: 1
    - thickness: 0.2
  - steps:
    - Item:
      - index: 1
      - expression: ΔT = 20; k = 2; A = 1; L = 0.2
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: R_th ≈ 0.1 K/W; Q̇ ≈ 200 W
      - reason: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
  - result:
    - approximate: 200 W
  - interpretation: The heat rate doubles to 200 W while heat flux and temperature gradient stay unchanged.
  - independent check:
    - method: Derive total thermal resistance with exact rational arithmetic, then divide the maintained temperature difference by that resistance. Independently divide the total heat rate by face area to check surface heat flux.
    - expected: 200
  - limits: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - preset:
    - deltaT: 20
    - conductivity: 2
    - area: 1
    - thickness: 0.2
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- Item:
  - id: math:example:heat-conduction:case-5
  - title: The largest supported heat rate
  - role: applied_model
  - question: How does a larger face-temperature difference change the heat passing through each second?
  - setting: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.
  - assumptions:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - inputs:
    - deltaT: 40
    - conductivity: 2
    - area: 1
    - thickness: 0.1
  - steps:
    - Item:
      - index: 1
      - expression: ΔT = 40; k = 2; A = 1; L = 0.1
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: R_th ≈ 0.05 K/W; Q̇ ≈ 800 W
      - reason: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
  - result:
    - approximate: 800 W
  - interpretation: The declared boundary state transfers 800 W; the fixed heat-rate cue reaches its full scale.
  - independent check:
    - method: Derive total thermal resistance with exact rational arithmetic, then divide the maintained temperature difference by that resistance. Independently divide the total heat rate by face area to check surface heat flux.
    - expected: 800
  - limits: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - preset:
    - deltaT: 40
    - conductivity: 2
    - area: 1
    - thickness: 0.1
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.

## Interactive

- component id: component:heat-conduction
- renderer id: heat-conduction-visual-model
- renderer version: 1
- model id: heat-conduction-visual-model
- model revision: 1
- expression id: ast:heat-conduction:expression
- interaction status: implemented
- description: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.
- controls:
  - Item:
    - id: deltaT
    - type: number
    - default: 20
    - min: 0
    - max: 40
    - step: 0.2
  - Item:
    - id: conductivity
    - type: number
    - default: 2
    - min: 0.1
    - max: 2
    - step: 0.01
  - Item:
    - id: area
    - type: number
    - default: 0.5
    - min: 0.1
    - max: 1
    - step: 0.01
  - Item:
    - id: thickness
    - type: number
    - default: 0.2
    - min: 0.1
    - max: 1
    - step: 0.01
- expected cases:
  - Item:
    - input:
      - deltaT: 20
      - conductivity: 2
      - area: 0.5
      - thickness: 0.2
    - status: valid
    - output: 100.0
  - Item:
    - input:
      - deltaT: 0
      - conductivity: 2
      - area: 0.5
      - thickness: 0.2
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - deltaT: 20
      - conductivity: 2
      - area: 0.5
      - thickness: 0.4
    - status: valid
    - output: 50.0
  - Item:
    - input:
      - deltaT: 20
      - conductivity: 2
      - area: 1
      - thickness: 0.2
    - status: valid
    - output: 200.0
  - Item:
    - input:
      - deltaT: 40
      - conductivity: 2
      - area: 1
      - thickness: 0.1
    - status: valid
    - output: 800.0
  - Item:
    - input:
      - deltaT: 1
      - conductivity: 0.1
      - area: 0.1
      - thickness: 1
    - status: valid
    - output: 0.010000000000000002
  - Item:
    - input:
      - deltaT: 40
      - conductivity: 0.1
      - area: 1
      - thickness: 1
    - status: valid
    - output: 4.0
  - Item:
    - input:
      - deltaT: 10
      - conductivity: 1
      - area: 1
      - thickness: 0.5
    - status: valid
    - output: 20.0
  - Item:
    - input:
      - deltaT: 1e-06
      - conductivity: 2
      - area: 0.5
      - thickness: 0.2
    - status: valid
    - output: 4.9999999999999996e-06
  - Item:
    - input:
      - deltaT: 1e-20
      - conductivity: 2
      - area: 0.5
      - thickness: 0.2
    - status: precision_failure
  - Item:
    - input:
      - deltaT: 5e-324
      - conductivity: 2
      - area: 0.5
      - thickness: 0.2
    - status: precision_failure
  - Item:
    - input:
      - deltaT: 20
      - conductivity: 0
      - area: 0.5
      - thickness: 0.2
    - status: invalid_parameters
  - Item:
    - input:
      - deltaT: 20
      - conductivity: 2
      - area: 0.5
      - thickness: 0
    - status: invalid_parameters
  - Item:
    - input:
      - deltaT: -1
      - conductivity: 2
      - area: 0.5
      - thickness: 0.2
    - status: invalid_parameters
  - Item:
    - input:
      - deltaT: 20
      - conductivity: 2
      - area: true
      - thickness: 0.2
    - status: invalid_parameters
- compute: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
- numeric tolerance: 1e-10
- invariants:
  - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - Stories, formulas, views, pins and data alternatives use the same evaluated state.
- limits:
  - This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
- fallback: Pause to read the quantities. Worked steps, the graph, model-data table and searchable definitions provide text and numeric alternatives.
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
- mode: quantitative

## Prompts

- Item:
  - prompt: How does a larger face-temperature difference change the heat passing through each second?
  - answer: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.
- Item:
  - prompt: What does the output unit measure?
  - answer: Watts measure heat transferred per second.

## Representations

- Item:
  - kind: geometry
  - description: Two thermostats maintain the faces of a square wall panel. The cold face stays at 293 K. Raise the hot face, enlarge the square face, or make the wall thicker. Follow the temperature drop into the steady rate of heat transfer.
- Item:
  - kind: graph
  - description: The primary output varies with Face temperature difference while other physical inputs stay fixed.
- Item:
  - kind: substitution
  - description: Steady heat conduction through a uniform wall is proportional to conductivity, face area and maintained face-temperature difference, and inversely proportional to thickness. Total heat rate is measured in watts; surface heat flux is the rate per square metre. A linear temperature profile follows from the stated steady, homogeneous, one-dimensional model.

## Applications

- Item:
  - context: A thermostat-held panel
  - mapping: 100 W is one hundred joules transferred each second, not the heat stored in the wall.
  - limitations: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - evidence kind: constructed_example
  - example ref: math:example:heat-conduction:case-1
- Item:
  - context: Equal face temperatures
  - mapping: No temperature gradient means zero steady heat rate.
  - limitations: This is a homogeneous plane wall in steady one-dimensional conduction, with constant conductivity and no internal heat generation. Conductivity is 0.1–2 W/(m·K), square face area is 0.1–1 m², thickness is 0.1–1 m, and maintained temperature difference is 0–40 K above a cold face at 293 K. No transient warming or contact resistance is modeled. An unresolvable positive face-temperature difference or heat contribution produces an explicit numerical precision failure.
  - evidence kind: constructed_example
  - example ref: math:example:heat-conduction:case-2

## Source Refs

- source:thermal-dynamics:heat-conduction

## Review Gaps

- Independent human mathematical and teaching review.
- Exact B07 edition and original-page attribution.
- Browser, real-device and assistive-technology review.

## Change Log

- Added a dedicated bounded thermal experiment, connected story, fixed physical scales and scoped reference readers.

## Glossary

- Item:
  - id: thermal-dynamics-heat-conduction-conduction
  - title: Steady wall conduction
  - definition: Heat transfer through a homogeneous wall while maintained boundary temperatures and the internal temperature profile remain constant in time. Energy passes through the wall without requiring its temperature to keep rising.
  - example: A maintained difference of 20 K drives a steady heat rate.
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-conduction-rate
  - title: Total heat-transfer rate
  - definition: Energy transferred per unit time through the entire wall face. A watt is one joule per second. This total differs from heat flux, which is measured per unit area.
  - example: Q̇ = 100 W means 100 J transferred each second.
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-conduction-flux
  - title: Surface heat flux
  - definition: Heat-transfer rate divided by the area normal to the heat-flow direction. Changing face area alone can change total heat rate while leaving heat flux unchanged.
  - example: 100 W / 0.5 m² = 200 W/m²
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-conduction-resistance
  - title: Thermal resistance of a wall
  - definition: For this wall, thermal resistance is thickness divided by conductivity times face area, including when the face temperatures are equal. When the heat rate is positive, it also equals the maintained temperature difference divided by total heat rate. Its unit is kelvin per watt.
  - example: R_th = L/(kA)
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-conduction-gradient
  - title: Wall temperature gradient
  - definition: The signed temperature change per distance across the wall. With position increasing from hot face to cold face, the gradient is nonpositive: negative for a positive temperature difference and zero for equal face temperatures. Its magnitude is the face-temperature difference divided by thickness.
  - example: A 20 K drop across 0.2 m has gradient −100 K/m.
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-conduction-units
  - title: Heat-rate and wall units
  - definition: A watt is a joule per second. Heat flux has watts per square metre; conductivity has watts per metre per kelvin, and wall resistance has kelvin per watt.
  - example: Q̇ = 100 W; heat flux = 200 W/m²
  - symbols:
    - W
    - W/m²
    - W/(m·K)
    - K/W
    - K/m
    - m²

## Referenced source registry

- Source ID: source:thermal-dynamics:heat-conduction. [Mathcards · Original heat conduction through a wall](). Locator: content/cards/heat-conduction.json. Verification: unverified-offline. Rights: Original explanations, numerical scenarios and code-native diagrams; no source exercise or illustration reproduced.
