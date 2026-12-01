---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:symbolic-logic:case-5", "id": "math:example:symbolic-logic:case-5", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:symbolic-logic", "example_id": "math:example:symbolic-logic:case-5", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0b587768d076bd5d193c1aa936ed8dbea07a9fbbb8f0d27a6e67e344c1912c20"}, "purpose": "Which truth assignments support an argument, and which refute it?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0b587768d076bd5d193c1aa936ed8dbea07a9fbbb8f0d27a6e67e344c1912c20", "status": "draft", "title": "An invalid converse inference", "topics": ["mathematics", "computation", "symbolic logic"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# An invalid converse inference

Parent card: math:concept:symbolic-logic; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:symbolic-logic; revision 0.1.0-draft. Setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one. Expression: $(P\Rightarrow Q)\equiv(\neg P\vee Q)$. Conditions required for a defined value (a case may test their violation): Every proposition is assigned exactly true or false. The implication is truth-functional and does not assert temporal or causal dependence. Entailment requires the conclusion to hold under every valuation satisfying the premises. Scope: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.

Case unit math:example:symbolic-logic:case-5. Setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one. Inputs: {"description": "Assume P implies Q true and Q true; ask whether P must be true."}. Result: {"conclusion": "The converse inference is invalid."}. Limits: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.

## Complete worked case

- id: math:example:symbolic-logic:case-5
- title: An invalid converse inference
- role: original_guided_example
- question: An invalid converse inference
- setting: A checklist uses P for a parcel being sealed and Q for its inspection flag. Follow the declared truth values through connectives, then compare a valid inference with a tempting invalid one.
- assumptions:
  - Use exactly the stated case givens: Assume P implies Q true and Q true; ask whether P must be true.
- inputs:
  - description: Assume P implies Q true and Q true; ask whether P must be true.
- steps:
  - Item:
    - index: 1
    - expression: Choose P=false,Q=true
    - reason: This valuation satisfies both given premises.
  - Item:
    - index: 2
    - expression: P remains false
    - reason: The proposed conclusion fails despite true premises.
- result:
  - conclusion: The converse inference is invalid.
- interpretation: An explicit countervaluation is stronger than an intuition that the argument sounds plausible.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: The converse inference is invalid.
- limits: The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Every proposition is assigned exactly true or false.
  - The implication is truth-functional and does not assert temporal or causal dependence.
  - Entailment requires the conclusion to hold under every valuation satisfying the premises.

## Written exploration recipe

- component id: component:symbolic-logic
- renderer id: symbolic-logic-visual-model
- renderer version: 1
- model id: symbolic-logic-visual-model
- model revision: 1
- expression id: ast:symbolic-logic:expression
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
      - case-1: Refute an implication
      - case-2: A false premise
      - case-3: AND differs from OR
      - case-4: A valid inference
      - case-5: An invalid converse inference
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
  - The guide fixes classical propositional semantics. It does not establish a causal relationship, cover quantified logics, or replace the different evidence rules of intuitionistic logic.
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

- Source ID: source:local-completion:symbolic-logic. [Original offline authoring: Symbolic logic](). Locator: content/planning/local-systems-preparation-completion.json · symbolic-logic. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
