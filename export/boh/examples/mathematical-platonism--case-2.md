---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:mathematical-platonism:case-2", "id": "math:example:mathematical-platonism:case-2", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:mathematical-platonism", "example_id": "math:example:mathematical-platonism:case-2", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8f9075a99cfcc85b8ce13fe59566e417a042fde85605fd5090898f6caf2b1897"}, "purpose": "Does agreement about a theorem settle what mathematical objects are?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8f9075a99cfcc85b8ce13fe59566e417a042fde85605fd5090898f6caf2b1897", "status": "draft", "title": "Same structure, different labels", "topics": ["mathematics", "history", "mathematical platonism"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Same structure, different labels

Parent card: math:concept:mathematical-platonism; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:mathematical-platonism; revision 0.1.0-draft. Setting: A discussion group agrees on a small arithmetic proof but disagrees about what the numbers are. Separate the proof’s assumptions and conclusion from the philosophical interpretation of its objects. Expression: $A\vdash P\quad\text{states derivability, not an ontology by itself}$. Conditions required for a defined value (a case may test their violation): The card distinguishes philosophical claims from formal mathematical derivations. Positions are introduced as broad questions, not exhaustive or uniform schools. No argument here proves or disproves mind-independent mathematical existence. Scope: This introduction is not a verdict on Platonism or a complete history of philosophy of mathematics. A claim that a philosophical school accepts or rejects a particular doctrine needs textual source review.

Case unit math:example:mathematical-platonism:case-2. Setting: A discussion group agrees on a small arithmetic proof but disagrees about what the numbers are. Separate the proof’s assumptions and conclusion from the philosophical interpretation of its objects. Inputs: {"description": "Sets{0,1} and{a,b} each have a two-element group operation with the nonidentity element squaring to identity."}. Result: {"conclusion": "Structural equivalence is established."}. Limits: This introduction is not a verdict on Platonism or a complete history of philosophy of mathematics. A claim that a philosophical school accepts or rejects a particular doctrine needs textual source review.

## Complete worked case

- id: math:example:mathematical-platonism:case-2
- title: Same structure, different labels
- role: original_guided_example
- question: Same structure, different labels
- setting: A discussion group agrees on a small arithmetic proof but disagrees about what the numbers are. Separate the proof’s assumptions and conclusion from the philosophical interpretation of its objects.
- assumptions:
  - Use exactly the stated case givens: Sets{0,1} and{a,b} each have a two-element group operation with the nonidentity element squaring to identity.
- inputs:
  - description: Sets{0,1} and{a,b} each have a two-element group operation with the nonidentity element squaring to identity.
- steps:
  - Item:
    - index: 1
    - expression: Map0→a and1→b
    - reason: Choose a bijection matching identities.
  - Item:
    - index: 2
    - expression: The map preserves the declared operation tables
    - reason: The two structures are isomorphic.
- result:
  - conclusion: Structural equivalence is established.
- interpretation: Isomorphism does not by itself decide what the elements ultimately are.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Structural equivalence is established.
- limits: This introduction is not a verdict on Platonism or a complete history of philosophy of mathematics. A claim that a philosophical school accepts or rejects a particular doctrine needs textual source review.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The card distinguishes philosophical claims from formal mathematical derivations.
  - Positions are introduced as broad questions, not exhaustive or uniform schools.
  - No argument here proves or disproves mind-independent mathematical existence.

## Written exploration recipe

- component id: component:mathematical-platonism
- renderer id: mathematical-platonism-visual-model
- renderer version: 1
- model id: mathematical-platonism-visual-model
- model revision: 1
- expression id: ast:mathematical-platonism:expression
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
      - case-1: Shared arithmetic
      - case-2: Same structure, different labels
      - case-3: Axioms specify a setting
      - case-4: Witness versus a general claim
      - case-5: Model fit is not ontology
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
  - This introduction is not a verdict on Platonism or a complete history of philosophy of mathematics. A claim that a philosophical school accepts or rejects a particular doctrine needs textual source review.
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

- Source ID: source:local-completion:mathematical-platonism. [Original offline authoring: Mathematical Platonism](). Locator: content/planning/local-systems-completion.json · mathematical-platonism. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
