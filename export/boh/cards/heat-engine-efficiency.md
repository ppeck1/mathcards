---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:heat-engine-efficiency", "id": "math:concept:heat-engine-efficiency", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:heat-engine-efficiency", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f8a09b378e3903c4752664bfb602d978e7b2985d9bae5156b34174d3bca2654d"}, "purpose": "How much of one cycle’s absorbed heat can leave as work?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f8a09b378e3903c4752664bfb602d978e7b2985d9bae5156b34174d3bca2654d", "status": "draft", "title": "Heat-engine efficiency and its ceiling", "topics": ["mathematics", "thermodynamics", "mathematical-physics", "heat-engine efficiency and its ceiling"], "type": "reference", "updated": "2026-11-28T00:00:00Z", "version": "0.1.0-draft"}
---

# Heat-engine efficiency and its ceiling

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:heat-engine-efficiency; revision 0.1.0-draft. Setting: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale. Expression: $\eta_C=1-\frac{T_c}{T_h},\quad\eta=r\eta_C,\quad W_{\mathrm{out}}=\eta Q_h,\quad Q_c=Q_h-W_{\mathrm{out}},\quad S_{\mathrm{gen}}=\frac{Q_c}{T_c}-\frac{Q_h}{T_h}\ge0$. Conditions required for a defined value (a case may test their violation): Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure. Scope: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.

## Schema Version

0.1.0

## Id

math:concept:heat-engine-efficiency

## Slug

heat-engine-efficiency

## Type

concept

## Title

Heat-engine efficiency and its ceiling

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

- heat-engine efficiency and its ceiling

## Branches

- thermodynamics
- mathematical-physics

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

How much of one cycle’s absorbed heat can leave as work?

## Meaning

For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.

## Prerequisites

- required:
  - math:concept:gibbs-free-energy
- helpful:
  - math:concept:heat-engines
  - math:concept:first-law
  - math:concept:second-law
  - math:concept:heat-conduction
- depth:
  []

## Definition

- setting: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.
- formal latex: \eta_C=1-\frac{T_c}{T_h},\quad\eta=r\eta_C,\quad W_{\mathrm{out}}=\eta Q_h,\quad Q_c=Q_h-W_{\mathrm{out}},\quad S_{\mathrm{gen}}=\frac{Q_c}{T_c}-\frac{Q_h}{T_h}\ge0
- signature:
  - r: Chosen fraction of the Carnot ceiling
  - T h: Hot reservoir absolute temperature
  - T c: Cold reservoir absolute temperature
  - Q h: Heat absorbed from the hot reservoir per cycle
  - η C: Carnot efficiency ceiling
  - η: Chosen thermal efficiency
  - W out: Work delivered per cycle
  - Q c: Heat rejected to the cold reservoir per cycle
  - S gen: Total reservoir entropy produced per cycle
- conditions:
  - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
- domain notes: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
- proof status: Original bounded derivation checked with independent rational references; independent subject and teaching review remains pending.
- source refs:
  - source:thermal-dynamics:heat-engine-efficiency

## Grammar

- pronunciation: Heat-engine efficiency and its ceiling
- expression latex: \eta_C=1-\frac{T_c}{T_h},\quad\eta=r\eta_C,\quad W_{\mathrm{out}}=\eta Q_h,\quad Q_c=Q_h-W_{\mathrm{out}},\quad S_{\mathrm{gen}}=\frac{Q_c}{T_c}-\frac{Q_h}{T_h}\ge0
- formation rule: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
- precedence: Preserve physical units and distinguish rates, energies, ratios and absolute temperatures.
- symbols:
  - Item:
    - token: r
    - role: Chosen fraction of the Carnot ceiling
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: T_h
    - role: Hot reservoir absolute temperature
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: T_c
    - role: Cold reservoir absolute temperature
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: Q_h
    - role: Heat absorbed from the hot reservoir per cycle
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: η_C
    - role: Carnot efficiency ceiling
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: η
    - role: Chosen thermal efficiency
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: W_out
    - role: Work delivered per cycle
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: Q_c
    - role: Heat rejected to the cold reservoir per cycle
    - type: Declared input or actual computed physical quantity
  - Item:
    - token: S_gen
    - role: Total reservoir entropy produced per cycle
    - type: Declared input or actual computed physical quantity
