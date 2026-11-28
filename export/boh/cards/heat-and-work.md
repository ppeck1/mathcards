---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:heat-and-work", "id": "math:concept:heat-and-work", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:heat-and-work", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6367256153674246b3d0127cfe805c1b2931a814237328d4c9660e93146da4be"}, "purpose": "Why must transferred heat and boundary work retain their path and signs?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6367256153674246b3d0127cfe805c1b2931a814237328d4c9660e93146da4be", "status": "draft", "title": "Heat and work", "topics": ["mathematics", "thermodynamics", "heat and work"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Heat and work

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:heat-and-work; revision 0.1.0-draft. Setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus. Expression: $W_{\mathrm{out}}=\int p_{\mathrm{ext}}\,dV,\qquad W_{\mathrm{out}}=p_{\mathrm{ext}}\Delta V\ \text{for constant }p_{\mathrm{ext}}$. Conditions required for a defined value (a case may test their violation): Only the stated simple pressure-volume boundary-work mode is modeled. Constant external pressure is supplied for the numeric cases. One kPa·L equals one joule; heat in and work out are positive conventions. Scope: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.

## Schema Version

0.1.0

## Id

math:concept:heat-and-work

## Slug

heat-and-work

## Type

concept

## Title

Heat and work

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

- heat and work

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why must transferred heat and boundary work retain their path and signs?

## Meaning

Heat and work are distinct modes of energy transfer across a system boundary, not amounts stored as heat and work inside a state. For a simple moving boundary, pressure-volume work depends on external pressure along the volume change; the sign convention must be stated.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:state-functions
  - math:concept:heat-balance
- depth:
  []

## Definition

- setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus.
- formal latex: W_{\mathrm{out}}=\int p_{\mathrm{ext}}\,dV,\qquad W_{\mathrm{out}}=p_{\mathrm{ext}}\Delta V\ \text{for constant }p_{\mathrm{ext}}
- signature:
  - W {\mathrm{out}}: boundary work positive when delivered by the system
  - p {\mathrm{ext}}: declared opposing external pressure
  - V: system volume coordinate
  - \Delta V: final-minus-initial volume change
  - Q: heat positive into the system in the illustrative transfer balance
  - \delta W {\mathrm{out}}: path-dependent infinitesimal outward-work transfer
  - dV: volume differential along the stated boundary path
- conditions:
  - Only the stated simple pressure-volume boundary-work mode is modeled.
  - Constant external pressure is supplied for the numeric cases.
  - One kPa·L equals one joule; heat in and work out are positive conventions.
- domain notes: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:heat-and-work

## Grammar

- pronunciation: Heat and work
- expression latex: W_{\mathrm{out}}=\int p_{\mathrm{ext}}\,dV,\qquad W_{\mathrm{out}}=p_{\mathrm{ext}}\Delta V\ \text{for constant }p_{\mathrm{ext}}
- formation rule: Heat and work are distinct modes of energy transfer across a system boundary, not amounts stored as heat and work inside a state. For a simple moving boundary, pressure-volume work depends on external pressure along the volume change; the sign convention must be stated.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: W_{\mathrm{out}}
    - role: boundary work positive when delivered by the system
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_{\mathrm{ext}}
    - role: declared opposing external pressure
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V
    - role: system volume coordinate
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta V
    - role: final-minus-initial volume change
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Q
    - role: heat positive into the system in the illustrative transfer balance
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \delta W_{\mathrm{out}}
    - role: path-dependent infinitesimal outward-work transfer
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: dV
    - role: volume differential along the stated boundary path
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:heat-and-work:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: W_{\mathrm{out}}=\int p_{\mathrm{ext}}\,dV,\qquad W_{\mathrm{out}}=p_{\mathrm{ext}}\Delta V\ \text{for constant }p_{\mathrm{ext}}
      - scope ref: scope:heat-and-work
  - scopes:
    - Item:
      - id: scope:heat-and-work
      - kind: guidedConcept
      - domain condition: Only the stated simple pressure-volume boundary-work mode is modeled. Constant external pressure is supplied for the numeric cases. One kPa·L equals one joule; heat in and work out are positive conventions.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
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
  - claim: Distinguish energy crossing the boundary from energy stored in a state.
  - status: author-derived guided explanation; review pending
  - conditions: Only the stated simple pressure-volume boundary-work mode is modeled. Constant external pressure is supplied for the numeric cases. One kPa·L equals one joule; heat in and work out are positive conventions.
  - derivation: Q,\ W_{\mathrm{out}}
- Item:
  - claim: External pressure weights each boundary-volume change.
  - status: author-derived guided explanation; review pending
  - conditions: Only the stated simple pressure-volume boundary-work mode is modeled. Constant external pressure is supplied for the numeric cases. One kPa·L equals one joule; heat in and work out are positive conventions.
  - derivation: \delta W_{\mathrm{out}}=p_{\mathrm{ext}}\,dV
