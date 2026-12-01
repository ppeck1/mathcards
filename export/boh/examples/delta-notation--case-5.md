---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:delta-notation:case-5", "id": "math:example:delta-notation:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:delta-notation", "example_id": "math:example:delta-notation:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e6a91632a149969e8b0bfb156fbb9e5a0bdef4e00cc74be70f929e064380f6c7"}, "purpose": "How do I tell a measured change from a small tolerance?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e6a91632a149969e8b0bfb156fbb9e5a0bdef4e00cc74be70f929e064380f6c7", "status": "draft", "title": "Change is not tangent slope", "topics": ["mathematics", "mathematical-language", "delta notation"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Change is not tangent slope

Parent card: math:concept:delta-notation; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:delta-notation; revision 0.1.0-draft. Setting: A cyclist compares two position readings. The total displacement and elapsed time give an average rate, while a separate tolerance describes acceptable measurement error. Expression: $\Delta x=x_1-x_0,\quad\Delta t=t_1-t_0,\quad\bar v=\Delta x/\Delta t$. Conditions required for a defined value (a case may test their violation): Keep units consistent before subtraction. Average rate requires a nonzero elapsed time. A delta prefix has no universal role independent of its definition. Scope: No limiting derivative or general epsilon-delta theorem follows from computing one finite difference.

Case unit math:example:delta-notation:case-5. Setting: A cyclist compares two position readings. The total displacement and elapsed time give an average rate, while a separate tolerance describes acceptable measurement error. Inputs: {"description": "For f(x) = x squared, compare x = 1 and x = 3."}. Result: {"conclusion": "\\Delta f/\\Delta x=4"}. Limits: No limiting derivative or general epsilon-delta theorem follows from computing one finite difference.

## Complete worked case

- id: math:example:delta-notation:case-5
- title: Change is not tangent slope
- role: original_guided_example
- question: Change is not tangent slope
- setting: A cyclist compares two position readings. The total displacement and elapsed time give an average rate, while a separate tolerance describes acceptable measurement error.
- assumptions:
  - Use exactly the stated case givens: For f(x) = x squared, compare x = 1 and x = 3.
- inputs:
  - description: For f(x) = x squared, compare x = 1 and x = 3.
- steps:
  - Item:
    - index: 1
    - expression: \Delta f=9-1=8,\quad\Delta x=2
    - reason: Use the two endpoints without taking a limit.
  - Item:
    - index: 2
    - expression: \Delta f/\Delta x=4
    - reason: The average rate four differs from the derivative two at the starting point.
- result:
  - conclusion: \Delta f/\Delta x=4
- interpretation: The average rate four differs from the derivative two at the starting point.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: \Delta f/\Delta x=4
- limits: No limiting derivative or general epsilon-delta theorem follows from computing one finite difference.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Keep units consistent before subtraction.
  - Average rate requires a nonzero elapsed time.
  - A delta prefix has no universal role independent of its definition.

## Written exploration recipe

- component id: component:delta-notation
- renderer id: delta-notation-visual-model
- renderer version: 1
- model id: delta-notation-visual-model
- model revision: 1
- expression id: ast:delta-notation:expression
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
      - case-1: Forward displacement
      - case-2: A return trip
      - case-3: Average speed along a line
      - case-4: A declared tolerance
      - case-5: Change is not tangent slope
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
  - No limiting derivative or general epsilon-delta theorem follows from computing one finite difference.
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

- Source ID: source:local-completion:delta-notation. [Original offline authoring: Delta notation](). Locator: content/planning/local-math-completion.json · delta-notation. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
