---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:electric-and-magnetic-fields", "id": "math:concept:electric-and-magnetic-fields", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:electric-and-magnetic-fields", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "5e6b7fe0b6d9eb2e8a5703284a8ff9d8c03041c07b3933621fb03e4b1311e4e0", "source_revision": "0.1.0-draft", "upstream_content_sha256": "519df6bbb4b7698fd42195925b52f66db1e9edf260ff9cf6022affcfa05bdb0a"}, "purpose": "Where do charge sign and motion enter an electromagnetic force?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "519df6bbb4b7698fd42195925b52f66db1e9edf260ff9cf6022affcfa05bdb0a", "status": "draft", "title": "Electric and magnetic fields", "topics": ["mathematics", "physics", "electric and magnetic fields"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Electric and magnetic fields

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:electric-and-magnetic-fields; revision 0.1.0-draft. Setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable. Expression: $\mathbf F=q\cdot(\mathbf E+\mathbf v\times\mathbf B)$. Conditions required for a defined value (a case may test their violation): Pointlike test charge in assigned classical fields using a right-handed coordinate system. The test particle does not appreciably alter the supplied fields. Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled. Scope: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.

## Schema Version

0.1.0

## Id

math:concept:electric-and-magnetic-fields

## Slug

electric-and-magnetic-fields

## Type

concept

## Title

Electric and magnetic fields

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

- electric and magnetic fields

## Branches

- physics

## Expressive Job

- describe
- relate
- reason

## Purpose

Where do charge sign and motion enter an electromagnetic force?

## Meaning

The Lorentz force combines an electric term with a velocity-dependent magnetic term. Vector direction matters: the magnetic cross product is perpendicular to velocity, while reversing charge reverses both force contributions.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:electromagnetism
- depth:
  []

## Definition

- setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable.
- formal latex: \mathbf F=q\cdot(\mathbf E+\mathbf v\times\mathbf B)
- signature:
  - \mathbf F: instantaneous force vector
  - q: signed test-particle charge
  - \mathbf E: electric field
  - \mathbf v: test-particle velocity
  - \mathbf B: magnetic field
- conditions:
  - Pointlike test charge in assigned classical fields using a right-handed coordinate system.
  - The test particle does not appreciably alter the supplied fields.
  - Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
- domain notes: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:electric-and-magnetic-fields

## Grammar

- pronunciation: Electric and magnetic fields
- expression latex: \mathbf F=q\cdot(\mathbf E+\mathbf v\times\mathbf B)
- formation rule: The Lorentz force combines an electric term with a velocity-dependent magnetic term. Vector direction matters: the magnetic cross product is perpendicular to velocity, while reversing charge reverses both force contributions.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \mathbf F
    - role: instantaneous force vector
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: q
    - role: signed test-particle charge
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbf E
    - role: electric field
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbf v
    - role: test-particle velocity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathbf B
    - role: magnetic field
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:electric-and-magnetic-fields:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \mathbf F=q\cdot(\mathbf E+\mathbf v\times\mathbf B)
      - scope ref: scope:electric-and-magnetic-fields
  - scopes:
    - Item:
      - id: scope:electric-and-magnetic-fields
      - kind: guidedConcept
      - domain condition: Pointlike test charge in assigned classical fields using a right-handed coordinate system. The test particle does not appreciably alter the supplied fields. Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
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
  - claim: The electric force follows the field for a positive charge.
  - status: author-derived guided explanation; review pending
  - conditions: Pointlike test charge in assigned classical fields using a right-handed coordinate system. The test particle does not appreciably alter the supplied fields. Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
  - derivation: \mathbf F_E=q\mathbf E
- Item:
  - claim: Motion and magnetic field set the transverse magnetic contribution.
  - status: author-derived guided explanation; review pending
  - conditions: Pointlike test charge in assigned classical fields using a right-handed coordinate system. The test particle does not appreciably alter the supplied fields. Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
  - derivation: \mathbf F_B=q(\mathbf v\times\mathbf B)
- Item:
  - claim: Apply the charge sign to both contributions.
  - status: author-derived guided explanation; review pending
  - conditions: Pointlike test charge in assigned classical fields using a right-handed coordinate system. The test particle does not appreciably alter the supplied fields. Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
  - derivation: \mathbf F=\mathbf F_E+\mathbf F_B

## Examples

