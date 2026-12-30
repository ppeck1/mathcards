---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:injective-algebras", "id": "math:concept:injective-algebras", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:injective-algebras", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8acad147c02c9284ee160c969a1fc42c85d70747c331d66b3ed60dbc21358626"}, "purpose": "When can a map on an embedded algebra always extend to the larger one?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8acad147c02c9284ee160c969a1fc42c85d70747c331d66b3ed60dbc21358626", "status": "draft", "title": "Injective algebras", "topics": ["mathematics", "order-theory", "injective algebras"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Injective algebras

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:injective-algebras; revision 0.1.0-draft. Setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom. Expression: $h\circ i=f$. Conditions required for a defined value (a case may test their violation): The category for the worked extension rule is finite Boolean algebras. Embeddings are injective homomorphisms preserving the Boolean operations and bounds. The extension must exist; it need not be unique. Claims of injectivity in another algebra category require a separate theorem. Scope: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.

## Schema Version

0.1.0

## Id

math:concept:injective-algebras

## Slug

injective-algebras

## Type

concept

## Title

Injective algebras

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

- injective algebras

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

When can a map on an embedded algebra always extend to the larger one?

## Meaning

Injectivity is relative to a category and a class of embeddings. An object J is injective when every map A to J extends along every designated embedding A into B. Here the examples use finite Boolean algebras, injective Boolean homomorphisms, and maps preserving zero, one, and complement. The target is the two-element Boolean algebra.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:lattice-homomorphisms
  - math:concept:algebraic-structures
- depth:
  []

## Definition

- setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom.
- formal latex: h\circ i=f
- signature:
  - i: Boolean embedding of the coarse source algebra into the larger algebra
  - f: given Boolean homomorphism on the coarse source algebra
  - h: extending Boolean homomorphism to the two-element target
  - J: target algebra
  - Y: an element of the larger finite Boolean algebra B
  - X: an element of the source Boolean algebra A, or a target subset when an example explicitly evaluates a membership map on B
  - A: source finite Boolean algebra before an embedding
  - B: larger finite Boolean algebra receiving the embedding
  - h p: membership-at-p homomorphism on the two-point power set
  - h q: membership-at-q homomorphism on the two-point power set
- conditions:
  - The category for the worked extension rule is finite Boolean algebras.
  - Embeddings are injective homomorphisms preserving the Boolean operations and bounds.
  - The extension must exist; it need not be unique.
  - Claims of injectivity in another algebra category require a separate theorem.
- domain notes: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:injective-algebras

## Grammar

- pronunciation: Injective algebras
- expression latex: h\circ i=f
- formation rule: Injectivity is relative to a category and a class of embeddings. An object J is injective when every map A to J extends along every designated embedding A into B. Here the examples use finite Boolean algebras, injective Boolean homomorphisms, and maps preserving zero, one, and complement. The target is the two-element Boolean algebra.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: i
    - role: Boolean embedding of the coarse source algebra into the larger algebra
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: f
    - role: given Boolean homomorphism on the coarse source algebra
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h
    - role: extending Boolean homomorphism to the two-element target
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: J
    - role: target algebra
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: Y
    - role: an element of the larger finite Boolean algebra B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: X
    - role: an element of the source Boolean algebra A, or a target subset when an example explicitly evaluates a membership map on B
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: source finite Boolean algebra before an embedding
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: larger finite Boolean algebra receiving the embedding
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h_p
    - role: membership-at-p homomorphism on the two-point power set
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: h_q
    - role: membership-at-q homomorphism on the two-point power set
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:injective-algebras:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: h\circ i=f
      - scope ref: scope:injective-algebras
  - scopes:
    - Item:
      - id: scope:injective-algebras
      - kind: guidedConcept
      - domain condition: The category for the worked extension rule is finite Boolean algebras. Embeddings are injective homomorphisms preserving the Boolean operations and bounds. The extension must exist; it need not be unique. Claims of injectivity in another algebra category require a separate theorem.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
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
  - claim: A homomorphism from a finite Boolean algebra to two evaluates membership at one atom.
  - status: author-derived guided explanation; review pending
  - conditions: The category for the worked extension rule is finite Boolean algebras. Embeddings are injective homomorphisms preserving the Boolean operations and bounds. The extension must exist; it need not be unique. Claims of injectivity in another algebra category require a separate theorem.
  - derivation: f(X)=1\iff a\le X
- Item:
  - claim: Under an embedding, a coarse atom is a nonempty join of finer atoms; choose one b below its image.
  - status: author-derived guided explanation; review pending
  - conditions: The category for the worked extension rule is finite Boolean algebras. Embeddings are injective homomorphisms preserving the Boolean operations and bounds. The extension must exist; it need not be unique. Claims of injectivity in another algebra category require a separate theorem.
  - derivation: b\le i(a)
