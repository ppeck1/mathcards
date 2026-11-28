---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:factorial-experiments", "id": "math:concept:factorial-experiments", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:factorial-experiments", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "48f0323d84c00a794a8e757f7f9938393cd90a401722b234cd230566d8b6f873"}, "purpose": "Does one factor change its effect when another factor changes?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "48f0323d84c00a794a8e757f7f9938393cd90a401722b234cd230566d8b6f873", "status": "draft", "title": "Factorial experiments", "topics": ["mathematics", "experimental-design", "factorial experiments"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Factorial experiments

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:factorial-experiments; revision 0.1.0-draft. Setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction. Expression: $I=(\mu_{11}-\mu_{01})-(\mu_{10}-\mu_{00})$. Conditions required for a defined value (a case may test their violation): Two factors each have levels zero and one; cell subscripts list A first and B second. Examples supply cell means rather than estimating them from unreported observations. Inference needs appropriate independent randomization units and replication. Scope: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.

## Schema Version

0.1.0

## Id

math:concept:factorial-experiments

## Slug

factorial-experiments

## Type

concept

## Title

Factorial experiments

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

- factorial experiments

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

Does one factor change its effect when another factor changes?

## Meaning

A factorial design crosses levels of factors so their combinations are represented. In a two-by-two layout, an interaction is a difference of differences: it asks whether changing A has the same effect at each B level. Averaged main effects alone can conceal that dependence.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:experimental-design
  - math:concept:multiway-classification
- depth:
  []

## Definition

- setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction.
- formal latex: I=(\mu_{11}-\mu_{01})-(\mu_{10}-\mu_{00})
- signature:
  - I: A-by-B interaction in the declared difference-of-differences orientation
  - \mu {ab}: model mean at A level a and B level b
  - \Delta A: simple A effect at a specified B level
  - \bar\Delta A: equally weighted average of the two simple A effects
  - A: first factor label, with levels zero and one
  - B: second factor label, with levels zero and one
- conditions:
  - Two factors each have levels zero and one; cell subscripts list A first and B second.
  - Examples supply cell means rather than estimating them from unreported observations.
  - Inference needs appropriate independent randomization units and replication.
- domain notes: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:factorial-experiments

## Grammar

- pronunciation: Factorial experiments
- expression latex: I=(\mu_{11}-\mu_{01})-(\mu_{10}-\mu_{00})
- formation rule: A factorial design crosses levels of factors so their combinations are represented. In a two-by-two layout, an interaction is a difference of differences: it asks whether changing A has the same effect at each B level. Averaged main effects alone can conceal that dependence.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: I
    - role: A-by-B interaction in the declared difference-of-differences orientation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu_{ab}
    - role: model mean at A level a and B level b
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta_A
    - role: simple A effect at a specified B level
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar\Delta_A
    - role: equally weighted average of the two simple A effects
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: first factor label, with levels zero and one
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: second factor label, with levels zero and one
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:factorial-experiments:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: I=(\mu_{11}-\mu_{01})-(\mu_{10}-\mu_{00})
      - scope ref: scope:factorial-experiments
  - scopes:
    - Item:
      - id: scope:factorial-experiments
      - kind: guidedConcept
      - domain condition: Two factors each have levels zero and one; cell subscripts list A first and B second. Examples supply cell means rather than estimating them from unreported observations. Inference needs appropriate independent randomization units and replication.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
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
  - claim: Retain all four combinations.
  - status: author-derived guided explanation; review pending
  - conditions: Two factors each have levels zero and one; cell subscripts list A first and B second. Examples supply cell means rather than estimating them from unreported observations. Inference needs appropriate independent randomization units and replication.
  - derivation: \mu_{00},\mu_{10},\mu_{01},\mu_{11}
- Item:
  - claim: Compute a simple A difference at each B level.
  - status: author-derived guided explanation; review pending
  - conditions: Two factors each have levels zero and one; cell subscripts list A first and B second. Examples supply cell means rather than estimating them from unreported observations. Inference needs appropriate independent randomization units and replication.
  - derivation: \Delta_A(B=0)=\mu_{10}-\mu_{00}
- Item:
  - claim: Interaction measures how the simple difference changes.
  - status: author-derived guided explanation; review pending
  - conditions: Two factors each have levels zero and one; cell subscripts list A first and B second. Examples supply cell means rather than estimating them from unreported observations. Inference needs appropriate independent randomization units and replication.
  - derivation: I=\Delta_A(B=1)-\Delta_A(B=0)

