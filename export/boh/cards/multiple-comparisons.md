---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:multiple-comparisons", "id": "math:concept:multiple-comparisons", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multiple-comparisons", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b90cdc56d634fd4a4c6024849ad7265e8e9d9600c3e613888181413b5ce34d61"}, "purpose": "What changes when one study asks many questions?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b90cdc56d634fd4a4c6024849ad7265e8e9d9600c3e613888181413b5ce34d61", "status": "draft", "title": "Multiple comparisons", "topics": ["mathematics", "experimental-design", "multiple comparisons"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Multiple comparisons

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:multiple-comparisons; revision 0.1.0-draft. Setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance. Expression: $P\!\left(\bigcup_{i=1}^{m}E_i\right)\leq\sum_{i=1}^{m}P(E_i)\leq\alpha,\qquad \alpha_i=\alpha/m$. Conditions required for a defined value (a case may test their violation): The family and decision rule are declared before the comparisons are selected. Each constituent test controls its own null rejection probability at its assigned allowance. Scope: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.

## Schema Version

0.1.0

## Id

math:concept:multiple-comparisons

## Slug

multiple-comparisons

## Type

concept

## Title

Multiple comparisons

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

- multiple comparisons

## Branches

- experimental-design

## Expressive Job

- describe
- relate
- reason

## Purpose

What changes when one study asks many questions?

## Meaning

Testing many hypotheses creates more opportunities for at least one false rejection. Bonferroni allocates a shared error allowance across a declared family of tests; its guarantee follows from a probability bound rather than an independence assumption.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:hypothesis-test
  - math:concept:probability
- depth:
  []

## Definition

- setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance.
- formal latex: P\!\left(\bigcup_{i=1}^{m}E_i\right)\leq\sum_{i=1}^{m}P(E_i)\leq\alpha,\qquad \alpha_i=\alpha/m
- signature:
  - E i: false rejection event for test i
  - m: number of tests in the declared family
  - \alpha: familywise error allowance
  - \alpha i: allowance assigned to test i
  - P: probability assigned to the event inside parentheses
- conditions:
  - The family and decision rule are declared before the comparisons are selected.
  - Each constituent test controls its own null rejection probability at its assigned allowance.
- domain notes: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:multiple-comparisons

## Grammar

- pronunciation: Multiple comparisons
- expression latex: P\!\left(\bigcup_{i=1}^{m}E_i\right)\leq\sum_{i=1}^{m}P(E_i)\leq\alpha,\qquad \alpha_i=\alpha/m
- formation rule: Testing many hypotheses creates more opportunities for at least one false rejection. Bonferroni allocates a shared error allowance across a declared family of tests; its guarantee follows from a probability bound rather than an independence assumption.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: E_i
    - role: false rejection event for test i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: number of tests in the declared family
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \alpha
    - role: familywise error allowance
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \alpha_i
    - role: allowance assigned to test i
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: probability assigned to the event inside parentheses
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:multiple-comparisons:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: P\!\left(\bigcup_{i=1}^{m}E_i\right)\leq\sum_{i=1}^{m}P(E_i)\leq\alpha,\qquad \alpha_i=\alpha/m
      - scope ref: scope:multiple-comparisons
  - scopes:
    - Item:
      - id: scope:multiple-comparisons
      - kind: guidedConcept
      - domain condition: The family and decision rule are declared before the comparisons are selected. Each constituent test controls its own null rejection probability at its assigned allowance.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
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
  - claim: Count the questions covered by one error guarantee.
  - status: author-derived guided explanation; review pending
  - conditions: The family and decision rule are declared before the comparisons are selected. Each constituent test controls its own null rejection probability at its assigned allowance.
  - derivation: i=1,\ldots,m
- Item:
  - claim: An equal split assigns a smaller threshold to each comparison.
  - status: author-derived guided explanation; review pending
  - conditions: The family and decision rule are declared before the comparisons are selected. Each constituent test controls its own null rejection probability at its assigned allowance.
  - derivation: \alpha_i=\alpha/m
