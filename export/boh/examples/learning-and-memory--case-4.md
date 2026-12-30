---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:learning-and-memory:case-4", "id": "math:example:learning-and-memory:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:learning-and-memory", "example_id": "math:example:learning-and-memory:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "079e051699abd9ffea01a4dcf0a0d8493db4b6e5f57448d80f2af99a58d74ab7"}, "purpose": "Does a changed response come from new parameters or a carried state?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "079e051699abd9ffea01a4dcf0a0d8493db4b6e5f57448d80f2af99a58d74ab7", "status": "draft", "title": "Same new input, different histories", "topics": ["mathematics", "computational-neuroscience", "learning and memory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Same new input, different histories

Parent card: math:concept:learning-and-memory; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:learning-and-memory; revision 0.1.0-draft. Setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed. Expression: $y=wx,\qquad m_{t+1}=\rho m_t+u_t$. Conditions required for a defined value (a case may test their violation): The gain example and the trace example are separate declared abstractions. Trace parameters are fixed while its state changes. No neural learning mechanism, memory localization, or behavioral diagnosis is inferred. Scope: The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.

Case unit math:example:learning-and-memory:case-4. Setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed. Inputs: {"description": "Retention1; compare initial traces0 and1; new input1 in each."}. Result: {"conclusion": "Same input, different next states."}. Limits: The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.

## Complete worked case

- id: math:example:learning-and-memory:case-4
- title: Same new input, different histories
- role: original_guided_example
- question: Same new input, different histories
- setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed.
- assumptions:
  - Use exactly the stated case givens: Retention1; compare initial traces0 and1; new input1 in each.
- inputs:
  - description: Retention1; compare initial traces0 and1; new input1 in each.
- steps:
  - Item:
    - index: 1
    - expression: First next trace=0+1=1
    - reason: The first history starts empty.
  - Item:
    - index: 2
    - expression: Second next trace=1+1=2
    - reason: The second retains an earlier contribution.
- result:
  - conclusion: Same input, different next states.
- interpretation: State dependence can explain response differences without a parameter update.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: Same input, different next states.
- limits: The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - The gain example and the trace example are separate declared abstractions.
  - Trace parameters are fixed while its state changes.
  - No neural learning mechanism, memory localization, or behavioral diagnosis is inferred.

## Written exploration recipe

- component id: component:learning-and-memory
- renderer id: learning-and-memory-visual-model
- renderer version: 1
- model id: learning-and-memory-visual-model
- model revision: 1
- expression id: ast:learning-and-memory:expression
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
      - case-1: Response without learning
      - case-2: A changed parameter
      - case-3: A fading state
      - case-4: Same new input, different histories
      - case-5: Reset a trace, keep a rule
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
  - The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.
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

- Source ID: source:local-completion:learning-and-memory. [Original offline authoring: Learning and memory](). Locator: content/planning/local-systems-preparation-completion.json · learning-and-memory. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
