---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:near-equilibrium-irreversibility", "id": "math:concept:near-equilibrium-irreversibility", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:near-equilibrium-irreversibility", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "347fc1d893de11656e79c62738edfc1f615c4f00d04430341372e3b6e9b278bd"}, "purpose": "Why can reversing a weak driving force still produce entropy?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "347fc1d893de11656e79c62738edfc1f615c4f00d04430341372e3b6e9b278bd", "status": "draft", "title": "Near-equilibrium irreversibility", "topics": ["mathematics", "thermodynamics", "near equilibrium irreversibility"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Near-equilibrium irreversibility

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:near-equilibrium-irreversibility; revision 0.1.0-draft. Setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive. Expression: $J=LX,\qquad \sigma=JX=LX^2\geq0\quad(L\geq0)$. Conditions required for a defined value (a case may test their violation): One scalar near-equilibrium transport channel with conjugate variables. Normalization absorbs the compatible physical units into the declared scales. L is nonnegative and treated as constant over the small displayed drive range. Scope: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.

## Schema Version

0.1.0

## Id

math:concept:near-equilibrium-irreversibility

## Slug

near-equilibrium-irreversibility

## Type

concept

## Title

Near-equilibrium irreversibility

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

- near equilibrium irreversibility

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

Why can reversing a weak driving force still produce entropy?

## Meaning

Close to equilibrium, a simple dissipative channel can be approximated by flux proportional to its thermodynamic driving force. With conjugate variables and a positive response coefficient, their product gives a nonnegative entropy-production rate. The linear law is a local model.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:heat-balance
  - math:concept:gibbs-free-energy
- depth:
  []

## Definition

- setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive.
- formal latex: J=LX,\qquad \sigma=JX=LX^2\geq0\quad(L\geq0)
- signature:
  - J: normalized conjugate flux
  - X: normalized thermodynamic driving force
  - L: nonnegative response coefficient in this normalized model
  - \sigma: entropy-production rate in the declared normalized scale
- conditions:
  - One scalar near-equilibrium transport channel with conjugate variables.
  - Normalization absorbs the compatible physical units into the declared scales.
  - L is nonnegative and treated as constant over the small displayed drive range.
- domain notes: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:near-equilibrium-irreversibility

## Grammar

- pronunciation: Near-equilibrium irreversibility
- expression latex: J=LX,\qquad \sigma=JX=LX^2\geq0\quad(L\geq0)
- formation rule: Close to equilibrium, a simple dissipative channel can be approximated by flux proportional to its thermodynamic driving force. With conjugate variables and a positive response coefficient, their product gives a nonnegative entropy-production rate. The linear law is a local model.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: J
    - role: normalized conjugate flux
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: X
    - role: normalized thermodynamic driving force
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: L
    - role: nonnegative response coefficient in this normalized model
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sigma
    - role: entropy-production rate in the declared normalized scale
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:near-equilibrium-irreversibility:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: J=LX,\qquad \sigma=JX=LX^2\geq0\quad(L\geq0)
      - scope ref: scope:near-equilibrium-irreversibility
  - scopes:
    - Item:
      - id: scope:near-equilibrium-irreversibility
      - kind: guidedConcept
      - domain condition: One scalar near-equilibrium transport channel with conjugate variables. Normalization absorbs the compatible physical units into the declared scales. L is nonnegative and treated as constant over the small displayed drive range.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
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
  - claim: Specify the force and its matching entropy-carrying flux.
  - status: author-derived guided explanation; review pending
  - conditions: One scalar near-equilibrium transport channel with conjugate variables. Normalization absorbs the compatible physical units into the declared scales. L is nonnegative and treated as constant over the small displayed drive range.
  - derivation: X,\ J
- Item:
  - claim: A positive coefficient aligns flux with the drive.
  - status: author-derived guided explanation; review pending
  - conditions: One scalar near-equilibrium transport channel with conjugate variables. Normalization absorbs the compatible physical units into the declared scales. L is nonnegative and treated as constant over the small displayed drive range.
  - derivation: J=LX
- Item:
  - claim: The product is quadratic and nonnegative.
  - status: author-derived guided explanation; review pending
  - conditions: One scalar near-equilibrium transport channel with conjugate variables. Normalization absorbs the compatible physical units into the declared scales. L is nonnegative and treated as constant over the small displayed drive range.
  - derivation: \sigma=JX=LX^2

## Examples

