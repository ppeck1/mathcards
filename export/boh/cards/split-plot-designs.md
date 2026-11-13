---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:split-plot-designs", "id": "math:concept:split-plot-designs", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:split-plot-designs", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "69f7c253e3bb7803653c290bdd996ac4fc0f81c39ba2b302846be4fc1f7df583"}, "purpose": "Which unit was actually assigned each factor?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "69f7c253e3bb7803653c290bdd996ac4fc0f81c39ba2b302846be4fc1f7df583", "status": "draft", "title": "Split-plot designs", "topics": ["mathematics", "experimental-design", "split plot designs"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Split-plot designs

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:split-plot-designs; revision 0.1.0-draft. Setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred. Expression: $N=WS,\qquad R_{\mathrm{hard},\mathrm{per\ setting}}=W/2$. Conditions required for a defined value (a case may test their violation): Two whole-plot factor settings with equal assignment counts. Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated. An analysis must respect both randomization levels. Scope: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.

## Schema Version

0.1.0

## Id

math:concept:split-plot-designs

## Slug

split-plot-designs

## Type

concept

## Title

Split-plot designs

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

- split plot designs

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

Which unit was actually assigned each factor?

## Meaning

A split-plot design randomizes a hard-to-change factor to whole plots and another factor within their subplots. Those two assignment scales produce different error structures; counting every subplot as an independent replicate of the whole-plot factor exaggerates replication.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:randomized-block-design
  - math:concept:factorial-interaction
- depth:
  []

## Definition

- setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred.
- formal latex: N=WS,\qquad R_{\mathrm{hard},\mathrm{per\ setting}}=W/2
- signature:
  - W: number of whole plots
  - S: subplots measured per whole plot
  - N: total subplot measurements
  - R {\mathrm{hard},\mathrm{per\ setting}}: whole-plot replicates per hard setting in this balanced two-setting layout
- conditions:
  - Two whole-plot factor settings with equal assignment counts.
  - Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated.
  - An analysis must respect both randomization levels.
- domain notes: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:split-plot-designs

## Grammar

- pronunciation: Split-plot designs
- expression latex: N=WS,\qquad R_{\mathrm{hard},\mathrm{per\ setting}}=W/2
- formation rule: A split-plot design randomizes a hard-to-change factor to whole plots and another factor within their subplots. Those two assignment scales produce different error structures; counting every subplot as an independent replicate of the whole-plot factor exaggerates replication.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: W
    - role: number of whole plots
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: S
    - role: subplots measured per whole plot
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: N
    - role: total subplot measurements
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: R_{\mathrm{hard},\mathrm{per\ setting}}
    - role: whole-plot replicates per hard setting in this balanced two-setting layout
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:split-plot-designs:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: N=WS,\qquad R_{\mathrm{hard},\mathrm{per\ setting}}=W/2
      - scope ref: scope:split-plot-designs
  - scopes:
    - Item:
      - id: scope:split-plot-designs
      - kind: guidedConcept
      - domain condition: Two whole-plot factor settings with equal assignment counts. Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated. An analysis must respect both randomization levels.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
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
  - claim: Randomize the hard factor across independent bays.
  - status: author-derived guided explanation; review pending
  - conditions: Two whole-plot factor settings with equal assignment counts. Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated. An analysis must respect both randomization levels.
  - derivation: R_{\mathrm{hard},\mathrm{per\ setting}}=W/2
- Item:
  - claim: Randomize the easy factor within each bay.
  - status: author-derived guided explanation; review pending
  - conditions: Two whole-plot factor settings with equal assignment counts. Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated. An analysis must respect both randomization levels.
  - derivation: N=WS
- Item:
  - claim: Whole-plot replication follows whole plots, not total measurements.
  - status: author-derived guided explanation; review pending
  - conditions: Two whole-plot factor settings with equal assignment counts. Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated. An analysis must respect both randomization levels.
  - derivation: W\ne WS\quad(S>1)

## Examples

