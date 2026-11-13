---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:memes", "id": "math:concept:memes", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:memes", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e54dbf071963fc81df2d40d60d5aeffe3fc4b265cdb6442a69105de245eb26e7"}, "purpose": "What must be defined before a cultural-copying model can be counted?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e54dbf071963fc81df2d40d60d5aeffe3fc4b265cdb6442a69105de245eb26e7", "status": "draft", "title": "Memes", "topics": ["mathematics", "information", "memes"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Memes

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:memes; revision 0.1.0-draft. Setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law. Expression: $p'=(1-m)p+mq$. Conditions required for a defined value (a case may test their violation): The population is represented by proportions, not an explicit stochastic individual process. All proportions and m lie between zero and one. The copying rule is assumed; it is not a validated theory of real cultural spread. Scope: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.

## Schema Version

0.1.0

## Id

math:concept:memes

## Slug

memes

## Type

concept

## Title

Memes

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

- memes

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

What must be defined before a cultural-copying model can be counted?

## Meaning

A meme is a proposed unit for discussing cultural transmission. Its boundaries and explanatory role are contested: a phrase, practice, and modified imitation may not form one clearly individuated unit. A toy copying recurrence is useful only after the counted variant, population, and copying rule have been declared.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:expected-value
  - math:concept:recurrence
- depth:
  []

## Definition

- setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law.
- formal latex: p'=(1-m)p+mq
- signature:
  - p: current proportion of the defined variant
  - q: variant proportion in the reference pool
  - m: fraction replaced by the model copying process
  - p': new model proportion
- conditions:
  - The population is represented by proportions, not an explicit stochastic individual process.
  - All proportions and m lie between zero and one.
  - The copying rule is assumed; it is not a validated theory of real cultural spread.
- domain notes: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:memes

## Grammar

- pronunciation: Memes
- expression latex: p'=(1-m)p+mq
- formation rule: A meme is a proposed unit for discussing cultural transmission. Its boundaries and explanatory role are contested: a phrase, practice, and modified imitation may not form one clearly individuated unit. A toy copying recurrence is useful only after the counted variant, population, and copying rule have been declared.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: p
    - role: current proportion of the defined variant
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: q
    - role: variant proportion in the reference pool
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: fraction replaced by the model copying process
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p'
    - role: new model proportion
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:memes:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: p'=(1-m)p+mq
      - scope ref: scope:memes
  - scopes:
    - Item:
      - id: scope:memes
      - kind: guidedConcept
      - domain condition: The population is represented by proportions, not an explicit stochastic individual process. All proportions and m lie between zero and one. The copying rule is assumed; it is not a validated theory of real cultural spread.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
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
  - claim: Specify which observable cases count as the same greeting.
  - status: author-derived guided explanation; review pending
  - conditions: The population is represented by proportions, not an explicit stochastic individual process. All proportions and m lie between zero and one. The copying rule is assumed; it is not a validated theory of real cultural spread.
  - derivation: 0\le p\le1
- Item:
  - claim: Retained and copied fractions receive different source proportions.
  - status: author-derived guided explanation; review pending
  - conditions: The population is represented by proportions, not an explicit stochastic individual process. All proportions and m lie between zero and one. The copying rule is assumed; it is not a validated theory of real cultural spread.
  - derivation: (1-m)p+mq
- Item:
  - claim: A changed definition changes the counts before any dynamics are modeled.
  - status: author-derived guided explanation; review pending
  - conditions: The population is represented by proportions, not an explicit stochastic individual process. All proportions and m lie between zero and one. The copying rule is assumed; it is not a validated theory of real cultural spread.
  - derivation: \mathrm{variant\ boundary}\longrightarrow\mathrm{counting\ rule}

## Examples

- Item:
  - id: math:example:memes:case-1
  - title: A partial mixture
  - role: original_guided_example
  - question: A partial mixture
  - setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law.
  - assumptions:
    - Use exactly the stated case givens: p=0.2,q=0.8,m=0.25.
  - inputs:
    - description: p=0.2,q=0.8,m=0.25.
  - steps:
    - Item:
      - index: 1
      - expression: Retained contribution=0.75×0.2=0.15
      - reason: Three quarters retain the current distribution.
    - Item:
      - index: 2
      - expression: Copied contribution=0.25×0.8=0.2
      - reason: One quarter comes from the reference pool.
  - result:
    - conclusion: New proportion0.35.
  - interpretation: The model update follows the declared mixture weights.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: New proportion0.35.
  - limits: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The population is represented by proportions, not an explicit stochastic individual process.
    - All proportions and m lie between zero and one.
    - The copying rule is assumed; it is not a validated theory of real cultural spread.
- Item:
  - id: math:example:memes:case-2
  - title: No copying
  - role: original_guided_example
  - question: No copying
  - setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law.
  - assumptions:
    - Use exactly the stated case givens: p=0.2,q=0.8,m=0.
  - inputs:
    - description: p=0.2,q=0.8,m=0.
  - steps:
    - Item:
      - index: 1
      - expression: p′=1×0.2+0×0.8
      - reason: The copying pool has zero weight.
    - Item:
      - index: 2
      - expression: p′=0.2
      - reason: Only the original proportion remains.
  - result:
    - conclusion: No modeled change.
  - interpretation: An available reference pool does not affect this rule without copying.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No modeled change.
  - limits: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The population is represented by proportions, not an explicit stochastic individual process.
    - All proportions and m lie between zero and one.
    - The copying rule is assumed; it is not a validated theory of real cultural spread.
