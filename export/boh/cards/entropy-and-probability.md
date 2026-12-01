---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:entropy-and-probability", "id": "math:concept:entropy-and-probability", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:entropy-and-probability", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "85e77a45002dcf562affa554d099d525acf605fac5ce8f8b400e9d59ac9e9ab0"}, "purpose": "How do probabilities determine average information surprise?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "85e77a45002dcf562affa554d099d525acf605fac5ce8f8b400e9d59ac9e9ab0", "status": "draft", "title": "Entropy and probability", "topics": ["mathematics", "probability", "entropy and probability"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Entropy and probability

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:entropy-and-probability; revision 0.1.0-draft. Setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions. Expression: $H(X)=-\sum_xp_x\log_2p_x,\qquad 0\log_20=0$. Conditions required for a defined value (a case may test their violation): A finite normalized discrete probability model. Logarithms use base two and entropy is measured in bits. Zero-probability contributions use the continuous zero-product convention. Scope: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.

## Schema Version

0.1.0

## Id

math:concept:entropy-and-probability

## Slug

entropy-and-probability

## Type

concept

## Title

Entropy and probability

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

- entropy and probability

## Branches

- probability

## Expressive Job

- describe
- relate
- reason

## Purpose

How do probabilities determine average information surprise?

## Meaning

Shannon entropy is the expected information surprise under a specified probability model. Base-two logarithms give bits; it is distinct from thermodynamic entropy, which carries a physical entropy scale and requires additional physical modeling.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:probability-distribution
  - math:concept:entropy
- depth:
  []

## Definition

- setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions.
- formal latex: H(X)=-\sum_xp_x\log_2p_x,\qquad 0\log_20=0
- signature:
  - H: Shannon entropy of the discrete variable supplied as an argument
  - X: discrete message outcome variable
  - p x: probability of outcome x
  - x: summation outcome label
  - m: positive number of alternatives in the uniform-source inverse example
  - I: base-two information surprise for the positive-probability outcome supplied as argument
- conditions:
  - A finite normalized discrete probability model.
  - Logarithms use base two and entropy is measured in bits.
  - Zero-probability contributions use the continuous zero-product convention.
- domain notes: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:entropy-and-probability

## Grammar

- pronunciation: Entropy and probability
- expression latex: H(X)=-\sum_xp_x\log_2p_x,\qquad 0\log_20=0
- formation rule: Shannon entropy is the expected information surprise under a specified probability model. Base-two logarithms give bits; it is distinct from thermodynamic entropy, which carries a physical entropy scale and requires additional physical modeling.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: H
    - role: Shannon entropy of the discrete variable supplied as an argument
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: X
    - role: discrete message outcome variable
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p_x
    - role: probability of outcome x
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: summation outcome label
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m
    - role: positive number of alternatives in the uniform-source inverse example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: I
    - role: base-two information surprise for the positive-probability outcome supplied as argument
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:entropy-and-probability:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: H(X)=-\sum_xp_x\log_2p_x,\qquad 0\log_20=0
      - scope ref: scope:entropy-and-probability
  - scopes:
    - Item:
      - id: scope:entropy-and-probability
      - kind: guidedConcept
      - domain condition: A finite normalized discrete probability model. Logarithms use base two and entropy is measured in bits. Zero-probability contributions use the continuous zero-product convention.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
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
  - claim: Possible labels receive nonnegative weights summing to one.
  - status: author-derived guided explanation; review pending
  - conditions: A finite normalized discrete probability model. Logarithms use base two and entropy is measured in bits. Zero-probability contributions use the continuous zero-product convention.
  - derivation: \sum_xp_x=1
- Item:
  - claim: A positive-probability outcome has logarithmic information surprise.
  - status: author-derived guided explanation; review pending
  - conditions: A finite normalized discrete probability model. Logarithms use base two and entropy is measured in bits. Zero-probability contributions use the continuous zero-product convention.
  - derivation: I(x)=-\log_2p_x