- Item:
  - id: math:example:split-plot-designs:case-1
  - title: 4 whole plots × 2 subplots
  - role: original_guided_example
  - question: 4 whole plots × 2 subplots
  - setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred.
  - assumptions:
    - Use exactly the stated case givens: Two hard-to-change settings are randomized across 4 whole plots equally; each whole plot contains 2 independently assigned subplot positions.
  - inputs:
    - description: Two hard-to-change settings are randomized across 4 whole plots equally; each whole plot contains 2 independently assigned subplot positions.
  - steps:
    - Item:
      - index: 1
      - expression: N=4\times2=8
      - reason: Count all measured subplot units.
    - Item:
      - index: 2
      - expression: R_{\mathrm{hard},\mathrm{per\ setting}}=4/2=2
      - reason: Count independent whole-plot assignments per hard-to-change setting.
  - result:
    - conclusion: 8 measurements; 2 independently assigned whole plots per hard setting.
  - interpretation: Changing subplot replication from 2 does not turn the 4 whole plots into 8 independently assigned hard-setting units.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 8 measurements; 2 independently assigned whole plots per hard setting.
  - limits: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two whole-plot factor settings with equal assignment counts.
    - Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated.
    - An analysis must respect both randomization levels.
- Item:
  - id: math:example:split-plot-designs:case-2
  - title: 6 whole plots × 2 subplots
  - role: original_guided_example
  - question: 6 whole plots × 2 subplots
  - setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred.
  - assumptions:
    - Use exactly the stated case givens: Two hard-to-change settings are randomized across 6 whole plots equally; each whole plot contains 2 independently assigned subplot positions.
  - inputs:
    - description: Two hard-to-change settings are randomized across 6 whole plots equally; each whole plot contains 2 independently assigned subplot positions.
  - steps:
    - Item:
      - index: 1
      - expression: N=6\times2=12
      - reason: Count all measured subplot units.
    - Item:
      - index: 2
      - expression: R_{\mathrm{hard},\mathrm{per\ setting}}=6/2=3
      - reason: Count independent whole-plot assignments per hard-to-change setting.
  - result:
    - conclusion: 12 measurements; 3 independently assigned whole plots per hard setting.
  - interpretation: Changing subplot replication from 2 does not turn the 6 whole plots into 12 independently assigned hard-setting units.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 12 measurements; 3 independently assigned whole plots per hard setting.
  - limits: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two whole-plot factor settings with equal assignment counts.
    - Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated.
    - An analysis must respect both randomization levels.
- Item:
  - id: math:example:split-plot-designs:case-3
  - title: 4 whole plots × 3 subplots
  - role: original_guided_example
  - question: 4 whole plots × 3 subplots
  - setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred.
  - assumptions:
    - Use exactly the stated case givens: Two hard-to-change settings are randomized across 4 whole plots equally; each whole plot contains 3 independently assigned subplot positions.
  - inputs:
    - description: Two hard-to-change settings are randomized across 4 whole plots equally; each whole plot contains 3 independently assigned subplot positions.
  - steps:
    - Item:
      - index: 1
      - expression: N=4\times3=12
      - reason: Count all measured subplot units.
    - Item:
      - index: 2
      - expression: R_{\mathrm{hard},\mathrm{per\ setting}}=4/2=2
      - reason: Count independent whole-plot assignments per hard-to-change setting.
  - result:
    - conclusion: 12 measurements; 2 independently assigned whole plots per hard setting.
  - interpretation: Changing subplot replication from 3 does not turn the 4 whole plots into 12 independently assigned hard-setting units.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 12 measurements; 2 independently assigned whole plots per hard setting.
  - limits: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two whole-plot factor settings with equal assignment counts.
    - Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated.
    - An analysis must respect both randomization levels.
