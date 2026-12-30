---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:molecular-thermodynamics", "id": "math:concept:molecular-thermodynamics", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:molecular-thermodynamics", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ee5927d3e59f62678036a1d5c7d165229ead204c86d3f1aabfecc6f07b2c15f4"}, "purpose": "How can molecular state weights produce a physical free energy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ee5927d3e59f62678036a1d5c7d165229ead204c86d3f1aabfecc6f07b2c15f4", "status": "draft", "title": "Molecular thermodynamics", "topics": ["mathematics", "thermodynamics", "molecular thermodynamics"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Molecular thermodynamics

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:molecular-thermodynamics; revision 0.1.0-draft. Setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution. Expression: $z=1+e^{-\varepsilon/(k_BT)},\quad Z_N=z^N,\quad F_{\mathrm{int}}=-k_BT\ln Z_N$. Conditions required for a defined value (a case may test their violation): Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε. Canonical equilibrium at common positive temperature. Translational, rotational and interaction contributions are omitted rather than silently included. Scope: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.

## Schema Version

0.1.0

## Id

math:concept:molecular-thermodynamics

## Slug

molecular-thermodynamics

## Type

concept

## Title

Molecular thermodynamics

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

- molecular thermodynamics

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How can molecular state weights produce a physical free energy?

## Meaning

Molecular thermodynamics relates a declared microscopic state model to thermodynamic quantities. For independent distinguishable fixed-site two-level units, partition factors multiply and the internal Helmholtz free energy becomes a logarithm of that product. This restricted model is not a full fluid partition function.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:statistical-mechanics
  - math:concept:chemical-potential
  - math:concept:first-law
- depth:
  []

## Definition

- setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution.
- formal latex: z=1+e^{-\varepsilon/(k_BT)},\quad Z_N=z^N,\quad F_{\mathrm{int}}=-k_BT\ln Z_N
- signature:
  - z: single fixed-site internal partition factor
  - Z N: partition factor for N independent distinguishable fixed-site units
  - N: nonnegative integer number of modeled sites
  - \varepsilon: positive internal excited-state gap
  - k B: Boltzmann constant
  - T: positive absolute temperature
  - F {\mathrm{int}}: Helmholtz free-energy contribution of the modeled internal degrees
  - U {\mathrm{int}}: mean-energy contribution of those internal degrees
  - \delta: common per-unit energy-reference shift
- conditions:
  - Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε.
  - Canonical equilibrium at common positive temperature.
  - Translational, rotational and interaction contributions are omitted rather than silently included.
- domain notes: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:molecular-thermodynamics

## Grammar

- pronunciation: Molecular thermodynamics
- expression latex: z=1+e^{-\varepsilon/(k_BT)},\quad Z_N=z^N,\quad F_{\mathrm{int}}=-k_BT\ln Z_N
- formation rule: Molecular thermodynamics relates a declared microscopic state model to thermodynamic quantities. For independent distinguishable fixed-site two-level units, partition factors multiply and the internal Helmholtz free energy becomes a logarithm of that product. This restricted model is not a full fluid partition function.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: z
    - role: single fixed-site internal partition factor
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Z_N
    - role: partition factor for N independent distinguishable fixed-site units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: N
    - role: nonnegative integer number of modeled sites
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \varepsilon
    - role: positive internal excited-state gap
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k_B
    - role: Boltzmann constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: positive absolute temperature
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F_{\mathrm{int}}
    - role: Helmholtz free-energy contribution of the modeled internal degrees
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U_{\mathrm{int}}
    - role: mean-energy contribution of those internal degrees
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \delta
    - role: common per-unit energy-reference shift
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:molecular-thermodynamics:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: z=1+e^{-\varepsilon/(k_BT)},\quad Z_N=z^N,\quad F_{\mathrm{int}}=-k_BT\ln Z_N
      - scope ref: scope:molecular-thermodynamics
  - scopes:
    - Item:
      - id: scope:molecular-thermodynamics
      - kind: guidedConcept
      - domain condition: Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε. Canonical equilibrium at common positive temperature. Translational, rotational and interaction contributions are omitted rather than silently included.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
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
  - claim: Each site supplies ground and excited Boltzmann weights.
  - status: author-derived guided explanation; review pending
  - conditions: Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε. Canonical equilibrium at common positive temperature. Translational, rotational and interaction contributions are omitted rather than silently included.
  - derivation: z=1+e^{-\varepsilon/(k_BT)}
- Item:
  - claim: Independence makes the full internal factor a product.
  - status: author-derived guided explanation; review pending
  - conditions: Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε. Canonical equilibrium at common positive temperature. Translational, rotational and interaction contributions are omitted rather than silently included.
  - derivation: Z_N=z^N
- Item:
  - claim: The partition logarithm converts the product into additive free energy.
  - status: author-derived guided explanation; review pending
  - conditions: Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε. Canonical equilibrium at common positive temperature. Translational, rotational and interaction contributions are omitted rather than silently included.
  - derivation: F_{\mathrm{int}}=-Nk_BT\ln z