- ast:
  - id: ast:heat-engine-efficiency:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:reversibleFraction
      - kind: variable
      - type: Declared physical input in dimensionless
      - symbol: r
      - scope ref: scope:heat-engine-efficiency
    - Item:
      - id: n:hotTemperature
      - kind: variable
      - type: Declared physical input in K
      - symbol: T_h
      - scope ref: scope:heat-engine-efficiency
    - Item:
      - id: n:coldTemperature
      - kind: variable
      - type: Declared physical input in K
      - symbol: T_c
      - scope ref: scope:heat-engine-efficiency
    - Item:
      - id: n:heatInput
      - kind: variable
      - type: Declared physical input in J
      - symbol: Q_h
      - scope ref: scope:heat-engine-efficiency
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded physical rule
      - ref: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
    - Item:
      - id: n:bound-reversibleFraction
      - kind: apply
      - type: Physical primary result in J
      - function: n:rule
      - argument: n:reversibleFraction
    - Item:
      - id: n:bound-hotTemperature
      - kind: apply
      - type: Physical primary result in J
      - function: n:bound-reversibleFraction
      - argument: n:hotTemperature
    - Item:
      - id: n:bound-coldTemperature
      - kind: apply
      - type: Physical primary result in J
      - function: n:bound-hotTemperature
      - argument: n:coldTemperature
    - Item:
      - id: n:output
      - kind: apply
      - type: Physical primary result in J
      - function: n:bound-coldTemperature
      - argument: n:heatInput
  - scopes:
    - Item:
      - id: scope:heat-engine-efficiency
      - kind: modelExpression
      - free variables:
        - r
        - T_h
        - T_c
        - Q_h
      - domain condition: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
- parse errors:
  - Item:
    - input: An undeclared input or out-of-range physical value
    - status: unsupported parameter
    - reason: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
- ast coverage: Typed application outline for the declared finite family, not a general physical equation interpreter.
- output symbol bindings:
  - r: reversibleFraction
  - T h: hotTemperature
  - T c: coldTemperature
  - Q h: heatInput
  - η C: carnotEfficiency
  - η: efficiency
  - W out: output
  - Q c: rejectedHeat
  - S gen: entropyProduction

## Properties

- Item:
  - claim: The first-law cycle ledger balances.
  - conditions: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - derivation: The work per cycle equals absorbed heat minus rejected heat. Rearranging gives absorbed heat equal to work plus rejected heat. This energy identity alone does not determine the allowed efficiency.
  - status: author-derived for stated conditions; independent mathematical review pending
  - example ref: math:example:heat-engine-efficiency:case-1
- Item:
  - claim: Reservoir production distinguishes reversibility.
  - conditions: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - derivation: Substituting the declared efficiency into the reservoir entropy balance gives absorbed heat times (1−r) times (1/T_c−1/T_h). Every factor is nonnegative. It is zero exactly at r=1 in this positive-heat, separated-temperature family; the engine itself returns to its initial state each cycle.
  - status: author-derived for stated conditions; independent mathematical review pending
  - example ref: math:example:heat-engine-efficiency:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify exact-edition book-page attribution before extending source claims.
- reader text: This lesson makes no historical priority claim. Its scenario, computations and diagrams are original constructions.

## Connections

- Item:
  - target: math:concept:heat-engines
  - type: supports
  - conditions: Apply each connected lesson under its own stated conditions.
  - reason: Heat-engine efficiency and its ceiling provides a quantitative bridge to heat engines.
  - target status: available
  - evidence status: editorial bounded connection
  - source refs:
    []
- Item:
  - target: math:concept:first-law
  - type: supports
  - conditions: Apply each connected lesson under its own stated conditions.
  - reason: Heat-engine efficiency and its ceiling provides a quantitative bridge to first law.
  - target status: available
  - evidence status: editorial bounded connection
  - source refs:
    []
- Item:
  - target: math:concept:second-law
  - type: supports
  - conditions: Apply each connected lesson under its own stated conditions.
  - reason: Heat-engine efficiency and its ceiling provides a quantitative bridge to second law.
  - target status: available
  - evidence status: editorial bounded connection
  - source refs:
    []
- Item:
  - target: math:concept:heat-conduction
  - type: supports
  - conditions: Apply each connected lesson under its own stated conditions.
  - reason: Heat-engine efficiency and its ceiling provides a quantitative bridge to heat conduction.
  - target status: available
  - evidence status: editorial bounded connection
  - source refs:
    []

## Examples