- Item:
  - claim: Membership at b agrees with the old test on every embedded coarse element.
  - status: author-derived guided explanation; review pending
  - conditions: The category for the worked extension rule is finite Boolean algebras. Embeddings are injective homomorphisms preserving the Boolean operations and bounds. The extension must exist; it need not be unique. Claims of injectivity in another algebra category require a separate theorem.
  - derivation: h(Y)=1\iff b\le Y,\quad h(i(X))=f(X)

## Examples

- Item:
  - id: math:example:injective-algebras:case-1
  - title: Extend the bounds into four elements
  - role: original_guided_example
  - question: Extend the bounds into four elements
  - setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom.
  - assumptions:
    - Use exactly the stated case givens: Embed {0,1} into the power set of {p,q}; f is the unique bounds-preserving map to two.
  - inputs:
    - description: Embed {0,1} into the power set of {p,q}; f is the unique bounds-preserving map to two.
  - steps:
    - Item:
      - index: 1
      - expression: h(X)=1\iff p\in X
      - reason: Check the two embedded source elements.
    - Item:
      - index: 2
      - expression: h(\varnothing)=0,\quad h(\{p,q\})=1
      - reason: Evaluation at p extends f.
  - result:
    - conclusion: h(\varnothing)=0,\quad h(\{p,q\})=1
  - interpretation: Evaluation at p extends f.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(\varnothing)=0,\quad h(\{p,q\})=1
  - limits: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The category for the worked extension rule is finite Boolean algebras.
    - Embeddings are injective homomorphisms preserving the Boolean operations and bounds.
    - The extension must exist; it need not be unique.
    - Claims of injectivity in another algebra category require a separate theorem.
- Item:
  - id: math:example:injective-algebras:case-2
  - title: The same extension need not be unique
  - role: original_guided_example
  - question: The same extension need not be unique
  - setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom.
  - assumptions:
    - Use exactly the stated case givens: Embed 0 as the empty set and 1 as {p, q}. For f fixing 0 and 1, compare extensions that test membership at p or q.
  - inputs:
    - description: Embed 0 as the empty set and 1 as {p, q}. For f fixing 0 and 1, compare extensions that test membership at p or q.
  - steps:
    - Item:
      - index: 1
      - expression: h_q(\{p\})=0,\quad h_p(\{p\})=1
      - reason: Compare their values outside the coarse embedded source.
    - Item:
      - index: 2
      - expression: h_q\circ i=f=h_p\circ i
      - reason: Two distinct extending maps show that injectivity does not demand uniqueness.
  - result:
    - conclusion: h_q\circ i=f=h_p\circ i
  - interpretation: Two distinct extending maps show that injectivity does not demand uniqueness.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h_q\circ i=f=h_p\circ i
  - limits: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The category for the worked extension rule is finite Boolean algebras.
    - Embeddings are injective homomorphisms preserving the Boolean operations and bounds.
    - The extension must exist; it need not be unique.
    - Claims of injectivity in another algebra category require a separate theorem.
- Item:
  - id: math:example:injective-algebras:case-3
  - title: Split one selected atom
  - role: original_guided_example
  - question: Split one selected atom
  - setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom.
  - assumptions:
    - Use exactly the stated case givens: A has atoms a,b; B has atoms a1,a2,b1. Embed a as {a1,a2} and b as {b1}; f selects a.
  - inputs:
    - description: A has atoms a,b; B has atoms a1,a2,b1. Embed a as {a1,a2} and b as {b1}; f selects a.
  - steps:
    - Item:
      - index: 1
      - expression: h(X)=1\iff a_1\in X
      - reason: Check the two source atoms and then unions.
    - Item:
      - index: 2
      - expression: h(i(a))=1,\quad h(i(b))=0
      - reason: Evaluation at a1 extends the coarse test selecting a.
  - result:
    - conclusion: h(i(a))=1,\quad h(i(b))=0
  - interpretation: Evaluation at a1 extends the coarse test selecting a.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(i(a))=1,\quad h(i(b))=0
  - limits: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The category for the worked extension rule is finite Boolean algebras.
    - Embeddings are injective homomorphisms preserving the Boolean operations and bounds.
    - The extension must exist; it need not be unique.
    - Claims of injectivity in another algebra category require a separate theorem.
