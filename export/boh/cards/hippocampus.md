---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:hippocampus", "id": "math:concept:hippocampus", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:hippocampus", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "412d330e197927cbb6d9cfcb7301ece73ee32dd7569c2ed60cfd511bb3381818"}, "purpose": "What does a partial cue reveal about a remembered episode?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "412d330e197927cbb6d9cfcb7301ece73ee32dd7569c2ed60cfd511bb3381818", "status": "draft", "title": "Hippocampus", "topics": ["mathematics", "computational-neuroscience", "hippocampus"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Hippocampus

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:hippocampus; revision 0.1.0-draft. Setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied. Expression: $\mathrm{cue\ score}(q,e)=q^{\mathsf T}e$. Conditions required for a defined value (a case may test their violation): The score is an illustrative retrieval rule chosen for the journal. EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings. A score is evidence within this toy rule, not a memory diagnosis. Scope: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.

## Schema Version

0.1.0

## Id

math:concept:hippocampus

## Slug

hippocampus

## Type

concept

## Title

Hippocampus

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

- hippocampus

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

What does a partial cue reveal about a remembered episode?

## Meaning

The hippocampus is studied in relation to memory and spatial representation. A feature-overlap exercise can clarify questions about partial cues, context, and ambiguity, but it is not a simulation of hippocampal anatomy or a claim that memory is stored as these three numbers.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:distributed-representation
  - math:concept:inner-product
- depth:
  []

## Definition

- setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied.
- formal latex: \mathrm{cue\ score}(q,e)=q^{\mathsf T}e
- signature:
  - q: declared binary cue tags
  - e: declared binary episode tags
- conditions:
  - The score is an illustrative retrieval rule chosen for the journal.
  - EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings.
  - A score is evidence within this toy rule, not a memory diagnosis.
- domain notes: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:hippocampus

## Grammar

- pronunciation: Hippocampus
- expression latex: \mathrm{cue\ score}(q,e)=q^{\mathsf T}e
- formation rule: The hippocampus is studied in relation to memory and spatial representation. A feature-overlap exercise can clarify questions about partial cues, context, and ambiguity, but it is not a simulation of hippocampal anatomy or a claim that memory is stored as these three numbers.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: q
    - role: declared binary cue tags
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: e
    - role: declared binary episode tags
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:hippocampus:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mathrm{cue\ score}(q,e)=q^{\mathsf T}e
      - scope ref: scope:hippocampus
  - scopes:
    - Item:
      - id: scope:hippocampus
      - kind: guidedConcept
      - domain condition: The score is an illustrative retrieval rule chosen for the journal. EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings. A score is evidence within this toy rule, not a memory diagnosis.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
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
  - claim: Several tags are recorded together as one entry.
  - status: author-derived guided explanation; review pending
  - conditions: The score is an illustrative retrieval rule chosen for the journal. EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings. A score is evidence within this toy rule, not a memory diagnosis.
  - derivation: e_A=(1,1,0)
- Item:
  - claim: A rain-only cue selects one coordinate.
  - status: author-derived guided explanation; review pending
  - conditions: The score is an illustrative retrieval rule chosen for the journal. EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings. A score is evidence within this toy rule, not a memory diagnosis.
  - derivation: q=(0,1,0)
- Item:
  - claim: A harbor-only cue is shared by both entries.
  - status: author-derived guided explanation; review pending
  - conditions: The score is an illustrative retrieval rule chosen for the journal. EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings. A score is evidence within this toy rule, not a memory diagnosis.
  - derivation: (1,0,0)^{\mathsf T}e_A=(1,0,0)^{\mathsf T}e_B=1

## Examples

- Item:
  - id: math:example:hippocampus:case-1
  - title: Rain recalls one entry
  - role: original_guided_example
  - question: Rain recalls one entry
  - setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied.
  - assumptions:
    - Use exactly the stated case givens: A=(1,1,0),B=(1,0,1); rain cue (0,1,0).
  - inputs:
    - description: A=(1,1,0),B=(1,0,1); rain cue (0,1,0).
  - steps:
    - Item:
      - index: 1
      - expression: q·A=1
      - reason: A includes the rain tag.
    - Item:
      - index: 2
      - expression: q·B=0
      - reason: B lacks that tag.
  - result:
    - conclusion: A ranks above B.
  - interpretation: A distinctive cue can separate these journal entries.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A ranks above B.
  - limits: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The score is an illustrative retrieval rule chosen for the journal.
    - EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings.
    - A score is evidence within this toy rule, not a memory diagnosis.
- Item:
  - id: math:example:hippocampus:case-2
  - title: A shared location
  - role: original_guided_example
  - question: A shared location
  - setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied.
  - assumptions:
    - Use exactly the stated case givens: In harbor, rain, music order, A = (1, 1, 0) and B = (1, 0, 1). The harbor cue is (1, 0, 0).
  - inputs:
    - description: In harbor, rain, music order, A = (1, 1, 0) and B = (1, 0, 1). The harbor cue is (1, 0, 0).
  - steps:
    - Item:
      - index: 1
      - expression: q·A=1
      - reason: A includes harbor.
    - Item:
      - index: 2
      - expression: q·B=1
      - reason: B includes harbor too.
  - result:
    - conclusion: The scores tie.
  - interpretation: A familiar location alone may be insufficient in this retrieval rule.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The scores tie.
  - limits: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The score is an illustrative retrieval rule chosen for the journal.
    - EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings.
    - A score is evidence within this toy rule, not a memory diagnosis.
