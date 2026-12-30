---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:landauer-principle", "id": "math:concept:landauer-principle", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:landauer-principle", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "42934469ffa54a25c2cb7e4aff7ab8ea737949c43f0ca0243e635d5c38f1e24d"}, "purpose": "Why is resetting an unknown bit different from flipping a bit?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "42934469ffa54a25c2cb7e4aff7ab8ea737949c43f0ca0243e635d5c38f1e24d", "status": "draft", "title": "Landauer principle", "topics": ["mathematics", "information", "landauer principle"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Landauer principle

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:landauer-principle; revision 0.1.0-draft. Setting: A memory starts with an equally likely zero or one. Compare a reset, which leaves zero in either case, with a flip, which preserves the distinction between the inputs. Expression: $Q_{\mathrm{bath}}\ge k_{\mathrm B}T\ln2\quad\text{for the stated unbiased-bit reset}$. Conditions required for a defined value (a case may test their violation): The initial bit is unbiased and the two logical states have equal free energy. The reset apparatus completes an isothermal cycle with a reservoir at T. The standard thermodynamic treatment applies; extra resources and correlations are not supplied. Scope: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.

## Schema Version

0.1.0

## Id

math:concept:landauer-principle

## Slug

landauer-principle

## Type

concept

## Title

Landauer principle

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

- landauer principle

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

Why is resetting an unknown bit different from flipping a bit?

## Meaning

Landauer’s principle connects logically irreversible information loss with thermodynamic accounting. In a standard ideal model, resetting an unbiased bit in a degenerate memory while restoring the apparatus isothermally requires at least kBT ln2 of work and releases at least that heat to the reservoir. The bound depends on stated physical and statistical assumptions; it is not a price for every computation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:entropy
  - math:concept:heat-balance
- depth:
  []

## Definition

- setting: A memory starts with an equally likely zero or one. Compare a reset, which leaves zero in either case, with a flip, which preserves the distinction between the inputs.
- formal latex: Q_{\mathrm{bath}}\ge k_{\mathrm B}T\ln2\quad\text{for the stated unbiased-bit reset}
- signature:
  - Q {\mathrm{bath}}: average heat released to the reservoir
  - k {\mathrm B}: Boltzmann constant
  - T: positive reservoir temperature
- conditions:
  - The initial bit is unbiased and the two logical states have equal free energy.
  - The reset apparatus completes an isothermal cycle with a reservoir at T.
  - The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
- domain notes: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:landauer-principle

## Grammar

- pronunciation: Landauer principle
- expression latex: Q_{\mathrm{bath}}\ge k_{\mathrm B}T\ln2\quad\text{for the stated unbiased-bit reset}
- formation rule: Landauer’s principle connects logically irreversible information loss with thermodynamic accounting. In a standard ideal model, resetting an unbiased bit in a degenerate memory while restoring the apparatus isothermally requires at least kBT ln2 of work and releases at least that heat to the reservoir. The bound depends on stated physical and statistical assumptions; it is not a price for every computation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: Q_{\mathrm{bath}}
    - role: average heat released to the reservoir
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k_{\mathrm B}
    - role: Boltzmann constant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: T
    - role: positive reservoir temperature
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:landauer-principle:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: Q_{\mathrm{bath}}\ge k_{\mathrm B}T\ln2\quad\text{for the stated unbiased-bit reset}
      - scope ref: scope:landauer-principle
  - scopes:
    - Item:
      - id: scope:landauer-principle
      - kind: guidedConcept
      - domain condition: The initial bit is unbiased and the two logical states have equal free energy. The reset apparatus completes an isothermal cycle with a reservoir at T. The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: Both permitted inputs become the same logical output.
  - status: author-derived guided explanation; review pending
  - conditions: The initial bit is unbiased and the two logical states have equal free energy. The reset apparatus completes an isothermal cycle with a reservoir at T. The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
  - derivation: 0\mapsto0,\quad1\mapsto0
- Item:
  - claim: An unbiased bit has entropy one bit.
  - status: author-derived guided explanation; review pending
  - conditions: The initial bit is unbiased and the two logical states have equal free energy. The reset apparatus completes an isothermal cycle with a reservoir at T. The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
  - derivation: H=1
