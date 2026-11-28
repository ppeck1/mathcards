---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:multicomponent-systems", "id": "math:concept:multicomponent-systems", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:multicomponent-systems", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "f0a59e4ffa784a8837a6432c64e649290ffb46aa5d2c93c5a15cff3703e9eff1"}, "purpose": "How many independent intensive choices remain at phase coexistence?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "f0a59e4ffa784a8837a6432c64e649290ffb46aa5d2c93c5a15cff3703e9eff1", "status": "draft", "title": "Multicomponent systems", "topics": ["mathematics", "thermodynamics", "multicomponent systems"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Multicomponent systems

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:multicomponent-systems; revision 0.1.0-draft. Setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary. Expression: $F=C-P+2$. Conditions required for a defined value (a case may test their violation): Nonreacting equilibrium phases at common temperature and pressure, with no additional external-field variables. Composition normalizations and chemical-potential equalities are independent in the counted region. Temperature and pressure are free; fixing them adds constraints. Scope: The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.

## Schema Version

0.1.0

## Id

math:concept:multicomponent-systems

## Slug

multicomponent-systems

## Type

concept

## Title

Multicomponent systems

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

- multicomponent systems

## Branches

- thermodynamics

## Expressive Job

- describe
- relate
- reason

## Purpose

How many independent intensive choices remain at phase coexistence?

## Meaning

A multicomponent equilibrium system must satisfy chemical-potential equalities for each independent component across its phases. Under the nonreacting Gibbs phase-rule assumptions, counting intensive variables and these constraints gives F=C−P+2. These are thermodynamic state degrees of freedom, distinct from residual statistical degrees of freedom.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:solutions
  - math:concept:chemical-potential
  - math:concept:solid-liquid-equilibria
- depth:
  []

## Definition

- setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary.
- formal latex: F=C-P+2
- signature:
  - F: intensive phase-rule degrees of freedom
  - C: number of independent nonreacting components
  - P: number of coexisting phases
  - V: number of intensive variables before phase-equality constraints are imposed
  - C {\mathrm{eq}}: number of independent component phase-equality constraints
- conditions:
  - Nonreacting equilibrium phases at common temperature and pressure, with no additional external-field variables.
  - Composition normalizations and chemical-potential equalities are independent in the counted region.
  - Temperature and pressure are free; fixing them adds constraints.
- domain notes: The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:multicomponent-systems

## Grammar

- pronunciation: Multicomponent systems
- expression latex: F=C-P+2
- formation rule: A multicomponent equilibrium system must satisfy chemical-potential equalities for each independent component across its phases. Under the nonreacting Gibbs phase-rule assumptions, counting intensive variables and these constraints gives F=C−P+2. These are thermodynamic state degrees of freedom, distinct from residual statistical degrees of freedom.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: F
    - role: intensive phase-rule degrees of freedom
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C
    - role: number of independent nonreacting components
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: P
    - role: number of coexisting phases
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V
    - role: number of intensive variables before phase-equality constraints are imposed
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: C_{\mathrm{eq}}
    - role: number of independent component phase-equality constraints
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:multicomponent-systems:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: F=C-P+2
      - scope ref: scope:multicomponent-systems
  - scopes:
    - Item:
      - id: scope:multicomponent-systems
      - kind: guidedConcept
      - domain condition: Nonreacting equilibrium phases at common temperature and pressure, with no additional external-field variables. Composition normalizations and chemical-potential equalities are independent in the counted region. Temperature and pressure are free; fixing them adds constraints.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: offline author-derived; source verification pending

## Properties

- Item:
  - claim: Each phase has C−1 independent composition fractions, plus common T and p.
  - status: author-derived guided explanation; review pending
  - conditions: Nonreacting equilibrium phases at common temperature and pressure, with no additional external-field variables. Composition normalizations and chemical-potential equalities are independent in the counted region. Temperature and pressure are free; fixing them adds constraints.
  - derivation: V=P\cdot(C-1)+2
