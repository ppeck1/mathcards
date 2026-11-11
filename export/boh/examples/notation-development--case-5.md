---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:notation-development:case-5", "id": "math:example:notation-development:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:notation-development", "example_id": "math:example:notation-development:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "699f634b94f8f22e4223fdd6d29d78087476a7ceed33a4b5391980755e683f96"}, "purpose": "How can a new notation preserve an idea while changing how we work with it?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "699f634b94f8f22e4223fdd6d29d78087476a7ceed33a4b5391980755e683f96", "status": "draft", "title": "One mark, different roles", "topics": ["mathematics", "history", "notation development"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# One mark, different roles

Parent card: math:concept:notation-development; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:notation-development; revision 0.1.0-draft. Setting: A translation desk receives a sentence, an algebraic expression, and a prefix command for the same calculation. Trace what stays fixed when the representation changes. Expression: $\mathrm{expression}\xrightarrow{\mathrm{interpretation}}\mathrm{mathematical\ meaning}$. Conditions required for a defined value (a case may test their violation): All conventions used in an example are declared locally. Equivalent expressions refer to the same domain and operations. No date, inventor, or origin of a notation is established here. Scope: Generic translation examples do not establish a historical sequence of notation adoption. A modern rewrite can conceal original assumptions; historical readings require the original context and source.

Case unit math:example:notation-development:case-5. Setting: A translation desk receives a sentence, an algebraic expression, and a prefix command for the same calculation. Trace what stays fixed when the representation changes. Inputs: {"description": "Use |−3| for absolute value and |A| for cardinality when A={a,b,c}."}. Result: {"conclusion": "The numeral agrees but the operation differs."}. Limits: Generic translation examples do not establish a historical sequence of notation adoption. A modern rewrite can conceal original assumptions; historical readings require the original context and source.

## Complete worked case

- id: math:example:notation-development:case-5
- title: One mark, different roles
- role: original_guided_example
- question: One mark, different roles
- setting: A translation desk receives a sentence, an algebraic expression, and a prefix command for the same calculation. Trace what stays fixed when the representation changes.
- assumptions:
  - Use exactly the stated case givens: Use |−3| for absolute value and |A| for cardinality when A={a,b,c}.
- inputs:
  - description: Use |−3| for absolute value and |A| for cardinality when A={a,b,c}.
- steps:
  - Item:
    - index: 1
    - expression: |−3|=3
    - reason: Bars denote distance from zero in this expression.
  - Item:
    - index: 2
    - expression: |A|=3
    - reason: Bars denote the set’s size in this expression.
- result:
  - conclusion: The numeral agrees but the operation differs.
- interpretation: Context is part of mathematical reading; matching shapes do not ensure matching concepts.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The numeral agrees but the operation differs.
- limits: Generic translation examples do not establish a historical sequence of notation adoption. A modern rewrite can conceal original assumptions; historical readings require the original context and source.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - All conventions used in an example are declared locally.
  - Equivalent expressions refer to the same domain and operations.
  - No date, inventor, or origin of a notation is established here.

## Written exploration recipe

- component id: component:notation-development
- renderer id: notation-development-visual-model
- renderer version: 1
- model id: notation-development-visual-model
- model revision: 1
- expression id: ast:notation-development:expression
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
      - case-1: Words to an equation
      - case-2: Grouping changes meaning
      - case-3: Infix and prefix
      - case-4: Two derivative notations
      - case-5: One mark, different roles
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
  - Generic translation examples do not establish a historical sequence of notation adoption. A modern rewrite can conceal original assumptions; historical readings require the original context and source.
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

- Source ID: source:local-completion:notation-development. [Original offline authoring: Notation development](). Locator: content/planning/local-systems-completion.json · notation-development. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