- Item:
  - id: math:example:split-plot-designs:case-4
  - title: More subplots, same hard-factor replication
  - role: original_guided_example
  - question: More subplots, same hard-factor replication
  - setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred.
  - assumptions:
    - Use exactly the stated case givens: Four whole plots have two hard-factor settings assigned equally; change from two to six measured subplots per whole plot.
  - inputs:
    - description: Four whole plots have two hard-factor settings assigned equally; change from two to six measured subplots per whole plot.
  - steps:
    - Item:
      - index: 1
      - expression: N_{\mathrm{before}}=4(2)=8,\quad N_{\mathrm{after}}=4(6)=24
      - reason: Count the increased subplot measurements.
    - Item:
      - index: 2
      - expression: R_{\mathrm{hard},\mathrm{per\ setting}}=4/2=2
      - reason: The whole-plot assignment count did not change.
  - result:
    - conclusion: 24 measurements still give two whole-plot assignments per hard setting.
  - interpretation: More within-bay observations can inform within-bay variation without manufacturing extra independent lamp-schedule assignments.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 24 measurements still give two whole-plot assignments per hard setting.
  - limits: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two whole-plot factor settings with equal assignment counts.
    - Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated.
    - An analysis must respect both randomization levels.
- Item:
  - id: math:example:split-plot-designs:case-5
  - title: Design backward from whole-plot replication
  - role: original_guided_example
  - question: Design backward from whole-plot replication
  - setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred.
  - assumptions:
    - Use exactly the stated case givens: Require three independent whole plots per each of two hard-factor settings; assign four subplots to each whole plot.
  - inputs:
    - description: Require three independent whole plots per each of two hard-factor settings; assign four subplots to each whole plot.
  - steps:
    - Item:
      - index: 1
      - expression: W=2(3)=6
      - reason: Obtain the needed whole-plot assignment count.
    - Item:
      - index: 2
      - expression: N=6(4)=24
      - reason: Then count the total subplot measurements.
  - result:
    - conclusion: Six whole plots and 24 subplot measurements.
  - interpretation: This layout has the same measurement count as four whole plots with six subplots, but a different independent hard-factor replication count.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Six whole plots and 24 subplot measurements.
  - limits: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Two whole-plot factor settings with equal assignment counts.
    - Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated.
    - An analysis must respect both randomization levels.

## Glossary

- Item:
  - id: local-split-plot-designs-whole-plot
  - title: Whole plot
  - definition: The unit receiving the hard-to-change factor assignment.
  - example: A bay receives one lamp schedule.
  - symbols:
    []
- Item:
  - id: local-split-plot-designs-subplot
  - title: Subplot
  - definition: A smaller unit assigned a treatment within a whole plot.
  - example: A pot receives its treatment inside one bay.
  - symbols:
    []
- Item:
  - id: local-split-plot-designs-randomization-level
  - title: Randomization level
  - definition: The scale at which an assignment was independently randomized.
  - example: Lamp schedule and pot treatment have different assignment levels.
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
  - target: math:concept:randomized-block-design
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:factorial-interaction
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:split-plot-designs
- renderer id: split-plot-designs-visual-model
- renderer version: 1
- model id: split-plot-designs-visual-model
- model revision: 1
- expression id: ast:split-plot-designs:expression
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
      - case-1: 4 whole plots × 2 subplots
      - case-2: 6 whole plots × 2 subplots
      - case-3: 4 whole plots × 3 subplots
      - case-4: More subplots, same hard-factor replication
      - case-5: Design backward from whole-plot replication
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
  - This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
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
  - prompt: Which unit was actually assigned each factor?
  - answer: A split-plot design randomizes a hard-to-change factor to whole plots and another factor within their subplots. Those two assignment scales produce different error structures; counting every subplot as an independent replicate of the whole-plot factor exaggerates replication.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: 4 whole plots × 2 subplots
  - mapping: Changing subplot replication from 2 does not turn the 4 whole plots into 8 independently assigned hard-setting units.
  - limitations: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
  - evidence kind: constructed_example
  - example ref: math:example:split-plot-designs:case-1
- Item:
  - context: 6 whole plots × 2 subplots
  - mapping: Changing subplot replication from 2 does not turn the 6 whole plots into 12 independently assigned hard-setting units.
  - limitations: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
  - evidence kind: constructed_example
  - example ref: math:example:split-plot-designs:case-2

## Source Refs

- source:local-completion:split-plot-designs

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:split-plot-designs. [Original offline authoring: Split-plot designs](). Locator: content/planning/local-physical-completion.json · split-plot-designs. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
