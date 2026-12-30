---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:low-temperature-substances", "id": "math:concept:low-temperature-substances", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:low-temperature-substances", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cf22dc7a22b516a3688455a8fce53e9d32af13ab4dd22fe2391b87b2ab3fd856"}, "purpose": "Why can two different temperature powers contribute to the same heat capacity?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cf22dc7a22b516a3688455a8fce53e9d32af13ab4dd22fe2391b87b2ab3fd856", "status": "draft", "title": "Low-temperature substances", "topics": ["mathematics", "thermodynamics", "low temperature substances"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Low-temperature substances

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:low-temperature-substances; revision 0.1.0-draft. Setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal. Expression: $C_{p,m}=\gamma T+\beta T^3$. Conditions required for a defined value (a case may test their violation): Assigned low-temperature metal approximation within the displayed range. No phase transition, magnetic anomaly or superconducting contribution is included. Pressure-volume differences between heat capacities are neglected within this toy use. Scope: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.

## Schema Version

0.1.0

## Id

math:concept:low-temperature-substances

## Slug

low-temperature-substances

## Type

concept

## Title

Low-temperature substances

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

- low temperature substances

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why can two different temperature powers contribute to the same heat capacity?

## Meaning

Low-temperature behavior depends on which excitations remain thermally accessible. A common idealized metal model combines a linear electronic term with a cubic lattice term; the coefficients and valid range are material dependent, so the model is not universal.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:third-law
- depth:
  []

## Definition

- setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal.
- formal latex: C_{p,m}=\gamma T+\beta T^3
- signature:
  - C {p,m}: molar constant-pressure heat capacity
  - \gamma: assigned linear coefficient in J/(mol K²)
  - \beta: assigned cubic coefficient in J/(mol K⁴)
  - T: absolute temperature
- conditions:
  - Assigned low-temperature metal approximation within the displayed range.
  - No phase transition, magnetic anomaly or superconducting contribution is included.
  - Pressure-volume differences between heat capacities are neglected within this toy use.
- domain notes: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:low-temperature-substances

## Grammar

- pronunciation: Low-temperature substances
- expression latex: C_{p,m}=\gamma T+\beta T^3
- formation rule: Low-temperature behavior depends on which excitations remain thermally accessible. A common idealized metal model combines a linear electronic term with a cubic lattice term; the coefficients and valid range are material dependent, so the model is not universal.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: C_{p,m}
    - role: molar constant-pressure heat capacity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \gamma
    - role: assigned linear coefficient in J/(mol K²)
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \beta
    - role: assigned cubic coefficient in J/(mol K⁴)
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: absolute temperature
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:low-temperature-substances:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: C_{p,m}=\gamma T+\beta T^3
      - scope ref: scope:low-temperature-substances
  - scopes:
    - Item:
      - id: scope:low-temperature-substances
      - kind: guidedConcept
      - domain condition: Assigned low-temperature metal approximation within the displayed range. No phase transition, magnetic anomaly or superconducting contribution is included. Pressure-volume differences between heat capacities are neglected within this toy use.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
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
  - claim: The model assigns a linear contribution and a cubic contribution.
  - status: author-derived guided explanation; review pending
  - conditions: Assigned low-temperature metal approximation within the displayed range. No phase transition, magnetic anomaly or superconducting contribution is included. Pressure-volume differences between heat capacities are neglected within this toy use.
  - derivation: \gamma T,\quad\beta T^3
- Item:
  - claim: The cubic-to-linear ratio grows quadratically with temperature.
  - status: author-derived guided explanation; review pending
  - conditions: Assigned low-temperature metal approximation within the displayed range. No phase transition, magnetic anomaly or superconducting contribution is included. Pressure-volume differences between heat capacities are neglected within this toy use.
  - derivation: \frac{\beta T^3}{\gamma T}=\frac\beta\gamma T^2
- Item:
  - claim: Contributions share the same molar heat-capacity units.
  - status: author-derived guided explanation; review pending
  - conditions: Assigned low-temperature metal approximation within the displayed range. No phase transition, magnetic anomaly or superconducting contribution is included. Pressure-volume differences between heat capacities are neglected within this toy use.
  - derivation: C_{p,m}=\gamma T+\beta T^3

## Examples

