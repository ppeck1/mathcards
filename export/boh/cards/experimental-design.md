---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:experimental-design", "id": "math:concept:experimental-design", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:experimental-design", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7591125d6f891156adee8a299bf5ff8206f0884d64a19612c3ddf22939aceb75"}, "purpose": "What rule makes a comparison interpretable before outcomes are inspected?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7591125d6f891156adee8a299bf5ff8206f0884d64a19612c3ddf22939aceb75", "status": "draft", "title": "Experimental design", "topics": ["mathematics", "experimental-design", "experimental design"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Experimental design

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:experimental-design; revision 0.1.0-draft. Setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable. Expression: $\hat\tau=\bar y_T-\bar y_C,\qquad P(A)=1/6\quad(|A|=2)$. Conditions required for a defined value (a case may test their violation): Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets. Enumeration examples hold the four responses fixed under a sharp no-effect null illustration. No causal estimate is justified by an arbitrary nonrandom labeling rule. Scope: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.

## Schema Version

0.1.0

## Id

math:concept:experimental-design

## Slug

experimental-design

## Type

concept

## Title

Experimental design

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

- experimental design

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

What rule makes a comparison interpretable before outcomes are inspected?

## Meaning

Experimental design declares the units, treatment assignments and comparison before interpreting outcomes. Randomization supplies a known assignment mechanism; its inferential meaning depends on that mechanism and on what was actually assigned, rather than on a later label of experiment.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:observations
  - math:concept:randomization-distribution
- depth:
  []

## Definition

- setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable.
- formal latex: \hat\tau=\bar y_T-\bar y_C,\qquad P(A)=1/6\quad(|A|=2)
- signature:
  - \hat\tau: observed T-minus-C mean contrast
  - A: one allocation subset of two treated units from four
  - P: probability of the supplied allocation under the declared randomization
  - \Omega: set of the six admissible balanced allocations
  - \bar y T: observed mean among treatment-label units
  - \bar y C: observed mean among comparison-label units
  - \bar y: observed group mean selected by its T or C subscript
- conditions:
  - Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets.
  - Enumeration examples hold the four responses fixed under a sharp no-effect null illustration.
  - No causal estimate is justified by an arbitrary nonrandom labeling rule.
- domain notes: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:experimental-design

## Grammar

- pronunciation: Experimental design
- expression latex: \hat\tau=\bar y_T-\bar y_C,\qquad P(A)=1/6\quad(|A|=2)
- formation rule: Experimental design declares the units, treatment assignments and comparison before interpreting outcomes. Randomization supplies a known assignment mechanism; its inferential meaning depends on that mechanism and on what was actually assigned, rather than on a later label of experiment.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \hat\tau
    - role: observed T-minus-C mean contrast
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: one allocation subset of two treated units from four
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: probability of the supplied allocation under the declared randomization
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Omega
    - role: set of the six admissible balanced allocations
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar y_T
    - role: observed mean among treatment-label units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar y_C
    - role: observed mean among comparison-label units
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \bar y
    - role: observed group mean selected by its T or C subscript
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:experimental-design:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \hat\tau=\bar y_T-\bar y_C,\qquad P(A)=1/6\quad(|A|=2)
      - scope ref: scope:experimental-design
  - scopes:
    - Item:
      - id: scope:experimental-design
      - kind: guidedConcept
      - domain condition: Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets. Enumeration examples hold the four responses fixed under a sharp no-effect null illustration. No causal estimate is justified by an arbitrary nonrandom labeling rule.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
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
  - claim: The treatment label is assigned to an experimental unit.
  - status: author-derived guided explanation; review pending
  - conditions: Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets. Enumeration examples hold the four responses fixed under a sharp no-effect null illustration. No causal estimate is justified by an arbitrary nonrandom labeling rule.
  - derivation: \text{units}=\{1,2,3,4\}
- Item:
  - claim: Each balanced subset has the same pre-outcome probability.
  - status: author-derived guided explanation; review pending
  - conditions: Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets. Enumeration examples hold the four responses fixed under a sharp no-effect null illustration. No causal estimate is justified by an arbitrary nonrandom labeling rule.
  - derivation: A\in\Omega,\quad P(A)=1/6
