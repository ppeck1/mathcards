---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:einstein-summation", "id": "math:concept:einstein-summation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:einstein-summation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "1ce001dfe2db0147bded77e49949921d67055ad1bd6546ffacb1bd87d70018a4"}, "purpose": "When does a repeated index silently tell me to add?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "1ce001dfe2db0147bded77e49949921d67055ad1bd6546ffacb1bd87d70018a4", "status": "draft", "title": "Einstein summation", "topics": ["mathematics", "mathematical-language", "einstein summation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Einstein summation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:einstein-summation; revision 0.1.0-draft. Setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute. Expression: $a_i b_i=\sum_{i=1}^{2}a_i b_i=a_1b_1+a_2b_2$. Conditions required for a defined value (a case may test their violation): All repeated indices range over 1 and 2 in these examples. A dummy index occurs exactly twice per term in this convention. Free indices must match on both sides of a component equation. This simplified Euclidean convention does not replace upper/lower-index tensor rules. Scope: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.

## Schema Version

0.1.0

## Id

math:concept:einstein-summation

## Slug

einstein-summation

## Type

concept

## Title

Einstein summation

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

- einstein summation

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

When does a repeated index silently tell me to add?

## Meaning

Under a declared summation convention, an index repeated twice in a term is summed over its permitted range. An index appearing once is free and labels a component. This introduction uses finite Euclidean component arrays; tensor variance in general coordinates needs additional rules.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:summation-notation
  - math:concept:matrix-product
- depth:
  []

## Definition

- setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute.
- formal latex: a_i b_i=\sum_{i=1}^{2}a_i b_i=a_1b_1+a_2b_2
- signature:
  - i: summed or free component index according to occurrence
  - j: second component index
  - A {ij}: matrix component at row i, column j
- conditions:
  - All repeated indices range over 1 and 2 in these examples.
  - A dummy index occurs exactly twice per term in this convention.
  - Free indices must match on both sides of a component equation.
  - This simplified Euclidean convention does not replace upper/lower-index tensor rules.
- domain notes: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:einstein-summation

## Grammar

- pronunciation: Einstein summation
- expression latex: a_i b_i=\sum_{i=1}^{2}a_i b_i=a_1b_1+a_2b_2
- formation rule: Under a declared summation convention, an index repeated twice in a term is summed over its permitted range. An index appearing once is free and labels a component. This introduction uses finite Euclidean component arrays; tensor variance in general coordinates needs additional rules.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: i
    - role: summed or free component index according to occurrence
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: j
    - role: second component index
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A_{ij}
    - role: matrix component at row i, column j
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:einstein-summation:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a_i b_i=\sum_{i=1}^{2}a_i b_i=a_1b_1+a_2b_2
      - scope ref: scope:einstein-summation
  - scopes:
    - Item:
      - id: scope:einstein-summation
      - kind: guidedConcept
      - domain condition: All repeated indices range over 1 and 2 in these examples. A dummy index occurs exactly twice per term in this convention. Free indices must match on both sides of a component equation. This simplified Euclidean convention does not replace upper/lower-index tensor rules.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.

## Properties

- Item:
  - claim: A repeated i means to sum its two possible values.
  - status: author-derived guided explanation; review pending
  - conditions: All repeated indices range over 1 and 2 in these examples. A dummy index occurs exactly twice per term in this convention. Free indices must match on both sides of a component equation. This simplified Euclidean convention does not replace upper/lower-index tensor rules.
  - derivation: a_ib_i=a_1b_1+a_2b_2
- Item:
  - claim: In y_i = A_ij x_j, i remains free while j is summed.
  - status: author-derived guided explanation; review pending
  - conditions: All repeated indices range over 1 and 2 in these examples. A dummy index occurs exactly twice per term in this convention. Free indices must match on both sides of a component equation. This simplified Euclidean convention does not replace upper/lower-index tensor rules.
  - derivation: y_i=A_{i1}x_1+A_{i2}x_2
