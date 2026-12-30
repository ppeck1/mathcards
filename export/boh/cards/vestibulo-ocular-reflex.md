---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:vestibulo-ocular-reflex", "id": "math:concept:vestibulo-ocular-reflex", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:vestibulo-ocular-reflex", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "9ceebbc95f23753a412e4f95a37b0e783295699a23d330a698f2d94870683f6d"}, "purpose": "How can opposite eye motion stabilize a gaze direction?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "9ceebbc95f23753a412e4f95a37b0e783295699a23d330a698f2d94870683f6d", "status": "draft", "title": "Vestibulo-ocular reflex", "topics": ["mathematics", "computational-neuroscience", "vestibulo ocular reflex"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Vestibulo-ocular reflex

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:vestibulo-ocular-reflex; revision 0.1.0-draft. Setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction. Expression: $g=h+e,\qquad e=-kh,\qquad g=(1-k)h$. Conditions required for a defined value (a case may test their violation): All velocities are one-dimensional and share a sign convention and units. The gain is a teaching parameter, not a diagnostic reference value. No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled. Scope: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.

## Schema Version

0.1.0

## Id

math:concept:vestibulo-ocular-reflex

## Slug

vestibulo-ocular-reflex

## Type

concept

## Title

Vestibulo-ocular reflex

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

- vestibulo ocular reflex

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

How can opposite eye motion stabilize a gaze direction?

## Meaning

The vestibulo-ocular reflex contributes to stabilizing gaze during head motion. A one-dimensional kinematic sketch captures the sign relationship: gaze velocity is head velocity plus eye velocity relative to the head. Equal and opposite contributions cancel in this ideal coordinate.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:linear-combination
  - math:concept:sensorimotor-integration
- depth:
  []

## Definition

- setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction.
- formal latex: g=h+e,\qquad e=-kh,\qquad g=(1-k)h
- signature:
  - g: gaze angular velocity in a fixed frame
  - h: head angular velocity
  - e: eye angular velocity relative to the head
  - k: declared compensation gain
- conditions:
  - All velocities are one-dimensional and share a sign convention and units.
  - The gain is a teaching parameter, not a diagnostic reference value.
  - No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
- domain notes: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:vestibulo-ocular-reflex

## Grammar

- pronunciation: Vestibulo-ocular reflex
- expression latex: g=h+e,\qquad e=-kh,\qquad g=(1-k)h
- formation rule: The vestibulo-ocular reflex contributes to stabilizing gaze during head motion. A one-dimensional kinematic sketch captures the sign relationship: gaze velocity is head velocity plus eye velocity relative to the head. Equal and opposite contributions cancel in this ideal coordinate.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: g
    - role: gaze angular velocity in a fixed frame
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h
    - role: head angular velocity
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: e
    - role: eye angular velocity relative to the head
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: k
    - role: declared compensation gain
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:vestibulo-ocular-reflex:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: g=h+e,\qquad e=-kh,\qquad g=(1-k)h
      - scope ref: scope:vestibulo-ocular-reflex
  - scopes:
    - Item:
      - id: scope:vestibulo-ocular-reflex
      - kind: guidedConcept
      - domain condition: All velocities are one-dimensional and share a sign convention and units. The gain is a teaching parameter, not a diagnostic reference value. No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.

## Properties

- Item:
  - claim: A positive head velocity uses the rightward convention.
  - status: author-derived guided explanation; review pending
  - conditions: All velocities are one-dimensional and share a sign convention and units. The gain is a teaching parameter, not a diagnostic reference value. No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
  - derivation: h=10
- Item:
  - claim: The model eye command has the opposite sign.
  - status: author-derived guided explanation; review pending
  - conditions: All velocities are one-dimensional and share a sign convention and units. The gain is a teaching parameter, not a diagnostic reference value. No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
  - derivation: e=-kh
- Item:
  - claim: Only the residual is fixed-frame gaze motion.
  - status: author-derived guided explanation; review pending
  - conditions: All velocities are one-dimensional and share a sign convention and units. The gain is a teaching parameter, not a diagnostic reference value. No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
  - derivation: g=h+e

## Examples

- Item:
  - id: math:example:vestibulo-ocular-reflex:case-1
  - title: Exact cancellation
  - role: original_guided_example
  - question: Exact cancellation
  - setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction.
  - assumptions:
    - Use exactly the stated case givens: h=10,k=1.
  - inputs:
    - description: h=10,k=1.
  - steps:
    - Item:
      - index: 1
      - expression: e=−1×10=−10
      - reason: The eye moves equally in the opposite direction.
    - Item:
      - index: 2
      - expression: g=10−10=0
      - reason: Sum the two velocities in the fixed frame.
  - result:
    - conclusion: Gaze residual0.
  - interpretation: Ideal opposite motion cancels head motion.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Gaze residual0.
  - limits: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All velocities are one-dimensional and share a sign convention and units.
    - The gain is a teaching parameter, not a diagnostic reference value.
    - No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
- Item:
  - id: math:example:vestibulo-ocular-reflex:case-2
  - title: Partial cancellation
  - role: original_guided_example
  - question: Partial cancellation
  - setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction.
  - assumptions:
    - Use exactly the stated case givens: h=10,k=0.8.
  - inputs:
    - description: h=10,k=0.8.
  - steps:
    - Item:
      - index: 1
      - expression: e=−8
      - reason: The eye compensates for eight units.
    - Item:
      - index: 2
      - expression: g=10−8=2
      - reason: Two units of head motion remain.
  - result:
    - conclusion: Gaze residual2.
  - interpretation: The sign and size of the residual follow the declared gain.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Gaze residual2.
  - limits: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All velocities are one-dimensional and share a sign convention and units.
    - The gain is a teaching parameter, not a diagnostic reference value.
    - No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