## Examples

- Item:
  - id: math:example:molecular-thermodynamics:case-1
  - title: 1 independent fixed-site units
  - role: original_guided_example
  - question: 1 independent fixed-site units
  - setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution.
  - assumptions:
    - Use exactly the stated case givens: Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=1; only these internal degrees of freedom are modeled.
  - inputs:
    - description: Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=1; only these internal degrees of freedom are modeled.
  - steps:
    - Item:
      - index: 1
      - expression: Z_N=(1+e^{-1})^{1}\approx1.36788
      - reason: Multiply identical independent single-unit partition factors.
    - Item:
      - index: 2
      - expression: F_{\mathrm{int}}/(k_BT)=-1\ln(1+e^{-1})\approx-0.313262
      - reason: Take the logarithm to obtain the internal Helmholtz free energy.
  - result:
    - conclusion: Internal F/(kBT)≈-0.313262; internal U/ε≈0.268941.
  - interpretation: The fixed-site distinguishable model omits translation and inter-unit interactions; no gas partition factor or 1/N! term is implied.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Internal F/(kBT)≈-0.313262; internal U/ε≈0.268941.
  - limits: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε.
    - Canonical equilibrium at common positive temperature.
    - Translational, rotational and interaction contributions are omitted rather than silently included.
- Item:
  - id: math:example:molecular-thermodynamics:case-2
  - title: 2 independent fixed-site units
  - role: original_guided_example
  - question: 2 independent fixed-site units
  - setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution.
  - assumptions:
    - Use exactly the stated case givens: Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=2; only these internal degrees of freedom are modeled.
  - inputs:
    - description: Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=2; only these internal degrees of freedom are modeled.
  - steps:
    - Item:
      - index: 1
      - expression: Z_N=(1+e^{-1})^{2}\approx1.87109
      - reason: Multiply identical independent single-unit partition factors.
    - Item:
      - index: 2
      - expression: F_{\mathrm{int}}/(k_BT)=-2\ln(1+e^{-1})\approx-0.626523
      - reason: Take the logarithm to obtain the internal Helmholtz free energy.
  - result:
    - conclusion: Internal F/(kBT)≈-0.626523; internal U/ε≈0.537883.
  - interpretation: The fixed-site distinguishable model omits translation and inter-unit interactions; no gas partition factor or 1/N! term is implied.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Internal F/(kBT)≈-0.626523; internal U/ε≈0.537883.
  - limits: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε.
    - Canonical equilibrium at common positive temperature.
    - Translational, rotational and interaction contributions are omitted rather than silently included.
- Item:
  - id: math:example:molecular-thermodynamics:case-3
  - title: 4 independent fixed-site units
  - role: original_guided_example
  - question: 4 independent fixed-site units
  - setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution.
  - assumptions:
    - Use exactly the stated case givens: Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=4; only these internal degrees of freedom are modeled.
  - inputs:
    - description: Distinguishable fixed-site units each have internal levels 0 and ε; ε/(kBT)=1; N=4; only these internal degrees of freedom are modeled.
  - steps:
    - Item:
      - index: 1
      - expression: Z_N=(1+e^{-1})^{4}\approx3.50099
      - reason: Multiply identical independent single-unit partition factors.
    - Item:
      - index: 2
      - expression: F_{\mathrm{int}}/(k_BT)=-4\ln(1+e^{-1})\approx-1.25305
      - reason: Take the logarithm to obtain the internal Helmholtz free energy.
  - result:
    - conclusion: Internal F/(kBT)≈-1.25305; internal U/ε≈1.07577.
  - interpretation: The fixed-site distinguishable model omits translation and inter-unit interactions; no gas partition factor or 1/N! term is implied.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Internal F/(kBT)≈-1.25305; internal U/ε≈1.07577.
  - limits: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε.
    - Canonical equilibrium at common positive temperature.
    - Translational, rotational and interaction contributions are omitted rather than silently included.
- Item:
  - id: math:example:molecular-thermodynamics:case-4
  - title: Recover the fixed-site unit count
  - role: original_guided_example
  - question: Recover the fixed-site unit count
  - setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution.
  - assumptions:
    - Use exactly the stated case givens: Each independent, distinguishable fixed site has levels 0 and ε with ε/(kBT) = 1. Given Fint = −3kBT ln(1 + e⁻¹), find the site count.
  - inputs:
    - description: Each independent, distinguishable fixed site has levels 0 and ε with ε/(kBT) = 1. Given Fint = −3kBT ln(1 + e⁻¹), find the site count.
  - steps:
    - Item:
      - index: 1
      - expression: N=-F_{\mathrm{int}}/[k_BT\ln(1+e^{-1})]
      - reason: Invert the additive internal free-energy relation.
    - Item:
      - index: 2
      - expression: N=3
      - reason: Cancel the common nonzero thermal and logarithmic factor.
  - result:
    - conclusion: Three modeled fixed-site units.
  - interpretation: This inverse only counts the declared independent internal units, not an unspecified amount of an actual substance.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Three modeled fixed-site units.
  - limits: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε.
    - Canonical equilibrium at common positive temperature.
    - Translational, rotational and interaction contributions are omitted rather than silently included.
