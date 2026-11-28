---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:transcendence", "id": "math:concept:transcendence", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:transcendence", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "6b883e7a7546b2dc8079c42b41e2c35878ac6eee8fc4d11677c1d9dceb56cc1e"}, "purpose": "What is stronger than being an irrational number?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "6b883e7a7546b2dc8079c42b41e2c35878ac6eee8fc4d11677c1d9dceb56cc1e", "status": "draft", "title": "Transcendence", "topics": ["mathematics", "number-theory", "transcendence"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Transcendence

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:transcendence; revision 0.1.0-draft. Setting: A learner sorts number cards by certificates. An integer-coefficient polynomial is a checkable algebraicity certificate, while a transcendence claim would require a theorem ruling out every such nonzero polynomial. Expression: $\sqrt2\text{ is algebraic since }(\sqrt2)^2-2=0$. Conditions required for a defined value (a case may test their violation): The polynomial must be nonzero; the zero polynomial is not a certificate. Algebraicity here is over the rational numbers. Finite decimal evidence cannot establish transcendence. Scope: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.

## Schema Version

0.1.0

## Id

math:concept:transcendence

## Slug

transcendence

## Type

concept

## Title

Transcendence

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

- transcendence

## Branches

- number-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

What is stronger than being an irrational number?

## Meaning

A complex number is algebraic over the rationals if it is a root of some nonzero polynomial with integer coefficients; otherwise it is transcendental. Irrationality merely excludes rational fractions, so an irrational can still be algebraic. Exhibiting one polynomial proves algebraicity; failure to find one does not prove transcendence.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:roots
  - math:concept:rational-number
- depth:
  []

## Definition

- setting: A learner sorts number cards by certificates. An integer-coefficient polynomial is a checkable algebraicity certificate, while a transcendence claim would require a theorem ruling out every such nonzero polynomial.
- formal latex: \sqrt2\text{ is algebraic since }(\sqrt2)^2-2=0
- signature:
  - \mathbb Z[x]: polynomials in x with integer coefficients
- conditions:
  - The polynomial must be nonzero; the zero polynomial is not a certificate.
  - Algebraicity here is over the rational numbers.
  - Finite decimal evidence cannot establish transcendence.
- domain notes: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:transcendence

## Grammar

- pronunciation: Transcendence
- expression latex: \sqrt2\text{ is algebraic since }(\sqrt2)^2-2=0
- formation rule: A complex number is algebraic over the rationals if it is a root of some nonzero polynomial with integer coefficients; otherwise it is transcendental. Irrationality merely excludes rational fractions, so an irrational can still be algebraic. Exhibiting one polynomial proves algebraicity; failure to find one does not prove transcendence.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mathbb Z[x]
    - role: polynomials in x with integer coefficients
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:transcendence:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \sqrt2\text{ is algebraic since }(\sqrt2)^2-2=0
      - scope ref: scope:transcendence
  - scopes:
    - Item:
      - id: scope:transcendence
      - kind: guidedConcept
      - domain condition: The polynomial must be nonzero; the zero polynomial is not a certificate. Algebraicity here is over the rational numbers. Finite decimal evidence cannot establish transcendence.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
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
  - claim: The square root of two is not a rational fraction.
  - status: author-derived guided explanation; review pending
  - conditions: The polynomial must be nonzero; the zero polynomial is not a certificate. Algebraicity here is over the rational numbers. Finite decimal evidence cannot establish transcendence.
  - derivation: \alpha=\sqrt2
- Item:
  - claim: Its square provides a nonzero integer-coefficient relation.
  - status: author-derived guided explanation; review pending
  - conditions: The polynomial must be nonzero; the zero polynomial is not a certificate. Algebraicity here is over the rational numbers. Finite decimal evidence cannot establish transcendence.
  - derivation: p(x)=x^2-2
- Item:
  - claim: Substitution proves algebraicity despite irrationality.
  - status: author-derived guided explanation; review pending
  - conditions: The polynomial must be nonzero; the zero polynomial is not a certificate. Algebraicity here is over the rational numbers. Finite decimal evidence cannot establish transcendence.
  - derivation: p(\alpha)=0

