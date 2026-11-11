---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:free-lattices", "id": "math:concept:free-lattices", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:free-lattices", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "3ae80befa8e9fc0d6dbea3fd5f7138287ff55b69263704d4b06f7c25804a66da", "source_revision": "0.1.0-draft", "upstream_content_sha256": "b4e26b09062d86288877085e5948567877db53043d13723c4e14e9b8a4734c3d"}, "purpose": "How can generators obey only the laws required of every lattice?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "b4e26b09062d86288877085e5948567877db53043d13723c4e14e9b8a4734c3d", "status": "draft", "title": "Free lattices", "topics": ["mathematics", "order-theory", "free lattices"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Free lattices

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:free-lattices; revision 0.1.0-draft. Setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them. Expression: $h(a\wedge b)=h(a)\wedge h(b),\qquad h(a\vee b)=h(a)\vee h(b)$. Conditions required for a defined value (a case may test their violation): Use ordinary lattices with binary meet and join, without named bounds. The generator assignment has no imposed order relation. The unique extension is relative to the chosen target and assignment. Scope: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.

## Schema Version

0.1.0

## Id

math:concept:free-lattices

## Slug

free-lattices

## Type

concept

## Title

Free lattices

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

- free lattices

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

How can generators obey only the laws required of every lattice?

## Meaning

A free lattice on named generators admits every assignment of those generators into any lattice and extends it to one unique lattice homomorphism. This card uses the unbounded signature with meet and join only: there are no named zero and one constants. Its tiny examples make the extension property concrete.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:meet-join
  - math:concept:lattice-homomorphisms
- depth:
  []

## Definition

- setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them.
- formal latex: h(a\wedge b)=h(a)\wedge h(b),\qquad h(a\vee b)=h(a)\vee h(b)
- signature:
  - \wedge: lattice meet
  - \vee: lattice join
  - h: unique lattice homomorphism extending the chosen generator assignment
  - F: free lattice on the generator set in parentheses; F alone abbreviates the free lattice on a,b
- conditions:
  - Use ordinary lattices with binary meet and join, without named bounds.
  - The generator assignment has no imposed order relation.
  - The unique extension is relative to the chosen target and assignment.
- domain notes: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:free-lattices

## Grammar

- pronunciation: Free lattices
- expression latex: h(a\wedge b)=h(a)\wedge h(b),\qquad h(a\vee b)=h(a)\vee h(b)
- formation rule: A free lattice on named generators admits every assignment of those generators into any lattice and extends it to one unique lattice homomorphism. This card uses the unbounded signature with meet and join only: there are no named zero and one constants. Its tiny examples make the extension property concrete.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: \wedge
    - role: lattice meet
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee
    - role: lattice join
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h
    - role: unique lattice homomorphism extending the chosen generator assignment
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: F
    - role: free lattice on the generator set in parentheses; F alone abbreviates the free lattice on a,b
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:free-lattices:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: h(a\wedge b)=h(a)\wedge h(b),\qquad h(a\vee b)=h(a)\vee h(b)
      - scope ref: scope:free-lattices
  - scopes:
    - Item:
      - id: scope:free-lattices
      - kind: guidedConcept
      - domain condition: Use ordinary lattices with binary meet and join, without named bounds. The generator assignment has no imposed order relation. The unique extension is relative to the chosen target and assignment.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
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
  - claim: Start with a and b without an order requirement.
  - status: author-derived guided explanation; review pending
  - conditions: Use ordinary lattices with binary meet and join, without named bounds. The generator assignment has no imposed order relation. The unique extension is relative to the chosen target and assignment.
  - derivation: a,\ b
- Item:
  - claim: Two generators produce these four terms in the free unbounded lattice.
  - status: author-derived guided explanation; review pending
  - conditions: Use ordinary lattices with binary meet and join, without named bounds. The generator assignment has no imposed order relation. The unique extension is relative to the chosen target and assignment.
  - derivation: a\wedge b,\quad a,\quad b,\quad a\vee b