- Item:
  - id: math:example:low-temperature-substances:case-1
  - title: Low-temperature model at 2 K
  - role: original_guided_example
  - question: Low-temperature model at 2 K
  - setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical metal approximation Cₚ,m=γT+βT³; γ=0.01 J/(mol K²), β=0.001 J/(mol K⁴), T=2 K.
  - inputs:
    - description: Hypothetical metal approximation Cₚ,m=γT+βT³; γ=0.01 J/(mol K²), β=0.001 J/(mol K⁴), T=2 K.
  - steps:
    - Item:
      - index: 1
      - expression: \gamma T=0.01(2)=0.02,\quad \beta T^3=0.001(2)^3=0.008
      - reason: Compute the assigned linear electronic and cubic lattice contributions separately.
    - Item:
      - index: 2
      - expression: C_{p,m}=0.02+0.008=0.028
      - reason: Add contributions with the same molar heat-capacity units.
  - result:
    - conclusion: Molar heat capacity 0.028 J/(mol K).
  - interpretation: The relative sizes of the two terms change with temperature; the displayed coefficients are hypothetical and only describe this assigned low-temperature range.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Molar heat capacity 0.028 J/(mol K).
  - limits: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Assigned low-temperature metal approximation within the displayed range.
    - No phase transition, magnetic anomaly or superconducting contribution is included.
    - Pressure-volume differences between heat capacities are neglected within this toy use.
- Item:
  - id: math:example:low-temperature-substances:case-2
  - title: Low-temperature model at 4 K
  - role: original_guided_example
  - question: Low-temperature model at 4 K
  - setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical metal approximation Cₚ,m=γT+βT³; γ=0.01 J/(mol K²), β=0.001 J/(mol K⁴), T=4 K.
  - inputs:
    - description: Hypothetical metal approximation Cₚ,m=γT+βT³; γ=0.01 J/(mol K²), β=0.001 J/(mol K⁴), T=4 K.
  - steps:
    - Item:
      - index: 1
      - expression: \gamma T=0.01(4)=0.04,\quad \beta T^3=0.001(4)^3=0.064
      - reason: Compute the assigned linear electronic and cubic lattice contributions separately.
    - Item:
      - index: 2
      - expression: C_{p,m}=0.04+0.064=0.104
      - reason: Add contributions with the same molar heat-capacity units.
  - result:
    - conclusion: Molar heat capacity 0.104 J/(mol K).
  - interpretation: The relative sizes of the two terms change with temperature; the displayed coefficients are hypothetical and only describe this assigned low-temperature range.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Molar heat capacity 0.104 J/(mol K).
  - limits: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Assigned low-temperature metal approximation within the displayed range.
    - No phase transition, magnetic anomaly or superconducting contribution is included.
    - Pressure-volume differences between heat capacities are neglected within this toy use.
- Item:
  - id: math:example:low-temperature-substances:case-3
  - title: Low-temperature model at 6 K
  - role: original_guided_example
  - question: Low-temperature model at 6 K
  - setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal.
  - assumptions:
    - Use exactly the stated case givens: Hypothetical metal approximation Cₚ,m=γT+βT³; γ=0.01 J/(mol K²), β=0.001 J/(mol K⁴), T=6 K.
  - inputs:
    - description: Hypothetical metal approximation Cₚ,m=γT+βT³; γ=0.01 J/(mol K²), β=0.001 J/(mol K⁴), T=6 K.
  - steps:
    - Item:
      - index: 1
      - expression: \gamma T=0.01(6)=0.06,\quad \beta T^3=0.001(6)^3=0.216
      - reason: Compute the assigned linear electronic and cubic lattice contributions separately.
    - Item:
      - index: 2
      - expression: C_{p,m}=0.06+0.216=0.276
      - reason: Add contributions with the same molar heat-capacity units.
  - result:
    - conclusion: Molar heat capacity 0.276 J/(mol K).
  - interpretation: The relative sizes of the two terms change with temperature; the displayed coefficients are hypothetical and only describe this assigned low-temperature range.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Molar heat capacity 0.276 J/(mol K).
  - limits: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Assigned low-temperature metal approximation within the displayed range.
    - No phase transition, magnetic anomaly or superconducting contribution is included.
    - Pressure-volume differences between heat capacities are neglected within this toy use.
- Item:
  - id: math:example:low-temperature-substances:case-4
  - title: Recover both heat-capacity coefficients
  - role: original_guided_example
  - question: Recover both heat-capacity coefficients
  - setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal.
  - assumptions:
    - Use exactly the stated case givens: Assigned two-term model: molar heat capacity is 0.028 J/(mol K) at 2 K and 0.104 J/(mol K) at 4 K.
  - inputs:
    - description: Assigned two-term model: molar heat capacity is 0.028 J/(mol K) at 2 K and 0.104 J/(mol K) at 4 K.
  - steps:
    - Item:
      - index: 1
      - expression: 0.028/2=\gamma+4\beta=0.014,\quad0.104/4=\gamma+16\beta=0.026
      - reason: Divide each observation by its temperature to make two linear coefficient equations.
    - Item:
      - index: 2
      - expression: \beta=(0.026-0.014)/12=0.001,\quad\gamma=0.014-4(0.001)=0.01
      - reason: Subtract the equations and recover both coefficients in their stated units.
  - result:
    - conclusion: β=0.001 J/(mol K⁴), γ=0.01 J/(mol K²).
  - interpretation: Two assigned points identify two coefficients within this shape; they do not independently validate the shape.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: β=0.001 J/(mol K⁴), γ=0.01 J/(mol K²).
  - limits: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Assigned low-temperature metal approximation within the displayed range.
    - No phase transition, magnetic anomaly or superconducting contribution is included.
    - Pressure-volume differences between heat capacities are neglected within this toy use.
