---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:quintic-equations", "id": "math:concept:quintic-equations", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:quintic-equations", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "c30b3ea03cc847ee399c8d63ad465c2abc9c593e3c33e1cbc670c76fc7ce2869"}, "purpose": "Why can some fifth-degree equations be easy even though there is no general radical formula?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "c30b3ea03cc847ee399c8d63ad465c2abc9c593e3c33e1cbc670c76fc7ce2869", "status": "draft", "title": "Quintic equations", "topics": ["mathematics", "algebra", "quintic equations"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Quintic equations

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:quintic-equations; revision 0.1.0-draft. Setting: A learner compares five specially structured fifth-degree polynomials. The structure gives exact real solutions, while the general theorem is kept separate from these calculations. Expression: $x^5-x=x(x-1)(x+1)(x^2+1)$. Conditions required for a defined value (a case may test their violation): All listed solution sets are real. The coefficient of the fifth-degree term is nonzero. Special examples are not a proof of the general impossibility theorem. Scope: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.

## Schema Version

0.1.0

## Id

math:concept:quintic-equations

## Slug

quintic-equations

## Type

concept

## Title

Quintic equations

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

- quintic equations

## Branches

- algebra

## Expressive Job

- describe
- relate
- reason

## Purpose

Why can some fifth-degree equations be easy even though there is no general radical formula?

## Meaning

A quintic has degree five. Many particular quintics have simple factorizations or obvious roots. The theorem excluding a universal radicals formula concerns all quintics as a class; it does not say that no quintic can be solved by radicals.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:algebraic-symbolism
  - math:concept:roots
- depth:
  []

## Definition

- setting: A learner compares five specially structured fifth-degree polynomials. The structure gives exact real solutions, while the general theorem is kept separate from these calculations.
- formal latex: x^5-x=x(x-1)(x+1)(x^2+1)
- signature:
  - x: real variable in the worked solution sets
- conditions:
  - All listed solution sets are real.
  - The coefficient of the fifth-degree term is nonzero.
  - Special examples are not a proof of the general impossibility theorem.
- domain notes: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:quintic-equations

## Grammar

- pronunciation: Quintic equations
- expression latex: x^5-x=x(x-1)(x+1)(x^2+1)
- formation rule: A quintic has degree five. Many particular quintics have simple factorizations or obvious roots. The theorem excluding a universal radicals formula concerns all quintics as a class; it does not say that no quintic can be solved by radicals.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: real variable in the worked solution sets
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:quintic-equations:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: x^5-x=x(x-1)(x+1)(x^2+1)
      - scope ref: scope:quintic-equations
  - scopes:
    - Item:
      - id: scope:quintic-equations
      - kind: guidedConcept
      - domain condition: All listed solution sets are real. The coefficient of the fifth-degree term is nonzero. Special examples are not a proof of the general impossibility theorem.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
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
  - claim: Extract the common x from this quintic.
  - status: author-derived guided explanation; review pending
  - conditions: All listed solution sets are real. The coefficient of the fifth-degree term is nonzero. Special examples are not a proof of the general impossibility theorem.
  - derivation: x^5-x=x(x^4-1)
- Item:
  - claim: Two differences of squares expose the real zeros.
  - status: author-derived guided explanation; review pending
  - conditions: All listed solution sets are real. The coefficient of the fifth-degree term is nonzero. Special examples are not a proof of the general impossibility theorem.
  - derivation: x^5-x=x(x^2-1)(x^2+1)
- Item:
  - claim: The last quadratic has no real zero.
  - status: author-derived guided explanation; review pending
  - conditions: All listed solution sets are real. The coefficient of the fifth-degree term is nonzero. Special examples are not a proof of the general impossibility theorem.
  - derivation: x\in\{-1,0,1\}

## Examples

- Item:
  - id: math:example:quintic-equations:case-1
  - title: A factorizable quintic
  - role: original_guided_example
  - question: A factorizable quintic
  - setting: A learner compares five specially structured fifth-degree polynomials. The structure gives exact real solutions, while the general theorem is kept separate from these calculations.
  - assumptions:
    - Use exactly the stated case givens: Solve x to the fifth - x = 0 over the reals.
  - inputs:
    - description: Solve x to the fifth - x = 0 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: x^5-x=x(x-1)(x+1)(x^2+1)
      - reason: Factor and check each factor in the real domain.
    - Item:
      - index: 2
      - expression: x\in\{-1,0,1\}
      - reason: The remaining quadratic factor has no real zero.
  - result:
    - conclusion: x\in\{-1,0,1\}
  - interpretation: The remaining quadratic factor has no real zero.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\in\{-1,0,1\}
  - limits: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All listed solution sets are real.
    - The coefficient of the fifth-degree term is nonzero.
    - Special examples are not a proof of the general impossibility theorem.
- Item:
  - id: math:example:quintic-equations:case-2
  - title: A pure fifth power
  - role: original_guided_example
  - question: A pure fifth power
  - setting: A learner compares five specially structured fifth-degree polynomials. The structure gives exact real solutions, while the general theorem is kept separate from these calculations.
  - assumptions:
    - Use exactly the stated case givens: Solve x to the fifth = 32 over the reals.
  - inputs:
    - description: Solve x to the fifth = 32 over the reals.
  - steps:
    - Item:
      - index: 1
      - expression: 2^5=32
      - reason: Evaluate the candidate and use monotonicity.
    - Item:
      - index: 2
      - expression: x=2
      - reason: Strict increase of the real fifth-power function makes the real solution unique.
  - result:
    - conclusion: x=2
  - interpretation: Strict increase of the real fifth-power function makes the real solution unique.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=2
  - limits: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All listed solution sets are real.
    - The coefficient of the fifth-degree term is nonzero.
    - Special examples are not a proof of the general impossibility theorem.
