---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:third-law", "id": "math:concept:third-law", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:third-law", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "fd3508067a63d80f1cafd8d3376d9b0c2f286bf30c1e893a444b1b937e9a4c7a"}, "purpose": "How can an absolute entropy reference anchor an integral?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "fd3508067a63d80f1cafd8d3376d9b0c2f286bf30c1e893a444b1b937e9a4c7a", "status": "draft", "title": "Third law", "topics": ["mathematics", "thermodynamics", "third law"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Third law

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:third-law; revision 0.1.0-draft. Setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature. Expression: $S_m(T)=S_m(0)+\int_0^T\frac{C_{p,m}(\tau)}{\tau}\,d\tau,\qquad S_m(0)=0$. Conditions required for a defined value (a case may test their violation): Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference. The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range. No phase transition or residual entropy is included. Scope: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.

## Schema Version

0.1.0

## Id

math:concept:third-law

## Slug

third-law

## Type

concept

## Title

Third law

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

- third law

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How can an absolute entropy reference anchor an integral?

## Meaning

The ideal third-law reference assigns zero entropy at absolute zero to a perfectly ordered crystal with a nondegenerate ground state. Heat-capacity integrals can then build entropy away from that reference, including any phase-transition contributions if present.

## Prerequisites

- required:
  []
- helpful:
  []
- depth:
  []

## Definition

- setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature.
- formal latex: S_m(T)=S_m(0)+\int_0^T\frac{C_{p,m}(\tau)}{\tau}\,d\tau,\qquad S_m(0)=0
- signature:
  - S m: molar thermodynamic entropy, viewed as a function of absolute temperature in this integral model
  - C {p,m}: molar constant-pressure heat capacity
  - T: absolute temperature
  - \tau: integration temperature
  - a: assigned coefficient in the low-temperature molar heat-capacity law aT³
- conditions:
  - Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference.
  - The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range.
  - No phase transition or residual entropy is included.
- domain notes: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:third-law

## Grammar

- pronunciation: Third law
- expression latex: S_m(T)=S_m(0)+\int_0^T\frac{C_{p,m}(\tau)}{\tau}\,d\tau,\qquad S_m(0)=0
- formation rule: The ideal third-law reference assigns zero entropy at absolute zero to a perfectly ordered crystal with a nondegenerate ground state. Heat-capacity integrals can then build entropy away from that reference, including any phase-transition contributions if present.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: S_m
    - role: molar thermodynamic entropy, viewed as a function of absolute temperature in this integral model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C_{p,m}
    - role: molar constant-pressure heat capacity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: absolute temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \tau
    - role: integration temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a
    - role: assigned coefficient in the low-temperature molar heat-capacity law aT³
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:third-law:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: S_m(T)=S_m(0)+\int_0^T\frac{C_{p,m}(\tau)}{\tau}\,d\tau,\qquad S_m(0)=0
      - scope ref: scope:third-law
  - scopes:
    - Item:
      - id: scope:third-law
      - kind: guidedConcept
      - domain condition: Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference. The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range. No phase transition or residual entropy is included.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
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
  - claim: An ideal ordered ground state supplies the entropy origin.
  - status: author-derived guided explanation; review pending
  - conditions: Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference. The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range. No phase transition or residual entropy is included.
  - derivation: S_m(0)=0
- Item:
  - claim: At fixed pressure the reversible entropy increment is Cₚ,m dT/T.
  - status: author-derived guided explanation; review pending
  - conditions: Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference. The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range. No phase transition or residual entropy is included.
  - derivation: dS_m=C_{p,m}(T)\,dT/T
- Item:
  - claim: Cubic heat capacity gives a finite cubic entropy.
  - status: author-derived guided explanation; review pending
  - conditions: Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference. The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range. No phase transition or residual entropy is included.
  - derivation: C_{p,m}=aT^3\ \Rightarrow\ S_m=aT^3/3

## Examples