## Examples

- Item:
  - id: math:example:factorial-experiments:case-1
  - title: Four cell means 10,12,13,15
  - role: original_guided_example
  - question: Four cell means 10,12,13,15
  - setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction.
  - assumptions:
    - Use exactly the stated case givens: Assigned 2×2 cell means in order (A0B0,A1B0,A0B1,A1B1)=(10, 12, 13, 15); common outcome unit.
  - inputs:
    - description: Assigned 2×2 cell means in order (A0B0,A1B0,A0B1,A1B1)=(10, 12, 13, 15); common outcome unit.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta_A(B=0)=12-10=2,\quad\Delta_A(B=1)=15-13=2
      - reason: Compare A within each fixed B level.
    - Item:
      - index: 2
      - expression: I=(2)-(2)=0
      - reason: Interaction is the difference between those simple effects.
  - result:
    - conclusion: A effects 2 and 2; interaction 0 outcome units.
  - interpretation: The supplied cell means describe the model; sampling uncertainty and causal interpretation require an assignment and replication design.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A effects 2 and 2; interaction 0 outcome units.
  - limits: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two factors each have levels zero and one; cell subscripts list A first and B second.
    - Examples supply cell means rather than estimating them from unreported observations.
    - Inference needs appropriate independent randomization units and replication.
- Item:
  - id: math:example:factorial-experiments:case-2
  - title: Four cell means 10,12,13,19
  - role: original_guided_example
  - question: Four cell means 10,12,13,19
  - setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction.
  - assumptions:
    - Use exactly the stated case givens: Assigned 2×2 cell means in order (A0B0,A1B0,A0B1,A1B1)=(10, 12, 13, 19); common outcome unit.
  - inputs:
    - description: Assigned 2×2 cell means in order (A0B0,A1B0,A0B1,A1B1)=(10, 12, 13, 19); common outcome unit.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta_A(B=0)=12-10=2,\quad\Delta_A(B=1)=19-13=6
      - reason: Compare A within each fixed B level.
    - Item:
      - index: 2
      - expression: I=(6)-(2)=4
      - reason: Interaction is the difference between those simple effects.
  - result:
    - conclusion: A effects 2 and 6; interaction 4 outcome units.
  - interpretation: The supplied cell means describe the model; sampling uncertainty and causal interpretation require an assignment and replication design.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A effects 2 and 6; interaction 4 outcome units.
  - limits: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two factors each have levels zero and one; cell subscripts list A first and B second.
    - Examples supply cell means rather than estimating them from unreported observations.
    - Inference needs appropriate independent randomization units and replication.
- Item:
  - id: math:example:factorial-experiments:case-3
  - title: Four cell means 10,14,13,13
  - role: original_guided_example
  - question: Four cell means 10,14,13,13
  - setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction.
  - assumptions:
    - Use exactly the stated case givens: Assigned 2×2 cell means in order (A0B0,A1B0,A0B1,A1B1)=(10, 14, 13, 13); common outcome unit.
  - inputs:
    - description: Assigned 2×2 cell means in order (A0B0,A1B0,A0B1,A1B1)=(10, 14, 13, 13); common outcome unit.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta_A(B=0)=14-10=4,\quad\Delta_A(B=1)=13-13=0
      - reason: Compare A within each fixed B level.
    - Item:
      - index: 2
      - expression: I=(0)-(4)=-4
      - reason: Interaction is the difference between those simple effects.
  - result:
    - conclusion: A effects 4 and 0; interaction -4 outcome units.
  - interpretation: The supplied cell means describe the model; sampling uncertainty and causal interpretation require an assignment and replication design.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A effects 4 and 0; interaction -4 outcome units.
  - limits: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two factors each have levels zero and one; cell subscripts list A first and B second.
    - Examples supply cell means rather than estimating them from unreported observations.
    - Inference needs appropriate independent randomization units and replication.