- Item:
  - id: math:example:heat-engine-efficiency:case-1
  - title: One model cycle
  - role: applied_model
  - question: How much of one cycle’s absorbed heat can leave as work?
  - setting: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.
  - assumptions:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - inputs:
    - reversibleFraction: 0.6
    - hotTemperature: 600
    - coldTemperature: 300
    - heatInput: 200
  - steps:
    - Item:
      - index: 1
      - expression: r = 0.6; T_h = 600; T_c = 300; Q_h = 200
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: η_C ≈ 0.5; η ≈ 0.3; W_out ≈ 60 J; Q_c ≈ 140 J
      - reason: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
  - result:
    - approximate: 60 J
  - interpretation: The efficiency is 0.3: 60 J leaves as work and 140 J as rejected heat.
  - independent check:
    - method: Use independent rational arithmetic for efficiency and the first-law energy balance; derive total reservoir entropy change from Q_c/T_c − Q_h/T_h rather than the simplified runtime production formula.
    - expected: 60
  - limits: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - preset:
    - reversibleFraction: 0.6
    - hotTemperature: 600
    - coldTemperature: 300
    - heatInput: 200
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
- Item:
  - id: math:example:heat-engine-efficiency:case-2
  - title: The reversible ceiling
  - role: applied_model
  - question: How much of one cycle’s absorbed heat can leave as work?
  - setting: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.
  - assumptions:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - inputs:
    - reversibleFraction: 1
    - hotTemperature: 600
    - coldTemperature: 300
    - heatInput: 200
  - steps:
    - Item:
      - index: 1
      - expression: r = 1; T_h = 600; T_c = 300; Q_h = 200
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: η_C ≈ 0.5; η ≈ 0.5; W_out ≈ 100 J; Q_c ≈ 100 J
      - reason: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
  - result:
    - approximate: 100 J
  - interpretation: At the reversible ceiling the work is 100 J, not all 200 J, and total reservoir entropy production is zero.
  - independent check:
    - method: Use independent rational arithmetic for efficiency and the first-law energy balance; derive total reservoir entropy change from Q_c/T_c − Q_h/T_h rather than the simplified runtime production formula.
    - expected: 100
  - limits: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - preset:
    - reversibleFraction: 1
    - hotTemperature: 600
    - coldTemperature: 300
    - heatInput: 200
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
- Item:
  - id: math:example:heat-engine-efficiency:case-3
  - title: Pass all heat to the cold reservoir
  - role: applied_model
  - question: How much of one cycle’s absorbed heat can leave as work?
  - setting: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.
  - assumptions:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - inputs:
    - reversibleFraction: 0
    - hotTemperature: 600
    - coldTemperature: 300
    - heatInput: 200
  - steps:
    - Item:
      - index: 1
      - expression: r = 0; T_h = 600; T_c = 300; Q_h = 200
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: η_C ≈ 0.5; η ≈ 0; W_out ≈ 0 J; Q_c ≈ 200 J
      - reason: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
  - result:
    - approximate: 0 J
  - interpretation: No work leaves; all 200 J goes to the cold reservoir and total reservoir entropy increases.
  - independent check:
    - method: Use independent rational arithmetic for efficiency and the first-law energy balance; derive total reservoir entropy change from Q_c/T_c − Q_h/T_h rather than the simplified runtime production formula.
    - expected: 0
  - limits: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - preset:
    - reversibleFraction: 0
    - hotTemperature: 600
    - coldTemperature: 300
    - heatInput: 200
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
- Item:
  - id: math:example:heat-engine-efficiency:case-4
  - title: Largest supported work output
  - role: applied_model
  - question: How much of one cycle’s absorbed heat can leave as work?
  - setting: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.
  - assumptions:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - inputs:
    - reversibleFraction: 1
    - hotTemperature: 800
    - coldTemperature: 250
    - heatInput: 400
  - steps:
    - Item:
      - index: 1
      - expression: r = 1; T_h = 800; T_c = 250; Q_h = 400
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: η_C ≈ 0.6875; η ≈ 0.6875; W_out ≈ 275 J; Q_c ≈ 125 J
      - reason: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
  - result:
    - approximate: 275 J
  - interpretation: The efficiency ceiling is 0.6875 and work is 275 J per cycle; 125 J must still be rejected.
  - independent check:
    - method: Use independent rational arithmetic for efficiency and the first-law energy balance; derive total reservoir entropy change from Q_c/T_c − Q_h/T_h rather than the simplified runtime production formula.
    - expected: 275
  - limits: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - preset:
    - reversibleFraction: 1
    - hotTemperature: 800
    - coldTemperature: 250
    - heatInput: 400
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
- Item:
  - id: math:example:heat-engine-efficiency:case-5
  - title: The same work with different reservoirs
  - role: applied_model
  - question: How much of one cycle’s absorbed heat can leave as work?
  - setting: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.
  - assumptions:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - inputs:
    - reversibleFraction: 0.75
    - hotTemperature: 500
    - coldTemperature: 300
    - heatInput: 200
  - steps:
    - Item:
      - index: 1
      - expression: r = 0.75; T_h = 500; T_c = 300; Q_h = 200
      - reason: Declare physical inputs and retain their units.
    - Item:
      - index: 2
      - expression: η_C ≈ 0.4; η ≈ 0.3; W_out ≈ 60 J; Q_c ≈ 140 J
      - reason: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
  - result:
    - approximate: 60 J
  - interpretation: Work is again 60 J, but reservoir temperatures, Carnot fraction and entropy production differ. Equal work does not identify the thermodynamic cycle.
  - independent check:
    - method: Use independent rational arithmetic for efficiency and the first-law energy balance; derive total reservoir entropy change from Q_c/T_c − Q_h/T_h rather than the simplified runtime production formula.
    - expected: 60
  - limits: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - preset:
    - reversibleFraction: 0.75
    - hotTemperature: 500
    - coldTemperature: 300
    - heatInput: 200
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent human review pending
    - external source refs:
      []
  - conditions to check:
    - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.

