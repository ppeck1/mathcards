---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:genetic-code:case-5", "id": "math:example:genetic-code:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:genetic-code", "example_id": "math:example:genetic-code:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ac1e1847e0e44e655a06b8de5b5de28b912d86eadf4e60f13a542f4bdacd7cf5"}, "purpose": "How do triplets and reading frames turn a sequence into a bounded translation?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ac1e1847e0e44e655a06b8de5b5de28b912d86eadf4e60f13a542f4bdacd7cf5", "status": "draft", "title": "Shift the reading frame", "topics": ["mathematics", "information", "genetic code"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Shift the reading frame

Parent card: math:concept:genetic-code; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:genetic-code; revision 0.1.0-draft. Setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings. Expression: $4^3=64\ \text{possible triplets};\qquad C:\mathrm{codons}\to\mathrm{amino\ acids}\cup\{\mathrm{Stop}\}$. Conditions required for a defined value (a case may test their violation): The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code. Translation starts at the explicitly selected position; initiation is not inferred. Codons outside the fragment are not assigned a result by this lesson. Scope: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.

Case unit math:example:genetic-code:case-5. Setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings. Inputs: {"description": "String CCAUGUUUUAA; compare starts at positions1 and3 using ordinary one-based counting."}. Result: {"conclusion": "Only the second grouping can be fully read with the declared fragment."}. Limits: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.

## Complete worked case

- id: math:example:genetic-code:case-5
- title: Shift the reading frame
- role: original_guided_example
- question: Shift the reading frame
- setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings.
- assumptions:
  - Use exactly the stated case givens: String CCAUGUUUUAA; compare starts at positions1 and3 using ordinary one-based counting.
- inputs:
  - description: String CCAUGUUUUAA; compare starts at positions1 and3 using ordinary one-based counting.
- steps:
  - Item:
    - index: 1
    - expression: Start1 groups CCA|UGU|UUU withAA left over
    - reason: The initial grouping follows the first position.
  - Item:
    - index: 2
    - expression: Start3 groups AUG|UUU|UAA
    - reason: Skipping two symbols changes all groups.
- result:
  - conclusion: Only the second grouping can be fully read with the declared fragment.
- interpretation: A frame is an essential input; unspecified codons cannot be silently invented.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Only the second grouping can be fully read with the declared fragment.
- limits: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code.
  - Translation starts at the explicitly selected position; initiation is not inferred.
  - Codons outside the fragment are not assigned a result by this lesson.

## Written exploration recipe

- component id: component:genetic-code
- renderer id: genetic-code-visual-model
- renderer version: 1
- model id: genetic-code-visual-model
- model revision: 1
- expression id: ast:genetic-code:expression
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
      - case-1: Read a short fragment
      - case-2: Two codons, same output
      - case-3: A stop is not an amino acid
      - case-4: Count codons
      - case-5: Shift the reading frame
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
  - The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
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

- Source ID: source:local-completion:genetic-code. [Original offline authoring: Genetic code](). Locator: content/planning/local-systems-completion.json · genetic-code. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