- Item:
  - id: math:example:factorial-experiments:case-4
  - title: Recover a missing cell mean
  - role: original_guided_example
  - question: Recover a missing cell mean
  - setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction.
  - assumptions:
    - Use exactly the stated case givens: Given μ00=10, μ10=12, μ01=13 and target interaction I=3.
  - inputs:
    - description: Given μ00=10, μ10=12, μ01=13 and target interaction I=3.
  - steps:
    - Item:
      - index: 1
      - expression: 3=(\mu_{11}-13)-(12-10)
      - reason: Substitute known cell means in the difference-of-differences definition.
    - Item:
      - index: 2
      - expression: \mu_{11}=3+13+2=18
      - reason: Recover the fourth mean.
  - result:
    - conclusion: Required μ11=18.
  - interpretation: The reverse relation preserves the declared factor and subtraction orientations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Required μ11=18.
  - limits: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two factors each have levels zero and one; cell subscripts list A first and B second.
    - Examples supply cell means rather than estimating them from unreported observations.
    - Inference needs appropriate independent randomization units and replication.
- Item:
  - id: math:example:factorial-experiments:case-5
  - title: An average zero effect can hide opposite effects
  - role: original_guided_example
  - question: An average zero effect can hide opposite effects
  - setting: A fictional packing study crosses two label settings with two shelf settings. Four assigned cell means feed two within-shelf differences and then their interaction.
  - assumptions:
    - Use exactly the stated case givens: Cell means (μ00,μ10,μ01,μ11)=(10,12,14,12), with equal weighting of B levels.
  - inputs:
    - description: Cell means (μ00,μ10,μ01,μ11)=(10,12,14,12), with equal weighting of B levels.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta_A(B=0)=2,\quad\Delta_A(B=1)=-2
      - reason: A has opposite simple effects at the two B levels.
    - Item:
      - index: 2
      - expression: \bar\Delta_A=(2-2)/2=0,\quad I=-2-2=-4
      - reason: Separate the equally weighted main effect from the interaction.
  - result:
    - conclusion: Average A effect zero, with nonzero simple effects and interaction −4.
  - interpretation: An averaged comparison can conceal factor-dependent behavior; equal weighting is explicitly part of this summary.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Average A effect zero, with nonzero simple effects and interaction −4.
  - limits: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two factors each have levels zero and one; cell subscripts list A first and B second.
    - Examples supply cell means rather than estimating them from unreported observations.
    - Inference needs appropriate independent randomization units and replication.

## Glossary

- Item:
  - id: local-prep-factorial-experiments-factorial-crossing
  - title: Factorial crossing
  - definition: Representation of all combinations of the chosen factor levels.
  - example: Two binary factors create four treatment combinations.
  - symbols:
    []
- Item:
  - id: local-prep-factorial-experiments-simple-effect
  - title: Simple effect
  - definition: A factor contrast evaluated at a fixed level of another factor.
  - example: A1 minus A0 at B0 is μ10−μ00.
  - symbols:
    []
- Item:
  - id: local-prep-factorial-experiments-interaction
  - title: Factor interaction
  - definition: Dependence of one factor’s contrast on another factor’s level.
  - example: Simple effects two and six give interaction four in the declared orientation.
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
  - target: math:concept:experimental-design
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:multiway-classification
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:factorial-experiments
- renderer id: factorial-experiments-visual-model
- renderer version: 1
- model id: factorial-experiments-visual-model
- model revision: 1
- expression id: ast:factorial-experiments:expression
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
      - case-1: Four cell means 10,12,13,15
      - case-2: Four cell means 10,12,13,19
      - case-3: Four cell means 10,14,13,13
      - case-4: Recover a missing cell mean
      - case-5: An average zero effect can hide opposite effects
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
  - The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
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
  - prompt: Does one factor change its effect when another factor changes?
  - answer: A factorial design crosses levels of factors so their combinations are represented. In a two-by-two layout, an interaction is a difference of differences: it asks whether changing A has the same effect at each B level. Averaged main effects alone can conceal that dependence.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Four cell means 10,12,13,15
  - mapping: The supplied cell means describe the model; sampling uncertainty and causal interpretation require an assignment and replication design.
  - limitations: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
  - evidence kind: constructed_example
  - example ref: math:example:factorial-experiments:case-1
- Item:
  - context: Four cell means 10,12,13,19
  - mapping: The supplied cell means describe the model; sampling uncertainty and causal interpretation require an assignment and replication design.
  - limitations: The finite cell examples neither establish general additivity nor supply ANOVA tests, treatment recommendations or causal estimates without a study design.
  - evidence kind: constructed_example
  - example ref: math:example:factorial-experiments:case-2

## Source Refs

- source:local-completion:factorial-experiments

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:factorial-experiments. [Original offline authoring: Factorial experiments](). Locator: content/planning/local-physical-preparation-completion.json · factorial-experiments. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
