---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:scientific-publishing:case-5", "id": "math:example:scientific-publishing:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:scientific-publishing", "example_id": "math:example:scientific-publishing:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "92c6a6bffa0f8af919961048b4b00e9fc3939ff5bab097a36500200f09a2884b"}, "purpose": "What must a published claim include for someone else to check it?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "92c6a6bffa0f8af919961048b4b00e9fc3939ff5bab097a36500200f09a2884b", "status": "draft", "title": "A proof does not date itself", "topics": ["mathematics", "history", "scientific publishing"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A proof does not date itself

Parent card: math:concept:scientific-publishing; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:scientific-publishing; revision 0.1.0-draft. Setting: A fictional editor receives a short mathematical result, a data summary, and a computation log. For each, identify the missing information that prevents a reader from checking the claim. Expression: $\mathrm{claim}+\mathrm{assumptions}+\mathrm{evidence}\longrightarrow\mathrm{checkable\ record}$. Conditions required for a defined value (a case may test their violation): The editorial examples are invented and name no journal policies or historical events. A numerical check and a deductive proof support different types of claim. Reproduction requires the relevant data, procedure, and conventions. Scope: No current publisher policy, peer-review guarantee, date, or priority claim is asserted. A checkable record can still contain an error; disclosure makes evaluation possible rather than guaranteeing truth.

Case unit math:example:scientific-publishing:case-5. Setting: A fictional editor receives a short mathematical result, a data summary, and a computation log. For each, identify the missing information that prevents a reader from checking the claim. Inputs: {"description": "An anonymous note contains a valid proof of a toy statement; provenance is absent."}. Result: {"conclusion": "Mathematical correctness does not establish authorship."}. Limits: No current publisher policy, peer-review guarantee, date, or priority claim is asserted. A checkable record can still contain an error; disclosure makes evaluation possible rather than guaranteeing truth.

## Complete worked case

- id: math:example:scientific-publishing:case-5
- title: A proof does not date itself
- role: original_guided_example
- question: A proof does not date itself
- setting: A fictional editor receives a short mathematical result, a data summary, and a computation log. For each, identify the missing information that prevents a reader from checking the claim.
- assumptions:
  - Use exactly the stated case givens: An anonymous note contains a valid proof of a toy statement; provenance is absent.
- inputs:
  - description: An anonymous note contains a valid proof of a toy statement; provenance is absent.
- steps:
  - Item:
    - index: 1
    - expression: The reasoning can establish the stated mathematical implication
    - reason: Its logical validity concerns content.
  - Item:
    - index: 2
    - expression: No evidence establishes when or by whom it was written
    - reason: Priority is a different historical question.
- result:
  - conclusion: Mathematical correctness does not establish authorship.
- interpretation: Publishing evidence needs claim-specific forms of checking.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Mathematical correctness does not establish authorship.
- limits: No current publisher policy, peer-review guarantee, date, or priority claim is asserted. A checkable record can still contain an error; disclosure makes evaluation possible rather than guaranteeing truth.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The editorial examples are invented and name no journal policies or historical events.
  - A numerical check and a deductive proof support different types of claim.
  - Reproduction requires the relevant data, procedure, and conventions.

## Written exploration recipe

- component id: component:scientific-publishing
- renderer id: scientific-publishing-visual-model
- renderer version: 1
- model id: scientific-publishing-visual-model
- model revision: 1
- expression id: ast:scientific-publishing:expression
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
      - case-1: Approximation is not proof
      - case-2: Name the denominator
      - case-3: Missing input
      - case-4: Round at different stages
      - case-5: A proof does not date itself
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
  - No current publisher policy, peer-review guarantee, date, or priority claim is asserted. A checkable record can still contain an error; disclosure makes evaluation possible rather than guaranteeing truth.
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

- Source ID: source:local-completion:scientific-publishing. [Original offline authoring: Scientific publishing](). Locator: content/planning/local-systems-completion.json · scientific-publishing. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
