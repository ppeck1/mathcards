---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:constant", "id": "math:concept:constant", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:constant", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b6d39efa1b9bd2b67ff7986251bd86de207bc9d4b37130c591aad3ad43b79741"}, "purpose": "Why does a longer workshop visit leave this entry fee unchanged?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b6d39efa1b9bd2b67ff7986251bd86de207bc9d4b37130c591aad3ad43b79741", "status": "draft", "title": "Constant values and a fixed fee", "topics": ["mathematics", "mathematical-language", "algebra", "constant"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Constant values and a fixed fee

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:constant; revision 0.1.0-draft. Setting: A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule. Expression: $f_c(x)=c,\quad y=f_c(x),\quad x\in[0,12],\ c\in[0,12]$. Conditions required for a defined value (a case may test their violation): The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits. Scope: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.

## Schema Version

0.1.0

## Id

math:concept:constant

## Slug

constant

## Type

concept

## Title

Constant values and a fixed fee

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-11T00:00:00Z

## Review

- mathematics: Original offline derivations with independent numeric fixtures; independent mathematical and teaching review pending.
- history: No origin or priority claims; external source review pending.
- interaction: Quantitative Geometry and Graph views with fixed scales and pinned comparisons; browser and phone review pending.

## Source Policy

Original offline explanations, fictional stories and code-native diagrams. No external-source verification or exact-edition book coverage is claimed.

## Aliases

- constant

## Branches

- mathematical-language
- algebra

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

Why does a longer workshop visit leave this entry fee unchanged?

## Meaning

A constant is held fixed in the stated setting. A constant function returns the same value at every input in its domain. Here the workshop entry fee c stays fixed while the visit input x changes. Editing c chooses another constant function; it does not make the old function depend on x.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:variables
  - math:concept:function
- depth:
  []

## Definition

- setting: A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.
- formal latex: f_c(x)=c,\quad y=f_c(x),\quad x\in[0,12],\ c\in[0,12]
- signature:
  - x: Visit length, a live input in hours
  - c: Fixed fee for the selected rule, in fictional credits
  - y: Entry fee returned by the selected constant function
- conditions:
  - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- domain notes: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- proof status: Bounded original mathematical derivation; independent numeric fixtures do not certify the general subject.
- source refs:
  - source:essential-number:constant

## Grammar

- pronunciation: Constant values and a fixed fee
- expression latex: f_c(x)=c,\quad y=f_c(x),\quad x\in[0,12],\ c\in[0,12]
- formation rule: A constant is held fixed in the stated setting. A constant function returns the same value at every input in its domain. Here the workshop entry fee c stays fixed while the visit input x changes. Editing c chooses another constant function; it does not make the old function depend on x.
- precedence: Use the selected rule and declared input domain; powers precede multiplication and addition.
- symbols:
  - Item:
    - token: x
    - role: Visit length, a live input in hours
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: c
    - role: Fixed fee for the selected rule, in fictional credits
    - type: Declared count, real quantity or evaluated numeric result
  - Item:
    - token: y
    - role: Entry fee returned by the selected constant function
    - type: Declared count, real quantity or evaluated numeric result
- ast:
  - id: ast:constant:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:x
      - kind: variable
      - type: Real input
      - symbol: x
      - scope ref: scope:constant
    - Item:
      - id: n:c
      - kind: variable
      - type: Real input
      - symbol: c
      - scope ref: scope:constant
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Curried bounded numerical rule
      - ref: f_c(x)=c,\quad y=f_c(x),\quad x\in[0,12],\ c\in[0,12]
    - Item:
      - id: n:bound-x
      - kind: apply
      - type: Partially specified numerical rule
      - function: n:rule
      - argument: n:x
    - Item:
      - id: n:output
      - kind: apply
      - type: Selected numeric result
      - function: n:bound-x
      - argument: n:c
  - scopes:
    - Item:
      - id: scope:constant
      - kind: modelExpression
      - free variables:
        - x
        - c
      - domain condition: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- parse errors:
  - Item:
    - input: An input outside the stated model
    - status: invalid_parameters
    - reason: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- ast coverage: Curried typed application of every actual model input; the numerical evaluator implements the stated bounded rule.
- output symbol bindings:
  - x: x
  - c: c
  - y: output

## Properties

- Item:
  - claim: Input independence
  - conditions: For one selected c, changing the permitted input leaves the output unchanged.
  - derivation: f_c(x_1)=c=f_c(x_2)
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:constant:case-1
- Item:
  - claim: A parameter selects a rule
  - conditions: Changing c changes the function chosen for the experiment.
  - derivation: f_6(2)=6,\quad f_9(2)=9
  - status: Original exact algebra or definition under the stated conditions; independent review pending.
  - example ref: math:example:constant:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Review independent mathematical sources before adding historical or exact-edition claims.