- Item:
  - claim: The declared assignment chooses which outcomes enter each mean.
  - status: author-derived guided explanation; review pending
  - conditions: Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets. Enumeration examples hold the four responses fixed under a sharp no-effect null illustration. No causal estimate is justified by an arbitrary nonrandom labeling rule.
  - derivation: \hat\tau=\bar y_T-\bar y_C

## Examples

- Item:
  - id: math:example:experimental-design:case-1
  - title: Assign the first two objects
  - role: original_guided_example
  - question: Assign the first two objects
  - setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Fixed null values (2,4,6,8); T receives units 1 and 2, C receives 3 and 4.
  - inputs:
    - description: Fixed null values (2,4,6,8); T receives units 1 and 2, C receives 3 and 4.
  - steps:
    - Item:
      - index: 1
      - expression: \bar y_T=(2+4)/2=3,\quad\bar y_C=(6+8)/2=7
      - reason: Apply the chosen allocation to the two outcome groups.
    - Item:
      - index: 2
      - expression: \hat\tau=3-7=-4
      - reason: Compute the prespecified contrast.
  - result:
    - conclusion: T-minus-C contrast −4.
  - interpretation: A negative realized contrast can occur under this no-effect randomization model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: T-minus-C contrast −4.
  - limits: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets.
    - Enumeration examples hold the four responses fixed under a sharp no-effect null illustration.
    - No causal estimate is justified by an arbitrary nonrandom labeling rule.
- Item:
  - id: math:example:experimental-design:case-2
  - title: Mix low and high responses
  - role: original_guided_example
  - question: Mix low and high responses
  - setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign 1 and 3 to T and 2 and 4 to C.
  - inputs:
    - description: Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign 1 and 3 to T and 2 and 4 to C.
  - steps:
    - Item:
      - index: 1
      - expression: \bar y_T=(2+6)/2=4,\quad\bar y_C=(4+8)/2=6
      - reason: The allocation changes the group means without changing the fixed responses.
    - Item:
      - index: 2
      - expression: \hat\tau=4-6=-2
      - reason: Use the same comparison orientation.
  - result:
    - conclusion: T-minus-C contrast −2.
  - interpretation: The statistic changes with assignment even when the sharp-null unit values do not.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: T-minus-C contrast −2.
  - limits: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets.
    - Enumeration examples hold the four responses fixed under a sharp no-effect null illustration.
    - No causal estimate is justified by an arbitrary nonrandom labeling rule.
- Item:
  - id: math:example:experimental-design:case-3
  - title: Enumerate the design distribution
  - role: original_guided_example
  - question: Enumerate the design distribution
  - setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign two to T and the rest to C, with each of the six assignments equally likely.
  - inputs:
    - description: Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign two to T and the rest to C, with each of the six assignments equally likely.
  - steps:
    - Item:
      - index: 1
      - expression: \hat\tau\in(-4,-2,0,0,2,4)
      - reason: Calculate the contrast once per equally probable allocation.
    - Item:
      - index: 2
      - expression: E[\hat\tau]=(-4-2+0+0+2+4)/6=0
      - reason: Average over the declared assignment mechanism.
  - result:
    - conclusion: Mean randomization contrast zero under this null illustration.
  - interpretation: This is a distribution over possible assignments, not six independent experimental replications.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Mean randomization contrast zero under this null illustration.
  - limits: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets.
    - Enumeration examples hold the four responses fixed under a sharp no-effect null illustration.
    - No causal estimate is justified by an arbitrary nonrandom labeling rule.
- Item:
  - id: math:example:experimental-design:case-4
  - title: Recover an allocation for a target contrast
  - role: original_guided_example
  - question: Recover an allocation for a target contrast
  - setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign two units to each group for a T-minus-C mean difference of 2.
  - inputs:
    - description: Units 1 through 4 have fixed responses (2, 4, 6, 8). Assign two units to each group for a T-minus-C mean difference of 2.
  - steps:
    - Item:
      - index: 1
      - expression: \bar y_T+\bar y_C=10,\quad\bar y_T-\bar y_C=2\ \Rightarrow\ \bar y_T=6
      - reason: Solve the sum and difference equations.
    - Item:
      - index: 2
      - expression: 2\bar y_T=12=4+8
      - reason: Find the two response values with the required T sum.
  - result:
    - conclusion: T must contain units 2 and 4 for this target contrast.
  - interpretation: Selecting an allocation after looking for a desired result would abandon the original pre-outcome randomization mechanism.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: T must contain units 2 and 4 for this target contrast.
  - limits: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets.
    - Enumeration examples hold the four responses fixed under a sharp no-effect null illustration.
    - No causal estimate is justified by an arbitrary nonrandom labeling rule.