- Item:
  - claim: Each component has P−1 independent phase-equality conditions.
  - status: author-derived guided explanation; review pending
  - conditions: Nonreacting equilibrium phases at common temperature and pressure, with no additional external-field variables. Composition normalizations and chemical-potential equalities are independent in the counted region. Temperature and pressure are free; fixing them adds constraints.
  - derivation: C_{\mathrm{eq}}=C\cdot(P-1)
- Item:
  - claim: The remaining independent state choices give the phase rule.
  - status: author-derived guided explanation; review pending
  - conditions: Nonreacting equilibrium phases at common temperature and pressure, with no additional external-field variables. Composition normalizations and chemical-potential equalities are independent in the counted region. Temperature and pressure are free; fixing them adds constraints.
  - derivation: F=P\cdot(C-1)+2-C\cdot(P-1)=C-P+2

## Examples

- Item:
  - id: math:example:multicomponent-systems:case-1
  - title: 1 components, 1 phases
  - role: original_guided_example
  - question: 1 components, 1 phases
  - setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary.
  - assumptions:
    - Use exactly the stated case givens: Nonreacting equilibrium phase-rule count with independent component count C=1 and phase count P=1, temperature and pressure not fixed externally; a compatible coexistence state is assumed.
  - inputs:
    - description: Nonreacting equilibrium phase-rule count with independent component count C=1 and phase count P=1, temperature and pressure not fixed externally; a compatible coexistence state is assumed.
  - steps:
    - Item:
      - index: 1
      - expression: V=1(1-1)+2=2,\quad C_{\mathrm{eq}}=1(1-1)=0
      - reason: Count phase composition variables plus T and p, then independent chemical-potential equalities.
    - Item:
      - index: 2
      - expression: F=2-0=1-1+2=2
      - reason: Subtract independent equilibrium constraints from the intensive variable count.
  - result:
    - conclusion: 2 intensive phase-rule degrees of freedom.
  - interpretation: This counts independent intensive choices within an assumed admissible coexistence arrangement. It does not prove the phases exist or locate their coexistence conditions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 2 intensive phase-rule degrees of freedom.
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
- Item:
  - id: math:example:multicomponent-systems:case-2
  - title: 1 components, 2 phases
  - role: original_guided_example
  - question: 1 components, 2 phases
  - setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary.
  - assumptions:
    - Use exactly the stated case givens: Nonreacting equilibrium phase-rule count with independent component count C=1 and phase count P=2, temperature and pressure not fixed externally; a compatible coexistence state is assumed.
  - inputs:
    - description: Nonreacting equilibrium phase-rule count with independent component count C=1 and phase count P=2, temperature and pressure not fixed externally; a compatible coexistence state is assumed.
  - steps:
    - Item:
      - index: 1
      - expression: V=2(1-1)+2=2,\quad C_{\mathrm{eq}}=1(2-1)=1
      - reason: Count phase composition variables plus T and p, then independent chemical-potential equalities.
    - Item:
      - index: 2
      - expression: F=2-1=1-2+2=1
      - reason: Subtract independent equilibrium constraints from the intensive variable count.
  - result:
    - conclusion: 1 intensive phase-rule degrees of freedom.
  - interpretation: This counts independent intensive choices within an assumed admissible coexistence arrangement. It does not prove the phases exist or locate their coexistence conditions.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 1 intensive phase-rule degrees of freedom.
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
- Item:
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
- Item:
  - id: math:example:multicomponent-systems:case-4
  - title: Fix pressure in a binary two-phase system
  - role: original_guided_example
  - question: Fix pressure in a binary two-phase system
  - setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary.
  - assumptions:
    - Use exactly the stated case givens: Nonreacting equilibrium count C=2, P=2 initially allows both T and p to vary; now impose one independent pressure value.
  - inputs:
    - description: Nonreacting equilibrium count C=2, P=2 initially allows both T and p to vary; now impose one independent pressure value.
  - steps:
    - Item:
      - index: 1
      - expression: F=2-2+2=2
      - reason: First count the unconstrained intensive freedoms.
    - Item:
      - index: 2
      - expression: F_{p\ \mathrm{fixed}}=2-1=1
      - reason: Subtract the independent imposed pressure constraint.
  - result:
    - conclusion: One intensive freedom remains under the declared fixed-pressure condition.
  - interpretation: External constraints change the count; the unconstrained +2 form cannot be quoted without stating which state variables are already fixed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: One intensive freedom remains under the declared fixed-pressure condition.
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
- Item:
  - id: math:example:multicomponent-systems:case-5
  - title: Too many generic phases for one component
  - role: original_guided_example
  - question: Too many generic phases for one component
  - setting: A hypothetical phase ledger changes the number of independent components and coexisting phases while leaving temperature and pressure available to vary.
  - assumptions:
    - Use exactly the stated case givens: Propose C=1, P=4 without additional fields or special dependent constraints.
  - inputs:
    - description: Propose C=1, P=4 without additional fields or special dependent constraints.
  - steps:
    - Item:
      - index: 1
      - expression: F=1-4+2=-1
      - reason: Apply the simple nonreacting phase-rule count.
    - Item:
      - index: 2
      - expression: F\geq0\ \text{is required for generic independent state choices}
      - reason: A negative count signals an incompatible generic coexistence proposal under these assumptions.
  - result:
    - conclusion: Generic four-phase equilibrium is not supported by this simple one-component count.
  - interpretation: The phase rule counts conditions; it is not a license to create a state with negative degrees of freedom. Special degeneracies require a separate analysis.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Generic four-phase equilibrium is not supported by this simple one-component count.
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