- Item:
  - id: math:example:third-law:case-1
  - title: Ordered-crystal model at 5 K
  - role: original_guided_example
  - question: Ordered-crystal model at 5 K
  - setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature.
  - assumptions:
    - Use exactly the stated case givens: Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=5 K.
  - inputs:
    - description: Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=5 K.
  - steps:
    - Item:
      - index: 1
      - expression: S_m(T)-S_m(0)=\int_0^T0.003\tau^2\,d\tau=0.003T^3/3
      - reason: Integrate heat capacity divided by temperature along a reversible equilibrium path.
    - Item:
      - index: 2
      - expression: S_m(5)=0+0.003(5)^3/3=0.125
      - reason: Apply the ideal third-law reference Sₘ(0)=0.
  - result:
    - conclusion: Molar entropy 0.125 J/(mol K); model Cₚ,m=0.375 J/(mol K).
  - interpretation: This is thermodynamic entropy with physical units. The cubic law is a declared low-temperature model, not a fit for an identified material.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Molar entropy 0.125 J/(mol K); model Cₚ,m=0.375 J/(mol K).
  - limits: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference.
    - The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range.
    - No phase transition or residual entropy is included.
- Item:
  - id: math:example:third-law:case-2
  - title: Ordered-crystal model at 10 K
  - role: original_guided_example
  - question: Ordered-crystal model at 10 K
  - setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature.
  - assumptions:
    - Use exactly the stated case givens: Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=10 K.
  - inputs:
    - description: Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=10 K.
  - steps:
    - Item:
      - index: 1
      - expression: S_m(T)-S_m(0)=\int_0^T0.003\tau^2\,d\tau=0.003T^3/3
      - reason: Integrate heat capacity divided by temperature along a reversible equilibrium path.
    - Item:
      - index: 2
      - expression: S_m(10)=0+0.003(10)^3/3=1
      - reason: Apply the ideal third-law reference Sₘ(0)=0.
  - result:
    - conclusion: Molar entropy 1 J/(mol K); model Cₚ,m=3 J/(mol K).
  - interpretation: This is thermodynamic entropy with physical units. The cubic law is a declared low-temperature model, not a fit for an identified material.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Molar entropy 1 J/(mol K); model Cₚ,m=3 J/(mol K).
  - limits: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference.
    - The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range.
    - No phase transition or residual entropy is included.
- Item:
  - id: math:example:third-law:case-3
  - title: Ordered-crystal model at 15 K
  - role: original_guided_example
  - question: Ordered-crystal model at 15 K
  - setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature.
  - assumptions:
    - Use exactly the stated case givens: Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=15 K.
  - inputs:
    - description: Perfect ordered crystal with nondegenerate ground state; hypothetical low-temperature Cₚ,m=aT³, a=0.003 J/(mol K⁴), T=15 K.
  - steps:
    - Item:
      - index: 1
      - expression: S_m(T)-S_m(0)=\int_0^T0.003\tau^2\,d\tau=0.003T^3/3
      - reason: Integrate heat capacity divided by temperature along a reversible equilibrium path.
    - Item:
      - index: 2
      - expression: S_m(15)=0+0.003(15)^3/3=3.375
      - reason: Apply the ideal third-law reference Sₘ(0)=0.
  - result:
    - conclusion: Molar entropy 3.375 J/(mol K); model Cₚ,m=10.125 J/(mol K).
  - interpretation: This is thermodynamic entropy with physical units. The cubic law is a declared low-temperature model, not a fit for an identified material.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Molar entropy 3.375 J/(mol K); model Cₚ,m=10.125 J/(mol K).
  - limits: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference.
    - The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range.
    - No phase transition or residual entropy is included.
- Item:
  - id: math:example:third-law:case-4
  - title: Recover the cubic coefficient
  - role: original_guided_example
  - question: Recover the cubic coefficient
  - setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature.
  - assumptions:
    - Use exactly the stated case givens: An assigned ideal ordered-crystal model has Sₘ(0)=0 and Sₘ(10 K)=1 J/(mol K); assume Cₚ,m=aT³.
  - inputs:
    - description: An assigned ideal ordered-crystal model has Sₘ(0)=0 and Sₘ(10 K)=1 J/(mol K); assume Cₚ,m=aT³.
  - steps:
    - Item:
      - index: 1
      - expression: S_m=aT^3/3\ \Rightarrow\ a=3S_m/T^3
      - reason: Invert the integrated cubic expression.
    - Item:
      - index: 2
      - expression: a=3(1)/10^3=0.003
      - reason: Recover the coefficient in J/(mol K⁴).
  - result:
    - conclusion: a=0.003 J/(mol K⁴) within this assumed cubic model.
  - interpretation: One supplied entropy value identifies this single model coefficient, not a general real-material heat-capacity function.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a=0.003 J/(mol K⁴) within this assumed cubic model.
  - limits: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference.
    - The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range.
    - No phase transition or residual entropy is included.
