---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:categorical-concepts", "id": "math:concept:categorical-concepts", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:categorical-concepts", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "fdcd37721aa9c1fc53bce604ac9628948d4765e299c5b5b7ecb72d2b8530142b", "source_revision": "0.1.0-draft", "upstream_content_sha256": "0df2de2544be3f596fbfb85db5e8091710580f02ae429f260661c332d418d6cc"}, "purpose": "What is shared by functions, ordered comparisons, and composable actions?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "0df2de2544be3f596fbfb85db5e8091710580f02ae429f260661c332d418d6cc", "status": "draft", "title": "Categorical concepts", "topics": ["mathematics", "algebra", "categorical concepts"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Categorical concepts

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:categorical-concepts; revision 0.1.0-draft. Setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels. Expression: $f:A\to B,\quad g:B\to C\implies g\circ f:A\to C$. Conditions required for a defined value (a case may test their violation): An arrow has a specified source and target. Composition requires the first arrow’s target to equal the second arrow’s source. Composition is associative and identities act on the appropriate sides. The category is named for each example; not every arrow is a set function. Scope: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.

## Schema Version

0.1.0

## Id

math:concept:categorical-concepts

## Slug

categorical-concepts

## Type

concept

## Title

Categorical concepts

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

- categorical concepts

## Branches

- algebra

## Expressive Job

- describe
- relate
- reason

## Purpose

What is shared by functions, ordered comparisons, and composable actions?

## Meaning

A category has objects and arrows with specified sources and targets. Composable arrows have an associative composition, and every object has an identity arrow. Arrows need not be functions between sets; an ordered set or a monoid can also supply categorical examples.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:function-composition
  - math:concept:relation
- depth:
  []

## Definition

- setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels.
- formal latex: f:A\to B,\quad g:B\to C\implies g\circ f:A\to C
- signature:
  - \circ: composition, with the right-hand arrow applied first
  - \mathrm{id} A: identity arrow at object A
  - \to: typed arrow in a category
- conditions:
  - An arrow has a specified source and target.
  - Composition requires the first arrow’s target to equal the second arrow’s source.
  - Composition is associative and identities act on the appropriate sides.
  - The category is named for each example; not every arrow is a set function.
- domain notes: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:categorical-concepts

## Grammar

- pronunciation: Categorical concepts
- expression latex: f:A\to B,\quad g:B\to C\implies g\circ f:A\to C
- formation rule: A category has objects and arrows with specified sources and targets. Composable arrows have an associative composition, and every object has an identity arrow. Arrows need not be functions between sets; an ordered set or a monoid can also supply categorical examples.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \circ
    - role: composition, with the right-hand arrow applied first
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \mathrm{id}_A
    - role: identity arrow at object A
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \to
    - role: typed arrow in a category
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:categorical-concepts:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: f:A\to B,\quad g:B\to C\implies g\circ f:A\to C
      - scope ref: scope:categorical-concepts
  - scopes:
    - Item:
      - id: scope:categorical-concepts
      - kind: guidedConcept
      - domain condition: An arrow has a specified source and target. Composition requires the first arrow’s target to equal the second arrow’s source. Composition is associative and identities act on the appropriate sides. The category is named for each example; not every arrow is a set function.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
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
  - claim: The output type of f matches the input type of g.
  - status: author-derived guided explanation; review pending
  - conditions: An arrow has a specified source and target. Composition requires the first arrow’s target to equal the second arrow’s source. Composition is associative and identities act on the appropriate sides. The category is named for each example; not every arrow is a set function.
  - derivation: A\xrightarrow{f}B\xrightarrow{g}C
- Item:
  - claim: For real functions f(x)=x+1 and g(y)=2y, apply f first.
  - status: author-derived guided explanation; review pending
  - conditions: An arrow has a specified source and target. Composition requires the first arrow’s target to equal the second arrow’s source. Composition is associative and identities act on the appropriate sides. The category is named for each example; not every arrow is a set function.
  - derivation: (g\circ f)(x)=2(x+1)
- Item:
  - claim: Doing nothing before or after a compatible arrow leaves it unchanged.
  - status: author-derived guided explanation; review pending
  - conditions: An arrow has a specified source and target. Composition requires the first arrow’s target to equal the second arrow’s source. Composition is associative and identities act on the appropriate sides. The category is named for each example; not every arrow is a set function.
  - derivation: \mathrm{id}_B\circ f=f=f\circ\mathrm{id}_A

