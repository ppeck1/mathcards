---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:categorical-data", "id": "math:concept:categorical-data", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:categorical-data", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "2aaacc42828a6dbbc5a4ddef05853e89ede87ad82ac7db3b7e284e9c8d120367"}, "purpose": "How should named categories be summarized without pretending their codes are quantities?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "2aaacc42828a6dbbc5a4ddef05853e89ede87ad82ac7db3b7e284e9c8d120367", "status": "draft", "title": "Categorical data", "topics": ["mathematics", "statistics", "categorical data"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Categorical data

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:categorical-data; revision 0.1.0-draft. Setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view. Expression: $\hat p_c=n_c/n,\qquad \sum_cn_c=n$. Conditions required for a defined value (a case may test their violation): Each counted unit receives one mutually exclusive category in the displayed classification. The total count is positive for a relative frequency. Observed proportions are descriptions; population inference needs a sampling design. Scope: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.

## Schema Version

0.1.0

## Id

math:concept:categorical-data

## Slug

categorical-data

## Type

concept

## Title

Categorical data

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

- categorical data

## Branches

- statistics

## Expressive Job

- describe
- relate
- reason

## Purpose

How should named categories be summarized without pretending their codes are quantities?

## Meaning

Categorical data record membership in named or ordered classes. Counts and proportions summarize category frequencies; a numerical code attached to a nominal category does not provide a quantitative distance or a meaningful arithmetic average.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:observations
  - math:concept:events
- depth:
  []

## Definition

- setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view.
- formal latex: \hat p_c=n_c/n,\qquad \sum_cn_c=n
- signature:
  - \hat p c: observed relative frequency of category c
  - n c: number of observed units in category c
  - n: total observed units
  - c: category label
- conditions:
  - Each counted unit receives one mutually exclusive category in the displayed classification.
  - The total count is positive for a relative frequency.
  - Observed proportions are descriptions; population inference needs a sampling design.
- domain notes: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:categorical-data

## Grammar

- pronunciation: Categorical data
- expression latex: \hat p_c=n_c/n,\qquad \sum_cn_c=n
- formation rule: Categorical data record membership in named or ordered classes. Counts and proportions summarize category frequencies; a numerical code attached to a nominal category does not provide a quantitative distance or a meaningful arithmetic average.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \hat p_c
    - role: observed relative frequency of category c
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n_c
    - role: number of observed units in category c
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: total observed units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: c
    - role: category label
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:categorical-data:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \hat p_c=n_c/n,\qquad \sum_cn_c=n
      - scope ref: scope:categorical-data
  - scopes:
    - Item:
      - id: scope:categorical-data
      - kind: guidedConcept
      - domain condition: Each counted unit receives one mutually exclusive category in the displayed classification. The total count is positive for a relative frequency. Observed proportions are descriptions; population inference needs a sampling design.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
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
  - claim: State labels and whether their order has meaning.
  - status: author-derived guided explanation; review pending
  - conditions: Each counted unit receives one mutually exclusive category in the displayed classification. The total count is positive for a relative frequency. Observed proportions are descriptions; population inference needs a sampling design.
  - derivation: c\in\{\text{red},\text{blue}\}
- Item:
  - claim: Tally units instead of averaging nominal label codes.
  - status: author-derived guided explanation; review pending
  - conditions: Each counted unit receives one mutually exclusive category in the displayed classification. The total count is positive for a relative frequency. Observed proportions are descriptions; population inference needs a sampling design.
  - derivation: n=\sum_cn_c
- Item:
  - claim: Divide each category count by the same positive total.
  - status: author-derived guided explanation; review pending
  - conditions: Each counted unit receives one mutually exclusive category in the displayed classification. The total count is positive for a relative frequency. Observed proportions are descriptions; population inference needs a sampling design.
  - derivation: \hat p_c=n_c/n

## Examples

