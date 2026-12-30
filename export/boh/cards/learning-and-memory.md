---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:learning-and-memory", "id": "math:concept:learning-and-memory", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:learning-and-memory", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "079e051699abd9ffea01a4dcf0a0d8493db4b6e5f57448d80f2af99a58d74ab7"}, "purpose": "Does a changed response come from new parameters or a carried state?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "079e051699abd9ffea01a4dcf0a0d8493db4b6e5f57448d80f2af99a58d74ab7", "status": "draft", "title": "Learning and memory", "topics": ["mathematics", "computational-neuroscience", "learning and memory"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Learning and memory

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:learning-and-memory; revision 0.1.0-draft. Setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed. Expression: $y=wx,\qquad m_{t+1}=\rho m_t+u_t$. Conditions required for a defined value (a case may test their violation): The gain example and the trace example are separate declared abstractions. Trace parameters are fixed while its state changes. No neural learning mechanism, memory localization, or behavioral diagnosis is inferred. Scope: The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.

## Schema Version

0.1.0

## Id

math:concept:learning-and-memory

## Slug

learning-and-memory

## Type

concept

## Title

Learning and memory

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

- learning and memory

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

Does a changed response come from new parameters or a carried state?

## Meaning

Learning and memory are related but distinguishable modeling ideas. A parameter update changes a model’s input-output rule, while a state can carry information from earlier inputs without changing that rule. A single observed response does not by itself identify which mechanism produced it.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:recurrence
  - math:concept:hebbian-learning
- depth:
  []

## Definition

- setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed.
- formal latex: y=wx,\qquad m_{t+1}=\rho m_t+u_t
- signature:
  - y: output of the declared static gain example
  - w: model gain parameter
  - x: current input to the gain example
  - m t: stored trace at update t
  - \rho: retention multiplier between zero and one
  - u t: new trace input at update t
- conditions:
  - The gain example and the trace example are separate declared abstractions.
  - Trace parameters are fixed while its state changes.
  - No neural learning mechanism, memory localization, or behavioral diagnosis is inferred.
- domain notes: The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:learning-and-memory

## Grammar

- pronunciation: Learning and memory
- expression latex: y=wx,\qquad m_{t+1}=\rho m_t+u_t
- formation rule: Learning and memory are related but distinguishable modeling ideas. A parameter update changes a model’s input-output rule, while a state can carry information from earlier inputs without changing that rule. A single observed response does not by itself identify which mechanism produced it.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: y
    - role: output of the declared static gain example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: w
    - role: model gain parameter
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: current input to the gain example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: m_t
    - role: stored trace at update t
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \rho
    - role: retention multiplier between zero and one
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: u_t
    - role: new trace input at update t
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:learning-and-memory:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: y=wx,\qquad m_{t+1}=\rho m_t+u_t
      - scope ref: scope:learning-and-memory
  - scopes:
    - Item:
      - id: scope:learning-and-memory
      - kind: guidedConcept
      - domain condition: The gain example and the trace example are separate declared abstractions. Trace parameters are fixed while its state changes. No neural learning mechanism, memory localization, or behavioral diagnosis is inferred.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.

## Properties

- Item:
  - claim: A gain specifies a rule for current input.
  - status: author-derived guided explanation; review pending
  - conditions: The gain example and the trace example are separate declared abstractions. Trace parameters are fixed while its state changes. No neural learning mechanism, memory localization, or behavioral diagnosis is inferred.
  - derivation: y=wx
- Item:
  - claim: A trace reuses the previous value under a fixed rule.
  - status: author-derived guided explanation; review pending
  - conditions: The gain example and the trace example are separate declared abstractions. Trace parameters are fixed while its state changes. No neural learning mechanism, memory localization, or behavioral diagnosis is inferred.
  - derivation: m_{t+1}=\rho m_t+u_t
- Item:
  - claim: Changing a parameter and changing a state are different interventions.
  - status: author-derived guided explanation; review pending
  - conditions: The gain example and the trace example are separate declared abstractions. Trace parameters are fixed while its state changes. No neural learning mechanism, memory localization, or behavioral diagnosis is inferred.
  - derivation: \mathrm{parameter\ change}\ne\mathrm{state\ update}

## Examples

