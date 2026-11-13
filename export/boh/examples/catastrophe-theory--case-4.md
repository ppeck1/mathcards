---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:catastrophe-theory:case-4", "id": "math:example:catastrophe-theory:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:catastrophe-theory", "example_id": "math:example:catastrophe-theory:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5a6e5f7067319d96b21c91a2770bf114574e6ef6ceede687af698951339507db"}, "purpose": "How can a smooth parameter change remove a stable equilibrium?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5a6e5f7067319d96b21c91a2770bf114574e6ef6ceede687af698951339507db", "status": "draft", "title": "The degenerate meeting point", "topics": ["mathematics", "dynamics", "catastrophe theory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# The degenerate meeting point

Parent card: math:concept:catastrophe-theory; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:catastrophe-theory; revision 0.1.0-draft. Setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one. Expression: $V(x;\mu)=x^3/3-\mu x,\qquad\dot x=-\partial V/\partial x=\mu-x^2$. Conditions required for a defined value (a case may test their violation): Use the smooth one-dimensional gradient flow shown. The model is local; its cubic potential is not a globally confining physical energy. Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable. At zero second derivative the linear test alone is inconclusive. Scope: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.

Case unit math:example:catastrophe-theory:case-4. Setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one. Inputs: {"description": "Set mu = 0; choose a nonzero initial state x0 and times where the denominator is positive."}. Result: {"conclusion": "x_0>0\\implies x(t)\\to0;\\quad x_0<0\\implies x(t)<x_0\\text{ for }t>0"}. Limits: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.

## Complete worked case

- id: math:example:catastrophe-theory:case-4
- title: The degenerate meeting point
- role: original_guided_example
- question: The degenerate meeting point
- setting: A toy latch is modeled only near a loss-of-equilibrium point. Its dimensionless control parameter changes the local potential; follow the stationary positions and distinguish a stable resting point from an unstable one.
- assumptions:
  - Use exactly the stated case givens: Set mu = 0; choose a nonzero initial state x0 and times where the denominator is positive.
- inputs:
  - description: Set mu = 0; choose a nonzero initial state x0 and times where the denominator is positive.
- steps:
  - Item:
    - index: 1
    - expression: \dot x=-x^2,\quad x(t)=x_0/(1+x_0t)
    - reason: Use the exact local solution, before its denominator vanishes.
  - Item:
    - index: 2
    - expression: x_0>0\implies x(t)\to0;\quad x_0<0\implies x(t)<x_0\text{ for }t>0
    - reason: The equilibrium zero attracts from the right but repels from the left; zero curvature alone did not classify it.
- result:
  - conclusion: x_0>0\implies x(t)\to0;\quad x_0<0\implies x(t)<x_0\text{ for }t>0
- interpretation: The equilibrium zero attracts from the right but repels from the left; zero curvature alone did not classify it.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: x_0>0\implies x(t)\to0;\quad x_0<0\implies x(t)<x_0\text{ for }t>0
- limits: This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Use the smooth one-dimensional gradient flow shown.
  - The model is local; its cubic potential is not a globally confining physical energy.
  - Positive second potential derivative implies a stable equilibrium of this gradient flow; negative implies unstable.
  - At zero second derivative the linear test alone is inconclusive.

## Written exploration recipe

- component id: component:catastrophe-theory
- renderer id: catastrophe-theory-visual-model
- renderer version: 1
- model id: catastrophe-theory-visual-model
- model revision: 1
- expression id: ast:catastrophe-theory:expression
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
      - case-1: Two separated equilibria
      - case-2: Closer branches
      - case-3: Near the threshold
      - case-4: The degenerate meeting point
      - case-5: After the equilibria disappear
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
  - This one-dimensional local fold does not prove a general catastrophe classification, predict a particular real latch, or imply that all discontinuous observations come from smooth potential catastrophes.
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

- Source ID: source:local-completion:catastrophe-theory. [Original offline authoring: Catastrophe theory](). Locator: content/planning/local-math-preparation-completion.json · catastrophe-theory. Verification: Original offline editorial introduction and hand-worked examples. The local eight-book inventory guides selection only. Original pages, exact editions, historical priority, and external mathematical references have not been independently verified.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
