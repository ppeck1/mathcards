---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:distributed-representation", "id": "math:concept:distributed-representation", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:distributed-representation", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "4e217b4649abc23a747c81828ad652f2aaf2677b42673a95676da0015ad430db"}, "purpose": "How can a pattern represent a feature without one exclusive unit?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "4e217b4649abc23a747c81828ad652f2aaf2677b42673a95676da0015ad430db", "status": "draft", "title": "Distributed representation", "topics": ["mathematics", "computational-neuroscience", "distributed representation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Distributed representation

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:distributed-representation; revision 0.1.0-draft. Setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie. Expression: $\mathrm{score}(q,v)=q^{\mathsf T}v$. Conditions required for a defined value (a case may test their violation): The examples use explicitly defined binary features. Dot-product overlap is the chosen score; vectors are not automatically normalized. Ties remain unresolved unless additional evidence or a tie rule is supplied. Scope: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.

## Schema Version

0.1.0

## Id

math:concept:distributed-representation

## Slug

distributed-representation

## Type

concept

## Title

Distributed representation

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

- distributed representation

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How can a pattern represent a feature without one exclusive unit?

## Meaning

A distributed representation uses a pattern across several components rather than assigning each represented item to a single dedicated component. Shared components can express shared features. The code and comparison rule must be declared: a high overlap is a property of that code, not proof of semantic or biological similarity.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:inner-product
  - math:concept:vector
- depth:
  []

## Definition

- setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie.
- formal latex: \mathrm{score}(q,v)=q^{\mathsf T}v
- signature:
  - q: query feature vector
  - v: stored feature vector
- conditions:
  - The examples use explicitly defined binary features.
  - Dot-product overlap is the chosen score; vectors are not automatically normalized.
  - Ties remain unresolved unless additional evidence or a tie rule is supplied.
- domain notes: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:distributed-representation

## Grammar

- pronunciation: Distributed representation
- expression latex: \mathrm{score}(q,v)=q^{\mathsf T}v
- formation rule: A distributed representation uses a pattern across several components rather than assigning each represented item to a single dedicated component. Shared components can express shared features. The code and comparison rule must be declared: a high overlap is a property of that code, not proof of semantic or biological similarity.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: q
    - role: query feature vector
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: v
    - role: stored feature vector
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:distributed-representation:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mathrm{score}(q,v)=q^{\mathsf T}v
      - scope ref: scope:distributed-representation
  - scopes:
    - Item:
      - id: scope:distributed-representation
      - kind: guidedConcept
      - domain condition: The examples use explicitly defined binary features. Dot-product overlap is the chosen score; vectors are not automatically normalized. Ties remain unresolved unless additional evidence or a tie rule is supplied.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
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
  - claim: Each coordinate has a specified feature meaning.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use explicitly defined binary features. Dot-product overlap is the chosen score; vectors are not automatically normalized. Ties remain unresolved unless additional evidence or a tie rule is supplied.
  - derivation: v_A=(1,1,0),\quad v_B=(1,0,1)
- Item:
  - claim: Only some components may be observed.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use explicitly defined binary features. Dot-product overlap is the chosen score; vectors are not automatically normalized. Ties remain unresolved unless additional evidence or a tie rule is supplied.
  - derivation: q=(0,1,0)
- Item:
  - claim: Add coordinatewise agreements selected by the cue.
  - status: author-derived guided explanation; review pending
  - conditions: The examples use explicitly defined binary features. Dot-product overlap is the chosen score; vectors are not automatically normalized. Ties remain unresolved unless additional evidence or a tie rule is supplied.
  - derivation: q^{\mathsf T}v_A=1,\quad q^{\mathsf T}v_B=0

## Examples

- Item:
  - id: math:example:distributed-representation:case-1
  - title: A distinctive feature
  - role: original_guided_example
  - question: A distinctive feature
  - setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie.
  - assumptions:
    - Use exactly the stated case givens: A=(1,1,0), B=(1,0,1), query=(0,1,0).
  - inputs:
    - description: A=(1,1,0), B=(1,0,1), query=(0,1,0).
  - steps:
    - Item:
      - index: 1
      - expression: q·A=1
      - reason: Only the second coordinate contributes.
    - Item:
      - index: 2
      - expression: q·B=0
      - reason: B lacks that feature.
  - result:
    - conclusion: A has the larger score.
  - interpretation: A partial cue can distinguish these coded objects.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A has the larger score.
  - limits: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use explicitly defined binary features.
    - Dot-product overlap is the chosen score; vectors are not automatically normalized.
    - Ties remain unresolved unless additional evidence or a tie rule is supplied.
- Item:
  - id: math:example:distributed-representation:case-2
  - title: A shared feature
  - role: original_guided_example
  - question: A shared feature
  - setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie.
  - assumptions:
    - Use exactly the stated case givens: Compare A = (1, 1, 0) and B = (1, 0, 1) with the query (1, 0, 0).
  - inputs:
    - description: Compare A = (1, 1, 0) and B = (1, 0, 1) with the query (1, 0, 0).
  - steps:
    - Item:
      - index: 1
      - expression: q·A=1
      - reason: A has the shared first feature.
    - Item:
      - index: 2
      - expression: q·B=1
      - reason: B has it too.
  - result:
    - conclusion: The result is a tie.
  - interpretation: A shared feature alone does not identify an object.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The result is a tie.
  - limits: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use explicitly defined binary features.
    - Dot-product overlap is the chosen score; vectors are not automatically normalized.
    - Ties remain unresolved unless additional evidence or a tie rule is supplied.
