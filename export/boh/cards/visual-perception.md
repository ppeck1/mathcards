---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:visual-perception", "id": "math:concept:visual-perception", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:visual-perception", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "cc9fc5b201db6c35588d9d7d5739248aed159e220e67f1656cfe825e62e49ff6"}, "purpose": "Which visual distinctions survive a chosen feature summary?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "cc9fc5b201db6c35588d9d7d5739248aed159e220e67f1656cfe825e62e49ff6", "status": "draft", "title": "Visual perception", "topics": ["mathematics", "computational-neuroscience", "visual perception"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Visual perception

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:visual-perception; revision 0.1.0-draft. Setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed. Expression: $d=x_L-x_R,\qquad b=\frac{x_L+x_R}{2}$. Conditions required for a defined value (a case may test their violation): Brightness values are declared scalar image measurements in common units. The difference and mean are hand-chosen features. No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred. Scope: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.

## Schema Version

0.1.0

## Id

math:concept:visual-perception

## Slug

visual-perception

## Type

concept

## Title

Visual perception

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

- visual perception

## Branches

- computational-neuroscience

## Expressive Job

- describe
- relate
- reason

## Purpose

Which visual distinctions survive a chosen feature summary?

## Meaning

Visual perception involves interpreting structured observations rather than merely counting brightness values. A two-pixel feature exercise separates a local difference from an average. It illustrates what a chosen representation preserves and discards, without asserting that this is a complete biological visual computation.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:receptive-field
  - math:concept:linear-combination
- depth:
  []

## Definition

- setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed.
- formal latex: d=x_L-x_R,\qquad b=\frac{x_L+x_R}{2}
- signature:
  - d: signed local brightness difference in the toy image
  - x L: left-patch brightness value
  - x R: right-patch brightness value
  - b: mean of the two brightness values
  - |d|: magnitude of the signed difference, discarding its direction
- conditions:
  - Brightness values are declared scalar image measurements in common units.
  - The difference and mean are hand-chosen features.
  - No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
- domain notes: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:visual-perception

## Grammar

- pronunciation: Visual perception
- expression latex: d=x_L-x_R,\qquad b=\frac{x_L+x_R}{2}
- formation rule: Visual perception involves interpreting structured observations rather than merely counting brightness values. A two-pixel feature exercise separates a local difference from an average. It illustrates what a chosen representation preserves and discards, without asserting that this is a complete biological visual computation.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: d
    - role: signed local brightness difference in the toy image
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_L
    - role: left-patch brightness value
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x_R
    - role: right-patch brightness value
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: b
    - role: mean of the two brightness values
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: |d|
    - role: magnitude of the signed difference, discarding its direction
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:visual-perception:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: d=x_L-x_R,\qquad b=\frac{x_L+x_R}{2}
      - scope ref: scope:visual-perception
  - scopes:
    - Item:
      - id: scope:visual-perception
      - kind: guidedConcept
      - domain condition: Brightness values are declared scalar image measurements in common units. The difference and mean are hand-chosen features. No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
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
  - claim: Keep both patch values before making a summary.
  - status: author-derived guided explanation; review pending
  - conditions: Brightness values are declared scalar image measurements in common units. The difference and mean are hand-chosen features. No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
  - derivation: x_L,\ x_R
- Item:
  - claim: Difference and mean respond to different changes.
  - status: author-derived guided explanation; review pending
  - conditions: Brightness values are declared scalar image measurements in common units. The difference and mean are hand-chosen features. No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
  - derivation: d=x_L-x_R,\quad b=(x_L+x_R)/2
- Item:
  - claim: Taking the absolute difference forgets which side is brighter.
  - status: author-derived guided explanation; review pending
  - conditions: Brightness values are declared scalar image measurements in common units. The difference and mean are hand-chosen features. No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
  - derivation: |2|=|-2|

## Examples

- Item:
  - id: math:example:visual-perception:case-1
  - title: A left-bright edge
  - role: original_guided_example
  - question: A left-bright edge
  - setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed.
  - assumptions:
    - Use exactly the stated case givens: Left3,right1.
  - inputs:
    - description: Left3,right1.
  - steps:
    - Item:
      - index: 1
      - expression: d=3−1=2
      - reason: The left patch exceeds the right.
    - Item:
      - index: 2
      - expression: b=(3+1)/2=2
      - reason: Average both values.
  - result:
    - conclusion: Difference 2, mean 2.
  - interpretation: The features describe different properties of the same pair.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Difference 2, mean 2.
  - limits: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Brightness values are declared scalar image measurements in common units.
    - The difference and mean are hand-chosen features.
    - No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
- Item:
  - id: math:example:visual-perception:case-2
  - title: Add the same offset
  - role: original_guided_example
  - question: Add the same offset
  - setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed.
  - assumptions:
    - Use exactly the stated case givens: Left and right brightness start at 3 and 1. Add 5 to both, giving 8 and 6.
  - inputs:
    - description: Left and right brightness start at 3 and 1. Add 5 to both, giving 8 and 6.
  - steps:
    - Item:
      - index: 1
      - expression: d=8−6=2
      - reason: The common offset cancels in subtraction.
    - Item:
      - index: 2
      - expression: b=(8+6)/2=7
      - reason: The average rises by five.
  - result:
    - conclusion: Difference unchanged; mean increases.
  - interpretation: A feature can be invariant to one transformation while another feature records it.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Difference unchanged; mean increases.
  - limits: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Brightness values are declared scalar image measurements in common units.
    - The difference and mean are hand-chosen features.
    - No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