- Item:
  - claim: Expansion and compression produce opposite signed boundary work.
  - status: author-derived guided explanation; review pending
  - conditions: Only the stated simple pressure-volume boundary-work mode is modeled. Constant external pressure is supplied for the numeric cases. One kPa·L equals one joule; heat in and work out are positive conventions.
  - derivation: W_{\mathrm{out}}=p_{\mathrm{ext}}\Delta V

## Examples

- Item:
  - id: math:example:heat-and-work:case-1
  - title: Expansion against fixed pressure
  - role: original_guided_example
  - question: Expansion against fixed pressure
  - setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus.
  - assumptions:
    - Use exactly the stated case givens: Assigned pext=2 kPa and ΔV=+3 L.
  - inputs:
    - description: Assigned pext=2 kPa and ΔV=+3 L.
  - steps:
    - Item:
      - index: 1
      - expression: W_{\mathrm{out}}=2(3)=6\ \mathrm{kPa\,L}
      - reason: Multiply the declared external pressure by the volume increase.
    - Item:
      - index: 2
      - expression: 6\ \mathrm{kPa\,L}=6\ \mathrm J
      - reason: Convert the pressure-volume product to energy.
  - result:
    - conclusion: Boundary work +6 J out of the system.
  - interpretation: A positive volume change gives positive work under this convention.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Boundary work +6 J out of the system.
  - limits: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the stated simple pressure-volume boundary-work mode is modeled.
    - Constant external pressure is supplied for the numeric cases.
    - One kPa·L equals one joule; heat in and work out are positive conventions.
- Item:
  - id: math:example:heat-and-work:case-2
  - title: Compression at the same pressure
  - role: original_guided_example
  - question: Compression at the same pressure
  - setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus.
  - assumptions:
    - Use exactly the stated case givens: Assigned pext=2 kPa and ΔV=−3 L.
  - inputs:
    - description: Assigned pext=2 kPa and ΔV=−3 L.
  - steps:
    - Item:
      - index: 1
      - expression: W_{\mathrm{out}}=2(-3)=-6\ \mathrm{kPa\,L}
      - reason: Keep the signed volume decrease.
    - Item:
      - index: 2
      - expression: W_{\mathrm{in}}=6\ \mathrm J
      - reason: Negative outward work represents positive work supplied to the system.
  - result:
    - conclusion: Boundary work −6 J outward, equivalently 6 J inward.
  - interpretation: This sign reversal does not itself specify the heat transfer.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Boundary work −6 J outward, equivalently 6 J inward.
  - limits: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the stated simple pressure-volume boundary-work mode is modeled.
    - Constant external pressure is supplied for the numeric cases.
    - One kPa·L equals one joule; heat in and work out are positive conventions.
- Item:
  - id: math:example:heat-and-work:case-3
  - title: No opposing pressure in the idealization
  - role: original_guided_example
  - question: No opposing pressure in the idealization
  - setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus.
  - assumptions:
    - Use exactly the stated case givens: Assigned external pressure zero, with a hypothetical +3 L volume change.
  - inputs:
    - description: Assigned external pressure zero, with a hypothetical +3 L volume change.
  - steps:
    - Item:
      - index: 1
      - expression: W_{\mathrm{out}}=0(3)=0
      - reason: A zero opposing pressure makes this boundary-work term vanish.
    - Item:
      - index: 2
      - expression: \Delta V=3\ \mathrm L\ne0
      - reason: A nonzero volume change need not imply nonzero boundary work.
  - result:
    - conclusion: Zero work in this declared external-pressure model.
  - interpretation: The state path may be irreversible; no reversible internal-pressure integral is substituted.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Zero work in this declared external-pressure model.
  - limits: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the stated simple pressure-volume boundary-work mode is modeled.
    - Constant external pressure is supplied for the numeric cases.
    - One kPa·L equals one joule; heat in and work out are positive conventions.
- Item:
  - id: math:example:heat-and-work:case-4
  - title: Infer a volume change
  - role: original_guided_example
  - question: Infer a volume change
  - setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus.
  - assumptions:
    - Use exactly the stated case givens: Assigned constant pext=3 kPa and supplied Wout=12 J.
  - inputs:
    - description: Assigned constant pext=3 kPa and supplied Wout=12 J.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta V=W_{\mathrm{out}}/p_{\mathrm{ext}}
      - reason: Invert the constant-pressure boundary-work relation.
    - Item:
      - index: 2
      - expression: \Delta V=12/3=4\ \mathrm L
      - reason: Use compatible joule, kPa and liter units.
  - result:
    - conclusion: Volume increase 4 L.
  - interpretation: The inverse requires the specified work mode and external-pressure history.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Volume increase 4 L.
  - limits: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the stated simple pressure-volume boundary-work mode is modeled.
    - Constant external pressure is supplied for the numeric cases.
    - One kPa·L equals one joule; heat in and work out are positive conventions.