## Interactive

- component id: component:heat-engine-efficiency
- renderer id: heat-engine-efficiency-visual-model
- renderer version: 1
- model id: heat-engine-efficiency-visual-model
- model revision: 1
- expression id: ast:heat-engine-efficiency:expression
- interaction status: implemented
- description: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.
- controls:
  - Item:
    - id: reversibleFraction
    - type: number
    - default: 0.6
    - min: 0
    - max: 1
    - step: 0.01
  - Item:
    - id: hotTemperature
    - type: number
    - default: 600
    - min: 400
    - max: 800
    - step: 5
  - Item:
    - id: coldTemperature
    - type: number
    - default: 300
    - min: 250
    - max: 350
    - step: 2
  - Item:
    - id: heatInput
    - type: number
    - default: 200
    - min: 100
    - max: 400
    - step: 5
- expected cases:
  - Item:
    - input:
      - reversibleFraction: 0.6
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 200
    - status: valid
    - output: 60.0
  - Item:
    - input:
      - reversibleFraction: 1
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 200
    - status: valid
    - output: 100.0
  - Item:
    - input:
      - reversibleFraction: 0
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 200
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - reversibleFraction: 1
      - hotTemperature: 800
      - coldTemperature: 250
      - heatInput: 400
    - status: valid
    - output: 275.0
  - Item:
    - input:
      - reversibleFraction: 0.75
      - hotTemperature: 500
      - coldTemperature: 300
      - heatInput: 200
    - status: valid
    - output: 60.0
  - Item:
    - input:
      - reversibleFraction: 0.5
      - hotTemperature: 400
      - coldTemperature: 350
      - heatInput: 100
    - status: valid
    - output: 6.25
  - Item:
    - input:
      - reversibleFraction: 1
      - hotTemperature: 400
      - coldTemperature: 350
      - heatInput: 100
    - status: valid
    - output: 12.5
  - Item:
    - input:
      - reversibleFraction: 0
      - hotTemperature: 800
      - coldTemperature: 250
      - heatInput: 400
    - status: valid
    - output: 0.0
  - Item:
    - input:
      - reversibleFraction: 0.9999999999999999
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 200
    - status: valid
    - output: 99.99999999999999
  - Item:
    - input:
      - reversibleFraction: 1e-06
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 200
    - status: valid
    - output: 9.999999999999999e-05
  - Item:
    - input:
      - reversibleFraction: 1e-20
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 200
    - status: precision_failure
  - Item:
    - input:
      - reversibleFraction: 5e-324
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 200
    - status: precision_failure
  - Item:
    - input:
      - reversibleFraction: 1.1
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 200
    - status: invalid_parameters
  - Item:
    - input:
      - reversibleFraction: 0.6
      - hotTemperature: 350
      - coldTemperature: 300
      - heatInput: 200
    - status: invalid_parameters
  - Item:
    - input:
      - reversibleFraction: 0.6
      - hotTemperature: 600
      - coldTemperature: 0
      - heatInput: 200
    - status: invalid_parameters
  - Item:
    - input:
      - reversibleFraction: 0.6
      - hotTemperature: 600
      - coldTemperature: 300
      - heatInput: 0
    - status: invalid_parameters
- compute: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
- numeric tolerance: 1e-10
- invariants:
  - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - Stories, formulas, views, pins and data alternatives use the same evaluated state.
- limits:
  - Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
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
  - prompt: How much of one cycle’s absorbed heat can leave as work?
  - answer: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.
- Item:
  - prompt: What does the output unit measure?
  - answer: Joules measure work delivered during one completed cycle, not power.

