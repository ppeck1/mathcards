---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:algorithmic-information:case-5", "id": "math:example:algorithmic-information:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:algorithmic-information", "example_id": "math:example:algorithmic-information:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8d03c6561b4554e61235f0193b24e8172505d24c25d7df05d0aae6f4597fec99"}, "purpose": "What does a short description establish about one particular string?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8d03c6561b4554e61235f0193b24e8172505d24c25d7df05d0aae6f4597fec99", "status": "draft", "title": "Change reference machine", "topics": ["mathematics", "information", "algorithmic information"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Change reference machine

Parent card: math:concept:algorithmic-information; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:algorithmic-information; revision 0.1.0-draft. Setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description. Expression: $K_U(x)=\min\{|p|:U(p)=x\}$. Conditions required for a defined value (a case may test their violation): The reference universal prefix-free machine and output convention are fixed. Candidate lengths include every instruction and required encoded parameter. A successful candidate bounds complexity from above; failed searching alone does not give a lower bound. Scope: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.

Case unit math:example:algorithmic-information:case-5. Setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description. Inputs: {"description": "A compiler from machineV toU has fixed description overhead d."}. Result: {"conclusion": "Complexities can differ by an additive constant."}. Limits: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.

## Complete worked case

- id: math:example:algorithmic-information:case-5
- title: Change reference machine
- role: original_guided_example
- question: Change reference machine
- setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description.
- assumptions:
  - Use exactly the stated case givens: A compiler from machineV toU has fixed description overhead d.
- inputs:
  - description: A compiler from machineV toU has fixed description overhead d.
- steps:
  - Item:
    - index: 1
    - expression: K_U(x)≤K_V(x)+d
    - reason: Translate a V program and include the compiler overhead.
  - Item:
    - index: 2
    - expression: The constant depends on the machines, not x
    - reason: One fixed translation works for the output family.
- result:
  - conclusion: Complexities can differ by an additive constant.
- interpretation: Machine invariance is asymptotic up to constants, not exact equality for each short string.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Complexities can differ by an additive constant.
- limits: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The reference universal prefix-free machine and output convention are fixed.
  - Candidate lengths include every instruction and required encoded parameter.
  - A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.

## Written exploration recipe

- component id: component:algorithmic-information
- renderer id: algorithmic-information-visual-model
- renderer version: 1
- model id: algorithmic-information-visual-model
- model revision: 1
- expression id: ast:algorithmic-information:expression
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
      - case-1: A twelve-bit candidate
      - case-2: Find a shorter candidate
      - case-3: Unsuccessful search
      - case-4: Count the parameters
      - case-5: Change reference machine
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
  - No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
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

- Source ID: source:local-completion:algorithmic-information. [Original offline authoring: Algorithmic information](). Locator: content/planning/local-systems-completion.json · algorithmic-information. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