- Item:
  - id: math:example:vestibulo-ocular-reflex:case-3
  - title: Overcompensation
  - role: original_guided_example
  - question: Overcompensation
  - setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction.
  - assumptions:
    - Use exactly the stated case givens: h=10,k=1.2.
  - inputs:
    - description: h=10,k=1.2.
  - steps:
    - Item:
      - index: 1
      - expression: e=−12
      - reason: The opposite eye motion exceeds head motion.
    - Item:
      - index: 2
      - expression: g=10−12=−2
      - reason: The excess reverses the gaze residual.
  - result:
    - conclusion: Gaze residual−2.
  - interpretation: A larger model gain is not always closer to zero residual.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Gaze residual−2.
  - limits: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All velocities are one-dimensional and share a sign convention and units.
    - The gain is a teaching parameter, not a diagnostic reference value.
    - No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
- Item:
  - id: math:example:vestibulo-ocular-reflex:case-4
  - title: No head motion
  - role: original_guided_example
  - question: No head motion
  - setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction.
  - assumptions:
    - Use exactly the stated case givens: h=0,k=0.8.
  - inputs:
    - description: h=0,k=0.8.
  - steps:
    - Item:
      - index: 1
      - expression: e=−0.8×0=0
      - reason: This rule produces no eye command without head input.
    - Item:
      - index: 2
      - expression: g=0+0=0
      - reason: Both modeled contributions vanish.
  - result:
    - conclusion: Residual 0.
  - interpretation: The rule omits other sources of eye movement.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Residual 0.
  - limits: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All velocities are one-dimensional and share a sign convention and units.
    - The gain is a teaching parameter, not a diagnostic reference value.
    - No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.
- Item:
  - id: math:example:vestibulo-ocular-reflex:case-5
  - title: Reverse direction
  - role: original_guided_example
  - question: Reverse direction
  - setting: When the head turns, the eyes can turn the other way. Compare the head and eye velocities in each example to find whether the gaze stays steady, drifts or reverses direction.
  - assumptions:
    - Use exactly the stated case givens: h=−10,k=1.
  - inputs:
    - description: h=−10,k=1.
  - steps:
    - Item:
      - index: 1
      - expression: e=−1×(−10)=10
      - reason: The compensating eye motion reverses too.
    - Item:
      - index: 2
      - expression: g=−10+10=0
      - reason: Cancellation respects the same coordinate convention.
  - result:
    - conclusion: Residual 0.
  - interpretation: The relationship concerns relative sign, not one special turning direction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Residual 0.
  - limits: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - All velocities are one-dimensional and share a sign convention and units.
    - The gain is a teaching parameter, not a diagnostic reference value.
    - No delay, eye-position limit, adaptation, or full vestibular dynamics is modeled.

## Glossary

- Item:
  - id: local-vestibulo-ocular-reflex-gaze-velocity
  - title: Gaze velocity
  - definition: The rate of change of viewing direction in a specified external frame.
  - example: It is head velocity plus eye-relative velocity in this sketch.
  - symbols:
    []
- Item:
  - id: local-vestibulo-ocular-reflex-compensation-gain
  - title: Compensation gain
  - definition: The ratio chosen to scale an opposing response in a model.
  - example: Gain0.8 gives eye velocity−8 for head velocity10.
  - symbols:
    []
- Item:
  - id: local-vestibulo-ocular-reflex-reference-frame
  - title: Reference frame
  - definition: The coordinate system used to describe a position or motion.
  - example: Eye motion relative to the head differs from gaze motion in the room.
  - symbols:
    []
- Item:
  - id: local-vestibulo-ocular-reflex-residual-motion
  - title: Residual motion
  - definition: The motion remaining after modeled contributions combine.
  - example: Head10 plus eye−8 leaves residual2.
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
  - target: math:concept:linear-combination
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:sensorimotor-integration
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:vestibulo-ocular-reflex
- renderer id: vestibulo-ocular-reflex-visual-model
- renderer version: 1
- model id: vestibulo-ocular-reflex-visual-model
- model revision: 1
- expression id: ast:vestibulo-ocular-reflex:expression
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
      - case-1: Exact cancellation
      - case-2: Partial cancellation
      - case-3: Overcompensation
      - case-4: No head motion
      - case-5: Reverse direction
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
  - The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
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
  - prompt: How can opposite eye motion stabilize a gaze direction?
  - answer: The vestibulo-ocular reflex contributes to stabilizing gaze during head motion. A one-dimensional kinematic sketch captures the sign relationship: gaze velocity is head velocity plus eye velocity relative to the head. Equal and opposite contributions cancel in this ideal coordinate.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Exact cancellation
  - mapping: Ideal opposite motion cancels head motion.
  - limitations: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
  - evidence kind: constructed_example
  - example ref: math:example:vestibulo-ocular-reflex:case-1
- Item:
  - context: Partial cancellation
  - mapping: The sign and size of the residual follow the declared gain.
  - limitations: The reflex is not fully described by a constant gain or this one-dimensional geometry. The examples cannot diagnose vestibular function or establish normal physiological values.
  - evidence kind: constructed_example
  - example ref: math:example:vestibulo-ocular-reflex:case-2

## Source Refs

- source:local-completion:vestibulo-ocular-reflex

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:vestibulo-ocular-reflex. [Original offline authoring: Vestibulo-ocular reflex](). Locator: content/planning/local-systems-completion.json · vestibulo-ocular-reflex. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
