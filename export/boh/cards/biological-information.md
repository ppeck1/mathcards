---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:biological-information", "id": "math:concept:biological-information", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:biological-information", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "be57f6c21a302ece6c5f8cb469377043cae80fa95083bf0a38eda2b37148f0a9"}, "purpose": "What can a sequence count tell us, and what does function still require?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "be57f6c21a302ece6c5f8cb469377043cae80fa95083bf0a38eda2b37148f0a9", "status": "draft", "title": "Biological information", "topics": ["mathematics", "information", "biological information"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Biological information

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:biological-information; revision 0.1.0-draft. Setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome. Expression: $N=4^n,\qquad H=2n\ \text{bits under independent uniform sites}$. Conditions required for a defined value (a case may test their violation): There are four equally permitted symbols at each counted site. The entropy formula assumes independent uniform sites. No real biological sequence distribution or function is inferred from this model. Scope: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.

## Schema Version

0.1.0

## Id

math:concept:biological-information

## Slug

biological-information

## Type

concept

## Title

Biological information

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

- biological information

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

What can a sequence count tell us, and what does function still require?

## Meaning

Biological information can refer to sequence patterns, statistical dependence, or functional roles, which are different questions. Counting possible DNA strings is straightforward under an explicit alphabet model. Inferring a biological effect additionally requires context such as regulation, cellular environment, and a specified experimental relation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:entropy
  - math:concept:genetic-code
- depth:
  []

## Definition

- setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome.
- formal latex: N=4^n,\qquad H=2n\ \text{bits under independent uniform sites}
- signature:
  - N: number of fixed-length strings
  - n: number of sequence positions
  - H: Shannon entropy in bits of the declared random sequence or joint random variables
  - F: the declared contextual map taking a sequence and context to a toy effect
- conditions:
  - There are four equally permitted symbols at each counted site.
  - The entropy formula assumes independent uniform sites.
  - No real biological sequence distribution or function is inferred from this model.
- domain notes: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:biological-information

## Grammar

- pronunciation: Biological information
- expression latex: N=4^n,\qquad H=2n\ \text{bits under independent uniform sites}
- formation rule: Biological information can refer to sequence patterns, statistical dependence, or functional roles, which are different questions. Counting possible DNA strings is straightforward under an explicit alphabet model. Inferring a biological effect additionally requires context such as regulation, cellular environment, and a specified experimental relation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: N
    - role: number of fixed-length strings
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: n
    - role: number of sequence positions
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: H
    - role: Shannon entropy in bits of the declared random sequence or joint random variables
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F
    - role: the declared contextual map taking a sequence and context to a toy effect
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:biological-information:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: N=4^n,\qquad H=2n\ \text{bits under independent uniform sites}
      - scope ref: scope:biological-information
  - scopes:
    - Item:
      - id: scope:biological-information
      - kind: guidedConcept
      - domain condition: There are four equally permitted symbols at each counted site. The entropy formula assumes independent uniform sites. No real biological sequence distribution or function is inferred from this model.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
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
  - claim: Four options per independent position multiply.
  - status: author-derived guided explanation; review pending
  - conditions: There are four equally permitted symbols at each counted site. The entropy formula assumes independent uniform sites. No real biological sequence distribution or function is inferred from this model.
  - derivation: N=4^n
- Item:
  - claim: Uniform independent sites yield two bits per position.
  - status: author-derived guided explanation; review pending
  - conditions: There are four equally permitted symbols at each counted site. The entropy formula assumes independent uniform sites. No real biological sequence distribution or function is inferred from this model.
  - derivation: H=n\log_2 4=2n
- Item:
  - claim: A sequence change needs a contextual biological mapping to predict an effect.
  - status: author-derived guided explanation; review pending
  - conditions: There are four equally permitted symbols at each counted site. The entropy formula assumes independent uniform sites. No real biological sequence distribution or function is inferred from this model.
  - derivation: \mathrm{effect}=F(\mathrm{sequence},\mathrm{context})

## Examples

- Item:
  - id: math:example:biological-information:case-1
  - title: Three sites
  - role: original_guided_example
  - question: Three sites
  - setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome.
  - assumptions:
    - Use exactly the stated case givens: Three positions over A,C,G,T with no exclusions.
  - inputs:
    - description: Three positions over A,C,G,T with no exclusions.
  - steps:
    - Item:
      - index: 1
      - expression: 4³=64
      - reason: Multiply the four choices at each position.
    - Item:
      - index: 2
      - expression: log2(64)=6
      - reason: Apply the declared uniform string model.
  - result:
    - conclusion: 64 possibilities and 6 bits of model entropy.
  - interpretation: This count is not a count of biological functions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 64 possibilities and 6 bits of model entropy.
  - limits: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are four equally permitted symbols at each counted site.
    - The entropy formula assumes independent uniform sites.
    - No real biological sequence distribution or function is inferred from this model.
- Item:
  - id: math:example:biological-information:case-2
  - title: A known repeated string
  - role: original_guided_example
  - question: A known repeated string
  - setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome.
  - assumptions:
    - Use exactly the stated case givens: The model produces AAA with probability1.
  - inputs:
    - description: The model produces AAA with probability1.
  - steps:
    - Item:
      - index: 1
      - expression: Only one string has positive probability
      - reason: The generator is deterministic.
    - Item:
      - index: 2
      - expression: H=−1×log2(1)=0
      - reason: There is no uncertainty under this model.
  - result:
    - conclusion: Entropy 0 despite a length-three representation.
  - interpretation: Symbol count and uncertainty are different quantities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Entropy 0 despite a length-three representation.
  - limits: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are four equally permitted symbols at each counted site.
    - The entropy formula assumes independent uniform sites.
    - No real biological sequence distribution or function is inferred from this model.