- Item:
  - claim: Renaming a dummy index changes no value, but repeating it three times violates the stated convention.
  - status: author-derived guided explanation; review pending
  - conditions: All repeated indices range over 1 and 2 in these examples. A dummy index occurs exactly twice per term in this convention. Free indices must match on both sides of a component equation. This simplified Euclidean convention does not replace upper/lower-index tensor rules.
  - derivation: a_ib_i=a_jb_j

## Examples

- Item:
  - id: math:example:einstein-summation:case-1
  - title: A two-axis weighted total
  - role: original_guided_example
  - question: A two-axis weighted total
  - setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute.
  - assumptions:
    - Use exactly the stated case givens: a = (2,3), b = (4,5).
  - inputs:
    - description: a = (2,3), b = (4,5).
  - steps:
    - Item:
      - index: 1
      - expression: a_ib_i=2\cdot4+3\cdot5
      - reason: Expand both included components.
    - Item:
      - index: 2
      - expression: a_ib_i=23
      - reason: The repeated index removes the component index by summing.
  - result:
    - conclusion: a_ib_i=23
  - interpretation: The repeated index removes the component index by summing.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a_ib_i=23
  - limits: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All repeated indices range over 1 and 2 in these examples.
    - A dummy index occurs exactly twice per term in this convention.
    - Free indices must match on both sides of a component equation.
    - This simplified Euclidean convention does not replace upper/lower-index tensor rules.
- Item:
  - id: math:example:einstein-summation:case-2
  - title: A matrix acting on a vector
  - role: original_guided_example
  - question: A matrix acting on a vector
  - setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute.
  - assumptions:
    - Use exactly the stated case givens: A has rows (1,2), (3,4), and x = (5,6).
  - inputs:
    - description: A has rows (1,2), (3,4), and x = (5,6).
  - steps:
    - Item:
      - index: 1
      - expression: y_1=1\cdot5+2\cdot6=17,\quad y_2=3\cdot5+4\cdot6=39
      - reason: Sum over j separately for each fixed i.
    - Item:
      - index: 2
      - expression: y=(17,39)
      - reason: The free index labels two output components.
  - result:
    - conclusion: y=(17,39)
  - interpretation: The free index labels two output components.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: y=(17,39)
  - limits: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All repeated indices range over 1 and 2 in these examples.
    - A dummy index occurs exactly twice per term in this convention.
    - Free indices must match on both sides of a component equation.
    - This simplified Euclidean convention does not replace upper/lower-index tensor rules.
- Item:
  - id: math:example:einstein-summation:case-3
  - title: Rename a dummy
  - role: original_guided_example
  - question: Rename a dummy
  - setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute.
  - assumptions:
    - Use exactly the stated case givens: a = (1,2), b = (3,4); compare indices i and j.
  - inputs:
    - description: a = (1,2), b = (3,4); compare indices i and j.
  - steps:
    - Item:
      - index: 1
      - expression: a_ib_i=1\cdot3+2\cdot4=a_jb_j
      - reason: Expand each spelling over the same range.
    - Item:
      - index: 2
      - expression: a_ib_i=a_jb_j=11
      - reason: The local dummy name does not select a different sum.
  - result:
    - conclusion: a_ib_i=a_jb_j=11
  - interpretation: The local dummy name does not select a different sum.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a_ib_i=a_jb_j=11
  - limits: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All repeated indices range over 1 and 2 in these examples.
    - A dummy index occurs exactly twice per term in this convention.
    - Free indices must match on both sides of a component equation.
    - This simplified Euclidean convention does not replace upper/lower-index tensor rules.
- Item:
  - id: math:example:einstein-summation:case-4
  - title: Two free indices
  - role: original_guided_example
  - question: Two free indices
  - setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute.
  - assumptions:
    - Use exactly the stated case givens: a = (1,2), b = (3,4); form C_ij = a_i b_j.
  - inputs:
    - description: a = (1,2), b = (3,4); form C_ij = a_i b_j.
  - steps:
    - Item:
      - index: 1
      - expression: C_{11}=3,\ C_{12}=4,\ C_{21}=6,\ C_{22}=8
      - reason: Evaluate each pair of free indices.
    - Item:
      - index: 2
      - expression: C=\begin{pmatrix}3&4\\6&8\end{pmatrix}
      - reason: No index repeats, so this is an outer product rather than a scalar total.
  - result:
    - conclusion: C=\begin{pmatrix}3&4\\6&8\end{pmatrix}
  - interpretation: No index repeats, so this is an outer product rather than a scalar total.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: C=\begin{pmatrix}3&4\\6&8\end{pmatrix}
  - limits: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All repeated indices range over 1 and 2 in these examples.
    - A dummy index occurs exactly twice per term in this convention.
    - Free indices must match on both sides of a component equation.
    - This simplified Euclidean convention does not replace upper/lower-index tensor rules.