- Item:
  - id: math:example:electric-and-magnetic-fields:case-1
  - title: Aligned cross product
  - role: original_guided_example
  - question: Aligned cross product
  - setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Assigned fields E=(100,0,0) V/m, B=(0,0,0.5) T, velocity v=(0,200,0) m/s, charge q=1e-06 C; right-handed coordinates.
  - inputs:
    - description: Assigned fields E=(100,0,0) V/m, B=(0,0,0.5) T, velocity v=(0,200,0) m/s, charge q=1e-06 C; right-handed coordinates.
  - steps:
    - Item:
      - index: 1
      - expression: (\mathbf v\times\mathbf B)_x=(200)(0.5)=100
      - reason: Use y-direction crossed with z-direction equals x-direction.
    - Item:
      - index: 2
      - expression: F_x=(1e-06)(100+100)=0.0002
      - reason: Add electric and magnetic terms before multiplying by the signed charge.
  - result:
    - conclusion: Instantaneous force (0.0002, 0, 0) N.
  - interpretation: The magnetic contribution is perpendicular to velocity and does no instantaneous work. This pointwise force calculation does not integrate a trajectory.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Instantaneous force (0.0002, 0, 0) N.
  - limits: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pointlike test charge in assigned classical fields using a right-handed coordinate system.
    - The test particle does not appreciably alter the supplied fields.
    - Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
- Item:
  - id: math:example:electric-and-magnetic-fields:case-2
  - title: Negative charge
  - role: original_guided_example
  - question: Negative charge
  - setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Assigned fields E=(100,0,0) V/m, B=(0,0,0.5) T, velocity v=(0,200,0) m/s, charge q=-1e-06 C; right-handed coordinates.
  - inputs:
    - description: Assigned fields E=(100,0,0) V/m, B=(0,0,0.5) T, velocity v=(0,200,0) m/s, charge q=-1e-06 C; right-handed coordinates.
  - steps:
    - Item:
      - index: 1
      - expression: (\mathbf v\times\mathbf B)_x=(200)(0.5)=100
      - reason: Use y-direction crossed with z-direction equals x-direction.
    - Item:
      - index: 2
      - expression: F_x=(-1e-06)(100+100)=-0.0002
      - reason: Add electric and magnetic terms before multiplying by the signed charge.
  - result:
    - conclusion: Instantaneous force (-0.0002, 0, 0) N.
  - interpretation: The magnetic contribution is perpendicular to velocity and does no instantaneous work. This pointwise force calculation does not integrate a trajectory.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Instantaneous force (-0.0002, 0, 0) N.
  - limits: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pointlike test charge in assigned classical fields using a right-handed coordinate system.
    - The test particle does not appreciably alter the supplied fields.
    - Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
- Item:
  - id: math:example:electric-and-magnetic-fields:case-3
  - title: Reversed velocity
  - role: original_guided_example
  - question: Reversed velocity
  - setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Assigned fields E=(100,0,0) V/m, B=(0,0,0.5) T, velocity v=(0,-200,0) m/s, charge q=1e-06 C; right-handed coordinates.
  - inputs:
    - description: Assigned fields E=(100,0,0) V/m, B=(0,0,0.5) T, velocity v=(0,-200,0) m/s, charge q=1e-06 C; right-handed coordinates.
  - steps:
    - Item:
      - index: 1
      - expression: (\mathbf v\times\mathbf B)_x=(-200)(0.5)=-100
      - reason: Use y-direction crossed with z-direction equals x-direction.
    - Item:
      - index: 2
      - expression: F_x=(1e-06)(100+-100)=0
      - reason: Add electric and magnetic terms before multiplying by the signed charge.
  - result:
    - conclusion: Instantaneous force (0, 0, 0) N.
  - interpretation: The magnetic contribution is perpendicular to velocity and does no instantaneous work. This pointwise force calculation does not integrate a trajectory.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Instantaneous force (0, 0, 0) N.
  - limits: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pointlike test charge in assigned classical fields using a right-handed coordinate system.
    - The test particle does not appreciably alter the supplied fields.
    - Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
- Item:
  - id: math:example:electric-and-magnetic-fields:case-4
  - title: Choose a speed for force cancellation
  - role: original_guided_example
  - question: Choose a speed for force cancellation
  - setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Positive test charge; E=(100,0,0) V/m and B=(0,0,0.5) T; constrain velocity to v=(0,vy,0).
  - inputs:
    - description: Positive test charge; E=(100,0,0) V/m and B=(0,0,0.5) T; constrain velocity to v=(0,vy,0).
  - steps:
    - Item:
      - index: 1
      - expression: E_x+v_yB_z=0\ \Rightarrow\ v_y=-E_x/B_z
      - reason: Set the x component of the Lorentz force to zero.
    - Item:
      - index: 2
      - expression: v_y=-100/0.5=-200\ \mathrm{m/s}
      - reason: The required velocity points in the negative y direction.
  - result:
    - conclusion: Instantaneous net force is zero for this assigned velocity.
  - interpretation: Cancellation is a vector relation for these supplied fields; it does not claim stability against other positions or velocity changes.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Instantaneous net force is zero for this assigned velocity.
  - limits: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pointlike test charge in assigned classical fields using a right-handed coordinate system.
    - The test particle does not appreciably alter the supplied fields.
    - Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.