- Item:
  - id: math:example:distributed-representation:case-3
  - title: No observed features
  - role: original_guided_example
  - question: No observed features
  - setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie.
  - assumptions:
    - Use exactly the stated case givens: Compare A = (1, 1, 0) and B = (1, 0, 1) with the query (0, 0, 0).
  - inputs:
    - description: Compare A = (1, 1, 0) and B = (1, 0, 1) with the query (0, 0, 0).
  - steps:
    - Item:
      - index: 1
      - expression: q·A=0
      - reason: No coordinate contributes.
    - Item:
      - index: 2
      - expression: q·B=0
      - reason: The second score is equally uninformative.
  - result:
    - conclusion: Both scores are zero.
  - interpretation: A missing cue is not evidence that the archive contains no matching item.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Both scores are zero.
  - limits: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use explicitly defined binary features.
    - Dot-product overlap is the chosen score; vectors are not automatically normalized.
    - Ties remain unresolved unless additional evidence or a tie rule is supplied.
- Item:
  - id: math:example:distributed-representation:case-4
  - title: Combined features
  - role: original_guided_example
  - question: Combined features
  - setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie.
  - assumptions:
    - Use exactly the stated case givens: Compare A = (1, 1, 0) and B = (1, 0, 1) with the query (0, 1, 1).
  - inputs:
    - description: Compare A = (1, 1, 0) and B = (1, 0, 1) with the query (0, 1, 1).
  - steps:
    - Item:
      - index: 1
      - expression: q·A=1
      - reason: A matches the second coordinate.
    - Item:
      - index: 2
      - expression: q·B=1
      - reason: B matches the third coordinate.
  - result:
    - conclusion: Scores tie despite different matching features.
  - interpretation: A single similarity score can hide which features produced it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Scores tie despite different matching features.
  - limits: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use explicitly defined binary features.
    - Dot-product overlap is the chosen score; vectors are not automatically normalized.
    - Ties remain unresolved unless additional evidence or a tie rule is supplied.
- Item:
  - id: math:example:distributed-representation:case-5
  - title: Permute the code consistently
  - role: original_guided_example
  - question: Permute the code consistently
  - setting: A toy archive records three features for each of two objects. Count the features each record shares with a cue and compare a clear match with a tie.
  - assumptions:
    - Use exactly the stated case givens: Use A = (1, 1, 0) and q = (0, 1, 0). Read both vectors in coordinate order (2, 3, 1) instead of (1, 2, 3).
  - inputs:
    - description: Use A = (1, 1, 0) and q = (0, 1, 0). Read both vectors in coordinate order (2, 3, 1) instead of (1, 2, 3).
  - steps:
    - Item:
      - index: 1
      - expression: A becomes (1,0,1); q=(0,1,0) becomes (1,0,0)
      - reason: Apply the same relabeling to object and cue.
    - Item:
      - index: 2
      - expression: Old q·A=1; new q·A=1
      - reason: Corresponding products still sum to the same value.
  - result:
    - conclusion: The overlap is preserved.
  - interpretation: A code’s coordinate labels are conventions; consistent transformations can preserve relationships.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The overlap is preserved.
  - limits: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The examples use explicitly defined binary features.
    - Dot-product overlap is the chosen score; vectors are not automatically normalized.
    - Ties remain unresolved unless additional evidence or a tie rule is supplied.

## Glossary

- Item:
  - id: local-distributed-representation-feature-code
  - title: Feature code
  - definition: A representation whose coordinates have declared descriptive roles.
  - example: Three coordinates describe three toy object properties.
  - symbols:
    []
- Item:
  - id: local-distributed-representation-distributed-code
  - title: Distributed code
  - definition: A representation in which an item is expressed by a pattern across components.
  - example: Object A uses both the first and second components.
  - symbols:
    []
- Item:
  - id: local-distributed-representation-overlap-score
  - title: Overlap score
  - definition: A stated measure of shared active or weighted components.
  - example: A dot product counts shared ones for these binary vectors.
  - symbols:
    []
- Item:
  - id: local-distributed-representation-partial-cue
  - title: Partial cue
  - definition: An input that specifies only part of a stored representation.
  - example: A query activates just the second feature.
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
  - target: math:concept:inner-product
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:vector
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:distributed-representation
- renderer id: distributed-representation-visual-model
- renderer version: 1
- model id: distributed-representation-visual-model
- model revision: 1
- expression id: ast:distributed-representation:expression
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
      - case-1: A distinctive feature
      - case-2: A shared feature
      - case-3: No observed features
      - case-4: Combined features
      - case-5: Permute the code consistently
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
  - A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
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
  - prompt: How can a pattern represent a feature without one exclusive unit?
  - answer: A distributed representation uses a pattern across several components rather than assigning each represented item to a single dedicated component. Shared components can express shared features. The code and comparison rule must be declared: a high overlap is a property of that code, not proof of semantic or biological similarity.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A distinctive feature
  - mapping: A partial cue can distinguish these coded objects.
  - limitations: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
  - evidence kind: constructed_example
  - example ref: math:example:distributed-representation:case-1
- Item:
  - context: A shared feature
  - mapping: A shared feature alone does not identify an object.
  - limitations: A toy code does not establish how real neurons represent objects. This overlap rule has no error-correction guarantee and can produce ties or misleading scores.
  - evidence kind: constructed_example
  - example ref: math:example:distributed-representation:case-2

## Source Refs

- source:local-completion:distributed-representation

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:distributed-representation. [Original offline authoring: Distributed representation](). Locator: content/planning/local-systems-completion.json · distributed-representation. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
