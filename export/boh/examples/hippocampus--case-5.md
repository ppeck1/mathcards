---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:hippocampus:case-5", "id": "math:example:hippocampus:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:hippocampus", "example_id": "math:example:hippocampus:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "89219195f762d2f6aa96b774f7febdb6534062fe7da829ef7ea9c026a7f25384"}, "purpose": "What does a partial cue reveal about a remembered episode?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "89219195f762d2f6aa96b774f7febdb6534062fe7da829ef7ea9c026a7f25384", "status": "draft", "title": "A model is not localization", "topics": ["mathematics", "computational-neuroscience", "hippocampus"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A model is not localization

Parent card: math:concept:hippocampus; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:hippocampus; revision 0.1.0-draft. Setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied. Expression: $\mathrm{cue\ score}(q,e)=q^{\mathsf T}e$. Conditions required for a defined value (a case may test their violation): The score is an illustrative retrieval rule chosen for the journal. EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings. A score is evidence within this toy rule, not a memory diagnosis. Scope: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.

Case unit math:example:hippocampus:case-5. Setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied. Inputs: {"description": "A toy cue score predicts a journal choice; no biological measurements were collected."}. Result: {"conclusion": "The journal example is explanatory, not biological validation."}. Limits: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.

## Complete worked case

- id: math:example:hippocampus:case-5
- title: A model is not localization
- role: original_guided_example
- question: A model is not localization
- setting: A toy travel journal represents an episode with three tags: harbor, rain, and music. Compare two entries and see when a partial cue selects one entry or leaves them tied.
- assumptions:
  - Use exactly the stated case givens: A toy cue score predicts a journal choice; no biological measurements were collected.
- inputs:
  - description: A toy cue score predicts a journal choice; no biological measurements were collected.
- steps:
  - Item:
    - index: 1
    - expression: The calculation establishes a property of the chosen score
    - reason: Its inputs and rule are explicit.
  - Item:
    - index: 2
    - expression: No anatomy or intervention enters that calculation
    - reason: The evidence cannot identify a brain structure’s mechanism.
- result:
  - conclusion: The journal example is explanatory, not biological validation.
- interpretation: Connecting a cognitive task to tissue requires independent experimental evidence.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The journal example is explanatory, not biological validation.
- limits: The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The score is an illustrative retrieval rule chosen for the journal.
  - EpisodeA=(1,1,0) and episodeB=(1,0,1) use the same coordinate meanings.
  - A score is evidence within this toy rule, not a memory diagnosis.

## Written exploration recipe

- component id: component:hippocampus
- renderer id: hippocampus-visual-model
- renderer version: 1
- model id: hippocampus-visual-model
- model revision: 1
- expression id: ast:hippocampus:expression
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
      - case-1: Rain recalls one entry
      - case-2: A shared location
      - case-3: An absent cue
      - case-4: Context narrows candidates
      - case-5: A model is not localization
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
  - The lesson does not model hippocampal cells, anatomy, plasticity, disease, or treatment. General memory and spatial associations need original-source review; the toy score is not claimed as a biological theory.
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

- Source ID: source:local-completion:hippocampus. [Original offline authoring: Hippocampus](). Locator: content/planning/local-systems-completion.json · hippocampus. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