- Item:
  - id: math:example:electric-and-magnetic-fields:case-5
  - title: Check magnetic work directly
  - role: original_guided_example
  - question: Check magnetic work directly
  - setting: A hypothetical charged test particle moves along the y direction in fields assigned along x and z. The orthogonal geometry makes the cross-product contribution visible and hand-checkable.
  - assumptions:
    - Use exactly the stated case givens: Set E=0, q=10⁻⁶ C, v=(0,200,0) m/s and B=(0,0,0.5) T.
  - inputs:
    - description: Set E=0, q=10⁻⁶ C, v=(0,200,0) m/s and B=(0,0,0.5) T.
  - steps:
    - Item:
      - index: 1
      - expression: \mathbf F_B=(10^{-4},0,0)\ \mathrm N
      - reason: Compute the perpendicular magnetic force.
    - Item:
      - index: 2
      - expression: P_B=\mathbf F_B\cdot\mathbf v=(10^{-4})(0)+0(200)=0\ \mathrm W
      - reason: Power is force dotted with velocity, not force magnitude times speed.
  - result:
    - conclusion: Nonzero magnetic force with zero instantaneous magnetic work.
  - interpretation: A perpendicular force can bend a trajectory without changing speed through magnetic work in this ideal classical model.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Nonzero magnetic force with zero instantaneous magnetic work.
  - limits: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Pointlike test charge in assigned classical fields using a right-handed coordinate system.
    - The test particle does not appreciably alter the supplied fields.
    - Only the instantaneous Lorentz force is evaluated; trajectory and radiation effects are not modeled.

## Glossary

- Item:
  - id: local-electric-and-magnetic-fields-lorentz-force
  - title: Lorentz force
  - definition: The classical force q(E+v×B) on a charge in supplied fields.
  - example: With velocity along y and magnetic field along z, the cross product points along x.
  - symbols:
    []
- Item:
  - id: local-electric-and-magnetic-fields-test-charge
  - title: Test charge
  - definition: An idealized charge small enough that its influence on the supplied field is neglected.
  - example: The toy particle samples a field rather than changing the source model.
  - symbols:
    []
- Item:
  - id: local-electric-and-magnetic-fields-magnetic-no-work
  - title: Magnetic zero-work property
  - definition: The pointwise fact that the magnetic Lorentz force is perpendicular to velocity and hence has zero force-dot-velocity power.
  - example: (v×B)·v=0 even when the magnetic force is nonzero.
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
  - target: math:concept:electromagnetism
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:electric-and-magnetic-fields
- renderer id: electric-and-magnetic-fields-visual-model
- renderer version: 1
- model id: electric-and-magnetic-fields-visual-model
- model revision: 1
- expression id: ast:electric-and-magnetic-fields:expression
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
      - case-1: Aligned cross product
      - case-2: Negative charge
      - case-3: Reversed velocity
      - case-4: Choose a speed for force cancellation
      - case-5: Check magnetic work directly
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
  - These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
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
  - prompt: Where do charge sign and motion enter an electromagnetic force?
  - answer: The Lorentz force combines an electric term with a velocity-dependent magnetic term. Vector direction matters: the magnetic cross product is perpendicular to velocity, while reversing charge reverses both force contributions.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Aligned cross product
  - mapping: The magnetic contribution is perpendicular to velocity and does no instantaneous work. This pointwise force calculation does not integrate a trajectory.
  - limitations: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
  - evidence kind: constructed_example
  - example ref: math:example:electric-and-magnetic-fields:case-1
- Item:
  - context: Negative charge
  - mapping: The magnetic contribution is perpendicular to velocity and does no instantaneous work. This pointwise force calculation does not integrate a trajectory.
  - limitations: These assigned fields do not describe an electrical device or a full electromagnetic trajectory. No apparatus or safety procedure is inferred.
  - evidence kind: constructed_example
  - example ref: math:example:electric-and-magnetic-fields:case-2

## Source Refs

- source:local-completion:electric-and-magnetic-fields

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:electric-and-magnetic-fields. [Original offline authoring: Electric and magnetic fields](). Locator: content/planning/local-physical-completion.json · electric-and-magnetic-fields. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