- Item:
  - id: math:example:third-law:case-5
  - title: A nonzero ground-state reference
  - role: original_guided_example
  - question: A nonzero ground-state reference
  - setting: A fictional crystal is assigned a low-temperature cubic molar heat capacity, allowing the reader to integrate a finite entropy from zero temperature.
  - assumptions:
    - Use exactly the stated case givens: A different hypothetical disordered model has residual Sₘ(0)=0.4 J/(mol K), while its thermal increment from 0 to 10 K is 1 J/(mol K).
  - inputs:
    - description: A different hypothetical disordered model has residual Sₘ(0)=0.4 J/(mol K), while its thermal increment from 0 to 10 K is 1 J/(mol K).
  - steps:
    - Item:
      - index: 1
      - expression: S_m(10)-S_m(0)=1
      - reason: Keep the reversible thermal entropy increment separate from the reference.
    - Item:
      - index: 2
      - expression: S_m(10)=0.4+1=1.4
      - reason: Add the nonzero residual reference.
  - result:
    - conclusion: Molar entropy 1.4 J/(mol K) for this different model.
  - interpretation: The ideal perfectly ordered nondegenerate-ground-state premise is absent; setting the reference to zero would discard the stated residual entropy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Molar entropy 1.4 J/(mol K) for this different model.
  - limits: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Perfect order, nondegenerate ground state and equilibrium are assumed for the zero reference.
    - The assigned Cₚ,m=aT³ model is used only in its declared low-temperature range.
    - No phase transition or residual entropy is included.

## Glossary

- Item:
  - id: local-third-law-absolute-entropy
  - title: Absolute thermodynamic entropy
  - definition: Entropy referenced to a specified third-law ground state.
  - example: Integrating a cubic heat capacity adds entropy above a zero ground-state reference.
  - symbols:
    []
- Item:
  - id: local-third-law-residual-entropy
  - title: Residual entropy
  - definition: Entropy associated with remaining ground-state multiplicity or frozen disorder.
  - example: A disordered ground-state model cannot simply use the ideal ordered-crystal zero assumption.
  - symbols:
    []
- Item:
  - id: local-third-law-heat-capacity-integral
  - title: Entropy heat-capacity integral
  - definition: A reversible entropy change obtained by integrating heat capacity divided by absolute temperature.
  - example: For Cₚ,m=aT³, the integral from zero is aT³/3.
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

- component id: component:third-law
- renderer id: third-law-visual-model
- renderer version: 1
- model id: third-law-visual-model
- model revision: 1
- expression id: ast:third-law:expression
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
      - case-1: Ordered-crystal model at 5 K
      - case-2: Ordered-crystal model at 10 K
      - case-3: Ordered-crystal model at 15 K
      - case-4: Recover the cubic coefficient
      - case-5: A nonzero ground-state reference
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
  - The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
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
  - prompt: How can an absolute entropy reference anchor an integral?
  - answer: The ideal third-law reference assigns zero entropy at absolute zero to a perfectly ordered crystal with a nondegenerate ground state. Heat-capacity integrals can then build entropy away from that reference, including any phase-transition contributions if present.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Ordered-crystal model at 5 K
  - mapping: This is thermodynamic entropy with physical units. The cubic law is a declared low-temperature model, not a fit for an identified material.
  - limitations: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
  - evidence kind: constructed_example
  - example ref: math:example:third-law:case-1
- Item:
  - context: Ordered-crystal model at 10 K
  - mapping: This is thermodynamic entropy with physical units. The cubic law is a declared low-temperature model, not a fit for an identified material.
  - limitations: The ideal reference does not assert that absolute zero is experimentally reached or that every real crystal has zero residual entropy.
  - evidence kind: constructed_example
  - example ref: math:example:third-law:case-2

## Source Refs

- source:local-completion:third-law

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:third-law. [Original offline authoring: Third law](). Locator: content/planning/local-physical-completion.json · third-law. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
