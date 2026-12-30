---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:synapses:case-5", "id": "math:example:synapses:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:synapses", "example_id": "math:example:synapses:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0cd1eb40c07ee3bbc089a7285e7a1eb783a1043a37a2f023d1396bb358a562d7"}, "purpose": "Why does a connection’s effect depend on both conductance and voltage?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0cd1eb40c07ee3bbc089a7285e7a1eb783a1043a37a2f023d1396bb358a562d7", "status": "draft", "title": "Cross the reversal level", "topics": ["mathematics", "computational-neuroscience", "synapses"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Cross the reversal level

Parent card: math:concept:synapses; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:synapses; revision 0.1.0-draft. Setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself. Expression: $I=g(E-V)$. Conditions required for a defined value (a case may test their violation): The conductance is treated as an instantaneous ohmic element. The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign. The declared values are normalized teaching units, not physiological reference values. Scope: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.

Case unit math:example:synapses:case-5. Setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself. Inputs: {"description": "Fix g=1,E=0; compare V=−2 and V=2."}. Result: {"conclusion": "The modeled current reverses sign."}. Limits: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.

## Complete worked case

- id: math:example:synapses:case-5
- title: Cross the reversal level
- role: original_guided_example
- question: Cross the reversal level
- setting: A model connection carries current according to the gap between the membrane voltage and a reversal level. Compare cases on either side of that level and at the level itself.
- assumptions:
  - Use exactly the stated case givens: Fix g=1,E=0; compare V=−2 and V=2.
- inputs:
  - description: Fix g=1,E=0; compare V=−2 and V=2.
- steps:
  - Item:
    - index: 1
    - expression: At−2, I=1×(0+2)=2
    - reason: The first operating point is below reversal.
  - Item:
    - index: 2
    - expression: At2, I=1×(0−2)=−2
    - reason: The second is above reversal.
- result:
  - conclusion: The modeled current reverses sign.
- interpretation: The same declared conductance need not have one current direction at every membrane voltage.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The modeled current reverses sign.
- limits: The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The conductance is treated as an instantaneous ohmic element.
  - The sign convention is explicitly inward-positive; another convention would reverse the formula’s sign.
  - The declared values are normalized teaching units, not physiological reference values.

## Written exploration recipe

- component id: component:synapses
- renderer id: synapses-visual-model
- renderer version: 1
- model id: synapses-visual-model
- model revision: 1
- expression id: ast:synapses:expression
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
      - case-1: Positive driving difference
      - case-2: Negative driving difference
      - case-3: At reversal
      - case-4: Zero conductance
      - case-5: Cross the reversal level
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
  - The model omits transmitter release, receptor kinetics, short-term changes, spatial effects, and spikes. A current sign alone does not establish a complete excitatory or inhibitory effect on a living cell.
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

- Source ID: source:local-completion:synapses. [Original offline authoring: Synapses](). Locator: content/planning/local-systems-preparation-completion.json · synapses. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