- Item:
  - claim: The reservoir receives at least the stated energy scale on average.
  - status: author-derived guided explanation; review pending
  - conditions: The initial bit is unbiased and the two logical states have equal free energy. The reset apparatus completes an isothermal cycle with a reservoir at T. The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
  - derivation: Q_{\mathrm{bath}}\ge k_{\mathrm B}T\ln2

## Examples

- Item:
  - id: math:example:landauer-principle:case-1
  - title: One unbiased bit
  - role: original_guided_example
  - question: One unbiased bit
  - setting: A memory starts with an equally likely zero or one. Compare a reset, which leaves zero in either case, with a flip, which preserves the distinction between the inputs.
  - assumptions:
    - Use exactly the stated case givens: Let u=kBT ln2; reset one unbiased degenerate bit.
  - inputs:
    - description: Let u=kBT ln2; reset one unbiased degenerate bit.
  - steps:
    - Item:
      - index: 1
      - expression: Initial logical entropy=1 bit; final entropy=0
      - reason: The operation removes one bit of uncertainty.
    - Item:
      - index: 2
      - expression: Qbath≥u
      - reason: Use the standard assumptions.
  - result:
    - conclusion: At leastu of average reservoir heat.
  - interpretation: The limit concerns this reset process, not a generic logic gate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: At leastu of average reservoir heat.
  - limits: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The initial bit is unbiased and the two logical states have equal free energy.
    - The reset apparatus completes an isothermal cycle with a reservoir at T.
    - The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
- Item:
  - id: math:example:landauer-principle:case-2
  - title: Two independent bits
  - role: original_guided_example
  - question: Two independent bits
  - setting: A memory starts with an equally likely zero or one. Compare a reset, which leaves zero in either case, with a flip, which preserves the distinction between the inputs.
  - assumptions:
    - Use exactly the stated case givens: Let u = kBT ln 2. Reset two independent unbiased bits isothermally at temperature T. Each bit’s two states have equal free energy.
  - inputs:
    - description: Let u = kBT ln 2. Reset two independent unbiased bits isothermally at temperature T. Each bit’s two states have equal free energy.
  - steps:
    - Item:
      - index: 1
      - expression: Initial entropy=1+1=2 bits
      - reason: Independence permits addition.
    - Item:
      - index: 2
      - expression: Qbath≥2u
      - reason: Apply the entropy-removal scale.
  - result:
    - conclusion: At least2u.
  - interpretation: Counting occupied cells alone is insufficient if their uncertainty is different.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: At least2u.
  - limits: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The initial bit is unbiased and the two logical states have equal free energy.
    - The reset apparatus completes an isothermal cycle with a reservoir at T.
    - The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
- Item:
  - id: math:example:landauer-principle:case-3
  - title: A reversible flip
  - role: original_guided_example
  - question: A reversible flip
  - setting: A memory starts with an equally likely zero or one. Compare a reset, which leaves zero in either case, with a flip, which preserves the distinction between the inputs.
  - assumptions:
    - Use exactly the stated case givens: Apply NOT to an unknown bit.
  - inputs:
    - description: Apply NOT to an unknown bit.
  - steps:
    - Item:
      - index: 1
      - expression: 0→1;1→0
      - reason: The outputs distinguish the two inputs.
    - Item:
      - index: 2
      - expression: Initial and final logical entropy both equal1 bit
      - reason: The logical mapping erases no distinction.
  - result:
    - conclusion: The one-bit erasure bound is not triggered by NOT alone.
  - interpretation: This does not claim a physical NOT gate is costless.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The one-bit erasure bound is not triggered by NOT alone.
  - limits: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The initial bit is unbiased and the two logical states have equal free energy.
    - The reset apparatus completes an isothermal cycle with a reservoir at T.
    - The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
- Item:
  - id: math:example:landauer-principle:case-4
  - title: An already known zero
  - role: original_guided_example
  - question: An already known zero
  - setting: A memory starts with an equally likely zero or one. Compare a reset, which leaves zero in either case, with a flip, which preserves the distinction between the inputs.
  - assumptions:
    - Use exactly the stated case givens: The bit is known to be0; the command leaves0 unchanged.
  - inputs:
    - description: The bit is known to be0; the command leaves0 unchanged.
  - steps:
    - Item:
      - index: 1
      - expression: Initial and final entropy are0
      - reason: There is no initially unknown bit to remove.
    - Item:
      - index: 2
      - expression: The unbiased-one-bit premise fails
      - reason: Do not automatically assign the one-bit reset bound.
  - result:
    - conclusion: No one-bit entropy-loss cost follows from the logical map here.
  - interpretation: Real implementation costs still depend on physical conditions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No one-bit entropy-loss cost follows from the logical map here.
  - limits: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The initial bit is unbiased and the two logical states have equal free energy.
    - The reset apparatus completes an isothermal cycle with a reservoir at T.
    - The standard thermodynamic treatment applies; extra resources and correlations are not supplied.