- Item:
  - id: math:example:biological-information:case-3
  - title: An exact duplicate
  - role: original_guided_example
  - question: An exact duplicate
  - setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome.
  - assumptions:
    - Use exactly the stated case givens: A random uniform baseX is copied exactly intoY.
  - inputs:
    - description: A random uniform baseX is copied exactly intoY.
  - steps:
    - Item:
      - index: 1
      - expression: H(X)=2 bits
      - reason: One uniform four-way choice is uncertain.
    - Item:
      - index: 2
      - expression: H(X,Y)=H(X)=2 bits
      - reason: The second base is fully determined by the first.
  - result:
    - conclusion: Two stored bases, two bits of joint entropy.
  - interpretation: Copying does not double independent information.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Two stored bases, two bits of joint entropy.
  - limits: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are four equally permitted symbols at each counted site.
    - The entropy formula assumes independent uniform sites.
    - No real biological sequence distribution or function is inferred from this model.
- Item:
  - id: math:example:biological-information:case-4
  - title: One changed letter
  - role: original_guided_example
  - question: One changed letter
  - setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome.
  - assumptions:
    - Use exactly the stated case givens: Two declared sequences differ at one position; no functional assay is supplied.
  - inputs:
    - description: Two declared sequences differ at one position; no functional assay is supplied.
  - steps:
    - Item:
      - index: 1
      - expression: The sequence distance is1 substitution
      - reason: A representation-level difference is established.
    - Item:
      - index: 2
      - expression: No sequence-to-effect relation is supplied
      - reason: The biological outcome is not determined by that count.
  - result:
    - conclusion: Functional consequence remains unestablished.
  - interpretation: A mutation description is not a complete causal prediction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Functional consequence remains unestablished.
  - limits: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are four equally permitted symbols at each counted site.
    - The entropy formula assumes independent uniform sites.
    - No real biological sequence distribution or function is inferred from this model.
- Item:
  - id: math:example:biological-information:case-5
  - title: Context changes an output
  - role: original_guided_example
  - question: Context changes an output
  - setting: A toy sequence archive stores strings over A,C,G,T. Compare how many strings are possible, whether repeated copies add independent uncertainty, and why a changed letter alone does not determine a functional outcome.
  - assumptions:
    - Use exactly the stated case givens: Toy map F(sequence,context); same sequence has output1 in contextA and0 in contextB.
  - inputs:
    - description: Toy map F(sequence,context); same sequence has output1 in contextA and0 in contextB.
  - steps:
    - Item:
      - index: 1
      - expression: The sequence input is unchanged
      - reason: Hold the representation constant.
    - Item:
      - index: 2
      - expression: F(s,A)≠F(s,B) by the declared map
      - reason: The context variable changes the result.
  - result:
    - conclusion: Same sequence, different model outputs.
  - interpretation: A contextual claim requires naming and testing the additional variables.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Same sequence, different model outputs.
  - limits: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - There are four equally permitted symbols at each counted site.
    - The entropy formula assumes independent uniform sites.
    - No real biological sequence distribution or function is inferred from this model.

## Glossary

- Item:
  - id: local-biological-information-sequence-space
  - title: Sequence space
  - definition: The set of strings allowed by an alphabet and length rule.
  - example: Three four-way positions give64 strings.
  - symbols:
    []
- Item:
  - id: local-biological-information-sequence-entropy
  - title: Sequence entropy
  - definition: Uncertainty of a specified random sequence distribution.
  - example: Uniform independent bases contribute two bits per site.
  - symbols:
    []
- Item:
  - id: local-biological-information-functional-context
  - title: Functional context
  - definition: Conditions needed to relate a biological representation to an outcome.
  - example: A toy map includes both sequence and environment.
  - symbols:
    []
- Item:
  - id: local-biological-information-statistical-dependence
  - title: Statistical dependence
  - definition: A relation in which knowing one variable changes the distribution of another.
  - example: An exact copy is determined by its source.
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
  - target: math:concept:entropy
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:genetic-code
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:biological-information
- renderer id: biological-information-visual-model
- renderer version: 1
- model id: biological-information-visual-model
- model revision: 1
- expression id: ast:biological-information:expression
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
      - case-1: Three sites
      - case-2: A known repeated string
      - case-3: An exact duplicate
      - case-4: One changed letter
      - case-5: Context changes an output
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
  - Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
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
  - prompt: What can a sequence count tell us, and what does function still require?
  - answer: Biological information can refer to sequence patterns, statistical dependence, or functional roles, which are different questions. Counting possible DNA strings is straightforward under an explicit alphabet model. Inferring a biological effect additionally requires context such as regulation, cellular environment, and a specified experimental relation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Three sites
  - mapping: This count is not a count of biological functions.
  - limitations: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
  - evidence kind: constructed_example
  - example ref: math:example:biological-information:case-1
- Item:
  - context: A known repeated string
  - mapping: Symbol count and uncertainty are different quantities.
  - limitations: Sequence capacity is not a measure of organismal complexity, biological value, or clinical effect. No empirical genome distribution, mutation outcome, or biological causal mechanism is validated.
  - evidence kind: constructed_example
  - example ref: math:example:biological-information:case-2

## Source Refs

- source:local-completion:biological-information

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:biological-information. [Original offline authoring: Biological information](). Locator: content/planning/local-systems-completion.json · biological-information. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