- Item:
  - claim: Weight each surprise by how often the model generates it.
  - status: author-derived guided explanation; review pending
  - conditions: A finite normalized discrete probability model. Logarithms use base two and entropy is measured in bits. Zero-probability contributions use the continuous zero-product convention.
  - derivation: H(X)=\sum_xp_xI(x)

## Examples

- Item:
  - id: math:example:entropy-and-probability:case-1
  - title: Two equally likely labels
  - role: original_guided_example
  - question: Two equally likely labels
  - setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions.
  - assumptions:
    - Use exactly the stated case givens: Message probabilities 1/2 and 1/2.
  - inputs:
    - description: Message probabilities 1/2 and 1/2.
  - steps:
    - Item:
      - index: 1
      - expression: I_0=I_1=-\log_2(1/2)=1
      - reason: Both labels have one bit of surprise.
    - Item:
      - index: 2
      - expression: H=(1/2)(1)+(1/2)(1)=1
      - reason: Average the two surprises.
  - result:
    - conclusion: Entropy 1 bit per modeled message.
  - interpretation: The two-label uniform model has the greatest entropy among binary probability models.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Entropy 1 bit per modeled message.
  - limits: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A finite normalized discrete probability model.
    - Logarithms use base two and entropy is measured in bits.
    - Zero-probability contributions use the continuous zero-product convention.
- Item:
  - id: math:example:entropy-and-probability:case-2
  - title: A biased source
  - role: original_guided_example
  - question: A biased source
  - setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions.
  - assumptions:
    - Use exactly the stated case givens: Message probabilities 1/4 and 3/4.
  - inputs:
    - description: Message probabilities 1/4 and 3/4.
  - steps:
    - Item:
      - index: 1
      - expression: I_0=2,\quad I_1=\log_2(4/3)\approx0.415037
      - reason: The rare label has greater surprise.
    - Item:
      - index: 2
      - expression: H=(1/4)(2)+(3/4)\log_2(4/3)\approx0.811278
      - reason: Compute the probability-weighted average.
  - result:
    - conclusion: Entropy approximately 0.811278 bits.
  - interpretation: Greater imbalance lowers binary entropy while making the rare event more surprising.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Entropy approximately 0.811278 bits.
  - limits: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A finite normalized discrete probability model.
    - Logarithms use base two and entropy is measured in bits.
    - Zero-probability contributions use the continuous zero-product convention.
- Item:
  - id: math:example:entropy-and-probability:case-3
  - title: A deterministic source
  - role: original_guided_example
  - question: A deterministic source
  - setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions.
  - assumptions:
    - Use exactly the stated case givens: One label has probability 1 and the other probability 0.
  - inputs:
    - description: One label has probability 1 and the other probability 0.
  - steps:
    - Item:
      - index: 1
      - expression: -1\log_2 1=0
      - reason: A certain generated outcome has zero surprise.
    - Item:
      - index: 2
      - expression: H=0+\lim_{p\to0^+}[-p\log_2p]=0
      - reason: Use the zero-weight limit for the never-generated outcome.
  - result:
    - conclusion: Entropy 0 bits.
  - interpretation: The formula does not ask for a finite log of zero; only the weighted entropy contribution has a zero limit.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Entropy 0 bits.
  - limits: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A finite normalized discrete probability model.
    - Logarithms use base two and entropy is measured in bits.
    - Zero-probability contributions use the continuous zero-product convention.
- Item:
  - id: math:example:entropy-and-probability:case-4
  - title: Infer the number of equal alternatives
  - role: original_guided_example
  - question: Infer the number of equal alternatives
  - setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions.
  - assumptions:
    - Use exactly the stated case givens: A uniform finite source has entropy 3 bits.
  - inputs:
    - description: A uniform finite source has entropy 3 bits.
  - steps:
    - Item:
      - index: 1
      - expression: H=\log_2m=3
      - reason: Uniform probability makes entropy the logarithm of the outcome count.
    - Item:
      - index: 2
      - expression: m=2^3=8
      - reason: Invert the base-two logarithm.
  - result:
    - conclusion: Eight equally likely alternatives.
  - interpretation: The inversion needs uniformity; entropy 3 alone would not identify an arbitrary nonuniform distribution.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Eight equally likely alternatives.
  - limits: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A finite normalized discrete probability model.
    - Logarithms use base two and entropy is measured in bits.
    - Zero-probability contributions use the continuous zero-product convention.
