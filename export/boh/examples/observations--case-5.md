---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:observations:case-5", "id": "math:example:observations:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:observations", "example_id": "math:example:observations:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "73b8bcbddacc0bf40d3f0eb412322ccf8ec7f524dcde2a18407d4812f90bc53d"}, "purpose": "What exactly does one recorded value describe?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "73b8bcbddacc0bf40d3f0eb412322ccf8ec7f524dcde2a18407d4812f90bc53d", "status": "draft", "title": "A missing reading is not a zero", "topics": ["mathematics", "statistics", "observations"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# A missing reading is not a zero

Parent card: math:concept:observations; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:observations; revision 0.1.0-draft. Setting: A fictional parcel ledger records each parcel identifier, mass in grams and a route label. The reader separates the measured variable from its codes and missing records. Expression: $\text{record}_i=(\text{unit}_i,x_i,\text{context}_i)$. Conditions required for a defined value (a case may test their violation): Each numeric calculation uses a declared measurement unit. Missing values remain missing and are not silently recoded as zero. Independence and representativeness require a collection design beyond the record format. Scope: This guide organizes records; it does not establish measurement validity, random selection, causation or independent replication.

Case unit math:example:observations:case-5. Setting: A fictional parcel ledger records each parcel identifier, mass in grams and a route label. The reader separates the measured variable from its codes and missing records. Inputs: {"description": "Two intended records contain 100 g and a missing mass."}. Result: {"conclusion": "Available-record mean 100 g; two-record mean is undetermined."}. Limits: This guide organizes records; it does not establish measurement validity, random selection, causation or independent replication.

## Complete worked case

- id: math:example:observations:case-5
- title: A missing reading is not a zero
- role: original_guided_example
- question: A missing reading is not a zero
- setting: A fictional parcel ledger records each parcel identifier, mass in grams and a route label. The reader separates the measured variable from its codes and missing records.
- assumptions:
  - Use exactly the stated case givens: Two intended records contain 100 g and a missing mass.
- inputs:
  - description: Two intended records contain 100 g and a missing mass.
- steps:
  - Item:
    - index: 1
    - expression: n_{\mathrm{observed}}=1
    - reason: Only one usable mass has been recorded.
  - Item:
    - index: 2
    - expression: \bar x_{\mathrm{available}}=100/1=100\ \mathrm g
    - reason: Describe the available record without inventing the missing value.
- result:
  - conclusion: Available-record mean 100 g; two-record mean is undetermined.
- interpretation: Replacing the missing mass by zero would manufacture a 50 g mean and an unsupported measurement.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Available-record mean 100 g; two-record mean is undetermined.
- limits: This guide organizes records; it does not establish measurement validity, random selection, causation or independent replication.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Each numeric calculation uses a declared measurement unit.
  - Missing values remain missing and are not silently recoded as zero.
  - Independence and representativeness require a collection design beyond the record format.

## Written exploration recipe

- component id: component:observations
- renderer id: observations-visual-model
- renderer version: 1
- model id: observations-visual-model
- model revision: 1
- expression id: ast:observations:expression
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
      - case-1: Declare the measurement unit
      - case-2: Keep labels distinct from measurements
      - case-3: Repeated readings retain one unit
      - case-4: Recover a converted reading
      - case-5: A missing reading is not a zero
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
  - This guide organizes records; it does not establish measurement validity, random selection, causation or independent replication.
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

- Source ID: source:local-completion:observations. [Original offline authoring: Observations](). Locator: content/planning/local-physical-preparation-completion.json · observations. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