- Item:
  - id: math:example:einstein-summation:case-5
  - title: An invalid shorthand
  - role: original_guided_example
  - question: An invalid shorthand
  - setting: A two-axis sensor combines two readings with two weights. Write the weighted total compactly, then expand the indices to check exactly which products contribute.
  - assumptions:
    - Use exactly the stated case givens: A term writes a_i b_i c_i under the exactly-twice rule.
  - inputs:
    - description: A term writes a_i b_i c_i under the exactly-twice rule.
  - steps:
    - Item:
      - index: 1
      - expression: i\text{ occurs three times in }a_ib_ic_i
      - reason: Count the occurrences before applying the convention.
    - Item:
      - index: 2
      - expression: \sum_{i=1}^{2}a_ib_ic_i\text{ must be written explicitly}
      - reason: The explicit sum is unambiguous; the attempted implicit shorthand breaks the declared grammar.
  - result:
    - conclusion: \sum_{i=1}^{2}a_ib_ic_i\text{ must be written explicitly}
  - interpretation: The explicit sum is unambiguous; the attempted implicit shorthand breaks the declared grammar.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sum_{i=1}^{2}a_ib_ic_i\text{ must be written explicitly}
  - limits: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All repeated indices range over 1 and 2 in these examples.
    - A dummy index occurs exactly twice per term in this convention.
    - Free indices must match on both sides of a component equation.
    - This simplified Euclidean convention does not replace upper/lower-index tensor rules.

## Glossary

- Item:
  - id: local-einstein-summation-dummy-index
  - title: Dummy index
  - definition: An index summed locally and absent from the resulting component labels.
  - example: i is dummy in a_i b_i.
  - symbols:
    []
- Item:
  - id: local-einstein-summation-free-index
  - title: Free index
  - definition: An unsummed component label that must be consistent across a component equation.
  - example: i is free in y_i = A_ij x_j.
  - symbols:
    []
- Item:
  - id: local-einstein-summation-contraction
  - title: Contraction
  - definition: Summation over a matched pair of indices, reducing the number of free component labels.
  - example: A two-vector dot product contracts one component index.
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
  - target: math:concept:summation-notation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:matrix-product
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:einstein-summation
- renderer id: einstein-summation-visual-model
- renderer version: 1
- model id: einstein-summation-visual-model
- model revision: 1
- expression id: ast:einstein-summation:expression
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
      - case-1: A two-axis weighted total
      - case-2: A matrix acting on a vector
      - case-3: Rename a dummy
      - case-4: Two free indices
      - case-5: An invalid shorthand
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
  - No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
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
  - prompt: When does a repeated index silently tell me to add?
  - answer: Under a declared summation convention, an index repeated twice in a term is summed over its permitted range. An index appearing once is free and labels a component. This introduction uses finite Euclidean component arrays; tensor variance in general coordinates needs additional rules.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A two-axis weighted total
  - mapping: The repeated index removes the component index by summing.
  - limitations: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
  - evidence kind: constructed_example
  - example ref: math:example:einstein-summation:case-1
- Item:
  - context: A matrix acting on a vector
  - mapping: The free index labels two output components.
  - limitations: No claim is made about coordinate invariance of arbitrary arrays or about valid contractions in a non-Euclidean metric.
  - evidence kind: constructed_example
  - example ref: math:example:einstein-summation:case-2

## Source Refs

- source:local-completion:einstein-summation

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:einstein-summation. [Original offline authoring: Einstein summation](). Locator: content/planning/local-math-completion.json · einstein-summation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
