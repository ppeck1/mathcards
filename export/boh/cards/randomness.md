---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:randomness", "id": "math:concept:randomness", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:randomness", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0dfab481837e17b75145206fcc1aad4c9385a5ad9f89f86bf1012625f48b680b"}, "purpose": "Can one observed pattern prove that its source was random?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0dfab481837e17b75145206fcc1aad4c9385a5ad9f89f86bf1012625f48b680b", "status": "draft", "title": "Randomness", "topics": ["mathematics", "information", "randomness"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Randomness

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:randomness; revision 0.1.0-draft. Setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule. Expression: $P(x_1,\ldots,x_n)=2^{-n}\quad\text{for independent fair bits}$. Conditions required for a defined value (a case may test their violation): The equal-probability expression assumes independent fair bits. All strings have the same stated fixed length. No statistical test can establish every property of an unknown source from four outcomes. Scope: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.

## Schema Version

0.1.0

## Id

math:concept:randomness

## Slug

randomness

## Type

concept

## Title

Randomness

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

- randomness

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

Can one observed pattern prove that its source was random?

## Meaning

Randomness may describe a probability model, unpredictability relative to available information, or properties of individual sequences under a formal definition. A short observed string alone does not determine its generator. Counting outcomes under an independent fair-bit model is different from proving that a real source follows that model.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:probability-distribution
  - math:concept:binomial-distribution
- depth:
  []

## Definition

- setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule.
- formal latex: P(x_1,\ldots,x_n)=2^{-n}\quad\text{for independent fair bits}
- signature:
  - x i: one observed zero-or-one outcome
  - n: fixed number of independent fair-bit trials
  - P: probability under the explicitly specified independent fair-bit generator
- conditions:
  - The equal-probability expression assumes independent fair bits.
  - All strings have the same stated fixed length.
  - No statistical test can establish every property of an unknown source from four outcomes.
- domain notes: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:randomness

## Grammar

- pronunciation: Randomness
- expression latex: P(x_1,\ldots,x_n)=2^{-n}\quad\text{for independent fair bits}
- formation rule: Randomness may describe a probability model, unpredictability relative to available information, or properties of individual sequences under a formal definition. A short observed string alone does not determine its generator. Counting outcomes under an independent fair-bit model is different from proving that a real source follows that model.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x_i
    - role: one observed zero-or-one outcome
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: fixed number of independent fair-bit trials
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: probability under the explicitly specified independent fair-bit generator
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:randomness:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: P(x_1,\ldots,x_n)=2^{-n}\quad\text{for independent fair bits}
      - scope ref: scope:randomness
  - scopes:
    - Item:
      - id: scope:randomness
      - kind: guidedConcept
      - domain condition: The equal-probability expression assumes independent fair bits. All strings have the same stated fixed length. No statistical test can establish every property of an unknown source from four outcomes.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: Fairness and independence are separate assumptions.
  - status: author-derived guided explanation; review pending
  - conditions: The equal-probability expression assumes independent fair bits. All strings have the same stated fixed length. No statistical test can establish every property of an unknown source from four outcomes.
  - derivation: P(X_i=1)=1/2
- Item:
  - claim: Each independent position contributes a factor of one half.
  - status: author-derived guided explanation; review pending
  - conditions: The equal-probability expression assumes independent fair bits. All strings have the same stated fixed length. No statistical test can establish every property of an unknown source from four outcomes.
  - derivation: P(x_1,\ldots,x_n)=(1/2)^n
- Item:
  - claim: A balanced count does not by itself prove independence.
  - status: author-derived guided explanation; review pending
  - conditions: The equal-probability expression assumes independent fair bits. All strings have the same stated fixed length. No statistical test can establish every property of an unknown source from four outcomes.
  - derivation: 0101\ \text{has two ones and two zeroes}

## Examples

- Item:
  - id: math:example:randomness:case-1
  - title: One specified string
  - role: original_guided_example
  - question: One specified string
  - setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule.
  - assumptions:
    - Use exactly the stated case givens: Four independent fair bits; event0101.
  - inputs:
    - description: Four independent fair bits; event0101.
  - steps:
    - Item:
      - index: 1
      - expression: Each prescribed bit has probability1/2
      - reason: Use the fair marginal law.
    - Item:
      - index: 2
      - expression: (1/2)⁴=1/16
      - reason: Multiply by independence.
  - result:
    - conclusion: Probability 1/16.
  - interpretation: An orderly-looking individual string is allowed under the model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probability 1/16.
  - limits: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The equal-probability expression assumes independent fair bits.
    - All strings have the same stated fixed length.
    - No statistical test can establish every property of an unknown source from four outcomes.
- Item:
  - id: math:example:randomness:case-2
  - title: Another specified string
  - role: original_guided_example
  - question: Another specified string
  - setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule.
  - assumptions:
    - Use exactly the stated case givens: Four independent fair bits are generated. Find the probability of the exact string 0000.
  - inputs:
    - description: Four independent fair bits are generated. Find the probability of the exact string 0000.
  - steps:
    - Item:
      - index: 1
      - expression: Each of the four required zeroes has probability1/2
      - reason: The bit values are different but equally likely.
    - Item:
      - index: 2
      - expression: (1/2)⁴=1/16
      - reason: Use the same independent product.
  - result:
    - conclusion: Probability 1/16.
  - interpretation: These two individual strings have equal model probability, though classes of patterns can differ.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probability 1/16.
  - limits: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The equal-probability expression assumes independent fair bits.
    - All strings have the same stated fixed length.
    - No statistical test can establish every property of an unknown source from four outcomes.