- reader text: Original offline introduction; no historical priority assertions.

## Examples

- Item:
  - id: math:example:constant:case-1
  - title: A short workshop visit
  - role: original_applied_model
  - question: A short workshop visit
  - setting: A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.
  - assumptions:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - inputs:
    - x: 2
    - c: 6
  - steps:
    - Item:
      - index: 1
      - expression: f_6(x)=6
      - reason: Select the declared six-credit entry rule.
    - Item:
      - index: 2
      - expression: f_6(2)=6
      - reason: The visit input is permitted, and the fee has no usage term.
  - result:
    - exact: 6 credits
  - interpretation: Two hours of permitted use receives the selected fixed entry fee.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 6
  - limits: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - preset:
    - x: 2
    - c: 6
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- Item:
  - id: math:example:constant:case-2
  - title: A longer visit, the same rule
  - role: original_applied_model
  - question: A longer visit, the same rule
  - setting: A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.
  - assumptions:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - inputs:
    - x: 9
    - c: 6
  - steps:
    - Item:
      - index: 1
      - expression: f_6(9)=6
      - reason: Use the same fixed fee at a different input.
    - Item:
      - index: 2
      - expression: f_6(9)-f_6(2)=0
      - reason: Compare the two outputs under one rule.
  - result:
    - exact: 6 credits
  - interpretation: Seven more visit hours do not change this stipulated entry charge.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 6
  - limits: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - preset:
    - x: 9
    - c: 6
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- Item:
  - id: math:example:constant:case-3
  - title: A different fee schedule
  - role: original_applied_model
  - question: A different fee schedule
  - setting: A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.
  - assumptions:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - inputs:
    - x: 2
    - c: 9
  - steps:
    - Item:
      - index: 1
      - expression: c=9
      - reason: Select a different constant-rule parameter.
    - Item:
      - index: 2
      - expression: f_9(2)=9
      - reason: Evaluate the newly selected rule.
  - result:
    - exact: 9 credits
  - interpretation: The changed fee comes from a changed rule, rather than a longer visit.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 9
  - limits: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - preset:
    - x: 2
    - c: 9
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- Item:
  - id: math:example:constant:case-4
  - title: A free-entry day
  - role: original_applied_model
  - question: A free-entry day
  - setting: A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.
  - assumptions:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - inputs:
    - x: 12
    - c: 0
  - steps:
    - Item:
      - index: 1
      - expression: f_0(x)=0
      - reason: Zero is a valid constant fee.
    - Item:
      - index: 2
      - expression: f_0(12)=0
      - reason: The longest permitted visit still has zero charge.
  - result:
    - exact: 0 credits
  - interpretation: A zero constant function remains a function.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 0
  - limits: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - preset:
    - x: 12
    - c: 0
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- Item:
  - id: math:example:constant:case-5
  - title: At entry time
  - role: original_applied_model
  - question: At entry time
  - setting: A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.
  - assumptions:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - inputs:
    - x: 0
    - c: 12
  - steps:
    - Item:
      - index: 1
      - expression: x=0\in[0,12]
      - reason: The chosen model includes the moment of entry.
    - Item:
      - index: 2
      - expression: f_{12}(0)=12
      - reason: An entry fee applies once without waiting for elapsed use.
  - result:
    - exact: 12 credits
  - interpretation: This charge is for entry, under the stated model, and is not proportional to elapsed time.
  - independent check:
    - method: Independent Python integer enumeration or high-precision expanded arithmetic under the declared model.
    - expected: Independent numeric result: 12
  - limits: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - preset:
    - x: 0
    - c: 12
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent teaching and source review pending
    - external source refs:
      []
  - conditions to check:
    - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.

## Glossary

- Item:
  - id: essential-number-constant-constant-function
  - title: Constant function
  - definition: A function with the same output for every input in its declared domain.
  - example: The workshop fee stays six credits for visits of two or nine hours.
  - symbols:
    []
- Item:
  - id: essential-number-constant-rule-parameter
  - title: Rule parameter
  - definition: A value selecting one member of a family of rules, held fixed while that member is evaluated.
  - example: Choosing a fee of nine selects a different rule from a fee of six.
  - symbols:
    []
- Item:
  - id: essential-number-constant-input-independence
  - title: Input independence
  - definition: The property that a result does not change when one specified input varies while the rule is fixed.
  - example: Moving the visit marker does not move the fixed fee bar.
  - symbols:
    []

## Representations

- Item:
  - kind: geometry
  - description: Actual measured marks share the story quantities on fixed scales.
- Item:
  - kind: graph
  - description: The complete selected bounded rule and pinned rule use fixed axes; whole domains are discrete dots.

## Connections