## Examples

- Item:
  - id: math:example:categorical-concepts:case-1
  - title: Compose two functions
  - role: original_guided_example
  - question: Compose two functions
  - setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels.
  - assumptions:
    - Use exactly the stated case givens: In the category of sets, use f(x)=x+1 and g(y)=2y on real numbers.
  - inputs:
    - description: In the category of sets, use f(x)=x+1 and g(y)=2y on real numbers.
  - steps:
    - Item:
      - index: 1
      - expression: (g\circ f)(3)=g(4)=8
      - reason: Substitute the intermediate output into g.
    - Item:
      - index: 2
      - expression: (g\circ f)(x)=2x+2
      - reason: The right-hand function is applied first.
  - result:
    - conclusion: (g\circ f)(x)=2x+2
  - interpretation: The right-hand function is applied first.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (g\circ f)(x)=2x+2
  - limits: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An arrow has a specified source and target.
    - Composition requires the first arrow’s target to equal the second arrow’s source.
    - Composition is associative and identities act on the appropriate sides.
    - The category is named for each example; not every arrow is a set function.
- Item:
  - id: math:example:categorical-concepts:case-2
  - title: Use the correct identity
  - role: original_guided_example
  - question: Use the correct identity
  - setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels.
  - assumptions:
    - Use exactly the stated case givens: For f:{1,2}->{a,b} with f(1)=a and f(2)=b.
  - inputs:
    - description: For f:{1,2}->{a,b} with f(1)=a and f(2)=b.
  - steps:
    - Item:
      - index: 1
      - expression: (\mathrm{id}_{\{a,b\}}\circ f)(1)=a,\quad(f\circ\mathrm{id}_{\{1,2\}})(2)=b
      - reason: Apply each identity on its own object.
    - Item:
      - index: 2
      - expression: \mathrm{id}_{\{a,b\}}\circ f=f=f\circ\mathrm{id}_{\{1,2\}}
      - reason: Source and target identities have different types even when they play the same role.
  - result:
    - conclusion: \mathrm{id}_{\{a,b\}}\circ f=f=f\circ\mathrm{id}_{\{1,2\}}
  - interpretation: Source and target identities have different types even when they play the same role.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \mathrm{id}_{\{a,b\}}\circ f=f=f\circ\mathrm{id}_{\{1,2\}}
  - limits: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An arrow has a specified source and target.
    - Composition requires the first arrow’s target to equal the second arrow’s source.
    - Composition is associative and identities act on the appropriate sides.
    - The category is named for each example; not every arrow is a set function.
- Item:
  - id: math:example:categorical-concepts:case-3
  - title: An ordered-set category
  - role: original_guided_example
  - question: An ordered-set category
  - setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels.
  - assumptions:
    - Use exactly the stated case givens: Objects are 1,2,3; there is one arrow x->y exactly when x <= y.
  - inputs:
    - description: Objects are 1,2,3; there is one arrow x->y exactly when x <= y.
  - steps:
    - Item:
      - index: 1
      - expression: 1\le2,\quad2\le3\implies1\le3
      - reason: Read arrows as ordered comparisons.
    - Item:
      - index: 2
      - expression: (2\to3)\circ(1\to2)=(1\to3)
      - reason: Transitivity supplies composition and reflexivity supplies identities.
  - result:
    - conclusion: (2\to3)\circ(1\to2)=(1\to3)
  - interpretation: Transitivity supplies composition and reflexivity supplies identities.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (2\to3)\circ(1\to2)=(1\to3)
  - limits: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An arrow has a specified source and target.
    - Composition requires the first arrow’s target to equal the second arrow’s source.
    - Composition is associative and identities act on the appropriate sides.
    - The category is named for each example; not every arrow is a set function.