- Item:
  - id: math:example:landauer-principle:case-5
  - title: A real reset above the bound
  - role: original_guided_example
  - question: A real reset above the bound
  - setting: A memory starts with an equally likely zero or one. Compare a reset, which leaves zero in either case, with a flip, which preserves the distinction between the inputs.
  - assumptions:
    - Use exactly the stated case givens: Let u = kBT ln 2. An isothermal reset of one unbiased bit releases 3u of heat on average. Both bit states have equal free energy.
  - inputs:
    - description: Let u = kBT ln 2. An isothermal reset of one unbiased bit releases 3u of heat on average. Both bit states have equal free energy.
  - steps:
    - Item:
      - index: 1
      - expression: 3u≥u
      - reason: The reported dissipation is consistent with the lower bound.
    - Item:
      - index: 2
      - expression: 3u−u=2u
      - reason: The excess is above the ideal minimum.
  - result:
    - conclusion: The bound is not an efficiency guarantee.
  - interpretation: A lower limit does not predict actual dissipation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The bound is not an efficiency guarantee.
  - limits: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The initial bit is unbiased and the two logical states have equal free energy.
    - The reset apparatus completes an isothermal cycle with a reservoir at T.
    - The standard thermodynamic treatment applies; extra resources and correlations are not supplied.

## Glossary

- Item:
  - id: local-landauer-principle-logical-erasure
  - title: Logical erasure
  - definition: A logical transformation that removes distinctions among permitted input states.
  - example: Reset maps both0 and1 to0.
  - symbols:
    []
- Item:
  - id: local-landauer-principle-degenerate-memory
  - title: Degenerate memory
  - definition: A model whose logical states have equal relevant energy or free-energy levels.
  - example: The standard unbiased-bit example treats both states symmetrically.
  - symbols:
    []
- Item:
  - id: local-landauer-principle-isothermal-process
  - title: Isothermal process
  - definition: A process occurring with a specified constant reservoir temperature.
  - example: The reset model couples to one reservoir atT.
  - symbols:
    []
- Item:
  - id: local-landauer-principle-thermodynamic-bound
  - title: Thermodynamic bound
  - definition: A limit derived under specified physical and statistical conditions.
  - example: Actual reset heat may exceed the ideal minimum.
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
  - target: math:concept:entropy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:heat-balance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:landauer-principle
- renderer id: landauer-principle-visual-model
- renderer version: 1
- model id: landauer-principle-visual-model
- model revision: 1
- expression id: ast:landauer-principle:expression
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
      - case-1: One unbiased bit
      - case-2: Two independent bits
      - case-3: A reversible flip
      - case-4: An already known zero
      - case-5: A real reset above the bound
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
  - Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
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
  - prompt: Why is resetting an unknown bit different from flipping a bit?
  - answer: Landauer’s principle connects logically irreversible information loss with thermodynamic accounting. In a standard ideal model, resetting an unbiased bit in a degenerate memory while restoring the apparatus isothermally requires at least kBT ln2 of work and releases at least that heat to the reservoir. The bound depends on stated physical and statistical assumptions; it is not a price for every computation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: One unbiased bit
  - mapping: The limit concerns this reset process, not a generic logic gate.
  - limitations: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
  - evidence kind: constructed_example
  - example ref: math:example:landauer-principle:case-1
- Item:
  - context: Two independent bits
  - mapping: Counting occupied cells alone is insufficient if their uncertainty is different.
  - limitations: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
  - evidence kind: constructed_example
  - example ref: math:example:landauer-principle:case-2

## Source Refs

- source:local-completion:landauer-principle

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:landauer-principle. [Original offline authoring: Landauer principle](). Locator: content/planning/local-systems-completion.json · landauer-principle. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
