---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:greek-letters", "id": "math:concept:greek-letters", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:greek-letters", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "e984610d958fcf0f846659651985814aeb8e77d1f6f2f6e3398173cd2a413b00"}, "purpose": "Can the shape and case of a Greek letter help me read a formula?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "e984610d958fcf0f846659651985814aeb8e77d1f6f2f6e3398173cd2a413b00", "status": "draft", "title": "Greek letters", "topics": ["mathematics", "mathematical-language", "greek letters"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Greek letters

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:greek-letters; revision 0.1.0-draft. Setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation. Expression: $\alpha=\pi/3,\qquad\mu=(2+4+6)/3,\qquad\Delta x=x_1-x_0$. Conditions required for a defined value (a case may test their violation): A familiar usage does not force that meaning in every subject. Case and mathematical placement matter. All angles in these calculations use radians. Scope: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.

## Schema Version

0.1.0

## Id

math:concept:greek-letters

## Slug

greek-letters

## Type

concept

## Title

Greek letters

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

- greek letters

## Branches

- mathematical-language

## Expressive Job

- describe
- relate
- reason

## Purpose

Can the shape and case of a Greek letter help me read a formula?

## Meaning

Greek letters are names available for mathematical quantities, just as Latin letters are. Their roles are declared locally. Uppercase and lowercase forms can denote different objects, and a summation operator has a role distinct from an ordinary named variable.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:variables
- depth:
  []

## Definition

- setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation.
- formal latex: \alpha=\pi/3,\qquad\mu=(2+4+6)/3,\qquad\Delta x=x_1-x_0
- signature:
  - \alpha: angle in the example
  - \mu: arithmetic mean here
  - \Delta: finite-change prefix here
  - \delta: positive tolerance here
  - \Sigma: uppercase Greek letter sigma
  - \sum: summation operator
- conditions:
  - A familiar usage does not force that meaning in every subject.
  - Case and mathematical placement matter.
  - All angles in these calculations use radians.
- domain notes: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:greek-letters

## Grammar

- pronunciation: Greek letters
- expression latex: \alpha=\pi/3,\qquad\mu=(2+4+6)/3,\qquad\Delta x=x_1-x_0
- formation rule: Greek letters are names available for mathematical quantities, just as Latin letters are. Their roles are declared locally. Uppercase and lowercase forms can denote different objects, and a summation operator has a role distinct from an ordinary named variable.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \alpha
    - role: angle in the example
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mu
    - role: arithmetic mean here
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Delta
    - role: finite-change prefix here
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \delta
    - role: positive tolerance here
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \Sigma
    - role: uppercase Greek letter sigma
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \sum
    - role: summation operator
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:greek-letters:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: \alpha=\pi/3,\qquad\mu=(2+4+6)/3,\qquad\Delta x=x_1-x_0
      - scope ref: scope:greek-letters
  - scopes:
    - Item:
      - id: scope:greek-letters
      - kind: guidedConcept
      - domain condition: A familiar usage does not force that meaning in every subject. Case and mathematical placement matter. All angles in these calculations use radians.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
- ast coverage: A declarative relation reference. No claim of executable parsing or numerical symbol binding.
- output symbol bindings:
  {}

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify primary sources and exact-edition coverage before adding history or priority assertions.
- reader text: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.

## Properties

- Item:
  - claim: Read alpha as the chosen angle, not as an unexplained decoration.
  - status: author-derived guided explanation; review pending
  - conditions: A familiar usage does not force that meaning in every subject. Case and mathematical placement matter. All angles in these calculations use radians.
  - derivation: \alpha=\pi/3
- Item:
  - claim: Mu names the mean of this particular list.
  - status: author-derived guided explanation; review pending
  - conditions: A familiar usage does not force that meaning in every subject. Case and mathematical placement matter. All angles in these calculations use radians.
  - derivation: \mu=(2+4+6)/3=4
- Item:
  - claim: Delta names a change, while the lowercase delta in this example is a positive tolerance.
  - status: author-derived guided explanation; review pending
  - conditions: A familiar usage does not force that meaning in every subject. Case and mathematical placement matter. All angles in these calculations use radians.
  - derivation: \Delta x=8-5=3,\quad\delta=0.1

## Examples

- Item:
  - id: math:example:greek-letters:case-1
  - title: An angle named alpha
  - role: original_guided_example
  - question: An angle named alpha
  - setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation.
  - assumptions:
    - Use exactly the stated case givens: An equilateral triangle has angle alpha.
  - inputs:
    - description: An equilateral triangle has angle alpha.
  - steps:
    - Item:
      - index: 1
      - expression: 3\alpha=\pi
      - reason: Divide the angle sum by three.
    - Item:
      - index: 2
      - expression: \alpha=\pi/3
      - reason: The letter names an angle; the equation determines its value.
  - result:
    - conclusion: \alpha=\pi/3
  - interpretation: The letter names an angle; the equation determines its value.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \alpha=\pi/3
  - limits: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A familiar usage does not force that meaning in every subject.
    - Case and mathematical placement matter.
    - All angles in these calculations use radians.
