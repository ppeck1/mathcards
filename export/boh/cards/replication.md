---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:replication", "id": "math:concept:replication", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:replication", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6f120bc31e38326e84d076b2b0ae2c10f583d4f32e27ea9025c3b51d770c4f3a"}, "purpose": "Which repeated measurements actually add independent information?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6f120bc31e38326e84d076b2b0ae2c10f583d4f32e27ea9025c3b51d770c4f3a", "status": "draft", "title": "Replication", "topics": ["mathematics", "experimental-design", "replication"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Replication

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:replication; revision 0.1.0-draft. Setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source. Expression: $\mathrm{SE}(\bar Y)=\sigma/\sqrt r$. Conditions required for a defined value (a case may test their violation): Independent unit-level outcomes with a common finite variance. The displayed σ is known and refers to the experimental-unit outcome. Duplicate-record examples deliberately use identical copies to expose dependence. Scope: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.

## Schema Version

0.1.0

## Id

math:concept:replication

## Slug

replication

## Type

concept

## Title

Replication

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

- replication

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

Which repeated measurements actually add independent information?

## Meaning

Replication repeats a comparison or observation at the unit scale that can contribute new sampling or assignment information. Technical repeats within one unit can help measure that unit but cannot automatically be counted as independent experimental replications.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:experimental-design
  - math:concept:variance
- depth:
  []

## Definition

- setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source.
- formal latex: \mathrm{SE}(\bar Y)=\sigma/\sqrt r
- signature:
  - \bar Y: mean statistic over independent experimental units
  - \sigma: known unit-level standard deviation
  - r: positive independent-unit count
  - SE: standard error of the mean statistic
  - \operatorname{Var}: variance of the specified random statistic
- conditions:
  - Independent unit-level outcomes with a common finite variance.
  - The displayed σ is known and refers to the experimental-unit outcome.
  - Duplicate-record examples deliberately use identical copies to expose dependence.
- domain notes: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:replication

## Grammar

- pronunciation: Replication
- expression latex: \mathrm{SE}(\bar Y)=\sigma/\sqrt r
- formation rule: Replication repeats a comparison or observation at the unit scale that can contribute new sampling or assignment information. Technical repeats within one unit can help measure that unit but cannot automatically be counted as independent experimental replications.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \bar Y
    - role: mean statistic over independent experimental units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sigma
    - role: known unit-level standard deviation
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: r
    - role: positive independent-unit count
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: SE
    - role: standard error of the mean statistic
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \operatorname{Var}
    - role: variance of the specified random statistic
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:replication:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mathrm{SE}(\bar Y)=\sigma/\sqrt r
      - scope ref: scope:replication
  - scopes:
    - Item:
      - id: scope:replication
      - kind: guidedConcept
      - domain condition: Independent unit-level outcomes with a common finite variance. The displayed σ is known and refers to the experimental-unit outcome. Duplicate-record examples deliberately use identical copies to expose dependence.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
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
  - claim: Identify what was independently assigned or sampled.
  - status: author-derived guided explanation; review pending
  - conditions: Independent unit-level outcomes with a common finite variance. The displayed σ is known and refers to the experimental-unit outcome. Duplicate-record examples deliberately use identical copies to expose dependence.
  - derivation: r=\text{independent unit count}
- Item:
  - claim: Independent averaging divides unit variance by r.
  - status: author-derived guided explanation; review pending
  - conditions: Independent unit-level outcomes with a common finite variance. The displayed σ is known and refers to the experimental-unit outcome. Duplicate-record examples deliberately use identical copies to expose dependence.
  - derivation: \operatorname{Var}(\bar Y)=\sigma^2/r
- Item:
  - claim: A greater record count need not increase independent unit count.
  - status: author-derived guided explanation; review pending
  - conditions: Independent unit-level outcomes with a common finite variance. The displayed σ is known and refers to the experimental-unit outcome. Duplicate-record examples deliberately use identical copies to expose dependence.
  - derivation: N_{\mathrm{readings}}\geq r

