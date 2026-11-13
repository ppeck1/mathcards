---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:levels-of-organization:case-5", "id": "math:example:levels-of-organization:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:levels-of-organization", "example_id": "math:example:levels-of-organization:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "d7c6e71b85eb28ea697fd6d3901d6b5ee7a5341b24af9500294835c299c49568"}, "purpose": "What is preserved, and what is lost, when a model changes scale?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "d7c6e71b85eb28ea697fd6d3901d6b5ee7a5341b24af9500294835c299c49568", "status": "draft", "title": "Observation versus intervention", "topics": ["mathematics", "computational-neuroscience", "levels of organization"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Observation versus intervention

Parent card: math:concept:levels-of-organization; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:levels-of-organization; revision 0.1.0-draft. Setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes. Expression: $y=F(x),\qquad z=G(y),\qquad z=(G\circ F)(x)$. Conditions required for a defined value (a case may test their violation): Every mapping is explicitly defined before its outputs are interpreted. The examples use counts and categories, not a validated mapping from cells to behavior. A many-to-one map has no unique inverse without additional information. Scope: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.

Case unit math:example:levels-of-organization:case-5. Setting: A tiny circuit has three on-or-off units. A dashboard displays only the count of active units. Move the active unit and notice that the dashboard can stay unchanged while the detailed pattern changes. Inputs: {"description": "An observed circuit count rises when an action occurs; no intervention is performed."}. Result: {"conclusion": "A causal claim needs additional design and assumptions."}. Limits: The toy mapping does not establish reduction of a biological function to a particular cellular mechanism. A summary that fits present observations may omit details needed for interventions or future predictions.

## Complete worked case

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

## Written exploration recipe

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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:levels-of-organization. [Original offline authoring: Levels of organization](). Locator: content/planning/local-systems-completion.json · levels-of-organization. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
