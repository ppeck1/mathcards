---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:inequalities", "id": "math:concept:inequalities", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:inequalities", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "85c7971a4571b899fca5f305964e7c250241234fc4e8d4b30b0f256a96a8722a"}, "purpose": "Why does multiplying an inequality by a negative number reverse its direction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "85c7971a4571b899fca5f305964e7c250241234fc4e8d4b30b0f256a96a8722a", "status": "draft", "title": "Inequalities", "topics": ["mathematics", "mathematical-language", "inequalities"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Inequalities

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:inequalities; revision 0.1.0-draft. Setting: A thermostat must stay below a maximum reading. Converting an equivalent scaled reading requires tracking whether the scale runs forward or backward. Expression: $a<b,\ c<0\implies ca>cb$. Conditions required for a defined value (a case may test their violation): These order rules apply to real numbers. Strict and non-strict bounds have different endpoint membership. An unknown multiplier needs a sign case split. Scope: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.

## Schema Version

0.1.0

## Id

math:concept:inequalities

## Slug

inequalities

## Type

concept

## Title

Inequalities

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

- inequalities

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

Why does multiplying an inequality by a negative number reverse its direction?

## Meaning

An inequality compares positions in an ordered number system. Translation preserves real-number order. Multiplication by a positive number preserves it, while multiplication by a negative number reverses it.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:equality
- depth:
  []

## Definition

- setting: A thermostat must stay below a maximum reading. Converting an equivalent scaled reading requires tracking whether the scale runs forward or backward.
- formal latex: a<b,\ c<0\implies ca>cb
- signature:
  - <: strictly less than
  - \le: less than or equal to
  - >: strictly greater than
- conditions:
  - These order rules apply to real numbers.
  - Strict and non-strict bounds have different endpoint membership.
  - An unknown multiplier needs a sign case split.
- domain notes: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:inequalities

## Grammar

- pronunciation: Inequalities
- expression latex: a<b,\ c<0\implies ca>cb
- formation rule: An inequality compares positions in an ordered number system. Translation preserves real-number order. Multiplication by a positive number preserves it, while multiplication by a negative number reverses it.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: <
    - role: strictly less than
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \le
    - role: less than or equal to
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: >
    - role: strictly greater than
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:inequalities:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a<b,\ c<0\implies ca>cb
      - scope ref: scope:inequalities
  - scopes:
    - Item:
      - id: scope:inequalities
      - kind: guidedConcept
      - domain condition: These order rules apply to real numbers. Strict and non-strict bounds have different endpoint membership. An unknown multiplier needs a sign case split.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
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
  - claim: Two is to the left of five on the real line.
  - status: author-derived guided explanation; review pending
  - conditions: These order rules apply to real numbers. Strict and non-strict bounds have different endpoint membership. An unknown multiplier needs a sign case split.
  - derivation: 2<5
- Item:
  - claim: Multiplication by minus one reflects positions through zero.
  - status: author-derived guided explanation; review pending
  - conditions: These order rules apply to real numbers. Strict and non-strict bounds have different endpoint membership. An unknown multiplier needs a sign case split.
  - derivation: -2>-5
- Item:
  - claim: A negative coefficient requires reversing the comparison when divided away.
  - status: author-derived guided explanation; review pending
  - conditions: These order rules apply to real numbers. Strict and non-strict bounds have different endpoint membership. An unknown multiplier needs a sign case split.
  - derivation: -2x<6\iff x>-3

## Examples

- Item:
  - id: math:example:inequalities:case-1
  - title: Move the boundary
  - role: original_guided_example
  - question: Move the boundary
  - setting: A thermostat must stay below a maximum reading. Converting an equivalent scaled reading requires tracking whether the scale runs forward or backward.
  - assumptions:
    - Use exactly the stated case givens: Solve x + 4 < 9.
  - inputs:
    - description: Solve x + 4 < 9.
  - steps:
    - Item:
      - index: 1
      - expression: x+4-4<9-4
      - reason: Translate both sides by minus four.
    - Item:
      - index: 2
      - expression: x<5
      - reason: Subtracting the same quantity preserves order.
  - result:
    - conclusion: x<5
  - interpretation: Subtracting the same quantity preserves order.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x<5
  - limits: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - These order rules apply to real numbers.
    - Strict and non-strict bounds have different endpoint membership.
    - An unknown multiplier needs a sign case split.
- Item:
  - id: math:example:inequalities:case-2
  - title: A positive scale
  - role: original_guided_example
  - question: A positive scale
  - setting: A thermostat must stay below a maximum reading. Converting an equivalent scaled reading requires tracking whether the scale runs forward or backward.
  - assumptions:
    - Use exactly the stated case givens: Solve 3x <= 12.
  - inputs:
    - description: Solve 3x <= 12.
  - steps:
    - Item:
      - index: 1
      - expression: 3x/3\le12/3
      - reason: Divide by a positive number.
    - Item:
      - index: 2
      - expression: x\le4
      - reason: The endpoint is included.
  - result:
    - conclusion: x\le4
  - interpretation: The endpoint is included.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\le4
  - limits: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - These order rules apply to real numbers.
    - Strict and non-strict bounds have different endpoint membership.
    - An unknown multiplier needs a sign case split.