- Item:
  - id: math:example:hippocampus:case-3
  - title: An absent cue
  - role: original_guided_example
  - question: An absent cue
  - setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied.
  - assumptions:
    - Use exactly the stated case givens: Score the empty cue (0, 0, 0) against entries A = (1, 1, 0) and B = (1, 0, 1).
  - inputs:
    - description: Score the empty cue (0, 0, 0) against entries A = (1, 1, 0) and B = (1, 0, 1).
  - steps:
    - Item:
      - index: 1
      - expression: q·A=0
      - reason: No feature is supplied.
    - Item:
      - index: 2
      - expression: q·B=0
      - reason: The second entry receives the same score.
  - result:
    - conclusion: No discrimination.
  - interpretation: An uninformative query is not evidence that both episodes are absent.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: No discrimination.
  - limits: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The score is an illustrative retrieval rule chosen for the journal.
    - EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings.
    - A score is evidence within this toy rule, not a memory diagnosis.
- Item:
  - id: math:example:hippocampus:case-4
  - title: Context narrows candidates
  - role: original_guided_example
  - question: Context narrows candidates
  - setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied.
  - assumptions:
    - Use exactly the stated case givens: Entry A has harbor and rain. Entry B has harbor and music. Require both harbor and rain.
  - inputs:
    - description: Entry A has harbor and rain. Entry B has harbor and music. Require both harbor and rain.
  - steps:
    - Item:
      - index: 1
      - expression: A has both required tags
      - reason: The conjunction accepts A.
    - Item:
      - index: 2
      - expression: B has harbor but no rain
      - reason: The conjunction rejects B.
  - result:
    - conclusion: Only A meets the declared filter.
  - interpretation: Changing the retrieval rule changes what a cue can distinguish.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Only A meets the declared filter.
  - limits: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The score is an illustrative retrieval rule chosen for the journal.
    - EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings.
    - A score is evidence within this toy rule, not a memory diagnosis.
- Item:
  - id: math:example:hippocampus:case-5
  - title: A model is not localization
  - role: original_guided_example
  - question: A model is not localization
  - setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied.
  - assumptions:
    - Use exactly the stated case givens: A toy cue score predicts a journal choice; no biological measurements were collected.
  - inputs:
    - description: A toy cue score predicts a journal choice; no biological measurements were collected.
  - steps:
    - Item:
      - index: 1
      - expression: The calculation establishes a property of the chosen score
      - reason: Its inputs and rule are explicit.
    - Item:
      - index: 2
      - expression: No anatomy or intervention enters that calculation
      - reason: The evidence cannot identify a brain structure’s mechanism.
  - result:
    - conclusion: The journal example is explanatory, not biological validation.
  - interpretation: Connecting a cognitive task to tissue requires independent experimental evidence.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The journal example is explanatory, not biological validation.
  - limits: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The score is an illustrative retrieval rule chosen for the journal.
    - EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings.
    - A score is evidence within this toy rule, not a memory diagnosis.

## Glossary

- Item:
  - id: local-hippocampus-episodic-cue
  - title: Episode cue
  - definition: A feature used to seek a particular recorded event.
  - example: Rain is a cue for one toy travel entry.
  - symbols:
    []
- Item:
  - id: local-hippocampus-context-binding
  - title: Context binding
  - definition: Representing several aspects as belonging to one event or situation.
  - example: Harbor and rain are stored in one journal entry.
  - symbols:
    []
- Item:
  - id: local-hippocampus-retrieval-ambiguity
  - title: Retrieval ambiguity
  - definition: A query that remains compatible with more than one candidate.
  - example: Both entries share the harbor feature.
  - symbols:
    []
- Item:
  - id: local-hippocampus-localization-evidence
  - title: Localization evidence
  - definition: Evidence linking an observed function to a biological location, with design-dependent limits.
  - example: An algebraic journal score alone is not localization evidence.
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
  - target: math:concept:distributed-representation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:inner-product
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:hippocampus
- renderer id: hippocampus-visual-model
- renderer version: 1
- model id: hippocampus-visual-model
- model revision: 1
- expression id: ast:hippocampus:expression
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
      - case-1: Rain recalls one entry
      - case-2: A shared location
      - case-3: An absent cue
      - case-4: Context narrows candidates
      - case-5: A model is not localization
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
  - The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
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
  - prompt: What does a partial cue reveal about a remembered episode?
  - answer: The hippocampus is studied in relation to memory and spatial representation. A feature-overlap exercise can clarify questions about partial cues, context, and ambiguity, but it is not a simulation of hippocampal anatomy or a claim that memory is stored as these three numbers.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Rain recalls one entry
  - mapping: A distinctive cue can separate these journal entries.
  - limitations: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
  - evidence kind: constructed_example
  - example ref: math:example:hippocampus:case-1
- Item:
  - context: A shared location
  - mapping: A familiar location alone may be insufficient in this retrieval rule.
  - limitations: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
  - evidence kind: constructed_example
  - example ref: math:example:hippocampus:case-2

## Source Refs

- source:local-completion:hippocampus

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:hippocampus. [Original offline authoring: Hippocampus](). Locator: content/planning/local-systems-completion.json · hippocampus. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