## Examples

- Item:
  - id: math:example:replication:case-1
  - title: 1 independent units
  - role: original_guided_example
  - question: 1 independent units
  - setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source.
  - assumptions:
    - Use exactly the stated case givens: Independent experimental-unit outcomes have known standard deviation σ=6; estimate their common mean using r=1 units.
  - inputs:
    - description: Independent experimental-unit outcomes have known standard deviation σ=6; estimate their common mean using r=1 units.
  - steps:
    - Item:
      - index: 1
      - expression: \operatorname{Var}(\bar Y)=36/1=36
      - reason: Independent unit-level variances add in the mean.
    - Item:
      - index: 2
      - expression: \mathrm{SE}=6/\sqrt{1}=6
      - reason: Take the square root of the mean variance.
  - result:
    - conclusion: Mean standard error 6 outcome units.
  - interpretation: Replication is counted at the independently assigned and analyzed unit scale.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean standard error 6 outcome units.
  - limits: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent unit-level outcomes with a common finite variance.
    - The displayed σ is known and refers to the experimental-unit outcome.
    - Duplicate-record examples deliberately use identical copies to expose dependence.
- Item:
  - id: math:example:replication:case-2
  - title: 4 independent units
  - role: original_guided_example
  - question: 4 independent units
  - setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source.
  - assumptions:
    - Use exactly the stated case givens: Independent experimental-unit outcomes have known standard deviation σ=6; estimate their common mean using r=4 units.
  - inputs:
    - description: Independent experimental-unit outcomes have known standard deviation σ=6; estimate their common mean using r=4 units.
  - steps:
    - Item:
      - index: 1
      - expression: \operatorname{Var}(\bar Y)=36/4=9
      - reason: Independent unit-level variances add in the mean.
    - Item:
      - index: 2
      - expression: \mathrm{SE}=6/\sqrt{4}=3
      - reason: Take the square root of the mean variance.
  - result:
    - conclusion: Mean standard error 3 outcome units.
  - interpretation: Replication is counted at the independently assigned and analyzed unit scale.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean standard error 3 outcome units.
  - limits: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent unit-level outcomes with a common finite variance.
    - The displayed σ is known and refers to the experimental-unit outcome.
    - Duplicate-record examples deliberately use identical copies to expose dependence.
- Item:
  - id: math:example:replication:case-3
  - title: 9 independent units
  - role: original_guided_example
  - question: 9 independent units
  - setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source.
  - assumptions:
    - Use exactly the stated case givens: Independent experimental-unit outcomes have known standard deviation σ=6; estimate their common mean using r=9 units.
  - inputs:
    - description: Independent experimental-unit outcomes have known standard deviation σ=6; estimate their common mean using r=9 units.
  - steps:
    - Item:
      - index: 1
      - expression: \operatorname{Var}(\bar Y)=36/9=4
      - reason: Independent unit-level variances add in the mean.
    - Item:
      - index: 2
      - expression: \mathrm{SE}=6/\sqrt{9}=2
      - reason: Take the square root of the mean variance.
  - result:
    - conclusion: Mean standard error 2 outcome units.
  - interpretation: Replication is counted at the independently assigned and analyzed unit scale.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean standard error 2 outcome units.
  - limits: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent unit-level outcomes with a common finite variance.
    - The displayed σ is known and refers to the experimental-unit outcome.
    - Duplicate-record examples deliberately use identical copies to expose dependence.