- Item:
  - id: math:example:inequalities:case-3
  - title: A reversed scale
  - role: original_guided_example
  - question: A reversed scale
  - setting: A thermostat must stay below a maximum reading. Converting an equivalent scaled reading requires tracking whether the scale runs forward or backward.
  - assumptions:
    - Use exactly the stated case givens: Solve -2x < 6.
  - inputs:
    - description: Solve -2x < 6.
  - steps:
    - Item:
      - index: 1
      - expression: -2x/(-2)>6/(-2)
      - reason: Divide and reverse the order.
    - Item:
      - index: 2
      - expression: x>-3
      - reason: The sign reversal is required by negative scaling.
  - result:
    - conclusion: x>-3
  - interpretation: The sign reversal is required by negative scaling.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x>-3
  - limits: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - These order rules apply to real numbers.
    - Strict and non-strict bounds have different endpoint membership.
    - An unknown multiplier needs a sign case split.
- Item:
  - id: math:example:inequalities:case-4
  - title: A bounded distance
  - role: original_guided_example
  - question: A bounded distance
  - setting: A thermostat must stay below a maximum reading. Converting an equivalent scaled reading requires tracking whether the scale runs forward or backward.
  - assumptions:
    - Use exactly the stated case givens: Solve |x - 2| < 3.
  - inputs:
    - description: Solve |x - 2| < 3.
  - steps:
    - Item:
      - index: 1
      - expression: -3<x-2<3
      - reason: Translate the two strict bounds by two.
    - Item:
      - index: 2
      - expression: -1<x<5
      - reason: The open interval expresses distance less than three.
  - result:
    - conclusion: -1<x<5
  - interpretation: The open interval expresses distance less than three.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: -1<x<5
  - limits: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - These order rules apply to real numbers.
    - Strict and non-strict bounds have different endpoint membership.
    - An unknown multiplier needs a sign case split.
- Item:
  - id: math:example:inequalities:case-5
  - title: An unknown multiplier
  - role: original_guided_example
  - question: An unknown multiplier
  - setting: A thermostat must stay below a maximum reading. Converting an equivalent scaled reading requires tracking whether the scale runs forward or backward.
  - assumptions:
    - Use exactly the stated case givens: Compare ax and ay knowing x < y.
  - inputs:
    - description: Compare ax and ay knowing x < y.
  - steps:
    - Item:
      - index: 1
      - expression: a>0\implies ax<ay,\quad a<0\implies ax>ay
      - reason: Split the multiplier into its three sign cases.
    - Item:
      - index: 2
      - expression: a=0\implies ax=ay
      - reason: No single strict inequality is valid without the sign of a.
  - result:
    - conclusion: a=0\implies ax=ay
  - interpretation: No single strict inequality is valid without the sign of a.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a=0\implies ax=ay
  - limits: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - These order rules apply to real numbers.
    - Strict and non-strict bounds have different endpoint membership.
    - An unknown multiplier needs a sign case split.

## Glossary

- Item:
  - id: local-inequalities-strict-inequality
  - title: Strict inequality
  - definition: An order comparison excluding equality.
  - example: x < 5 excludes x = 5.
  - symbols:
    []
- Item:
  - id: local-inequalities-non-strict-inequality
  - title: Non-strict inequality
  - definition: An order comparison permitting equality.
  - example: x ≤ 4 includes x = 4.
  - symbols:
    []
- Item:
  - id: local-inequalities-interval-endpoint
  - title: Interval endpoint
  - definition: A boundary value that may be included or excluded from an interval.
  - example: The endpoints -1 and 5 are excluded by -1 < x < 5.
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
  - target: math:concept:equality
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:inequalities
- renderer id: inequalities-visual-model
- renderer version: 1
- model id: inequalities-visual-model
- model revision: 1
- expression id: ast:inequalities:expression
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
      - case-1: Move the boundary
      - case-2: A positive scale
      - case-3: A reversed scale
      - case-4: A bounded distance
      - case-5: An unknown multiplier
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
  - A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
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
  - prompt: Why does multiplying an inequality by a negative number reverse its direction?
  - answer: An inequality compares positions in an ordered number system. Translation preserves real-number order. Multiplication by a positive number preserves it, while multiplication by a negative number reverses it.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Move the boundary
  - mapping: Subtracting the same quantity preserves order.
  - limitations: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
  - evidence kind: constructed_example
  - example ref: math:example:inequalities:case-1
- Item:
  - context: A positive scale
  - mapping: The endpoint is included.
  - limitations: A two-dimensional complex number has no order satisfying all ordinary ordered-field rules, so these inequalities are specifically real.
  - evidence kind: constructed_example
  - example ref: math:example:inequalities:case-2

## Source Refs

- source:local-completion:inequalities

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:inequalities. [Original offline authoring: Inequalities](). Locator: content/planning/local-math-completion.json · inequalities. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