## Representations

- Item:
  - kind: geometry
  - description: A model engine absorbs heat from a hot reservoir and completes a cycle. Some energy leaves as work; the rest goes to a cold reservoir. Move the chosen fraction of the reversible ceiling and keep track of all three per-cycle energies on one scale.
- Item:
  - kind: graph
  - description: The primary output varies with Fraction of Carnot ceiling while other physical inputs stay fixed.
- Item:
  - kind: substitution
  - description: For the declared two-reservoir cycle, the Carnot efficiency is an upper bound determined by absolute temperatures. An original parameter selects a fraction of that bound. Multiplying efficiency by absorbed heat gives work per cycle; subtracting work gives rejected heat. Total reservoir entropy production is nonnegative and reaches zero at the reversible ceiling.

## Applications

- Item:
  - context: One model cycle
  - mapping: The efficiency is 0.3: 60 J leaves as work and 140 J as rejected heat.
  - limitations: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - evidence kind: constructed_example
  - example ref: math:example:heat-engine-efficiency:case-1
- Item:
  - context: The reversible ceiling
  - mapping: At the reversible ceiling the work is 100 J, not all 200 J, and total reservoir entropy production is zero.
  - limitations: Hot-reservoir temperature is 400–800 K, cold-reservoir temperature is 250–350 K, and absorbed heat is 100–400 J per cycle. The hypothetical efficiency is r times the Carnot bound with 0≤r≤1. This is an energy ledger, not a time-resolved mechanism or measured engine law. Reservoir entropy production is measured per cycle in J/K; the cyclic engine has zero net entropy change. Joules per cycle are energy, not power. A positive work contribution lost at the numerical ledger scale is reported as a precision failure.
  - evidence kind: constructed_example
  - example ref: math:example:heat-engine-efficiency:case-2

## Source Refs

- source:thermal-dynamics:heat-engine-efficiency

## Review Gaps

- Independent human mathematical and teaching review.
- Exact B07 edition and original-page attribution.
- Browser, real-device and assistive-technology review.

## Change Log

- Added a dedicated bounded thermal experiment, connected story, fixed physical scales and scoped reference readers.

## Glossary

- Item:
  - id: thermal-dynamics-heat-engine-efficiency-cycle
  - title: Heat-engine cycle
  - definition: A sequence returning the engine to its initial thermodynamic state. Its internal-energy and entropy changes over a completed cycle are zero, while it can exchange heat and deliver work.
  - example: One cycle absorbs 200 J, delivers 60 J of work and rejects 140 J.
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-engine-efficiency-efficiency
  - title: Thermal efficiency
  - definition: Work delivered divided by heat absorbed in a completed cycle. It is a dimensionless ratio and is distinct from power or the heat input itself.
  - example: η = 60 J / 200 J = 0.3
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-engine-efficiency-carnot
  - title: Carnot efficiency ceiling
  - definition: The reversible upper bound 1−T_c/T_h for an engine exchanging heat with two absolute-temperature reservoirs. The model fraction r chooses a hypothetical share of this bound.
  - example: At 600 K and 300 K, η_C = 0.5.
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-engine-efficiency-rejection
  - title: Heat rejected per cycle
  - definition: The positive energy transferred to the cold reservoir after subtracting delivered work from absorbed heat. It remains distinct from work and from reservoir temperature.
  - example: Q_c = 200 J − 60 J = 140 J
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-engine-efficiency-entropy
  - title: Reservoir entropy production per cycle
  - definition: The entropy increase of the two reservoirs together: rejected heat divided by cold temperature minus absorbed heat divided by hot temperature. It is zero at the declared reversible ceiling and positive below it. The cyclic engine has no net entropy change.
  - example: S_gen = Q_c/T_c − Q_h/T_h
  - symbols:
    []
- Item:
  - id: thermal-dynamics-heat-engine-efficiency-units
  - title: Cycle energy and reservoir entropy units
  - definition: Joules measure energy transferred during one cycle. Joules per kelvin measure reservoir entropy change per cycle. Kelvin temperatures enter the reversible efficiency ratio.
  - example: W_out = 60 J; S_gen ≈ 0.133333 J/K
  - symbols:
    - J
    - J/K

## Referenced source registry

- Source ID: source:thermal-dynamics:heat-engine-efficiency. [Mathcards · Original heat-engine efficiency and its ceiling](). Locator: content/cards/heat-engine-efficiency.json. Verification: unverified-offline. Rights: Original explanations, numerical scenarios and code-native diagrams; no source exercise or illustration reproduced.
