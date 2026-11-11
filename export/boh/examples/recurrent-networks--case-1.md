---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:recurrent-networks:case-1", "id": "math:example:recurrent-networks:case-1", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:recurrent-networks", "example_id": "math:example:recurrent-networks:case-1", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b5c4774c48daf58272375e8c47210dad6013269d70bfa213cb92fb81a98f8a64"}, "purpose": "How does yesterday’s state change today’s output?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b5c4774c48daf58272375e8c47210dad6013269d70bfa213cb92fb81a98f8a64", "status": "draft", "title": "Fading memory", "topics": ["mathematics", "computation", "recurrent networks"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Fading memory

Parent card: math:concept:recurrent-networks; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:recurrent-networks; revision 0.1.0-draft. Setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input. Expression: $h_{t+1}=a h_t+b x_t$. Conditions required for a defined value (a case may test their violation): The card uses a deterministic scalar linear recurrence. Inputs and initial state are explicitly supplied. Convergence examples assume the specified constant parameters for all steps. Scope: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.

Case unit math:example:recurrent-networks:case-1. Setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input. Inputs: {"description": "h0=1; a=0.5; all inputs zero."}. Result: {"conclusion": "States 1,0.5,0.25,…"}. Limits: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.

## Complete worked case

- id: math:example:recurrent-networks:case-1
- title: Fading memory
- role: original_guided_example
- question: Fading memory
- setting: A memory gauge carries a fraction of its previous reading forward, then adds a new pulse. Trace an initial pulse across several updates before introducing another input.
- assumptions:
  - Use exactly the stated case givens: h0=1; a=0.5; all inputs zero.
- inputs:
  - description: h0=1; a=0.5; all inputs zero.
- steps:
  - Item:
    - index: 1
    - expression: h1=0.5×1=0.5
    - reason: Keep half the old state.
  - Item:
    - index: 2
    - expression: h2=0.5×0.5=0.25
    - reason: Apply the same rule again.
- result:
  - conclusion: States 1,0.5,0.25,…
- interpretation: A multiplier with magnitude below one loses the initial pulse gradually.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: States 1,0.5,0.25,…
- limits: Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The card uses a deterministic scalar linear recurrence.
  - Inputs and initial state are explicitly supplied.
  - Convergence examples assume the specified constant parameters for all steps.

## Written exploration recipe

- component id: component:recurrent-networks
- renderer id: recurrent-networks-visual-model
- renderer version: 1
- model id: recurrent-networks-visual-model
- model revision: 1
- expression id: ast:recurrent-networks:expression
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
      - case-1: Fading memory
      - case-2: Persistent memory
      - case-3: Alternating sign
      - case-4: Amplified perturbation
      - case-5: A constant input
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
  - Nonlinear, multidimensional, trained recurrent networks can behave differently from this scalar case. No claim is made that a particular biological memory follows this recurrence.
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

- Source ID: source:local-completion:recurrent-networks. [Original offline authoring: Recurrent networks](). Locator: content/planning/local-systems-completion.json · recurrent-networks. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