- Item:
  - id: math:example:memes:case-3
  - title: Complete replacement
  - role: original_guided_example
  - question: Complete replacement
  - setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law.
  - assumptions:
    - Use exactly the stated case givens: p=0.2,q=0.8,m=1.
  - inputs:
    - description: p=0.2,q=0.8,m=1.
  - steps:
    - Item:
      - index: 1
      - expression: p′=0×0.2+1×0.8
      - reason: The current distribution is entirely replaced.
    - Item:
      - index: 2
      - expression: p′=0.8
      - reason: The reference pool supplies every contribution.
  - result:
    - conclusion: New proportion0.8.
  - interpretation: The model does not claim the old variant became inherently less fit.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: New proportion0.8.
  - limits: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The population is represented by proportions, not an explicit stochastic individual process.
    - All proportions and m lie between zero and one.
    - The copying rule is assumed; it is not a validated theory of real cultural spread.
- Item:
  - id: math:example:memes:case-4
  - title: Matching pools
  - role: original_guided_example
  - question: Matching pools
  - setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law.
  - assumptions:
    - Use exactly the stated case givens: p=q=0.4,m=0.3.
  - inputs:
    - description: p=q=0.4,m=0.3.
  - steps:
    - Item:
      - index: 1
      - expression: p′=0.7×0.4+0.3×0.4
      - reason: Both sources have the same proportion.
    - Item:
      - index: 2
      - expression: p′=(0.7+0.3)×0.4=0.4
      - reason: The mixture leaves it unchanged.
  - result:
    - conclusion: No aggregate change despite copying.
  - interpretation: A stable proportion need not mean no individual exchanges occurred.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No aggregate change despite copying.
  - limits: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The population is represented by proportions, not an explicit stochastic individual process.
    - All proportions and m lie between zero and one.
    - The copying rule is assumed; it is not a validated theory of real cultural spread.
- Item:
  - id: math:example:memes:case-5
  - title: Redefine the unit
  - role: original_guided_example
  - question: Redefine the unit
  - setting: A small group chooses between two invented greeting variants. A model replaces a fraction of choices with draws from a reference pool. Follow the counted variant rather than treating popularity as an unexplained biological law.
  - assumptions:
    - Use exactly the stated case givens: Ten observations: four exact phrases and three altered versions.
  - inputs:
    - description: Ten observations: four exact phrases and three altered versions.
  - steps:
    - Item:
      - index: 1
      - expression: Exact-match definition counts4/10=0.4
      - reason: Only literal matches qualify.
    - Item:
      - index: 2
      - expression: Family definition counts7/10=0.7
      - reason: Including modified versions changes the operational unit.
  - result:
    - conclusion: Two defensible definitions yield different proportions.
  - interpretation: Define the unit before claiming a measured rate of cultural transmission.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Two defensible definitions yield different proportions.
  - limits: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The population is represented by proportions, not an explicit stochastic individual process.
    - All proportions and m lie between zero and one.
    - The copying rule is assumed; it is not a validated theory of real cultural spread.

## Glossary

- Item:
  - id: local-memes-cultural-variant
  - title: Cultural variant
  - definition: A specified form of a practice or expression selected for comparison.
  - example: An exact invented greeting is one operational variant.
  - symbols:
    []
- Item:
  - id: local-memes-operational-definition
  - title: Operational definition
  - definition: An explicit rule for deciding what an observation counts as.
  - example: Literal matches and phrase families use different rules.
  - symbols:
    []
- Item:
  - id: local-memes-copying-model
  - title: Copying model
  - definition: A declared mechanism describing how variants are reproduced or adopted.
  - example: The mixture replaces a fraction m from a reference pool.
  - symbols:
    []
- Item:
  - id: local-memes-aggregate-proportion
  - title: Aggregate proportion
  - definition: A fraction summarizing a group without identifying each member.
  - example: A proportion can stay constant while particular speakers change.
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
  - target: math:concept:expected-value
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:recurrence
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:memes
- renderer id: memes-visual-model
- renderer version: 1
- model id: memes-visual-model
- model revision: 1
- expression id: ast:memes:expression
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
      - case-1: A partial mixture
      - case-2: No copying
      - case-3: Complete replacement
      - case-4: Matching pools
      - case-5: Redefine the unit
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
  - The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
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
  - prompt: What must be defined before a cultural-copying model can be counted?
  - answer: A meme is a proposed unit for discussing cultural transmission. Its boundaries and explanatory role are contested: a phrase, practice, and modified imitation may not form one clearly individuated unit. A toy copying recurrence is useful only after the counted variant, population, and copying rule have been declared.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A partial mixture
  - mapping: The model update follows the declared mixture weights.
  - limitations: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
  - evidence kind: constructed_example
  - example ref: math:example:memes:case-1
- Item:
  - context: No copying
  - mapping: An available reference pool does not affect this rule without copying.
  - limitations: The model supplies no real-world virality forecast, causal estimate, or equivalence with genetic inheritance. The meme concept and its unit boundaries require critical historical and scientific review.
  - evidence kind: constructed_example
  - example ref: math:example:memes:case-2

## Source Refs

- source:local-completion:memes

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:memes. [Original offline authoring: Memes](). Locator: content/planning/local-systems-completion.json · memes. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