- Item:
  - claim: A generator assignment determines images of every term; target equalities may collapse terms.
  - status: author-derived guided explanation; review pending
  - conditions: Use ordinary lattices with binary meet and join, without named bounds. The generator assignment has no imposed order relation. The unique extension is relative to the chosen target and assignment.
  - derivation: h(a\vee(a\wedge b))=h(a)

## Examples

- Item:
  - id: math:example:free-lattices:case-1
  - title: One generator
  - role: original_guided_example
  - question: One generator
  - setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them.
  - assumptions:
    - Use exactly the stated case givens: Use the unbounded lattice signature on generator a.
  - inputs:
    - description: Use the unbounded lattice signature on generator a.
  - steps:
    - Item:
      - index: 1
      - expression: a\wedge a=a,\quad a\vee a=a
      - reason: Apply idempotence repeatedly.
    - Item:
      - index: 2
      - expression: F(\{a\})=\{a\}
      - reason: Every term reduces to a, whose chosen target image determines the unique homomorphism.
  - result:
    - conclusion: F(\{a\})=\{a\}
  - interpretation: Every term reduces to a, whose chosen target image determines the unique homomorphism.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: F(\{a\})=\{a\}
  - limits: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use ordinary lattices with binary meet and join, without named bounds.
    - The generator assignment has no imposed order relation.
    - The unique extension is relative to the chosen target and assignment.
- Item:
  - id: math:example:free-lattices:case-2
  - title: Two unconstrained generators
  - role: original_guided_example
  - question: Two unconstrained generators
  - setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them.
  - assumptions:
    - Use exactly the stated case givens: Use generators a,b in the unbounded lattice signature.
  - inputs:
    - description: Use generators a,b in the unbounded lattice signature.
  - steps:
    - Item:
      - index: 1
      - expression: a\wedge b\le a,b\le a\vee b
      - reason: Use absorption and lattice laws to reduce terms.
    - Item:
      - index: 2
      - expression: F(\{a,b\})=\{a\wedge b,a,b,a\vee b\}
      - reason: The four-element lattice is closed under meet and join, and the free generators remain distinct and incomparable.
  - result:
    - conclusion: F(\{a,b\})=\{a\wedge b,a,b,a\vee b\}
  - interpretation: The four-element lattice is closed under meet and join, and the free generators remain distinct and incomparable.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: F(\{a,b\})=\{a\wedge b,a,b,a\vee b\}
  - limits: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use ordinary lattices with binary meet and join, without named bounds.
    - The generator assignment has no imposed order relation.
    - The unique extension is relative to the chosen target and assignment.
- Item:
  - id: math:example:free-lattices:case-3
  - title: An ordered interpretation
  - role: original_guided_example
  - question: An ordered interpretation
  - setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them.
  - assumptions:
    - Use exactly the stated case givens: Map a to 0 and b to 1 in the two-element chain.
  - inputs:
    - description: Map a to 0 and b to 1 in the two-element chain.
  - steps:
    - Item:
      - index: 1
      - expression: h(a\wedge b)=0,\quad h(a\vee b)=1
      - reason: Evaluate minimum and maximum in the target chain.
    - Item:
      - index: 2
      - expression: h(F)=\{0,1\}
      - reason: An interpretation can identify the meet with one generator and join with the other.
  - result:
    - conclusion: h(F)=\{0,1\}
  - interpretation: An interpretation can identify the meet with one generator and join with the other.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(F)=\{0,1\}
  - limits: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use ordinary lattices with binary meet and join, without named bounds.
    - The generator assignment has no imposed order relation.
    - The unique extension is relative to the chosen target and assignment.
- Item:
  - id: math:example:free-lattices:case-4
  - title: An equal interpretation
  - role: original_guided_example
  - question: An equal interpretation
  - setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them.
  - assumptions:
    - Use exactly the stated case givens: Map both a and b to target element c.
  - inputs:
    - description: Map both a and b to target element c.
  - steps:
    - Item:
      - index: 1
      - expression: h(a\wedge b)=c\wedge c=c,\quad h(a\vee b)=c
      - reason: Apply target idempotence.
    - Item:
      - index: 2
      - expression: h(F)=\{c\}
      - reason: The extension collapses every free term without making the free lattice itself a singleton.
  - result:
    - conclusion: h(F)=\{c\}
  - interpretation: The extension collapses every free term without making the free lattice itself a singleton.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(F)=\{c\}
  - limits: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use ordinary lattices with binary meet and join, without named bounds.
    - The generator assignment has no imposed order relation.
    - The unique extension is relative to the chosen target and assignment.