- Item:
  - id: math:example:heat-and-work:case-5
  - title: Compare path-dependent heat ledgers
  - role: original_guided_example
  - question: Compare path-dependent heat ledgers
  - setting: A hypothetical piston ledger records constant external pressure and a signed volume change. It compares expansion, compression and a zero-opposing-pressure idealization without prescribing an apparatus.
  - assumptions:
    - Use exactly the stated case givens: Both proposed paths have ΔU=10 J; one has Wout=0 and the other Wout=5 J, with ΔU=Q−Wout.
  - inputs:
    - description: Both proposed paths have ΔU=10 J; one has Wout=0 and the other Wout=5 J, with ΔU=Q−Wout.
  - steps:
    - Item:
      - index: 1
      - expression: Q_1=10+0=10\ \mathrm J
      - reason: Recover heat input for the first transfer ledger.
    - Item:
      - index: 2
      - expression: Q_2=10+5=15\ \mathrm J
      - reason: The other path requires different heat for the same endpoint energy change.
  - result:
    - conclusion: Heat inputs 10 and 15 J for the two ledgers.
  - interpretation: Endpoint energy does not determine heat independently of work, and the first law alone does not certify either path.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Heat inputs 10 and 15 J for the two ledgers.
  - limits: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Only the stated simple pressure-volume boundary-work mode is modeled.
    - Constant external pressure is supplied for the numeric cases.
    - One kPa·L equals one joule; heat in and work out are positive conventions.

## Glossary

- Item:
  - id: local-prep-heat-and-work-heat-transfer
  - title: Heat transfer
  - definition: Energy transfer associated with a temperature difference across a chosen boundary, distinguished from work.
  - example: The convention Q>0 means heat enters the system.
  - symbols:
    []
- Item:
  - id: local-prep-heat-and-work-boundary-work
  - title: Pressure-volume boundary work
  - definition: Mechanical energy transfer associated with a boundary volume change against external pressure.
  - example: At constant external pressure, Wout=p_extΔV.
  - symbols:
    []
- Item:
  - id: local-prep-heat-and-work-work-unit-product
  - title: Pressure-volume energy unit
  - definition: A pressure multiplied by a volume has energy dimensions.
  - example: One kPa times one liter equals one joule.
  - symbols:
    - kPa·L
- Item:
  - id: local-prep-heat-and-work-inexact-work
  - title: Path-dependent work increment
  - definition: The δ prefix in δW marks an infinitesimal work transfer along a path, rather than an exact differential of a stored work state function. This convention distinguishes transfer from the state differential dU.
  - example: For the declared moving boundary, δWout=p_ext dV.
  - symbols:
    - \delta W
    - \delta

## Representations

- Item:
  - kind: worked-path
  - description: Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.
- Item:
  - kind: relationship-map
  - description: A labeled relationship diagram; position and box size are layout, not measurements.

## Connections

- Item:
  - target: math:concept:state-functions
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

- component id: component:heat-and-work
- renderer id: heat-and-work-visual-model
- renderer version: 1
- model id: heat-and-work-visual-model
- model revision: 1
- expression id: ast:heat-and-work:expression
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
      - case-1: Expansion against fixed pressure
      - case-2: Compression at the same pressure
      - case-3: No opposing pressure in the idealization
      - case-4: Infer a volume change
      - case-5: Compare path-dependent heat ledgers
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
  - These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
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
  - prompt: Why must transferred heat and boundary work retain their path and signs?
  - answer: Heat and work are distinct modes of energy transfer across a system boundary, not amounts stored as heat and work inside a state. For a simple moving boundary, pressure-volume work depends on external pressure along the volume change; the sign convention must be stated.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Expansion against fixed pressure
  - mapping: A positive volume change gives positive work under this convention.
  - limitations: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
  - evidence kind: constructed_example
  - example ref: math:example:heat-and-work:case-1
- Item:
  - context: Compression at the same pressure
  - mapping: This sign reversal does not itself specify the heat transfer.
  - limitations: These hypothetical balances are not a piston design, a material-property prediction or a claim that any proposed pressure-volume path is reversible.
  - evidence kind: constructed_example
  - example ref: math:example:heat-and-work:case-2

## Source Refs

- source:local-completion:heat-and-work

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:heat-and-work. [Original offline authoring: Heat and work](). Locator: content/planning/local-physical-preparation-completion.json · heat-and-work. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