## Examples

- Item:
  - id: math:example:transcendence:case-1
  - title: A rational certificate
  - role: original_guided_example
  - question: A rational certificate
  - setting: A learner sorts number cards by certificates. An integer-coefficient polynomial is a checkable algebraicity certificate, while a transcendence claim would require a theorem ruling out every such nonzero polynomial.
  - assumptions:
    - Use exactly the stated case givens: Classify 1/2 as algebraic or transcendental.
  - inputs:
    - description: Classify 1/2 as algebraic or transcendental.
  - steps:
    - Item:
      - index: 1
      - expression: p(x)=2x-1,\quad p(1/2)=0
      - reason: Exhibit a nonzero integer-coefficient polynomial.
    - Item:
      - index: 2
      - expression: 1/2\text{ is algebraic}
      - reason: Every rational number has a linear certificate of this kind.
  - result:
    - conclusion: 1/2\text{ is algebraic}
  - interpretation: Every rational number has a linear certificate of this kind.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 1/2\text{ is algebraic}
  - limits: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The polynomial must be nonzero; the zero polynomial is not a certificate.
    - Algebraicity here is over the rational numbers.
    - Finite decimal evidence cannot establish transcendence.
- Item:
  - id: math:example:transcendence:case-2
  - title: An irrational certificate
  - role: original_guided_example
  - question: An irrational certificate
  - setting: A learner sorts number cards by certificates. An integer-coefficient polynomial is a checkable algebraicity certificate, while a transcendence claim would require a theorem ruling out every such nonzero polynomial.
  - assumptions:
    - Use exactly the stated case givens: Classify the positive square root of two.
  - inputs:
    - description: Classify the positive square root of two.
  - steps:
    - Item:
      - index: 1
      - expression: p(x)=x^2-2,\quad p(\sqrt2)=0
      - reason: Check the defining polynomial.
    - Item:
      - index: 2
      - expression: \sqrt2\text{ is algebraic}
      - reason: Irrational does not imply transcendental.
  - result:
    - conclusion: \sqrt2\text{ is algebraic}
  - interpretation: Irrational does not imply transcendental.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sqrt2\text{ is algebraic}
  - limits: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The polynomial must be nonzero; the zero polynomial is not a certificate.
    - Algebraicity here is over the rational numbers.
    - Finite decimal evidence cannot establish transcendence.
- Item:
  - id: math:example:transcendence:case-3
  - title: A complex certificate
  - role: original_guided_example
  - question: A complex certificate
  - setting: A learner sorts number cards by certificates. An integer-coefficient polynomial is a checkable algebraicity certificate, while a transcendence claim would require a theorem ruling out every such nonzero polynomial.
  - assumptions:
    - Use exactly the stated case givens: Classify the complex unit i.
  - inputs:
    - description: Classify the complex unit i.
  - steps:
    - Item:
      - index: 1
      - expression: p(x)=x^2+1,\quad p(i)=0
      - reason: Use the defining relation i squared = minus one.
    - Item:
      - index: 2
      - expression: i\text{ is algebraic}
      - reason: The definition applies to non-real complex numbers too.
  - result:
    - conclusion: i\text{ is algebraic}
  - interpretation: The definition applies to non-real complex numbers too.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: i\text{ is algebraic}
  - limits: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The polynomial must be nonzero; the zero polynomial is not a certificate.
    - Algebraicity here is over the rational numbers.
    - Finite decimal evidence cannot establish transcendence.