- Item:
  - claim: The union bound controls the chance of one or more false rejections.
  - status: author-derived guided explanation; review pending
  - conditions: The family and decision rule are declared before the comparisons are selected. Each constituent test controls its own null rejection probability at its assigned allowance.
  - derivation: P(\bigcup_i E_i)\leq\sum_i\alpha_i=\alpha

## Examples

- Item:
  - id: math:example:multiple-comparisons:case-1
  - title: Family of 1 comparisons
  - role: original_guided_example
  - question: Family of 1 comparisons
  - setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance.
  - assumptions:
    - Use exactly the stated case givens: Familywise target α=0.05; 1 prespecified valid hypothesis tests.
  - inputs:
    - description: Familywise target α=0.05; 1 prespecified valid hypothesis tests.
  - steps:
    - Item:
      - index: 1
      - expression: \alpha_i=0.05/1=0.05
      - reason: Allocate an equal Bonferroni allowance to each test.
    - Item:
      - index: 2
      - expression: P(\text{one or more false rejections})\leq 1(0.05)=0.05
      - reason: Apply the union bound; independence between tests is not required.
  - result:
    - conclusion: Per-test threshold 0.05.
  - interpretation: A valid p value at or below this threshold qualifies under the stated rule. The familywise bound is not a probability that an individual hypothesis is true.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Per-test threshold 0.05.
  - limits: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The family and decision rule are declared before the comparisons are selected.
    - Each constituent test controls its own null rejection probability at its assigned allowance.
- Item:
  - id: math:example:multiple-comparisons:case-2
  - title: Family of 2 comparisons
  - role: original_guided_example
  - question: Family of 2 comparisons
  - setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance.
  - assumptions:
    - Use exactly the stated case givens: Familywise target α=0.05; 2 prespecified valid hypothesis tests.
  - inputs:
    - description: Familywise target α=0.05; 2 prespecified valid hypothesis tests.
  - steps:
    - Item:
      - index: 1
      - expression: \alpha_i=0.05/2=0.025
      - reason: Allocate an equal Bonferroni allowance to each test.
    - Item:
      - index: 2
      - expression: P(\text{one or more false rejections})\leq 2(0.025)=0.05
      - reason: Apply the union bound; independence between tests is not required.
  - result:
    - conclusion: Per-test threshold 0.025.
  - interpretation: A valid p value at or below this threshold qualifies under the stated rule. The familywise bound is not a probability that an individual hypothesis is true.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Per-test threshold 0.025.
  - limits: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The family and decision rule are declared before the comparisons are selected.
    - Each constituent test controls its own null rejection probability at its assigned allowance.
- Item:
  - id: math:example:multiple-comparisons:case-3
  - title: Family of 5 comparisons
  - role: original_guided_example
  - question: Family of 5 comparisons
  - setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance.
  - assumptions:
    - Use exactly the stated case givens: Familywise target α=0.05; 5 prespecified valid hypothesis tests.
  - inputs:
    - description: Familywise target α=0.05; 5 prespecified valid hypothesis tests.
  - steps:
    - Item:
      - index: 1
      - expression: \alpha_i=0.05/5=0.01
      - reason: Allocate an equal Bonferroni allowance to each test.
    - Item:
      - index: 2
      - expression: P(\text{one or more false rejections})\leq 5(0.01)=0.05
      - reason: Apply the union bound; independence between tests is not required.
  - result:
    - conclusion: Per-test threshold 0.01.
  - interpretation: A valid p value at or below this threshold qualifies under the stated rule. The familywise bound is not a probability that an individual hypothesis is true.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Per-test threshold 0.01.
  - limits: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The family and decision rule are declared before the comparisons are selected.
    - Each constituent test controls its own null rejection probability at its assigned allowance.
