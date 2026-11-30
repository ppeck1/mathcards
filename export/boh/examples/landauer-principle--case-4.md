---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:landauer-principle:case-4", "id": "math:example:landauer-principle:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:landauer-principle", "example_id": "math:example:landauer-principle:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b18e65cb7e5ddce12cb48275a72edad179285061343bca3cf5bacc75f49ca70f"}, "purpose": "Why is resetting an unknown bit different from flipping a bit?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b18e65cb7e5ddce12cb48275a72edad179285061343bca3cf5bacc75f49ca70f", "status": "draft", "title": "An already known zero", "topics": ["mathematics", "information", "landauer principle"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An already known zero

Parent card: math:concept:landauer-principle; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:landauer-principle; revision 0.1.0-draft. Setting: A two-state memory starts in an unknown equally likely state. Compare sending both inputs to zero with swapping zero and one, and keep the environment visible in the reset diagram. Expression: $Q_{\mathrm{bath}}\ge k_{\mathrm B}T\ln2\quad\text{for the stated unbiased-bit reset}$. Conditions required for a defined value (a case may test their violation): The initial bit is unbiased and the two logical states have equal free energy. The reset apparatus completes an isothermal cycle with a reservoir at T. The standard thermodynamic treatment applies; extra resources and correlations are not supplied. Scope: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.

Case unit math:example:landauer-principle:case-4. Setting: A two-state memory starts in an unknown equally likely state. Compare sending both inputs to zero with swapping zero and one, and keep the environment visible in the reset diagram. Inputs: {"description": "The bit is known to be0; the command leaves0 unchanged."}. Result: {"conclusion": "No one-bit entropy-loss cost follows from the logical map here."}. Limits: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.

## Complete worked case

- id: math:example:landauer-principle:case-4
- title: An already known zero
- role: original_guided_example
- question: An already known zero
- setting: A two-state memory starts in an unknown equally likely state. Compare sending both inputs to zero with swapping zero and one, and keep the environment visible in the reset diagram.
- assumptions:
  - Use exactly the stated case givens: The bit is known to be0; the command leaves0 unchanged.
- inputs:
  - description: The bit is known to be0; the command leaves0 unchanged.
- steps:
  - Item:
    - index: 1
    - expression: Initial and final entropy are0
    - reason: There is no initially unknown bit to remove.
  - Item:
    - index: 2
    - expression: The unbiased-one-bit premise fails
    - reason: Do not automatically assign the one-bit reset bound.
- result:
  - conclusion: No one-bit entropy-loss cost follows from the logical map here.
- interpretation: Real implementation costs still depend on physical conditions.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: No one-bit entropy-loss cost follows from the logical map here.
- limits: Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The initial bit is unbiased and the two logical states have equal free energy.
  - The reset apparatus completes an isothermal cycle with a reservoir at T.
  - The standard thermodynamic treatment applies; extra resources and correlations are not supplied.

## Written exploration recipe

- component id: component:landauer-principle
- renderer id: landauer-principle-visual-model
- renderer version: 1
- model id: landauer-principle-visual-model
- model revision: 1
- expression id: ast:landauer-principle:expression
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
      - case-1: One unbiased bit
      - case-2: Two independent bits
      - case-3: A reversible flip
      - case-4: An already known zero
      - case-5: A real reset above the bound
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
  - Biased states, correlations, unequal state energies, finite-time effects, and nonequilibrium resources need explicit extensions. This card does not claim every bit operation costs kBT ln2 or that reversible computation has no engineering losses.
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

- Source ID: source:local-completion:landauer-principle. [Original offline authoring: Landauer principle](). Locator: content/planning/local-systems-completion.json · landauer-principle. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