- Item:
  - id: math:example:experimental-design:case-5
  - title: A deterministic label rule
  - role: original_guided_example
  - question: A deterministic label rule
  - setting: Four fictional test objects have fixed null-model response values 2,4,6,8. A complete randomized assignment sends exactly two objects to a label T and the rest to C, making the assignment distribution of a mean contrast hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Units 1 through 4 have fixed responses (2, 4, 6, 8). Always assign the two largest responses to T and the other two to C.
  - inputs:
    - description: Units 1 through 4 have fixed responses (2, 4, 6, 8). Always assign the two largest responses to T and the other two to C.
  - steps:
    - Item:
      - index: 1
      - expression: \hat\tau=(6+8)/2-(2+4)/2=4
      - reason: The outcome-dependent rule forces this contrast.
    - Item:
      - index: 2
      - expression: P(A=\{3,4\})=1\ne1/6
      - reason: The declared uniform allocation law no longer describes the procedure.
  - result:
    - conclusion: The original randomization distribution is inapplicable.
  - interpretation: An observed contrast cannot borrow a randomization guarantee from an assignment mechanism that was not used.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The original randomization distribution is inapplicable.
  - limits: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Four distinct experimental units; exactly two assigned T uniformly among the six two-unit subsets.
    - Enumeration examples hold the four responses fixed under a sharp no-effect null illustration.
    - No causal estimate is justified by an arbitrary nonrandom labeling rule.

## Glossary

- Item:
  - id: local-prep-experimental-design-experimental-unit
  - title: Experimental unit
  - definition: The unit receiving a treatment assignment in the design.
  - example: An object assigned T is one experimental unit even if read repeatedly.
  - symbols:
    []
- Item:
  - id: local-prep-experimental-design-assignment-mechanism
  - title: Assignment mechanism
  - definition: The specified probability rule used to allocate treatment labels before observing their effects.
  - example: Uniform selection among six balanced allocations gives each probability 1/6.
  - symbols:
    []
- Item:
  - id: local-prep-experimental-design-sharp-null-illustration
  - title: Sharp null illustration
  - definition: A model declaring every unit’s outcome unchanged by its assigned treatment, permitting fixed-response reassignment calculations.
  - example: The same values 2,4,6,8 are used under every allocation in this finite illustration.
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
  - target: math:concept:randomization-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:experimental-design
- renderer id: experimental-design-visual-model
- renderer version: 1
- model id: experimental-design-visual-model
- model revision: 1
- expression id: ast:experimental-design:expression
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
      - case-1: Assign the first two objects
      - case-2: Mix low and high responses
      - case-3: Enumerate the design distribution
      - case-4: Recover an allocation for a target contrast
      - case-5: A deterministic label rule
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
  - This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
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
  - prompt: What rule makes a comparison interpretable before outcomes are inspected?
  - answer: Experimental design declares the units, treatment assignments and comparison before interpreting outcomes. Randomization supplies a known assignment mechanism; its inferential meaning depends on that mechanism and on what was actually assigned, rather than on a later label of experiment.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Assign the first two objects
  - mapping: A negative realized contrast can occur under this no-effect randomization model.
  - limitations: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
  - evidence kind: constructed_example
  - example ref: math:example:experimental-design:case-1
- Item:
  - context: Mix low and high responses
  - mapping: The statistic changes with assignment even when the sharp-null unit values do not.
  - limitations: This finite design example does not model noncompliance, interference, measurement validity or a real treatment effect. Randomization-unit and outcome definitions remain essential.
  - evidence kind: constructed_example
  - example ref: math:example:experimental-design:case-2

## Source Refs

- source:local-completion:experimental-design

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:experimental-design. [Original offline authoring: Experimental design](). Locator: content/planning/local-physical-preparation-completion.json · experimental-design. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