- Item:
  - id: math:example:entropy-and-probability:case-5
  - title: Relabeling preserves probabilities
  - role: original_guided_example
  - question: Relabeling preserves probabilities
  - setting: A fictional message source chooses between two labels. The probabilities feed their logarithmic surprises and then a weighted average, including deterministic and re-encoded descriptions.
  - assumptions:
    - Use exactly the stated case givens: Labels red and blue have probabilities 1/4,3/4; rename them 17 and 99 without changing the source.
  - inputs:
    - description: Labels red and blue have probabilities 1/4,3/4; rename them 17 and 99 without changing the source.
  - steps:
    - Item:
      - index: 1
      - expression: \{p_x\}=\{1/4,3/4\}
      - reason: A one-to-one relabeling preserves the multiset of probabilities.
    - Item:
      - index: 2
      - expression: H=-(1/4)\log_2(1/4)-(3/4)\log_2(3/4)\approx0.811278
      - reason: The entropy depends on probabilities rather than numerical label magnitudes.
  - result:
    - conclusion: Entropy remains approximately 0.811278 bits.
  - interpretation: Treating category codes as quantities would change an arithmetic mean, but cannot change this model entropy.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Entropy remains approximately 0.811278 bits.
  - limits: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A finite normalized discrete probability model.
    - Logarithms use base two and entropy is measured in bits.
    - Zero-probability contributions use the continuous zero-product convention.

## Glossary

- Item:
  - id: local-prep-entropy-and-probability-surprise
  - title: Information surprise
  - definition: The negative logarithm of a positive outcome probability in a declared base.
  - example: An outcome of probability 1/4 has surprise 2 bits.
  - symbols:
    - I(x)
- Item:
  - id: local-prep-entropy-and-probability-shannon-entropy
  - title: Shannon entropy
  - definition: The mean information surprise of a declared discrete probability model.
  - example: Two equiprobable labels have entropy 1 bit.
  - symbols:
    []
- Item:
  - id: local-prep-entropy-and-probability-information-unit
  - title: Bit as an information unit
  - definition: The unit associated with base-two logarithmic information quantities.
  - example: One bit is the surprise of an outcome assigned probability 1/2.
  - symbols:
    - bits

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
  - target: math:concept:entropy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:entropy-and-probability
- renderer id: entropy-and-probability-visual-model
- renderer version: 1
- model id: entropy-and-probability-visual-model
- model revision: 1
- expression id: ast:entropy-and-probability:expression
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
      - case-1: Two equally likely labels
      - case-2: A biased source
      - case-3: A deterministic source
      - case-4: Infer the number of equal alternatives
      - case-5: Relabeling preserves probabilities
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
  - Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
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
  - prompt: How do probabilities determine average information surprise?
  - answer: Shannon entropy is the expected information surprise under a specified probability model. Base-two logarithms give bits; it is distinct from thermodynamic entropy, which carries a physical entropy scale and requires additional physical modeling.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Two equally likely labels
  - mapping: The two-label uniform model has the greatest entropy among binary probability models.
  - limitations: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
  - evidence kind: constructed_example
  - example ref: math:example:entropy-and-probability:case-1
- Item:
  - context: A biased source
  - mapping: Greater imbalance lowers binary entropy while making the rare event more surprising.
  - limitations: Entropy describes the model distribution, not a guarantee about one message’s length or a physical heat/temperature quantity.
  - evidence kind: constructed_example
  - example ref: math:example:entropy-and-probability:case-2

## Source Refs

- source:local-completion:entropy-and-probability

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:entropy-and-probability. [Original offline authoring: Entropy and probability](). Locator: content/planning/local-physical-preparation-completion.json · entropy-and-probability. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