- Item:
  - id: math:example:quintic-equations:case-3
  - title: One real zero
  - role: original_guided_example
  - question: One real zero
  - setting: A learner compares five specially structured fifth-degree polynomials. The structure gives exact real solutions, while the general theorem is kept separate from these calculations.
  - assumptions:
    - Use exactly the stated case givens: Solve x to the fifth + x = 0.
  - inputs:
    - description: Solve x to the fifth + x = 0.
  - steps:
    - Item:
      - index: 1
      - expression: x^5+x=x(x^4+1),\quad x^4+1>0
      - reason: Separate the factor with no real zeros.
    - Item:
      - index: 2
      - expression: x=0
      - reason: Positivity rules out any additional real root.
  - result:
    - conclusion: x=0
  - interpretation: Positivity rules out any additional real root.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=0
  - limits: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All listed solution sets are real.
    - The coefficient of the fifth-degree term is nonzero.
    - Special examples are not a proof of the general impossibility theorem.
- Item:
  - id: math:example:quintic-equations:case-4
  - title: A root repeated five times
  - role: original_guided_example
  - question: A root repeated five times
  - setting: A learner compares five specially structured fifth-degree polynomials. The structure gives exact real solutions, while the general theorem is kept separate from these calculations.
  - assumptions:
    - Use exactly the stated case givens: Solve (x - 1) to the fifth = 0.
  - inputs:
    - description: Solve (x - 1) to the fifth = 0.
  - steps:
    - Item:
      - index: 1
      - expression: (x-1)^5=0\implies x-1=0
      - reason: Read the repeated linear factor.
    - Item:
      - index: 2
      - expression: x=1\quad\text{with multiplicity }5
      - reason: Degree five need not mean five distinct roots.
  - result:
    - conclusion: x=1\quad\text{with multiplicity }5
  - interpretation: Degree five need not mean five distinct roots.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x=1\quad\text{with multiplicity }5
  - limits: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All listed solution sets are real.
    - The coefficient of the fifth-degree term is nonzero.
    - Special examples are not a proof of the general impossibility theorem.
- Item:
  - id: math:example:quintic-equations:case-5
  - title: Five prescribed roots
  - role: original_guided_example
  - question: Five prescribed roots
  - setting: A learner compares five specially structured fifth-degree polynomials. The structure gives exact real solutions, while the general theorem is kept separate from these calculations.
  - assumptions:
    - Use exactly the stated case givens: Solve the product of x - 1 through x - 5 equal to zero.
  - inputs:
    - description: Solve the product of x - 1 through x - 5 equal to zero.
  - steps:
    - Item:
      - index: 1
      - expression: \prod_{k=1}^{5}(x-k)=0
      - reason: A zero product has a zero factor.
    - Item:
      - index: 2
      - expression: x\in\{1,2,3,4,5\}
      - reason: This quintic is solved directly from its supplied factors.
  - result:
    - conclusion: x\in\{1,2,3,4,5\}
  - interpretation: This quintic is solved directly from its supplied factors.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: x\in\{1,2,3,4,5\}
  - limits: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All listed solution sets are real.
    - The coefficient of the fifth-degree term is nonzero.
    - Special examples are not a proof of the general impossibility theorem.

## Glossary

- Item:
  - id: local-quintic-equations-quintic-polynomial
  - title: Quintic polynomial
  - definition: A polynomial of degree five.
  - example: x to the fifth plus x is quintic.
  - symbols:
    []
- Item:
  - id: local-quintic-equations-solution-by-radicals
  - title: Solution by radicals
  - definition: An expression using field operations and successive root extractions from the coefficients.
  - example: The real fifth root of 32 is a radical expression.
  - symbols:
    []
- Item:
  - id: local-quintic-equations-general-formula
  - title: General formula
  - definition: One prescribed method intended to cover an entire specified class of equations.
  - example: The absence of a universal radical formula does not exclude easy individual quintics.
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
  - target: math:concept:algebraic-symbolism
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:roots
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:quintic-equations
- renderer id: quintic-equations-visual-model
- renderer version: 1
- model id: quintic-equations-visual-model
- model revision: 1
- expression id: ast:quintic-equations:expression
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
      - case-1: A factorizable quintic
      - case-2: A pure fifth power
      - case-3: One real zero
      - case-4: A root repeated five times
      - case-5: Five prescribed roots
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
  - The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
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
  - prompt: Why can some fifth-degree equations be easy even though there is no general radical formula?
  - answer: A quintic has degree five. Many particular quintics have simple factorizations or obvious roots. The theorem excluding a universal radicals formula concerns all quintics as a class; it does not say that no quintic can be solved by radicals.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A factorizable quintic
  - mapping: The remaining quadratic factor has no real zero.
  - limitations: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
  - evidence kind: constructed_example
  - example ref: math:example:quintic-equations:case-1
- Item:
  - context: A pure fifth power
  - mapping: Strict increase of the real fifth-power function makes the real solution unique.
  - limitations: The no-general-radicals result is stated as background, not proved by five examples. Solvability of a particular polynomial requires its own analysis.
  - evidence kind: constructed_example
  - example ref: math:example:quintic-equations:case-2

## Source Refs

- source:local-completion:quintic-equations

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:quintic-equations. [Original offline authoring: Quintic equations](). Locator: content/planning/local-math-completion.json · quintic-equations. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