- Item:
  - id: math:example:replication:case-4
  - title: Choose replication for a model precision
  - role: original_guided_example
  - question: Choose replication for a model precision
  - setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source.
  - assumptions:
    - Use exactly the stated case givens: Independent unit-level σ=6; target mean standard error 2.
  - inputs:
    - description: Independent unit-level σ=6; target mean standard error 2.
  - steps:
    - Item:
      - index: 1
      - expression: 6/\sqrt r=2\ \Rightarrow\ \sqrt r=3
      - reason: Invert the unit-level precision relation.
    - Item:
      - index: 2
      - expression: r=9
      - reason: Recover the required independent-unit count.
  - result:
    - conclusion: Nine independent units give the declared model standard error.
  - interpretation: This is a theoretical precision calculation, not an experimental-size recommendation or a power analysis.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Nine independent units give the declared model standard error.
  - limits: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent unit-level outcomes with a common finite variance.
    - The displayed σ is known and refers to the experimental-unit outcome.
    - Duplicate-record examples deliberately use identical copies to expose dependence.
- Item:
  - id: math:example:replication:case-5
  - title: Copies are not extra independent replication
  - role: original_guided_example
  - question: Copies are not extra independent replication
  - setting: A fictional test log records independent tagged objects and optional duplicate instrument records. Unit-level counts feed a precision calculation while duplicated readings remain attached to their source.
  - assumptions:
    - Use exactly the stated case givens: Three independent objects each generate two identical copied readings; unit-level σ=6.
  - inputs:
    - description: Three independent objects each generate two identical copied readings; unit-level σ=6.
  - steps:
    - Item:
      - index: 1
      - expression: N_{\mathrm{readings}}=3(2)=6,\quad r=3
      - reason: Count records and independent units separately.
    - Item:
      - index: 2
      - expression: \mathrm{SE}=6/\sqrt3\approx3.4641\ne6/\sqrt6
      - reason: Copies do not change the three-unit mean or its variance.
  - result:
    - conclusion: Three independent replications, despite six records.
  - interpretation: Treating the copies as independent would understate uncertainty in this extreme shared-source example.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Three independent replications, despite six records.
  - limits: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Independent unit-level outcomes with a common finite variance.
    - The displayed σ is known and refers to the experimental-unit outcome.
    - Duplicate-record examples deliberately use identical copies to expose dependence.

## Glossary

- Item:
  - id: local-prep-replication-independent-replication
  - title: Independent replication
  - definition: Repetition at the unit scale that supplies independent information under the design.
  - example: Three independently sampled objects provide three unit-level outcomes.
  - symbols:
    []
- Item:
  - id: local-prep-replication-technical-repeat
  - title: Technical repeat
  - definition: Another reading or processing step on the same experimental unit.
  - example: Two readings of one object can share its object-level variation.
  - symbols:
    []
- Item:
  - id: local-prep-replication-pseudoreplication
  - title: Pseudoreplication
  - definition: An analysis that treats dependent subsamples or repeats as independent experimental units.
  - example: Counting six copied readings from three objects as six independent objects understates variance.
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
  - target: math:concept:variance
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:replication
- renderer id: replication-visual-model
- renderer version: 1
- model id: replication-visual-model
- model revision: 1
- expression id: ast:replication:expression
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
      - case-1: 1 independent units
      - case-2: 4 independent units
      - case-3: 9 independent units
      - case-4: Choose replication for a model precision
      - case-5: Copies are not extra independent replication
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
  - Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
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
  - prompt: Which repeated measurements actually add independent information?
  - answer: Replication repeats a comparison or observation at the unit scale that can contribute new sampling or assignment information. Technical repeats within one unit can help measure that unit but cannot automatically be counted as independent experimental replications.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: 1 independent units
  - mapping: Replication is counted at the independently assigned and analyzed unit scale.
  - limitations: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
  - evidence kind: constructed_example
  - example ref: math:example:replication:case-1
- Item:
  - context: 4 independent units
  - mapping: Replication is counted at the independently assigned and analyzed unit scale.
  - limitations: Real repeated-measures designs can contain several variance components. This guide illustrates the unit distinction rather than estimating a general hierarchical model.
  - evidence kind: constructed_example
  - example ref: math:example:replication:case-2

## Source Refs

- source:local-completion:replication

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:replication. [Original offline authoring: Replication](). Locator: content/planning/local-physical-preparation-completion.json · replication. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