## Glossary

- Item:
  - id: local-multicomponent-systems-independent-component
  - title: Independent thermodynamic component
  - definition: A constituent count sufficient to express the compositions after any chemical constraints are considered.
  - example: Two nonreacting independent species give C=2.
  - symbols:
    []
- Item:
  - id: local-multicomponent-systems-phase-rule-freedom
  - title: Phase-rule degree of freedom
  - definition: An independently variable intensive state coordinate consistent with an assumed phase coexistence arrangement.
  - example: A one-component two-phase system has one such freedom when neither T nor p is fixed.
  - symbols:
    []
- Item:
  - id: local-multicomponent-systems-phase-equality
  - title: Component phase-equality condition
  - definition: Equality of a component chemical potential across coexisting equilibrium phases.
  - example: One component in three phases needs two independent chemical-potential equalities.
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
  - target: math:concept:solutions
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:chemical-potential
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:solid-liquid-equilibria
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: How many independent intensive choices remain at phase coexistence?
  - answer: A multicomponent equilibrium system must satisfy chemical-potential equalities for each independent component across its phases. Under the nonreacting Gibbs phase-rule assumptions, counting intensive variables and these constraints gives F=C−P+2. These are thermodynamic state degrees of freedom, distinct from residual statistical degrees of freedom.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: 1 components, 1 phases
  - mapping: This counts independent intensive choices within an assumed admissible coexistence arrangement. It does not prove the phases exist or locate their coexistence conditions.
  - limitations: The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.
  - evidence kind: constructed_example
  - example ref: math:example:multicomponent-systems:case-1
- Item:
  - context: 1 components, 2 phases
  - mapping: This counts independent intensive choices within an assumed admissible coexistence arrangement. It does not prove the phases exist or locate their coexistence conditions.
  - limitations: The simple count changes when reactions, extra fields or additional imposed constraints matter. It is a counting rule, not a phase diagram or a proof of attainable coexistence.
  - evidence kind: constructed_example
  - example ref: math:example:multicomponent-systems:case-2

## Source Refs

- source:local-completion:multicomponent-systems

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:multicomponent-systems. [Original offline authoring: Multicomponent systems](). Locator: content/planning/local-physical-completion.json · multicomponent-systems. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