- Item:
  - id: math:example:transcendence:case-4
  - title: A higher root
  - role: original_guided_example
  - question: A higher root
  - setting: A learner sorts number cards by certificates. An integer-coefficient polynomial is a checkable algebraicity certificate, while a transcendence claim would require a theorem ruling out every such nonzero polynomial.
  - assumptions:
    - Use exactly the stated case givens: Classify the real fifth root of two.
  - inputs:
    - description: Classify the real fifth root of two.
  - steps:
    - Item:
      - index: 1
      - expression: \alpha=2^{1/5},\quad\alpha^5-2=0
      - reason: Raise the number to the stated fifth power.
    - Item:
      - index: 2
      - expression: 2^{1/5}\text{ is algebraic}
      - reason: A radical can supply a direct polynomial certificate.
  - result:
    - conclusion: 2^{1/5}\text{ is algebraic}
  - interpretation: A radical can supply a direct polynomial certificate.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2^{1/5}\text{ is algebraic}
  - limits: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The polynomial must be nonzero; the zero polynomial is not a certificate.
    - Algebraicity here is over the rational numbers.
    - Finite decimal evidence cannot establish transcendence.
- Item:
  - id: math:example:transcendence:case-5
  - title: A decimal certificate
  - role: original_guided_example
  - question: A decimal certificate
  - setting: A learner sorts number cards by certificates. An integer-coefficient polynomial is a checkable algebraicity certificate, while a transcendence claim would require a theorem ruling out every such nonzero polynomial.
  - assumptions:
    - Use exactly the stated case givens: Classify the finite decimal 0.125.
  - inputs:
    - description: Classify the finite decimal 0.125.
  - steps:
    - Item:
      - index: 1
      - expression: 0.125=1/8,\quad8(0.125)-1=0
      - reason: Convert the decimal into an exact fraction.
    - Item:
      - index: 2
      - expression: 0.125\text{ is algebraic}
      - reason: A finite decimal is rational and hence algebraic.
  - result:
    - conclusion: 0.125\text{ is algebraic}
  - interpretation: A finite decimal is rational and hence algebraic.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0.125\text{ is algebraic}
  - limits: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The polynomial must be nonzero; the zero polynomial is not a certificate.
    - Algebraicity here is over the rational numbers.
    - Finite decimal evidence cannot establish transcendence.

## Glossary

- Item:
  - id: local-transcendence-algebraic-number
  - title: Algebraic number
  - definition: A complex root of a nonzero polynomial with integer coefficients.
  - example: The square root of two is a root of x squared - 2.
  - symbols:
    []
- Item:
  - id: local-transcendence-transcendental-number
  - title: Transcendental number
  - definition: A complex number that is not algebraic over the rationals.
  - example: A transcendence proof must exclude every nonzero integer-coefficient polynomial.
  - symbols:
    []
- Item:
  - id: local-transcendence-polynomial-certificate
  - title: Polynomial certificate
  - definition: A particular nonzero polynomial together with a checked zero value.
  - example: 2x - 1 certifies that one half is algebraic.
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
  - target: math:concept:roots
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:rational-number
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:transcendence
- renderer id: transcendence-visual-model
- renderer version: 1
- model id: transcendence-visual-model
- model revision: 1
- expression id: ast:transcendence:expression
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
      - case-1: A rational certificate
      - case-2: An irrational certificate
      - case-3: A complex certificate
      - case-4: A higher root
      - case-5: A decimal certificate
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
  - No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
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
  - prompt: What is stronger than being an irrational number?
  - answer: A complex number is algebraic over the rationals if it is a root of some nonzero polynomial with integer coefficients; otherwise it is transcendental. Irrationality merely excludes rational fractions, so an irrational can still be algebraic. Exhibiting one polynomial proves algebraicity; failure to find one does not prove transcendence.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A rational certificate
  - mapping: Every rational number has a linear certificate of this kind.
  - limitations: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
  - evidence kind: constructed_example
  - example ref: math:example:transcendence:case-1
- Item:
  - context: An irrational certificate
  - mapping: Irrational does not imply transcendental.
  - limitations: No transcendence theorem is proved here. The five constructive certificates illustrate why irrationality or many unmatched digits do not provide such a proof.
  - evidence kind: constructed_example
  - example ref: math:example:transcendence:case-2

## Source Refs

- source:local-completion:transcendence

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:transcendence. [Original offline authoring: Transcendence](). Locator: content/planning/local-math-completion.json · transcendence. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