- Item:
  - id: math:example:categorical-concepts:case-4
  - title: A one-object category
  - role: original_guided_example
  - question: A one-object category
  - setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels.
  - assumptions:
    - Use exactly the stated case givens: A single object has arrows e,t with multiplication t composed with t = e.
  - inputs:
    - description: A single object has arrows e,t with multiplication t composed with t = e.
  - steps:
    - Item:
      - index: 1
      - expression: t\circ e=t=e\circ t,\quad t\circ t=e
      - reason: Use its identity and multiplication table.
    - Item:
      - index: 2
      - expression: \text{this is a one-object category}
      - reason: The two-element group gives associative arrow composition.
  - result:
    - conclusion: \text{this is a one-object category}
  - interpretation: The two-element group gives associative arrow composition.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: \text{this is a one-object category}
  - limits: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An arrow has a specified source and target.
    - Composition requires the first arrow’s target to equal the second arrow’s source.
    - Composition is associative and identities act on the appropriate sides.
    - The category is named for each example; not every arrow is a set function.
- Item:
  - id: math:example:categorical-concepts:case-5
  - title: An invertible arrow
  - role: original_guided_example
  - question: An invertible arrow
  - setting: A processing chain changes an input in two stages. Record the intermediate type, compose only compatible stages, and then compare this chain with a hierarchy of ordered levels.
  - assumptions:
    - Use exactly the stated case givens: On set {0,1}, f swaps 0 and 1.
  - inputs:
    - description: On set {0,1}, f swaps 0 and 1.
  - steps:
    - Item:
      - index: 1
      - expression: f(f(0))=0,\quad f(f(1))=1
      - reason: Check both elements of the set.
    - Item:
      - index: 2
      - expression: f\circ f=\mathrm{id}_{\{0,1\}}
      - reason: The swap is an isomorphism whose inverse is itself.
  - result:
    - conclusion: f\circ f=\mathrm{id}_{\{0,1\}}
  - interpretation: The swap is an isomorphism whose inverse is itself.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: f\circ f=\mathrm{id}_{\{0,1\}}
  - limits: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - An arrow has a specified source and target.
    - Composition requires the first arrow’s target to equal the second arrow’s source.
    - Composition is associative and identities act on the appropriate sides.
    - The category is named for each example; not every arrow is a set function.

## Glossary

- Item:
  - id: local-categorical-concepts-morphism
  - title: Morphism
  - definition: An arrow with a specified source and target in a category.
  - example: A set function is a morphism in the category of sets.
  - symbols:
    []
- Item:
  - id: local-categorical-concepts-identity-arrow
  - title: Identity arrow
  - definition: The arrow at an object that leaves compatible compositions unchanged.
  - example: The identity function sends each element to itself.
  - symbols:
    []
- Item:
  - id: local-categorical-concepts-categorical-composition
  - title: Categorical composition
  - definition: The category’s associative operation combining compatible arrows.
  - example: A comparison 1→2 followed by 2→3 composes to 1→3.
  - symbols:
    []
- Item:
  - id: local-categorical-concepts-isomorphism
  - title: Isomorphism
  - definition: An arrow having an inverse arrow on both sides.
  - example: A two-element swap is its own inverse.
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
  - target: math:concept:function-composition
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:relation
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:categorical-concepts
- renderer id: categorical-concepts-visual-model
- renderer version: 1
- model id: categorical-concepts-visual-model
- model revision: 1
- expression id: ast:categorical-concepts:expression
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
      - case-1: Compose two functions
      - case-2: Use the correct identity
      - case-3: An ordered-set category
      - case-4: A one-object category
      - case-5: An invertible arrow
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
  - These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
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
  - prompt: What is shared by functions, ordered comparisons, and composable actions?
  - answer: A category has objects and arrows with specified sources and targets. Composable arrows have an associative composition, and every object has an identity arrow. Arrows need not be functions between sets; an ordered set or a monoid can also supply categorical examples.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Compose two functions
  - mapping: The right-hand function is applied first.
  - limitations: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
  - evidence kind: constructed_example
  - example ref: math:example:categorical-concepts:case-1
- Item:
  - context: Use the correct identity
  - mapping: Source and target identities have different types even when they play the same role.
  - limitations: These examples establish elementary categorical data, not a theory of functors, natural transformations, or universal constructions in every category.
  - evidence kind: constructed_example
  - example ref: math:example:categorical-concepts:case-2

## Source Refs

- source:local-completion:categorical-concepts

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:categorical-concepts. [Original offline authoring: Categorical concepts](). Locator: content/planning/local-math-completion.json · categorical-concepts. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