- Item:
  - target: math:concept:variables
  - type: uses_definition
  - conditions: Use the linked lesson under its own stated conditions.
  - reason: Preparation for the quantities and notation used in this lesson.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []
- Item:
  - target: math:concept:function
  - type: uses_definition
  - conditions: Use the linked lesson under its own stated conditions.
  - reason: Preparation for the quantities and notation used in this lesson.
  - target status: available
  - evidence status: editorial mathematical link
  - source refs:
    []

## Interactive

- component id: component:constant
- renderer id: constant-visual-model
- renderer version: 1
- model id: constant-visual-model
- model revision: 1
- expression id: ast:constant:expression
- interaction status: implemented
- description: A community workshop charges one entry fee c for any permitted visit length x. Move the visit length while keeping that fee fixed. Editing c selects a different pricing rule.
- controls:
  - Item:
    - id: x
    - type: number
    - default: 4
    - min: 0
    - max: 12
    - step: 0.25
  - Item:
    - id: c
    - type: number
    - default: 6
    - min: 0
    - max: 12
    - step: 0.25
- expected cases:
  - Item:
    - input:
      - x: 4
      - c: 6
    - status: valid
    - output: 6
  - Item:
    - input:
      - x: 2
      - c: 6
    - status: valid
    - output: 6
  - Item:
    - input:
      - x: 9
      - c: 6
    - status: valid
    - output: 6
  - Item:
    - input:
      - x: 2
      - c: 9
    - status: valid
    - output: 9
  - Item:
    - input:
      - x: 12
      - c: 0
    - status: valid
    - output: 0
  - Item:
    - input:
      - x: 0
      - c: 12
    - status: valid
    - output: 12
  - Item:
    - input:
      - x: 0
      - c: 6
    - status: valid
    - output: 6
  - Item:
    - input:
      - x: 12
      - c: 6
    - status: valid
    - output: 6
  - Item:
    - input:
      - x: -1
      - c: 6
    - status: invalid_parameters
  - Item:
    - input:
      - x: 13
      - c: 6
    - status: invalid_parameters
  - Item:
    - input:
      - x: true
      - c: 6
    - status: invalid_parameters
  - Item:
    - input:
      - x: 2
      - c: 6
    - status: invalid_parameters
  - Item:
    - input:
      - x: null
      - c: 6
    - status: invalid_parameters
  - Item:
    - input:
      - x: 4
      - c: 0
    - status: valid
    - output: 0
  - Item:
    - input:
      - x: 4
      - c: 12
    - status: valid
    - output: 12
  - Item:
    - input:
      - x: 4
      - c: -1
    - status: invalid_parameters
  - Item:
    - input:
      - x: 4
      - c: 13
    - status: invalid_parameters
  - Item:
    - input:
      - x: 4
      - c: true
    - status: invalid_parameters
  - Item:
    - input:
      - x: 4
      - c: 2
    - status: invalid_parameters
  - Item:
    - input:
      - x: 4
      - c: null
    - status: invalid_parameters
- invariants:
  - The plotted axes remain fixed for every valid input and pinned value.
  - Computed output agrees with the declared exact rule up to stated floating precision.
- limits:
  - The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
- fallback: Read the values, calculation, fixed-scale descriptions and five worked examples without animation.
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
  - prompt: Why does a longer workshop visit leave this entry fee unchanged?
  - answer: The chosen entry fee applies once. Moving the visit input changes the hour marker, while the measured credit bar stays fixed. Editing the fee chooses another rule.

## Applications

- Item:
  - context: A short workshop visit
  - mapping: Two hours of permitted use receives the selected fixed entry fee.
  - limitations: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - evidence kind: constructed_example
  - example ref: math:example:constant:case-1
- Item:
  - context: A longer visit, the same rule
  - mapping: Seven more visit hours do not change this stipulated entry charge.
  - limitations: The visit is 0–12 hours and the fee is 0–12 fictional credits. This stipulated entry fee has no usage charge. A constant is fixed within the chosen experiment; the fee control selects another experiment. The two rulers measure different quantities: hours and credits.
  - evidence kind: constructed_example
  - example ref: math:example:constant:case-2

## Source Refs

- source:essential-number:constant

## Review Gaps

- Independent source and teaching review remains pending.
- Compact static proofs do not replace browser, keyboard, assistive-technology or phone review.

## Change Log

- Dedicated local quantitative lesson with exact domain checks, connected story quantities and Geometry/Graph views.

## Referenced source registry

- Source ID: source:essential-number:constant. [Original offline lesson: Constant values and a fixed fee](). Locator: content/cards/constant.json; src/essential-number.js; tools/essential_number_reference.py. Verification: unverified-offline; original author derivations and independent numeric fixtures, not independent source verification. Rights: Original fictional scenarios, calculations and code-native diagrams. No external source material reproduced.