- Item:
  - id: math:example:near-equilibrium-irreversibility:case-1
  - title: Normalized thermodynamic drive -0.2
  - role: original_guided_example
  - question: Normalized thermodynamic drive -0.2
  - setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive.
  - assumptions:
    - Use exactly the stated case givens: One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=-0.2, flux J=LX; entropy-production scale is normalized consistently.
  - inputs:
    - description: One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=-0.2, flux J=LX; entropy-production scale is normalized consistently.
  - steps:
    - Item:
      - index: 1
      - expression: J=2(-0.2)=-0.4
      - reason: Apply the positive linear response coefficient.
    - Item:
      - index: 2
      - expression: \sigma=JX=(-0.4)(-0.2)=0.08
      - reason: Multiply the conjugate flux and force in the same normalized convention.
  - result:
    - conclusion: Normalized flux -0.4; normalized entropy production 0.08.
  - interpretation: Changing the drive sign reverses the flux but keeps the quadratic production nonnegative. These normalized values must not be read as unscaled joules per kelvin per second.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Normalized flux -0.4; normalized entropy production 0.08.
  - limits: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One scalar near-equilibrium transport channel with conjugate variables.
    - Normalization absorbs the compatible physical units into the declared scales.
    - L is nonnegative and treated as constant over the small displayed drive range.
- Item:
  - id: math:example:near-equilibrium-irreversibility:case-2
  - title: Normalized thermodynamic drive -0.1
  - role: original_guided_example
  - question: Normalized thermodynamic drive -0.1
  - setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive.
  - assumptions:
    - Use exactly the stated case givens: One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=-0.1, flux J=LX; entropy-production scale is normalized consistently.
  - inputs:
    - description: One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=-0.1, flux J=LX; entropy-production scale is normalized consistently.
  - steps:
    - Item:
      - index: 1
      - expression: J=2(-0.1)=-0.2
      - reason: Apply the positive linear response coefficient.
    - Item:
      - index: 2
      - expression: \sigma=JX=(-0.2)(-0.1)=0.02
      - reason: Multiply the conjugate flux and force in the same normalized convention.
  - result:
    - conclusion: Normalized flux -0.2; normalized entropy production 0.02.
  - interpretation: Changing the drive sign reverses the flux but keeps the quadratic production nonnegative. These normalized values must not be read as unscaled joules per kelvin per second.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Normalized flux -0.2; normalized entropy production 0.02.
  - limits: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One scalar near-equilibrium transport channel with conjugate variables.
    - Normalization absorbs the compatible physical units into the declared scales.
    - L is nonnegative and treated as constant over the small displayed drive range.
- Item:
  - id: math:example:near-equilibrium-irreversibility:case-3
  - title: Normalized thermodynamic drive 0
  - role: original_guided_example
  - question: Normalized thermodynamic drive 0
  - setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive.
  - assumptions:
    - Use exactly the stated case givens: One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=0, flux J=LX; entropy-production scale is normalized consistently.
  - inputs:
    - description: One assigned near-equilibrium channel in normalized conjugate coordinates: L=2, drive X=0, flux J=LX; entropy-production scale is normalized consistently.
  - steps:
    - Item:
      - index: 1
      - expression: J=2(0)=0
      - reason: Apply the positive linear response coefficient.
    - Item:
      - index: 2
      - expression: \sigma=JX=(0)(0)=0
      - reason: Multiply the conjugate flux and force in the same normalized convention.
  - result:
    - conclusion: Normalized flux 0; normalized entropy production 0.
  - interpretation: Changing the drive sign reverses the flux but keeps the quadratic production nonnegative. These normalized values must not be read as unscaled joules per kelvin per second.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Normalized flux 0; normalized entropy production 0.
  - limits: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One scalar near-equilibrium transport channel with conjugate variables.
    - Normalization absorbs the compatible physical units into the declared scales.
    - L is nonnegative and treated as constant over the small displayed drive range.
- Item:
  - id: math:example:near-equilibrium-irreversibility:case-4
  - title: Infer the response coefficient
  - role: original_guided_example
  - question: Infer the response coefficient
  - setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive.
  - assumptions:
    - Use exactly the stated case givens: A small normalized drive X=0.1 produces supplied normalized flux J=0.3 in a single conjugate channel.
  - inputs:
    - description: A small normalized drive X=0.1 produces supplied normalized flux J=0.3 in a single conjugate channel.
  - steps:
    - Item:
      - index: 1
      - expression: L=J/X=0.3/0.1=3
      - reason: Infer the local linear response coefficient from the assigned pair.
    - Item:
      - index: 2
      - expression: \sigma=JX=0.3(0.1)=0.03
      - reason: Check positive entropy production in the declared normalized scale.
  - result:
    - conclusion: Local normalized coefficient 3 and production 0.03.
  - interpretation: One pair only characterizes this local illustrative law; it cannot prove linearity over a wider range.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Local normalized coefficient 3 and production 0.03.
  - limits: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One scalar near-equilibrium transport channel with conjugate variables.
    - Normalization absorbs the compatible physical units into the declared scales.
    - L is nonnegative and treated as constant over the small displayed drive range.