- Item:
  - id: math:example:molecular-thermodynamics:case-5
  - title: Shift every energy reference
  - role: original_guided_example
  - question: Shift every energy reference
  - setting: A hypothetical array has fixed distinguishable sites, each carrying a two-state internal degree of freedom. Their state weights feed a product partition function and then an additive internal free-energy contribution.
  - assumptions:
    - Use exactly the stated case givens: Two independent fixed-site units each have both levels shifted upward by δ=3 energy units.
  - inputs:
    - description: Two independent fixed-site units each have both levels shifted upward by δ=3 energy units.
  - steps:
    - Item:
      - index: 1
      - expression: F_{\mathrm{int}}^\prime=F_{\mathrm{int}}+N\delta=F_{\mathrm{int}}+6
      - reason: A common energy shift multiplies each partition factor by its Boltzmann reference factor.
    - Item:
      - index: 2
      - expression: U_{\mathrm{int}}^\prime=U_{\mathrm{int}}+6\ \Rightarrow\ (U^\prime-F^\prime)/T=(U-F)/T
      - reason: The matching shifts cancel from thermodynamic entropy.
  - result:
    - conclusion: Free energy and mean energy shift by six energy units; entropy is unchanged.
  - interpretation: An additive energy convention must not change state probabilities or the physical entropy difference.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Free energy and mean energy shift by six energy units; entropy is unchanged.
  - limits: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent distinguishable fixed sites, each with two nondegenerate internal states 0 and ε.
    - Canonical equilibrium at common positive temperature.
    - Translational, rotational and interaction contributions are omitted rather than silently included.

## Glossary

- Item:
  - id: local-prep-molecular-thermodynamics-helmholtz-free-energy
  - title: Helmholtz free energy
  - definition: The state quantity F=U−TS for the specified equilibrium description; the canonical partition function gives its microscopic representation under appropriate conditions.
  - example: The fixed-site internal contribution is Fint=−kBT ln ZN.
  - symbols:
    []
- Item:
  - id: local-prep-molecular-thermodynamics-internal-partition-factor
  - title: Internal partition factor
  - definition: A sum of state weights for only the explicitly modeled internal degrees of freedom.
  - example: The two-state site factor is 1+exp(−ε/(kBT)).
  - symbols:
    []
- Item:
  - id: local-prep-molecular-thermodynamics-fixed-site-distinguishability
  - title: Fixed-site distinguishability
  - definition: A model where units are identified by separate fixed locations rather than freely permutable translational gas particles.
  - example: Site one and site two are distinct modeled locations.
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
  - target: math:concept:statistical-mechanics
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:chemical-potential
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:first-law
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:molecular-thermodynamics
- renderer id: molecular-thermodynamics-visual-model
- renderer version: 1
- model id: molecular-thermodynamics-visual-model
- model revision: 1
- expression id: ast:molecular-thermodynamics:expression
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
      - case-1: 1 independent fixed-site units
      - case-2: 2 independent fixed-site units
      - case-3: 4 independent fixed-site units
      - case-4: Recover the fixed-site unit count
      - case-5: Shift every energy reference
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
  - The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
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
  - prompt: How can molecular state weights produce a physical free energy?
  - answer: Molecular thermodynamics relates a declared microscopic state model to thermodynamic quantities. For independent distinguishable fixed-site two-level units, partition factors multiply and the internal Helmholtz free energy becomes a logarithm of that product. This restricted model is not a full fluid partition function.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: 1 independent fixed-site units
  - mapping: The fixed-site distinguishable model omits translation and inter-unit interactions; no gas partition factor or 1/N! term is implied.
  - limitations: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
  - evidence kind: constructed_example
  - example ref: math:example:molecular-thermodynamics:case-1
- Item:
  - context: 2 independent fixed-site units
  - mapping: The fixed-site distinguishable model omits translation and inter-unit interactions; no gas partition factor or 1/N! term is implied.
  - limitations: The guide does not identify a real molecule, a full material equation of state or quantum statistics of indistinguishable particles. Thermodynamic entropy from (U−F)/T carries physical entropy units.
  - evidence kind: constructed_example
  - example ref: math:example:molecular-thermodynamics:case-2

## Source Refs

- source:local-completion:molecular-thermodynamics

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:molecular-thermodynamics. [Original offline authoring: Molecular thermodynamics](). Locator: content/planning/local-physical-preparation-completion.json · molecular-thermodynamics. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