- Item:
  - id: math:example:learning-and-memory:case-1
  - title: Response without learning
  - role: original_guided_example
  - question: Response without learning
  - setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed.
  - assumptions:
    - Use exactly the stated case givens: Fixed gain w=2; input x=3.
  - inputs:
    - description: Fixed gain w=2; input x=3.
  - steps:
    - Item:
      - index: 1
      - expression: y=2×3=6
      - reason: Apply the given rule.
    - Item:
      - index: 2
      - expression: The gain stays2
      - reason: The calculation changes no parameter.
  - result:
    - conclusion: Output 6 without a learning update.
  - interpretation: Producing a response is not itself evidence of learning.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Output 6 without a learning update.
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
- Item:
  - id: math:example:learning-and-memory:case-2
  - title: A changed parameter
  - role: original_guided_example
  - question: A changed parameter
  - setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed.
  - assumptions:
    - Use exactly the stated case givens: Keep input3; change gain from2 to3 by an explicitly supplied update.
  - inputs:
    - description: Keep input3; change gain from2 to3 by an explicitly supplied update.
  - steps:
    - Item:
      - index: 1
      - expression: Old response=2×3=6
      - reason: Evaluate before the parameter change.
    - Item:
      - index: 2
      - expression: New response=3×3=9
      - reason: Evaluate after the declared change.
  - result:
    - conclusion: Response changes6→9.
  - interpretation: The model’s input-output relation changed because its parameter changed.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Response changes6→9.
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
- Item:
  - id: math:example:learning-and-memory:case-3
  - title: A fading state
  - role: original_guided_example
  - question: A fading state
  - setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed.
  - assumptions:
    - Use exactly the stated case givens: m0=0,retention0.5; first input1,then zero inputs.
  - inputs:
    - description: m0=0,retention0.5; first input1,then zero inputs.
  - steps:
    - Item:
      - index: 1
      - expression: m1=1; m2=0.5
      - reason: The pulse is retained partly on the next step.
    - Item:
      - index: 2
      - expression: m3=0.25
      - reason: The same fixed retention rule continues.
  - result:
    - conclusion: Trace 1,0.5,0.25.
  - interpretation: History persists in state without changing the retention parameter.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Trace 1,0.5,0.25.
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
- Item:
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
- Item:
  - id: math:example:learning-and-memory:case-5
  - title: Reset a trace, keep a rule
  - role: original_guided_example
  - question: Reset a trace, keep a rule
  - setting: One gauge changes how strongly it responds to the same input. Another carries a trace of an earlier input. Compare the two cases to identify what changed and what stayed fixed.
  - assumptions:
    - Use exactly the stated case givens: Gain stays2; a stored trace7 is explicitly reset to0.
  - inputs:
    - description: Gain stays2; a stored trace7 is explicitly reset to0.
  - steps:
    - Item:
      - index: 1
      - expression: Trace changes7→0
      - reason: The reset removes this stored distinction.
    - Item:
      - index: 2
      - expression: For input3, the gain response remains2×3=6
      - reason: The parameter was not reset.
  - result:
    - conclusion: Memory state changes while the gain rule remains.
  - interpretation: A model must state which storage or parameter a reset operation affects.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Memory state changes while the gain rule remains.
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

## Glossary

- Item:
  - id: local-learning-and-memory-preparation-model-parameter
  - title: Model parameter
  - definition: A value specifying a model rule, held fixed during the declared state updates.
  - example: Retention0.5 stays constant while the trace decays.
  - symbols:
    []
- Item:
  - id: local-learning-and-memory-preparation-memory-state
  - title: Memory state
  - definition: A current value carrying dependence on past inputs.
  - example: The trace after a pulse remains positive on later updates.
  - symbols:
    []
- Item:
  - id: local-learning-and-memory-preparation-parameter-update
  - title: Parameter update
  - definition: An explicit operation changing a model coefficient.
  - example: Gain2 is replaced by gain3.
  - symbols:
    []
- Item:
  - id: local-learning-and-memory-preparation-history-dependence
  - title: History dependence
  - definition: Different earlier states or inputs can change the current result under the same rule.
  - example: Equal new inputs yield traces1 and2 from different initial states.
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
  - target: math:concept:recurrence
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:hebbian-learning
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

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

## Prompts

- Item:
  - prompt: Does a changed response come from new parameters or a carried state?
  - answer: Learning and memory are related but distinguishable modeling ideas. A parameter update changes a model’s input-output rule, while a state can carry information from earlier inputs without changing that rule. A single observed response does not by itself identify which mechanism produced it.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Response without learning
  - mapping: Producing a response is not itself evidence of learning.
  - limitations: The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.
  - evidence kind: constructed_example
  - example ref: math:example:learning-and-memory:case-1
- Item:
  - context: A changed parameter
  - mapping: The model’s input-output relation changed because its parameter changed.
  - limitations: The distinction is a modeling aid, not an exhaustive taxonomy of biological learning or memory. The trace is neither a measured cell process nor a prediction of real retention time.
  - evidence kind: constructed_example
  - example ref: math:example:learning-and-memory:case-2

## Source Refs

- source:local-completion:learning-and-memory

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:learning-and-memory. [Original offline authoring: Learning and memory](). Locator: content/planning/local-systems-preparation-completion.json · learning-and-memory. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