- Item:
  - id: math:example:greek-letters:case-2
  - title: A mean named mu
  - role: original_guided_example
  - question: A mean named mu
  - setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation.
  - assumptions:
    - Use exactly the stated case givens: Measurements are 2, 4, and 6.
  - inputs:
    - description: Measurements are 2, 4, and 6.
  - steps:
    - Item:
      - index: 1
      - expression: \mu=(2+4+6)/3
      - reason: Add then divide by the count.
    - Item:
      - index: 2
      - expression: \mu=4
      - reason: Mu is a name for the mean of these observations.
  - result:
    - conclusion: \mu=4
  - interpretation: Mu is a name for the mean of these observations.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \mu=4
  - limits: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A familiar usage does not force that meaning in every subject.
    - Case and mathematical placement matter.
    - All angles in these calculations use radians.
- Item:
  - id: math:example:greek-letters:case-3
  - title: Uppercase delta
  - role: original_guided_example
  - question: Uppercase delta
  - setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation.
  - assumptions:
    - Use exactly the stated case givens: A position changes from 5 to 8.
  - inputs:
    - description: A position changes from 5 to 8.
  - steps:
    - Item:
      - index: 1
      - expression: \Delta x=x_1-x_0=8-5
      - reason: Subtract initial position from final position.
    - Item:
      - index: 2
      - expression: \Delta x=3
      - reason: The uppercase prefix denotes a finite change in this convention.
  - result:
    - conclusion: \Delta x=3
  - interpretation: The uppercase prefix denotes a finite change in this convention.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \Delta x=3
  - limits: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A familiar usage does not force that meaning in every subject.
    - Case and mathematical placement matter.
    - All angles in these calculations use radians.
- Item:
  - id: math:example:greek-letters:case-4
  - title: Lowercase delta
  - role: original_guided_example
  - question: Lowercase delta
  - setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation.
  - assumptions:
    - Use exactly the stated case givens: A target is 2 and a permitted error is delta = 0.1; reading is 2.04.
  - inputs:
    - description: A target is 2 and a permitted error is delta = 0.1; reading is 2.04.
  - steps:
    - Item:
      - index: 1
      - expression: |2.04-2|=0.04<0.1
      - reason: Compare absolute error with the positive tolerance.
    - Item:
      - index: 2
      - expression: |2.04-2|<\delta
      - reason: The declared tolerance is satisfied.
  - result:
    - conclusion: |2.04-2|<\delta
  - interpretation: The declared tolerance is satisfied.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: |2.04-2|<\delta
  - limits: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A familiar usage does not force that meaning in every subject.
    - Case and mathematical placement matter.
    - All angles in these calculations use radians.
- Item:
  - id: math:example:greek-letters:case-5
  - title: Sigma and summation
  - role: original_guided_example
  - question: Sigma and summation
  - setting: A learner labels an angle, a mean, and a small change on a measurement sheet. The legend connects each unfamiliar letter to an ordinary description before calculation.
  - assumptions:
    - Use exactly the stated case givens: Add the three integers indexed 1 through 3.
  - inputs:
    - description: Add the three integers indexed 1 through 3.
  - steps:
    - Item:
      - index: 1
      - expression: \sum_{k=1}^{3}k=1+2+3
      - reason: Expand the indexed terms.
    - Item:
      - index: 2
      - expression: \sum_{k=1}^{3}k=6
      - reason: The large operator directs a sum; an ordinary capital letter would need its own definition.
  - result:
    - conclusion: \sum_{k=1}^{3}k=6
  - interpretation: The large operator directs a sum; an ordinary capital letter would need its own definition.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \sum_{k=1}^{3}k=6
  - limits: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - A familiar usage does not force that meaning in every subject.
    - Case and mathematical placement matter.
    - All angles in these calculations use radians.

## Glossary

- Item:
  - id: local-greek-letters-letter-case
  - title: Letter case
  - definition: The distinction between uppercase and lowercase letter forms.
  - example: Delta and delta can be written Δ and δ.
  - symbols:
    []
- Item:
  - id: local-greek-letters-local-role
  - title: Local role
  - definition: The meaning assigned to a symbol within a particular discussion.
  - example: Mu can name the mean here without being a universal definition of mu.
  - symbols:
    []
- Item:
  - id: local-greek-letters-operator-role
  - title: Operator role
  - definition: A use of a mark that instructs an operation on expressions.
  - example: The large summation sign directs addition over an index.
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
  - target: math:concept:variables
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:greek-letters
- renderer id: greek-letters-visual-model
- renderer version: 1
- model id: greek-letters-visual-model
- model revision: 1
- expression id: ast:greek-letters:expression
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
      - case-1: An angle named alpha
      - case-2: A mean named mu
      - case-3: Uppercase delta
      - case-4: Lowercase delta
      - case-5: Sigma and summation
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
  - This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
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
  - prompt: Can the shape and case of a Greek letter help me read a formula?
  - answer: Greek letters are names available for mathematical quantities, just as Latin letters are. Their roles are declared locally. Uppercase and lowercase forms can denote different objects, and a summation operator has a role distinct from an ordinary named variable.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: An angle named alpha
  - mapping: The letter names an angle; the equation determines its value.
  - limitations: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
  - evidence kind: constructed_example
  - example ref: math:example:greek-letters:case-1
- Item:
  - context: A mean named mu
  - mapping: Mu is a name for the mean of these observations.
  - limitations: This is a reading guide to selected letters, not a claim that each Greek letter has one universal mathematical meaning.
  - evidence kind: constructed_example
  - example ref: math:example:greek-letters:case-2

## Source Refs

- source:local-completion:greek-letters

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:greek-letters. [Original offline authoring: Greek letters](). Locator: content/planning/local-math-completion.json · greek-letters. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