- Item:
  - id: math:example:multiple-comparisons:case-4
  - title: An unequal error allocation
  - role: original_guided_example
  - question: An unequal error allocation
  - setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance.
  - assumptions:
    - Use exactly the stated case givens: Two prespecified valid tests share family allowance 0.05; the first receives 0.01 and the second 0.04.
  - inputs:
    - description: Two prespecified valid tests share family allowance 0.05; the first receives 0.01 and the second 0.04.
  - steps:
    - Item:
      - index: 1
      - expression: \alpha_1+\alpha_2=0.01+0.04=0.05
      - reason: Check the total allocation instead of forcing an equal split.
    - Item:
      - index: 2
      - expression: P(E_1\cup E_2)\leq0.01+0.04=0.05
      - reason: The union bound applies to unequal allocations as well.
  - result:
    - conclusion: Familywise false-rejection bound 0.05.
  - interpretation: Tests may be dependent. Each must still meet its own assigned null-error guarantee.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Familywise false-rejection bound 0.05.
  - limits: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The family and decision rule are declared before the comparisons are selected.
    - Each constituent test controls its own null rejection probability at its assigned allowance.
- Item:
  - id: math:example:multiple-comparisons:case-5
  - title: Choose the family size from a threshold
  - role: original_guided_example
  - question: Choose the family size from a threshold
  - setting: A fictional materials comparison prespecifies several outcomes before examining any results and assigns an overall false-rejection allowance.
  - assumptions:
    - Use exactly the stated case givens: Equal allocation, total allowance 0.05, and a requirement that each allowance be at least 0.01.
  - inputs:
    - description: Equal allocation, total allowance 0.05, and a requirement that each allowance be at least 0.01.
  - steps:
    - Item:
      - index: 1
      - expression: 0.05/m\geq0.01
      - reason: Express the desired minimum per-test allowance.
    - Item:
      - index: 2
      - expression: m\leq0.05/0.01=5
      - reason: Solve for the largest permitted integer family size.
  - result:
    - conclusion: At most five tests under this stated allocation requirement.
  - interpretation: This inverse calculation does not authorize dropping observed comparisons after looking at results; the inferential family remains prespecified.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: At most five tests under this stated allocation requirement.
  - limits: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The family and decision rule are declared before the comparisons are selected.
    - Each constituent test controls its own null rejection probability at its assigned allowance.

## Glossary

- Item:
  - id: local-multiple-comparisons-familywise-error
  - title: Familywise error
  - definition: The probability of at least one false rejection within a specified hypothesis family.
  - example: Five comparisons can share a total allowance of 0.05.
  - symbols:
    []
- Item:
  - id: local-multiple-comparisons-bonferroni-allocation
  - title: Bonferroni allocation
  - definition: A division of a total error allowance among valid individual tests.
  - example: For ten tests, an equal division of 0.05 gives 0.005 each.
  - symbols:
    []
- Item:
  - id: local-multiple-comparisons-prespecified-family
  - title: Prespecified family
  - definition: A set of inferential questions defined before results guide selection.
  - example: All six planned pairwise comparisons form one declared family.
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
  - target: math:concept:hypothesis-test
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:probability
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:multiple-comparisons
- renderer id: multiple-comparisons-visual-model
- renderer version: 1
- model id: multiple-comparisons-visual-model
- model revision: 1
- expression id: ast:multiple-comparisons:expression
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
      - case-1: Family of 1 comparisons
      - case-2: Family of 2 comparisons
      - case-3: Family of 5 comparisons
      - case-4: An unequal error allocation
      - case-5: Choose the family size from a threshold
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
  - This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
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
  - prompt: What changes when one study asks many questions?
  - answer: Testing many hypotheses creates more opportunities for at least one false rejection. Bonferroni allocates a shared error allowance across a declared family of tests; its guarantee follows from a probability bound rather than an independence assumption.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Family of 1 comparisons
  - mapping: A valid p value at or below this threshold qualifies under the stated rule. The familywise bound is not a probability that an individual hypothesis is true.
  - limitations: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
  - evidence kind: constructed_example
  - example ref: math:example:multiple-comparisons:case-1
- Item:
  - context: Family of 2 comparisons
  - mapping: A valid p value at or below this threshold qualifies under the stated rule. The familywise bound is not a probability that an individual hypothesis is true.
  - limitations: This conservative bound does not calculate power, establish practical importance, or validate tests whose own assumptions fail.
  - evidence kind: constructed_example
  - example ref: math:example:multiple-comparisons:case-2

## Source Refs

- source:local-completion:multiple-comparisons

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:multiple-comparisons. [Original offline authoring: Multiple comparisons](). Locator: content/planning/local-physical-completion.json · multiple-comparisons. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