- Item:
  - id: math:example:visual-perception:case-3
  - title: Reverse the order
  - role: original_guided_example
  - question: Reverse the order
  - setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed.
  - assumptions:
    - Use exactly the stated case givens: Left1,right3.
  - inputs:
    - description: Left1,right3.
  - steps:
    - Item:
      - index: 1
      - expression: d=1−3=−2
      - reason: Reversal changes the signed contrast.
    - Item:
      - index: 2
      - expression: b=(1+3)/2=2
      - reason: The mean remains the same.
  - result:
    - conclusion: Difference−2, mean 2.
  - interpretation: A mean alone cannot identify edge orientation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Difference−2, mean 2.
  - limits: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Brightness values are declared scalar image measurements in common units.
    - The difference and mean are hand-chosen features.
    - No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
- Item:
  - id: math:example:visual-perception:case-4
  - title: Uniform brightness
  - role: original_guided_example
  - question: Uniform brightness
  - setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed.
  - assumptions:
    - Use exactly the stated case givens: Left4,right4.
  - inputs:
    - description: Left4,right4.
  - steps:
    - Item:
      - index: 1
      - expression: d=4−4=0
      - reason: Equal patches have no local difference.
    - Item:
      - index: 2
      - expression: b=(4+4)/2=4
      - reason: Their average remains bright.
  - result:
    - conclusion: Difference 0, mean 4.
  - interpretation: No detected edge in this feature does not mean a dark image.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Difference 0, mean 4.
  - limits: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Brightness values are declared scalar image measurements in common units.
    - The difference and mean are hand-chosen features.
    - No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.
- Item:
  - id: math:example:visual-perception:case-5
  - title: Magnitude loses direction
  - role: original_guided_example
  - question: Magnitude loses direction
  - setting: An image has a left patch and a right patch. Compare the mean brightness and the difference when both patches brighten equally, then when their positions are reversed.
  - assumptions:
    - Use exactly the stated case givens: Compare pairs (3,1) and (1,3).
  - inputs:
    - description: Compare pairs (3,1) and (1,3).
  - steps:
    - Item:
      - index: 1
      - expression: Their signed differences are2 and−2
      - reason: The original feature distinguishes the order.
    - Item:
      - index: 2
      - expression: Both absolute differences equal2
      - reason: The magnitude map merges the two cases.
  - result:
    - conclusion: Same magnitude, opposite orientations.
  - interpretation: A representation useful for strength can omit information needed for direction.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Same magnitude, opposite orientations.
  - limits: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Brightness values are declared scalar image measurements in common units.
    - The difference and mean are hand-chosen features.
    - No retinal or cortical measurement, psychophysical effect size, or biological decoder is inferred.

## Glossary

- Item:
  - id: local-visual-perception-preparation-local-contrast
  - title: Local contrast in this model
  - definition: A declared comparison between neighboring brightness values.
  - example: Left minus right is the chosen signed contrast.
  - symbols:
    []
- Item:
  - id: local-visual-perception-preparation-feature-summary
  - title: Feature summary
  - definition: A mapping retaining selected properties of an observation.
  - example: A mean retains average brightness while discarding order.
  - symbols:
    []
- Item:
  - id: local-visual-perception-preparation-invariance
  - title: Invariance
  - definition: An output remaining unchanged under a specified transformation.
  - example: Adding the same offset to both patches preserves their difference.
  - symbols:
    []
- Item:
  - id: local-visual-perception-preparation-perceptual-inference
  - title: Perceptual inference
  - definition: Interpreting observations using representations and assumptions about their causes.
  - example: Two local features alone cannot identify a whole scene.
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
  - target: math:concept:receptive-field
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:linear-combination
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:visual-perception
- renderer id: visual-perception-visual-model
- renderer version: 1
- model id: visual-perception-visual-model
- model revision: 1
- expression id: ast:visual-perception:expression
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
      - case-1: A left-bright edge
      - case-2: Add the same offset
      - case-3: Reverse the order
      - case-4: Uniform brightness
      - case-5: Magnitude loses direction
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
  - Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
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
  - prompt: Which visual distinctions survive a chosen feature summary?
  - answer: Visual perception involves interpreting structured observations rather than merely counting brightness values. A two-pixel feature exercise separates a local difference from an average. It illustrates what a chosen representation preserves and discards, without asserting that this is a complete biological visual computation.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A left-bright edge
  - mapping: The features describe different properties of the same pair.
  - limitations: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
  - evidence kind: constructed_example
  - example ref: math:example:visual-perception:case-1
- Item:
  - context: Add the same offset
  - mapping: A feature can be invariant to one transformation while another feature records it.
  - limitations: Two-pixel arithmetic is not a complete account of vision, a clinical test, or evidence for a specific neural implementation. Noise, spatial context, illumination geometry, and learned interpretation are omitted.
  - evidence kind: constructed_example
  - example ref: math:example:visual-perception:case-2

## Source Refs

- source:local-completion:visual-perception

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:visual-perception. [Original offline authoring: Visual perception](). Locator: content/planning/local-systems-preparation-completion.json · visual-perception. Verification: Original offline-authored preparation guide. The local eight-book subject inventory supplies topic scope only. No external references, original pages, exact editions, historical records, or biological measurements were checked. Declared mathematical examples support only the stated toy models; independent subject and source review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