- Item:
  - id: math:example:injective-algebras:case-4
  - title: Choose the other refinement
  - role: original_guided_example
  - question: Choose the other refinement
  - setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom.
  - assumptions:
    - Use exactly the stated case givens: Embed atoms a and b as {a1, a2} and {b1}. The test f selects a. Check the extension that tests membership at a2.
  - inputs:
    - description: Embed atoms a and b as {a1, a2} and {b1}. The test f selects a. Check the extension that tests membership at a2.
  - steps:
    - Item:
      - index: 1
      - expression: h(X)=1\iff a_2\in X
      - reason: The fine atom still lies beneath the selected coarse atom.
    - Item:
      - index: 2
      - expression: h(i(a))=1,\quad h(i(b))=0
      - reason: A different fine atom gives another valid extension.
  - result:
    - conclusion: h(i(a))=1,\quad h(i(b))=0
  - interpretation: A different fine atom gives another valid extension.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(i(a))=1,\quad h(i(b))=0
  - limits: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The category for the worked extension rule is finite Boolean algebras.
    - Embeddings are injective homomorphisms preserving the Boolean operations and bounds.
    - The extension must exist; it need not be unique.
    - Claims of injectivity in another algebra category require a separate theorem.
- Item:
  - id: math:example:injective-algebras:case-5
  - title: Select the unsplit atom
  - role: original_guided_example
  - question: Select the unsplit atom
  - setting: A binary permission test is already defined on a coarse Boolean menu. A larger menu splits a basic permission into finer atoms; extend the test by selecting one finer atom beneath the previously selected coarse atom.
  - assumptions:
    - Use exactly the stated case givens: Embed atoms a and b as {a1, a2} and {b1}. The test f selects b. Find an extension of f.
  - inputs:
    - description: Embed atoms a and b as {a1, a2} and {b1}. The test f selects b. Find an extension of f.
  - steps:
    - Item:
      - index: 1
      - expression: h(X)=1\iff b_1\in X
      - reason: Choose a fine atom below the image of the newly selected coarse atom.
    - Item:
      - index: 2
      - expression: h(i(a))=0,\quad h(i(b))=1
      - reason: The b1 evaluation extends this different given map.
  - result:
    - conclusion: h(i(a))=0,\quad h(i(b))=1
  - interpretation: The b1 evaluation extends this different given map.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(i(a))=0,\quad h(i(b))=1
  - limits: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The category for the worked extension rule is finite Boolean algebras.
    - Embeddings are injective homomorphisms preserving the Boolean operations and bounds.
    - The extension must exist; it need not be unique.
    - Claims of injectivity in another algebra category require a separate theorem.

## Glossary

- Item:
  - id: local-injective-algebras-injective-object
  - title: Injective object
  - definition: An object with the stated map-extension property relative to a category and embeddings.
  - example: The two-element Boolean algebra has the described extension property for finite Boolean embeddings.
  - symbols:
    []
- Item:
  - id: local-injective-algebras-embedding
  - title: Embedding
  - definition: An injective structure-preserving map in the specified algebraic category.
  - example: A coarse Boolean atom can map to the join of two finer atoms.
  - symbols:
    []
- Item:
  - id: local-injective-algebras-atom-of-a-boolean-algebra
  - title: Atom of a Boolean algebra
  - definition: A minimal nonzero element.
  - example: Singleton subsets are the atoms of a finite power-set algebra.
  - symbols:
    []
- Item:
  - id: local-injective-algebras-extension-of-a-map
  - title: Extension of a map
  - definition: A map on a larger object agreeing with the old map after the specified embedding.
  - example: h extends f when h composed with i equals f.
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
  - target: math:concept:lattice-homomorphisms
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:algebraic-structures
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:injective-algebras
- renderer id: injective-algebras-visual-model
- renderer version: 1
- model id: injective-algebras-visual-model
- model revision: 1
- expression id: ast:injective-algebras:expression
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
      - case-1: Extend the bounds into four elements
      - case-2: The same extension need not be unique
      - case-3: Split one selected atom
      - case-4: Choose the other refinement
      - case-5: Select the unsplit atom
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
  - The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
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
  - prompt: When can a map on an embedded algebra always extend to the larger one?
  - answer: Injectivity is relative to a category and a class of embeddings. An object J is injective when every map A to J extends along every designated embedding A into B. Here the examples use finite Boolean algebras, injective Boolean homomorphisms, and maps preserving zero, one, and complement. The target is the two-element Boolean algebra.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Extend the bounds into four elements
  - mapping: Evaluation at p extends f.
  - limitations: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
  - evidence kind: constructed_example
  - example ref: math:example:injective-algebras:case-1
- Item:
  - context: The same extension need not be unique
  - mapping: Two distinct extending maps show that injectivity does not demand uniqueness.
  - limitations: The finite atom-selection argument does not classify injective objects in arbitrary lattice or algebra categories and does not claim unique extensions.
  - evidence kind: constructed_example
  - example ref: math:example:injective-algebras:case-2

## Source Refs

- source:local-completion:injective-algebras

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:injective-algebras. [Original offline authoring: Injective algebras](). Locator: content/planning/local-math-completion.json · injective-algebras. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
