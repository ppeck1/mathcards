---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:levels-of-organization", "id": "math:concept:levels-of-organization", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:levels-of-organization", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d7c6e71b85eb28ea697fd6d3901d6b5ee7a5341b24af9500294835c299c49568"}, "purpose": "What is preserved, and what is lost, when a model changes scale?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d7c6e71b85eb28ea697fd6d3901d6b5ee7a5341b24af9500294835c299c49568", "status": "draft", "title": "Levels of organization", "topics": ["mathematics", "computational-neuroscience", "levels of organization"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Levels of organization

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:levels-of-organization; revision 0.1.0-draft. Setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes. Expression: $y=F(x),\qquad z=G(y),\qquad z=(G\circ F)(x)$. Conditions required for a defined value (a case may test their violation): Every mapping is explicitly defined before its outputs are interpreted. The examples use counts and categories, not a validated mapping from cells to behavior. A many-to-one map has no unique inverse without additional information. Scope: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.

## Schema Version

0.1.0

## Id

math:concept:levels-of-organization

## Slug

levels-of-organization

## Type

concept

## Title

Levels of organization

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

- levels of organization

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

What is preserved, and what is lost, when a model changes scale?

## Meaning

Descriptions at molecular, cellular, circuit, and behavioral scales answer different questions. A coarse-graining maps detailed states to a summary. Several detailed states can share one summary, so a successful higher-level description usually cannot reconstruct all lower-level details.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:function-composition
  - math:concept:set
- depth:
  []

## Definition

- setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes.
- formal latex: y=F(x),\qquad z=G(y),\qquad z=(G\circ F)(x)
- signature:
  - x: detailed state
  - F: the declared first summary map from a detailed state to an intermediate summary
  - y: the intermediate summary produced by F
  - G: the declared second summary map from the intermediate summary to a coarser category
  - z: the coarser category produced by G
- conditions:
  - Every mapping is explicitly defined before its outputs are interpreted.
  - The examples use counts and categories, not a validated mapping from cells to behavior.
  - A many-to-one map has no unique inverse without additional information.
- domain notes: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:levels-of-organization

## Grammar

- pronunciation: Levels of organization
- expression latex: y=F(x),\qquad z=G(y),\qquad z=(G\circ F)(x)
- formation rule: Descriptions at molecular, cellular, circuit, and behavioral scales answer different questions. A coarse-graining maps detailed states to a summary. Several detailed states can share one summary, so a successful higher-level description usually cannot reconstruct all lower-level details.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: x
    - role: detailed state
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F
    - role: the declared first summary map from a detailed state to an intermediate summary
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: y
    - role: the intermediate summary produced by F
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: G
    - role: the declared second summary map from the intermediate summary to a coarser category
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: z
    - role: the coarser category produced by G
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:levels-of-organization:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: y=F(x),\qquad z=G(y),\qquad z=(G\circ F)(x)
      - scope ref: scope:levels-of-organization
  - scopes:
    - Item:
      - id: scope:levels-of-organization
      - kind: guidedConcept
      - domain condition: Every mapping is explicitly defined before its outputs are interpreted. The examples use counts and categories, not a validated mapping from cells to behavior. A many-to-one map has no unique inverse without additional information.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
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
  - claim: Record the complete state of the three toy units.
  - status: author-derived guided explanation; review pending
  - conditions: Every mapping is explicitly defined before its outputs are interpreted. The examples use counts and categories, not a validated mapping from cells to behavior. A many-to-one map has no unique inverse without additional information.
  - derivation: x=(1,0,0)
- Item:
  - claim: Count activity while discarding which unit is active.
  - status: author-derived guided explanation; review pending
  - conditions: Every mapping is explicitly defined before its outputs are interpreted. The examples use counts and categories, not a validated mapping from cells to behavior. A many-to-one map has no unique inverse without additional information.
  - derivation: F(x)=x_1+x_2+x_3
- Item:
  - claim: A different pattern can yield the same count.
  - status: author-derived guided explanation; review pending
  - conditions: Every mapping is explicitly defined before its outputs are interpreted. The examples use counts and categories, not a validated mapping from cells to behavior. A many-to-one map has no unique inverse without additional information.
  - derivation: F(1,0,0)=F(0,1,0)=1

## Examples

- Item:
  - id: math:example:levels-of-organization:case-1
  - title: One active unit
  - role: original_guided_example
  - question: One active unit
  - setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes.
  - assumptions:
    - Use exactly the stated case givens: State (1,0,0); summary is the active count.
  - inputs:
    - description: State (1,0,0); summary is the active count.
  - steps:
    - Item:
      - index: 1
      - expression: 1+0+0=1
      - reason: Count active components.
    - Item:
      - index: 2
      - expression: State (0,1,0) also sums to1
      - reason: Move activity without changing the count.
  - result:
    - conclusion: Two distinct details share one summary.
  - interpretation: The summary loses location.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Two distinct details share one summary.
  - limits: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every mapping is explicitly defined before its outputs are interpreted.
    - The examples use counts and categories, not a validated mapping from cells to behavior.
    - A many-to-one map has no unique inverse without additional information.
- Item:
  - id: math:example:levels-of-organization:case-2
  - title: Compose summaries
  - role: original_guided_example
  - question: Compose summaries
  - setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes.
  - assumptions:
    - Use exactly the stated case givens: State (1,1,0); F counts, G reports whether the count is positive.
  - inputs:
    - description: State (1,1,0); F counts, G reports whether the count is positive.
  - steps:
    - Item:
      - index: 1
      - expression: F=1+1+0=2
      - reason: Compute the intermediate level.
    - Item:
      - index: 2
      - expression: G(2)=1
      - reason: Classify positive activity as1.
  - result:
    - conclusion: Coarser category1.
  - interpretation: A chain of explicit mappings is interpretable step by step.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Coarser category1.
  - limits: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every mapping is explicitly defined before its outputs are interpreted.
    - The examples use counts and categories, not a validated mapping from cells to behavior.
    - A many-to-one map has no unique inverse without additional information.