- Item:
  - id: math:example:near-equilibrium-irreversibility:case-5
  - title: A negative response fails this dissipative model
  - role: original_guided_example
  - question: A negative response fails this dissipative model
  - setting: A fictional transport channel uses explicitly normalized conjugate variables so the reader can reverse its small drive and see flux reverse while dissipation stays positive.
  - assumptions:
    - Use exactly the stated case givens: Proposed scalar coefficient L=−2 with normalized conjugate drive X=0.1.
  - inputs:
    - description: Proposed scalar coefficient L=−2 with normalized conjugate drive X=0.1.
  - steps:
    - Item:
      - index: 1
      - expression: J=LX=-2(0.1)=-0.2
      - reason: Calculate the proposed flux.
    - Item:
      - index: 2
      - expression: \sigma=JX=-0.2(0.1)=-0.02
      - reason: The proposed conjugate product is negative.
  - result:
    - conclusion: This isolated passive dissipative-channel model is inadmissible.
  - interpretation: A negative calculated entropy-production contribution contradicts this single-channel premise. An active or coupled system would require a fuller accounting, not this law.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: This isolated passive dissipative-channel model is inadmissible.
  - limits: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - One scalar near-equilibrium transport channel with conjugate variables.
    - Normalization absorbs the compatible physical units into the declared scales.
    - L is nonnegative and treated as constant over the small displayed drive range.

## Glossary

- Item:
  - id: local-near-equilibrium-irreversibility-conjugate-flux-force
  - title: Conjugate flux and force
  - definition: A matched transport flux and thermodynamic drive whose product contributes to entropy production.
  - example: A normalized J and X are chosen so their product represents normalized entropy-production rate.
  - symbols:
    []
- Item:
  - id: local-near-equilibrium-irreversibility-linear-response
  - title: Linear response
  - definition: A local proportional approximation between a small driving force and its induced flux.
  - example: The toy channel uses J=2X near equilibrium.
  - symbols:
    []
- Item:
  - id: local-near-equilibrium-irreversibility-entropy-production-rate
  - title: Entropy-production rate
  - definition: The rate at which irreversible processes generate thermodynamic entropy within the stated system or volume convention.
  - example: The normalized channel gives σ=2X²≥0.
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
  - target: math:concept:heat-balance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:gibbs-free-energy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:near-equilibrium-irreversibility
- renderer id: near-equilibrium-irreversibility-visual-model
- renderer version: 1
- model id: near-equilibrium-irreversibility-visual-model
- model revision: 1
- expression id: ast:near-equilibrium-irreversibility:expression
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
      - case-1: Normalized thermodynamic drive -0.2
      - case-2: Normalized thermodynamic drive -0.1
      - case-3: Normalized thermodynamic drive 0
      - case-4: Infer the response coefficient
      - case-5: A negative response fails this dissipative model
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
  - This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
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
  - prompt: Why can reversing a weak driving force still produce entropy?
  - answer: Close to equilibrium, a simple dissipative channel can be approximated by flux proportional to its thermodynamic driving force. With conjugate variables and a positive response coefficient, their product gives a nonnegative entropy-production rate. The linear law is a local model.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Normalized thermodynamic drive -0.2
  - mapping: Changing the drive sign reverses the flux but keeps the quadratic production nonnegative. These normalized values must not be read as unscaled joules per kelvin per second.
  - limitations: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
  - evidence kind: constructed_example
  - example ref: math:example:near-equilibrium-irreversibility:case-1
- Item:
  - context: Normalized thermodynamic drive -0.1
  - mapping: Changing the drive sign reverses the flux but keeps the quadratic production nonnegative. These normalized values must not be read as unscaled joules per kelvin per second.
  - limitations: This scalar example does not prove a multichannel reciprocity relation or extend linear response far from equilibrium. Thermodynamic entropy production carries physical units before normalization.
  - evidence kind: constructed_example
  - example ref: math:example:near-equilibrium-irreversibility:case-2

## Source Refs

- source:local-completion:near-equilibrium-irreversibility

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:near-equilibrium-irreversibility. [Original offline authoring: Near-equilibrium irreversibility](). Locator: content/planning/local-physical-completion.json · near-equilibrium-irreversibility. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