- Item:
  - id: math:example:categorical-data:case-1
  - title: Two nominal counts
  - role: original_guided_example
  - question: Two nominal counts
  - setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view.
  - assumptions:
    - Use exactly the stated case givens: Three red records and one blue record.
  - inputs:
    - description: Three red records and one blue record.
  - steps:
    - Item:
      - index: 1
      - expression: n=3+1=4
      - reason: Count all observed records once.
    - Item:
      - index: 2
      - expression: \hat p_{\mathrm{red}}=3/4,\quad\hat p_{\mathrm{blue}}=1/4
      - reason: Convert each tally into a relative frequency.
  - result:
    - conclusion: Red share 0.75; blue share 0.25.
  - interpretation: The categories describe membership; the labels themselves are not magnitudes.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Red share 0.75; blue share 0.25.
  - limits: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each counted unit receives one mutually exclusive category in the displayed classification.
    - The total count is positive for a relative frequency.
    - Observed proportions are descriptions; population inference needs a sampling design.
- Item:
  - id: math:example:categorical-data:case-2
  - title: Condition on a shelf
  - role: original_guided_example
  - question: Condition on a shelf
  - setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view.
  - assumptions:
    - Use exactly the stated case givens: Shelf A has red 3, blue 1; shelf B has red 2, blue 4.
  - inputs:
    - description: Shelf A has red 3, blue 1; shelf B has red 2, blue 4.
  - steps:
    - Item:
      - index: 1
      - expression: \hat p_{\mathrm{red}}=(3+2)/10=0.5
      - reason: Summarize all ten records.
    - Item:
      - index: 2
      - expression: \hat p_{\mathrm{red}\mid A}=3/(3+1)=0.75
      - reason: Restrict the denominator to shelf A.
  - result:
    - conclusion: Overall red share 0.5; shelf-A red share 0.75.
  - interpretation: A conditional category share uses the selected subgroup count, not the overall total.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Overall red share 0.5; shelf-A red share 0.75.
  - limits: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each counted unit receives one mutually exclusive category in the displayed classification.
    - The total count is positive for a relative frequency.
    - Observed proportions are descriptions; population inference needs a sampling design.
- Item:
  - id: math:example:categorical-data:case-3
  - title: An ordered category threshold
  - role: original_guided_example
  - question: An ordered category threshold
  - setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view.
  - assumptions:
    - Use exactly the stated case givens: Observed counts are low 1, medium 2, high 1.
  - inputs:
    - description: Observed counts are low 1, medium 2, high 1.
  - steps:
    - Item:
      - index: 1
      - expression: n=1+2+1=4
      - reason: Count all ordered-category observations.
    - Item:
      - index: 2
      - expression: \hat p_{\mathrm{medium\ or\ high}}=(2+1)/4=0.75
      - reason: Combine categories using their stated ordering.
  - result:
    - conclusion: Three quarters lie at or above medium.
  - interpretation: This uses an order threshold without assuming the distance low-to-medium equals medium-to-high.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Three quarters lie at or above medium.
  - limits: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each counted unit receives one mutually exclusive category in the displayed classification.
    - The total count is positive for a relative frequency.
    - Observed proportions are descriptions; population inference needs a sampling design.
- Item:
  - id: math:example:categorical-data:case-4
  - title: Recover a count
  - role: original_guided_example
  - question: Recover a count
  - setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view.
  - assumptions:
    - Use exactly the stated case givens: A ten-record table has red relative frequency 0.6.
  - inputs:
    - description: A ten-record table has red relative frequency 0.6.
  - steps:
    - Item:
      - index: 1
      - expression: n_{\mathrm{red}}=n\hat p_{\mathrm{red}}
      - reason: Invert the observed relative-frequency definition.
    - Item:
      - index: 2
      - expression: n_{\mathrm{red}}=10(0.6)=6
      - reason: Recover an integer category count.
  - result:
    - conclusion: Six red records.
  - interpretation: The product must be a compatible whole count; rounded proportions may not uniquely recover exact counts.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Six red records.
  - limits: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each counted unit receives one mutually exclusive category in the displayed classification.
    - The total count is positive for a relative frequency.
    - Observed proportions are descriptions; population inference needs a sampling design.