- Item:
  - id: math:example:levels-of-organization:case-3
  - title: Cannot invert a count
  - role: original_guided_example
  - question: Cannot invert a count
  - setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes.
  - assumptions:
    - Use exactly the stated case givens: Observed count1 for three binary units.
  - inputs:
    - description: Observed count1 for three binary units.
  - steps:
    - Item:
      - index: 1
      - expression: Possible states include100,010,001
      - reason: Each has exactly one active component.
    - Item:
      - index: 2
      - expression: There are three compatible detailed states
      - reason: The summary does not select one.
  - result:
    - conclusion: Unique reconstruction is impossible from the count alone.
  - interpretation: Extra measurements are needed to recover a lost distinction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Unique reconstruction is impossible from the count alone.
  - limits: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every mapping is explicitly defined before its outputs are interpreted.
    - The examples use counts and categories, not a validated mapping from cells to behavior.
    - A many-to-one map has no unique inverse without additional information.
- Item:
  - id: math:example:levels-of-organization:case-4
  - title: Same units, different wiring
  - role: original_guided_example
  - question: Same units, different wiring
  - setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes.
  - assumptions:
    - Use exactly the stated case givens: Both circuits have state (1,0,0); circuitA connects1→2, circuitB connects1→3.
  - inputs:
    - description: Both circuits have state (1,0,0); circuitA connects1→2, circuitB connects1→3.
  - steps:
    - Item:
      - index: 1
      - expression: Current count is1 in each
      - reason: The summary ignores connectivity.
    - Item:
      - index: 2
      - expression: A propagation rule would send activity to different destinations
      - reason: Different wiring can matter for a future prediction.
  - result:
    - conclusion: Equal present summaries do not guarantee equal dynamics.
  - interpretation: A useful higher-level model must justify which omitted details do not matter to its task.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Equal present summaries do not guarantee equal dynamics.
  - limits: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every mapping is explicitly defined before its outputs are interpreted.
    - The examples use counts and categories, not a validated mapping from cells to behavior.
    - A many-to-one map has no unique inverse without additional information.
- Item:
  - id: math:example:levels-of-organization:case-5
  - title: Observation versus intervention
  - role: original_guided_example
  - question: Observation versus intervention
  - setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes.
  - assumptions:
    - Use exactly the stated case givens: An observed circuit count rises when an action occurs; no intervention is performed.
  - inputs:
    - description: An observed circuit count rises when an action occurs; no intervention is performed.
  - steps:
    - Item:
      - index: 1
      - expression: The records establish co-occurrence
      - reason: They describe an association at two levels.
    - Item:
      - index: 2
      - expression: Both may share an unmeasured input
      - reason: The observation alone does not select a causal explanation.
  - result:
    - conclusion: A causal claim needs additional design and assumptions.
  - interpretation: Moving between descriptive levels does not supply a causal proof.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A causal claim needs additional design and assumptions.
  - limits: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Every mapping is explicitly defined before its outputs are interpreted.
    - The examples use counts and categories, not a validated mapping from cells to behavior.
    - A many-to-one map has no unique inverse without additional information.

## Glossary

- Item:
  - id: local-levels-of-organization-coarse-graining
  - title: Coarse-graining
  - definition: A mapping from detailed states to a less detailed description.
  - example: Three binary units become one active count.
  - symbols:
    []
- Item:
  - id: local-levels-of-organization-many-to-one-map
  - title: Many-to-one map
  - definition: A mapping in which distinct inputs can share an output.
  - example: 100 and010 both map to count1.
  - symbols:
    []
- Item:
  - id: local-levels-of-organization-organizational-level
  - title: Organizational level
  - definition: A chosen scale of entities and relationships used in a description.
  - example: A circuit-level count differs from individual unit states.
  - symbols:
    []
- Item:
  - id: local-levels-of-organization-cross-level-explanation
  - title: Cross-level explanation
  - definition: An account connecting descriptions at different scales through stated assumptions.
  - example: A justified summary map connects unit states to a dashboard readout.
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
  - target: math:concept:function-composition
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:set
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:levels-of-organization
- renderer id: levels-of-organization-visual-model
- renderer version: 1
- model id: levels-of-organization-visual-model
- model revision: 1
- expression id: ast:levels-of-organization:expression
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
      - case-1: One active unit
      - case-2: Compose summaries
      - case-3: Cannot invert a count
      - case-4: Same units, different wiring
      - case-5: Observation versus intervention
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
  - The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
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
  - prompt: What is preserved, and what is lost, when a model changes scale?
  - answer: Descriptions at molecular, cellular, circuit, and behavioral scales answer different questions. A coarse-graining maps detailed states to a summary. Several detailed states can share one summary, so a successful higher-level description usually cannot reconstruct all lower-level details.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: One active unit
  - mapping: The summary loses location.
  - limitations: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
  - evidence kind: constructed_example
  - example ref: math:example:levels-of-organization:case-1
- Item:
  - context: Compose summaries
  - mapping: A chain of explicit mappings is interpretable step by step.
  - limitations: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.
  - evidence kind: constructed_example
  - example ref: math:example:levels-of-organization:case-2

## Source Refs

- source:local-completion:levels-of-organization

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:levels-of-organization. [Original offline authoring: Levels of organization](). Locator: content/planning/local-systems-completion.json · levels-of-organization. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
