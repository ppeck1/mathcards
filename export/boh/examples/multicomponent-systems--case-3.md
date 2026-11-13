---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:multicomponent-systems:case-3", "id": "math:example:multicomponent-systems:case-3", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multicomponent-systems", "example_id": "math:example:multicomponent-systems:case-3", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f0a59e4ffa784a8837a6432c64e649290ffb46aa5d2c93c5a15cff3703e9eff1"}, "purpose": "How many independent intensive choices remain at phase coexistence?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f0a59e4ffa784a8837a6432c64e649290ffb46aa5d2c93c5a15cff3703e9eff1", "status": "draft", "title": "1 components, 3 phases", "topics": ["mathematics", "thermodynamics", "multicomponent systems"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# 1 components, 3 phases

Parent card: math:concept:multicomponent-systems; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:multicomponent-systems; revision 0.1.0-draft. Setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary. Expression: $F=C-P+2$. Conditions required for a defined value (a case may test their violation): Nonreacting equilibrium phases at common temperature and pressure, with no additional external-field variables. Composition normalizations and chemical-potential equalities are independent in the counted region. Temperature and pressure are free; fixing them adds constraints. Scope: The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.

Case unit math:example:multicomponent-systems:case-3. Setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary. Inputs: {"description": "Nonreacting equilibrium phase-rule count with independent component count C=1 and phase count P=3, temperature and pressure not fixed externally; a compatible coexistence state is assumed."}. Result: {"conclusion": "0 intensive phase-rule degrees of freedom."}. Limits: The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.

## Complete worked case

- id: math:example:multicomponent-systems:case-3
- title: 1 components, 3 phases
- role: original_guided_example
- question: 1 components, 3 phases
- setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary.
- assumptions:
  - Use exactly the stated case givens: Nonreacting equilibrium phase-rule count with independent component count C=1 and phase count P=3, temperature and pressure not fixed externally; a compatible coexistence state is assumed.
- inputs:
  - description: Nonreacting equilibrium phase-rule count with independent component count C=1 and phase count P=3, temperature and pressure not fixed externally; a compatible coexistence state is assumed.
- steps:
  - Item:
    - index: 1
    - expression: V=3(1-1)+2=2,\quad C_{\mathrm{eq}}=1(3-1)=2
    - reason: Count phase composition variables plus T and p, then independent chemical-potential equalities.
  - Item:
    - index: 2
    - expression: F=2-2=1-3+2=0
    - reason: Subtract independent equilibrium constraints from the intensive variable count.
- result:
  - conclusion: 0 intensive phase-rule degrees of freedom.
- interpretation: This counts independent intensive choices within an assumed admissible coexistence arrangement. It does not prove the phases exist or locate their coexistence conditions.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 0 intensive phase-rule degrees of freedom.
- limits: The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Nonreacting equilibrium phases at common temperature and pressure, with no additional external-field variables.
  - Composition normalizations and chemical-potential equalities are independent in the counted region.
  - Temperature and pressure are free; fixing them adds constraints.

## Written exploration recipe

- component id: component:multicomponent-systems
- renderer id: multicomponent-systems-visual-model
- renderer version: 1
- model id: multicomponent-systems-visual-model
- model revision: 1
- expression id: ast:multicomponent-systems:expression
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
      - case-1: 1 components, 1 phases
      - case-2: 1 components, 2 phases
      - case-3: 1 components, 3 phases
      - case-4: Fix pressure in a binary two-phase system
      - case-5: Too many generic phases for one component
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
  - The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.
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

- Source ID: source:local-completion:multicomponent-systems. [Original offline authoring: Multicomponent systems](). Locator: content/planning/local-physical-completion.json · multicomponent-systems. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