- Item:
  - id: math:example:low-temperature-substances:case-5
  - title: Find the crossover temperature
  - role: original_guided_example
  - question: Find the crossover temperature
  - setting: A model metal has two contributions to its molar heat capacity. One grows with temperature and the other with its cube. Compare them at different temperatures and find where they are equal.
  - assumptions:
    - Use exactly the stated case givens: Assigned γ=0.01 J/(mol K²), β=0.001 J/(mol K⁴); ask when the two nonzero contributions are equal.
  - inputs:
    - description: Assigned γ=0.01 J/(mol K²), β=0.001 J/(mol K⁴); ask when the two nonzero contributions are equal.
  - steps:
    - Item:
      - index: 1
      - expression: \gamma T=\beta T^3\ \Rightarrow\ T^2=\gamma/\beta=10
      - reason: For positive temperature, divide by T and compare the terms.
    - Item:
      - index: 2
      - expression: T=\sqrt{10}\approx3.16228\ \mathrm K
      - reason: Take the positive root with the compatible coefficient units.
  - result:
    - conclusion: The two assigned contributions match near 3.16228 K.
  - interpretation: Below this crossover the linear term dominates this toy model; above it the cubic term grows faster within the declared low-temperature range.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The two assigned contributions match near 3.16228 K.
  - limits: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Assigned low-temperature metal approximation within the displayed range.
    - No phase transition, magnetic anomaly or superconducting contribution is included.
    - Pressure-volume differences between heat capacities are neglected within this toy use.

## Glossary

- Item:
  - id: local-low-temperature-substances-electronic-heat-term
  - title: Electronic heat-capacity term
  - definition: A modeled low-temperature electronic contribution proportional to temperature.
  - example: The assigned γT term is 0.02 J/(mol K) at 2 K.
  - symbols:
    []
- Item:
  - id: local-low-temperature-substances-lattice-heat-term
  - title: Lattice heat-capacity term
  - definition: A modeled low-temperature vibrational contribution proportional to T³ in the stated regime.
  - example: The assigned βT³ term is 0.008 J/(mol K) at 2 K.
  - symbols:
    []
- Item:
  - id: local-low-temperature-substances-low-temperature-regime
  - title: Low-temperature regime
  - definition: A temperature range small relative to the relevant excitation scales where a stated approximation is valid.
  - example: The toy two-term model is declared only for its displayed low-temperature range.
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
  - target: math:concept:third-law
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:low-temperature-substances
- renderer id: low-temperature-substances-visual-model
- renderer version: 1
- model id: low-temperature-substances-visual-model
- model revision: 1
- expression id: ast:low-temperature-substances:expression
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
      - case-1: Low-temperature model at 2 K
      - case-2: Low-temperature model at 4 K
      - case-3: Low-temperature model at 6 K
      - case-4: Recover both heat-capacity coefficients
      - case-5: Find the crossover temperature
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
  - The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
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
  - prompt: Why can two different temperature powers contribute to the same heat capacity?
  - answer: Low-temperature behavior depends on which excitations remain thermally accessible. A common idealized metal model combines a linear electronic term with a cubic lattice term; the coefficients and valid range are material dependent, so the model is not universal.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Low-temperature model at 2 K
  - mapping: The relative sizes of the two terms change with temperature; the displayed coefficients are hypothetical and only describe this assigned low-temperature range.
  - limitations: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
  - evidence kind: constructed_example
  - example ref: math:example:low-temperature-substances:case-1
- Item:
  - context: Low-temperature model at 4 K
  - mapping: The relative sizes of the two terms change with temperature; the displayed coefficients are hypothetical and only describe this assigned low-temperature range.
  - limitations: The coefficients are not measured substance data. No universal behavior for all solids, or extrapolation through phase transitions, is claimed.
  - evidence kind: constructed_example
  - example ref: math:example:low-temperature-substances:case-2

## Source Refs

- source:local-completion:low-temperature-substances

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:low-temperature-substances. [Original offline authoring: Low-temperature substances](). Locator: content/planning/local-physical-completion.json · low-temperature-substances. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