- Item:
  - id: math:example:free-lattices:case-5
  - title: A set interpretation
  - role: original_guided_example
  - question: A set interpretation
  - setting: Two permissions are treated as independent generators. Rather than impose a special relationship, build every meet and join that the lattice laws require, then see how a chosen interpretation can identify some of them.
  - assumptions:
    - Use exactly the stated case givens: In the power-set lattice of {r,s,t}, set h(a)={r,s}, h(b)={s,t}.
  - inputs:
    - description: In the power-set lattice of {r,s,t}, set h(a)={r,s}, h(b)={s,t}.
  - steps:
    - Item:
      - index: 1
      - expression: h(a\wedge b)=\{s\},\quad h(a\vee b)=\{r,s,t\}
      - reason: Use intersection and union as target operations.
    - Item:
      - index: 2
      - expression: h(F)=\{\{s\},\{r,s\},\{s,t\},\{r,s,t\}\}
      - reason: Four distinct target sets realize all four free elements.
  - result:
    - conclusion: h(F)=\{\{s\},\{r,s\},\{s,t\},\{r,s,t\}\}
  - interpretation: Four distinct target sets realize all four free elements.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(F)=\{\{s\},\{r,s\},\{s,t\},\{r,s,t\}\}
  - limits: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Use ordinary lattices with binary meet and join, without named bounds.
    - The generator assignment has no imposed order relation.
    - The unique extension is relative to the chosen target and assignment.

## Glossary

- Item:
  - id: local-free-lattices-free-generator
  - title: Free generator
  - definition: A named input in a free object whose image may be chosen arbitrarily in a target of the specified class.
  - example: The target images of a and b can be any two lattice elements.
  - symbols:
    []
- Item:
  - id: local-free-lattices-universal-extension-property
  - title: Universal extension property
  - definition: Existence and uniqueness of an operation-preserving map extending every allowed generator assignment.
  - example: The images of a and b determine the images of their meet and join.
  - symbols:
    []
- Item:
  - id: local-free-lattices-unbounded-lattice-signature
  - title: Unbounded lattice signature
  - definition: A choice of operations containing binary meet and join without named zero or one constants.
  - example: A singleton can be the free lattice on one generator in this signature.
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
  - target: math:concept:meet-join
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:lattice-homomorphisms
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:free-lattices
- renderer id: free-lattices-visual-model
- renderer version: 1
- model id: free-lattices-visual-model
- model revision: 1
- expression id: ast:free-lattices:expression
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
      - case-1: One generator
      - case-2: Two unconstrained generators
      - case-3: An ordered interpretation
      - case-4: An equal interpretation
      - case-5: A set interpretation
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
  - No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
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
  - prompt: How can generators obey only the laws required of every lattice?
  - answer: A free lattice on named generators admits every assignment of those generators into any lattice and extends it to one unique lattice homomorphism. This card uses the unbounded signature with meet and join only: there are no named zero and one constants. Its tiny examples make the extension property concrete.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: One generator
  - mapping: Every term reduces to a, whose chosen target image determines the unique homomorphism.
  - limitations: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
  - evidence kind: constructed_example
  - example ref: math:example:free-lattices:case-1
- Item:
  - context: Two unconstrained generators
  - mapping: The four-element lattice is closed under meet and join, and the free generators remain distinct and incomparable.
  - limitations: No size formula for three or more generators is inferred. Adding named bounds changes the signature and the examples. Requiring distributivity can change the free object for larger generator sets; the one- and two-generator examples already are distributive.
  - evidence kind: constructed_example
  - example ref: math:example:free-lattices:case-2

## Source Refs

- source:local-completion:free-lattices

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:free-lattices. [Original offline authoring: Free lattices](). Locator: content/planning/local-math-completion.json · free-lattices. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