- Item:
  - id: math:example:categorical-data:case-5
  - title: Recoding does not create a quantity
  - role: original_guided_example
  - question: Recoding does not create a quantity
  - setting: A fictional parcel log uses red and blue routing labels, then cross-classifies them by shelf. Counts feed category proportions and a conditional view.
  - assumptions:
    - Use exactly the stated case givens: Counts are red 3 and blue 1; compare codes (red=1, blue=2) with (red=10, blue=20).
  - inputs:
    - description: Counts are red 3 and blue 1; compare codes (red=1, blue=2) with (red=10, blue=20).
  - steps:
    - Item:
      - index: 1
      - expression: \bar c=(3\cdot1+1\cdot2)/4=1.25
      - reason: Compute the arithmetic mean of the first arbitrary code.
    - Item:
      - index: 2
      - expression: \bar c^\prime=(3\cdot10+1\cdot20)/4=12.5
      - reason: A harmless relabeling changes that code average.
  - result:
    - conclusion: Code means differ; category shares remain 3/4 and 1/4.
  - interpretation: A nominal code mean depends on arbitrary naming, so it is not an intrinsic summary of the route categories.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Code means differ; category shares remain 3/4 and 1/4.
  - limits: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Each counted unit receives one mutually exclusive category in the displayed classification.
    - The total count is positive for a relative frequency.
    - Observed proportions are descriptions; population inference needs a sampling design.

## Glossary

- Item:
  - id: local-prep-categorical-data-nominal-category
  - title: Nominal category
  - definition: A class whose label identifies membership without quantitative distance or intrinsic ordering.
  - example: Red and blue route names are nominal labels.
  - symbols:
    []
- Item:
  - id: local-prep-categorical-data-relative-frequency
  - title: Relative frequency
  - definition: A category’s observed count divided by the total number counted.
  - example: Three red labels among four records give relative frequency 3/4.
  - symbols:
    []
- Item:
  - id: local-prep-categorical-data-ordinal-category
  - title: Ordinal category
  - definition: A category system with a meaningful order but not automatically equal numerical spacing.
  - example: Low, medium and high are ordered classes, not measured equal-width quantities.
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
  - target: math:concept:observations
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:events
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:categorical-data
- renderer id: categorical-data-visual-model
- renderer version: 1
- model id: categorical-data-visual-model
- model revision: 1
- expression id: ast:categorical-data:expression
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
      - case-1: Two nominal counts
      - case-2: Condition on a shelf
      - case-3: An ordered category threshold
      - case-4: Recover a count
      - case-5: Recoding does not create a quantity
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
  - A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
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
  - prompt: How should named categories be summarized without pretending their codes are quantities?
  - answer: Categorical data record membership in named or ordered classes. Counts and proportions summarize category frequencies; a numerical code attached to a nominal category does not provide a quantitative distance or a meaningful arithmetic average.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Two nominal counts
  - mapping: The categories describe membership; the labels themselves are not magnitudes.
  - limitations: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
  - evidence kind: constructed_example
  - example ref: math:example:categorical-data:case-1
- Item:
  - context: Condition on a shelf
  - mapping: A conditional category share uses the selected subgroup count, not the overall total.
  - limitations: A frequency table does not prove representative sampling. Nominal codes and ordered classes must not be treated as measured amounts without justification.
  - evidence kind: constructed_example
  - example ref: math:example:categorical-data:case-2

## Source Refs

- source:local-completion:categorical-data

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:categorical-data. [Original offline authoring: Categorical data](). Locator: content/planning/local-physical-preparation-completion.json · categorical-data. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
