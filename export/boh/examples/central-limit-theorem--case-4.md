---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:central-limit-theorem:case-4", "id": "math:example:central-limit-theorem:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:central-limit-theorem", "example_id": "math:example:central-limit-theorem:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "3d5bdd2e5013efb5e3becefd61e7c9ddc71783a251901b05f7f678ba07e35a0b"}, "purpose": "Why can averages approach a common shape without every individual value being normal?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "3d5bdd2e5013efb5e3becefd61e7c9ddc71783a251901b05f7f678ba07e35a0b", "status": "draft", "title": "Solve for a standard-error target", "topics": ["mathematics", "probability", "central limit theorem"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Solve for a standard-error target

Parent card: math:concept:central-limit-theorem; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:central-limit-theorem; revision 0.1.0-draft. Setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist. Expression: $Z_n=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}N(0,1),\qquad \mathrm{SE}(\bar X_n)=\sigma/\sqrt n$. Conditions required for a defined value (a case may test their violation): Independent identically distributed observations with finite mean and finite strictly positive variance. Convergence concerns distribution as n tends to infinity. No universal finite sample-size cutoff or approximation error is claimed. Scope: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.

Case unit math:example:central-limit-theorem:case-4. Setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist. Inputs: {"description": "Independent finite-variance readings have σ=3; require mean standard error 0.5 units."}. Result: {"conclusion": "n=36 gives the requested standard error under the stated model."}. Limits: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.

## Complete worked case

- id: math:example:central-limit-theorem:case-4
- title: Solve for a standard-error target
- role: original_guided_example
- question: Solve for a standard-error target
- setting: An archive averages hypothetical independent measurement errors. The story separates the exact shrinking spread from the limiting normal shape, then checks a model whose variance does not exist.
- assumptions:
  - Use exactly the stated case givens: Independent finite-variance readings have σ=3; require mean standard error 0.5 units.
- inputs:
  - description: Independent finite-variance readings have σ=3; require mean standard error 0.5 units.
- steps:
  - Item:
    - index: 1
    - expression: 3/\sqrt n=0.5\ \Rightarrow\ \sqrt n=6
    - reason: Invert the exact independent-mean standard-error relation.
  - Item:
    - index: 2
    - expression: n=36
    - reason: Square the required root sample size.
- result:
  - conclusion: n=36 gives the requested standard error under the stated model.
- interpretation: A precision calculation does not determine whether a normal approximation is accurate for a particular skewed or heavy-tailed population.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: n=36 gives the requested standard error under the stated model.
- limits: This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Independent identically distributed observations with finite mean and finite strictly positive variance.
  - Convergence concerns distribution as n tends to infinity.
  - No universal finite sample-size cutoff or approximation error is claimed.

## Written exploration recipe

- component id: component:central-limit-theorem
- renderer id: central-limit-theorem-visual-model
- renderer version: 1
- model id: central-limit-theorem-visual-model
- model revision: 1
- expression id: ast:central-limit-theorem:expression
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
      - case-1: Mean of 4 independent readings
      - case-2: Mean of 25 independent readings
      - case-3: Mean of 100 independent readings
      - case-4: Solve for a standard-error target
      - case-5: A missing finite-variance premise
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
  - This introduction neither supplies a finite-sample error bound nor licenses a normal approximation solely because a sample is labeled large.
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

- Source ID: source:local-completion:central-limit-theorem. [Original offline authoring: Central limit theorem](). Locator: content/planning/local-physical-preparation-completion.json · central-limit-theorem. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