- Item:
  - id: math:example:randomness:case-3
  - title: Count a broader event
  - role: original_guided_example
  - question: Count a broader event
  - setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule.
  - assumptions:
    - Use exactly the stated case givens: Four independent fair bits are generated. Find the probability of exactly two ones.
  - inputs:
    - description: Four independent fair bits are generated. Find the probability of exactly two ones.
  - steps:
    - Item:
      - index: 1
      - expression: There are6 choices of the two one positions
      - reason: Use the binomial count.
    - Item:
      - index: 2
      - expression: 6×1/16=3/8
      - reason: Sum disjoint equal-probability strings.
  - result:
    - conclusion: Probability 3/8.
  - interpretation: A class probability differs from the probability of one chosen string.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Probability 3/8.
  - limits: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The equal-probability expression assumes independent fair bits.
    - All strings have the same stated fixed length.
    - No statistical test can establish every property of an unknown source from four outcomes.
- Item:
  - id: math:example:randomness:case-4
  - title: A deterministic balanced source
  - role: original_guided_example
  - question: A deterministic balanced source
  - setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule.
  - assumptions:
    - Use exactly the stated case givens: The generator outputs010101… by rule.
  - inputs:
    - description: The generator outputs010101… by rule.
  - steps:
    - Item:
      - index: 1
      - expression: The first four bits contain two ones and two zeroes
      - reason: Their observed frequencies are balanced.
    - Item:
      - index: 2
      - expression: The next bit is fixed by the rule
      - reason: There is no next-bit uncertainty when the rule and position are known.
  - result:
    - conclusion: Balanced frequency does not imply independence.
  - interpretation: Describe the source model rather than judging randomness by appearance.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Balanced frequency does not imply independence.
  - limits: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The equal-probability expression assumes independent fair bits.
    - All strings have the same stated fixed length.
    - No statistical test can establish every property of an unknown source from four outcomes.
- Item:
  - id: math:example:randomness:case-5
  - title: A fixed-seed algorithm
  - role: original_guided_example
  - question: A fixed-seed algorithm
  - setting: A display shows four bits. Compare the chances of 0101 and 0000 under a fair independent generator, then consider a generator whose output follows a fixed rule.
  - assumptions:
    - Use exactly the stated case givens: An algorithm and its seed are both fully known.
  - inputs:
    - description: An algorithm and its seed are both fully known.
  - steps:
    - Item:
      - index: 1
      - expression: The next state is a deterministic function of the current state
      - reason: The rule determines one continuation.
    - Item:
      - index: 2
      - expression: Repeating the same seed repeats the sequence
      - reason: No fresh random input has been added.
  - result:
    - conclusion: The output may look irregular yet be reproducible.
  - interpretation: Pseudo-random utility is a separate question from a source being nondeterministic.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The output may look irregular yet be reproducible.
  - limits: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The equal-probability expression assumes independent fair bits.
    - All strings have the same stated fixed length.
    - No statistical test can establish every property of an unknown source from four outcomes.

## Glossary

- Item:
  - id: local-randomness-iid-bits
  - title: Independent fair bits
  - definition: Binary variables that are mutually independent and each give both values probability one half.
  - example: Four such bits give16 equally likely strings.
  - symbols:
    []
- Item:
  - id: local-randomness-event-class
  - title: Event class
  - definition: A set of outcomes described by a common property.
  - example: Exactly two ones is a six-string event.
  - symbols:
    []
- Item:
  - id: local-randomness-deterministic-generator
  - title: Deterministic generator
  - definition: A rule whose full state and input determine one next output.
  - example: An alternating generator has a fixed continuation.
  - symbols:
    []
- Item:
  - id: local-randomness-pseudo-random-sequence
  - title: Pseudo-random sequence
  - definition: A deterministic sequence designed for statistical or computational uses resembling random samples.
  - example: A fixed algorithm and seed produce a reproducible output.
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
  - target: math:concept:probability-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:binomial-distribution
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:randomness
- renderer id: randomness-visual-model
- renderer version: 1
- model id: randomness-visual-model
- model revision: 1
- expression id: ast:randomness:expression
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
      - case-1: One specified string
      - case-2: Another specified string
      - case-3: Count a broader event
      - case-4: A deterministic balanced source
      - case-5: A fixed-seed algorithm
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
  - No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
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
  - prompt: Can one observed pattern prove that its source was random?
  - answer: Randomness may describe a probability model, unpredictability relative to available information, or properties of individual sequences under a formal definition. A short observed string alone does not determine its generator. Counting outcomes under an independent fair-bit model is different from proving that a real source follows that model.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: One specified string
  - mapping: An orderly-looking individual string is allowed under the model.
  - limitations: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
  - evidence kind: constructed_example
  - example ref: math:example:randomness:case-1
- Item:
  - context: Another specified string
  - mapping: These two individual strings have equal model probability, though classes of patterns can differ.
  - limitations: No finite display proves an unknown generator is fair, independent, or algorithmically random. A probability of one observed string is not automatically a meaningful hypothesis-test result.
  - evidence kind: constructed_example
  - example ref: math:example:randomness:case-2

## Source Refs

- source:local-completion:randomness

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:randomness. [Original offline authoring: Randomness](). Locator: content/planning/local-systems-completion.json · randomness. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
