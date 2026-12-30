---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:lattice-homomorphisms", "id": "math:concept:lattice-homomorphisms", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:lattice-homomorphisms", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "5cb0affeceaeaab3652081762d2990a8ba190c77c3675183916fc36dc3d4960a"}, "purpose": "Which maps preserve the way two lattice elements combine?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "5cb0affeceaeaab3652081762d2990a8ba190c77c3675183916fc36dc3d4960a", "status": "draft", "title": "Lattice homomorphisms", "topics": ["mathematics", "order-theory", "lattice homomorphisms"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Lattice homomorphisms

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:lattice-homomorphisms; revision 0.1.0-draft. Setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer. Expression: $h(a\wedge b)=h(a)\wedge h(b),\quad h(a\vee b)=h(a)\vee h(b)$. Conditions required for a defined value (a case may test their violation): Meet and join on each side belong to their indicated lattices. Binary-operation preservation does not by itself impose bound preservation. A counterexample pair disproves homomorphism status. Scope: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.

## Schema Version

0.1.0

## Id

math:concept:lattice-homomorphisms

## Slug

lattice-homomorphisms

## Type

concept

## Title

Lattice homomorphisms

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

- lattice homomorphisms

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

Which maps preserve the way two lattice elements combine?

## Meaning

A lattice homomorphism preserves binary meet and binary join. It therefore preserves order, but an order-preserving map need not preserve both operations. Preserving zero and one is an additional requirement when working with bounded lattices and bound-preserving maps.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:meet-join
  - math:concept:function
- depth:
  []

## Definition

- setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer.
- formal latex: h(a\wedge b)=h(a)\wedge h(b),\quad h(a\vee b)=h(a)\vee h(b)
- signature:
  - h: candidate map between the stated source and target lattices
  - \wedge: meet in the relevant source or target
  - \vee: join in the relevant source or target
  - A: an input subset of {r,s} in the power-set homomorphism examples
  - B: a second input subset of {r,s} in the power-set examples
- conditions:
  - Meet and join on each side belong to their indicated lattices.
  - Binary-operation preservation does not by itself impose bound preservation.
  - A counterexample pair disproves homomorphism status.
- domain notes: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:lattice-homomorphisms

## Grammar

- pronunciation: Lattice homomorphisms
- expression latex: h(a\wedge b)=h(a)\wedge h(b),\quad h(a\vee b)=h(a)\vee h(b)
- formation rule: A lattice homomorphism preserves binary meet and binary join. It therefore preserves order, but an order-preserving map need not preserve both operations. Preserving zero and one is an additional requirement when working with bounded lattices and bound-preserving maps.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: h
    - role: candidate map between the stated source and target lattices
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \wedge
    - role: meet in the relevant source or target
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee
    - role: join in the relevant source or target
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: A
    - role: an input subset of {r,s} in the power-set homomorphism examples
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: B
    - role: a second input subset of {r,s} in the power-set examples
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:lattice-homomorphisms:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: h(a\wedge b)=h(a)\wedge h(b),\quad h(a\vee b)=h(a)\vee h(b)
      - scope ref: scope:lattice-homomorphisms
  - scopes:
    - Item:
      - id: scope:lattice-homomorphisms
      - kind: guidedConcept
      - domain condition: Meet and join on each side belong to their indicated lattices. Binary-operation preservation does not by itself impose bound preservation. A counterexample pair disproves homomorphism status.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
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
  - claim: Map a subset A of {r,s} to its intersection with {r}.
  - status: author-derived guided explanation; review pending
  - conditions: Meet and join on each side belong to their indicated lattices. Binary-operation preservation does not by itself impose bound preservation. A counterexample pair disproves homomorphism status.
  - derivation: h(A)=A\cap\{r\}
- Item:
  - claim: Distribution of intersection over union preserves join.
  - status: author-derived guided explanation; review pending
  - conditions: Meet and join on each side belong to their indicated lattices. Binary-operation preservation does not by itself impose bound preservation. A counterexample pair disproves homomorphism status.
  - derivation: h(A\cup B)=h(A)\cup h(B)
- Item:
  - claim: Intersection is preserved as well.
  - status: author-derived guided explanation; review pending
  - conditions: Meet and join on each side belong to their indicated lattices. Binary-operation preservation does not by itself impose bound preservation. A counterexample pair disproves homomorphism status.
  - derivation: h(A\cap B)=h(A)\cap h(B)

## Examples

- Item:
  - id: math:example:lattice-homomorphisms:case-1
  - title: Keep only r
  - role: original_guided_example
  - question: Keep only r
  - setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer.
  - assumptions:
    - Use exactly the stated case givens: Source is the power set of {r,s}; target is the power set of {r}.
  - inputs:
    - description: Source is the power set of {r,s}; target is the power set of {r}.
  - steps:
    - Item:
      - index: 1
      - expression: h(A)=A\cap\{r\}
      - reason: Use the set distributive and associative laws.
    - Item:
      - index: 2
      - expression: h(A\cup B)=h(A)\cup h(B),\quad h(A\cap B)=h(A)\cap h(B)
      - reason: This map preserves both operations and the source and target bounds.
  - result:
    - conclusion: h(A\cup B)=h(A)\cup h(B),\quad h(A\cap B)=h(A)\cap h(B)
  - interpretation: This map preserves both operations and the source and target bounds.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(A\cup B)=h(A)\cup h(B),\quad h(A\cap B)=h(A)\cap h(B)
  - limits: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Meet and join on each side belong to their indicated lattices.
    - Binary-operation preservation does not by itself impose bound preservation.
    - A counterexample pair disproves homomorphism status.
- Item:
  - id: math:example:lattice-homomorphisms:case-2
  - title: A binary membership summary
  - role: original_guided_example
  - question: A binary membership summary
  - setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer.
  - assumptions:
    - Use exactly the stated case givens: For subsets A of {r, s}, let h(A) be 1 if A contains r and 0 otherwise. Test preservation of intersection.
  - inputs:
    - description: For subsets A of {r, s}, let h(A) be 1 if A contains r and 0 otherwise. Test preservation of intersection.
  - steps:
    - Item:
      - index: 1
      - expression: r\in A\cap B\iff(r\in A\text{ and }r\in B)
      - reason: Translate membership into the target two-element chain.
    - Item:
      - index: 2
      - expression: h(A\cap B)=\min(h(A),h(B))
      - reason: The analogous union-or rule gives maximum, so both lattice operations are preserved.
  - result:
    - conclusion: h(A\cap B)=\min(h(A),h(B))
  - interpretation: The analogous union-or rule gives maximum, so both lattice operations are preserved.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(A\cap B)=\min(h(A),h(B))
  - limits: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Meet and join on each side belong to their indicated lattices.
    - Binary-operation preservation does not by itself impose bound preservation.
    - A counterexample pair disproves homomorphism status.
- Item:
  - id: math:example:lattice-homomorphisms:case-3
  - title: Collapse a chain edge
  - role: original_guided_example
  - question: Collapse a chain edge
  - setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer.
  - assumptions:
    - Use exactly the stated case givens: Map 0,a,1 in the three-element chain to 0,0,1 respectively.
  - inputs:
    - description: Map 0,a,1 in the three-element chain to 0,0,1 respectively.
  - steps:
    - Item:
      - index: 1
      - expression: h(\min(x,y))=\min(h(x),h(y))
      - reason: Compare the two possible orders of any source pair.
    - Item:
      - index: 2
      - expression: h(\max(x,y))=\max(h(x),h(y))
      - reason: A nondecreasing map between chains preserves each pair’s minimum and maximum.
  - result:
    - conclusion: h(\max(x,y))=\max(h(x),h(y))
  - interpretation: A nondecreasing map between chains preserves each pair’s minimum and maximum.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(\max(x,y))=\max(h(x),h(y))
  - limits: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Meet and join on each side belong to their indicated lattices.
    - Binary-operation preservation does not by itself impose bound preservation.
    - A counterexample pair disproves homomorphism status.
- Item:
  - id: math:example:lattice-homomorphisms:case-4
  - title: A constant map
  - role: original_guided_example
  - question: A constant map
  - setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer.
  - assumptions:
    - Use exactly the stated case givens: Map every element of a bounded lattice to target element 1.
  - inputs:
    - description: Map every element of a bounded lattice to target element 1.
  - steps:
    - Item:
      - index: 1
      - expression: h(a\wedge b)=1=1\wedge1,\quad h(a\vee b)=1=1\vee1
      - reason: Distinguish operation preservation from bound preservation.
    - Item:
      - index: 2
      - expression: h(0)=1
      - reason: It is a binary lattice homomorphism but fails zero preservation in a nontrivial bounded target.
  - result:
    - conclusion: h(0)=1
  - interpretation: It is a binary lattice homomorphism but fails zero preservation in a nontrivial bounded target.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: h(0)=1
  - limits: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Meet and join on each side belong to their indicated lattices.
    - Binary-operation preservation does not by itself impose bound preservation.
    - A counterexample pair disproves homomorphism status.
- Item:
  - id: math:example:lattice-homomorphisms:case-5
  - title: A monotone map that fails
  - role: original_guided_example
  - question: A monotone map that fails
  - setting: A permissions summary keeps only whether permission r is present. Test whether summarizing before or after combining permissions gives the same answer.
  - assumptions:
    - Use exactly the stated case givens: For subsets of {r, s}, let h send nonempty sets to 1 and the empty set to 0. Test the pair {r} and {s}.
  - inputs:
    - description: For subsets of {r, s}, let h send nonempty sets to 1 and the empty set to 0. Test the pair {r} and {s}.
  - steps:
    - Item:
      - index: 1
      - expression: h(\{r\})=h(\{s\})=1,\quad h(\{r\}\cap\{s\})=0
      - reason: Test the two disjoint nonempty singletons.
    - Item:
      - index: 2
      - expression: 0\ne1\wedge1
      - reason: Nonempty-set detection does not preserve meet, even though it is monotone.
  - result:
    - conclusion: 0\ne1\wedge1
  - interpretation: Nonempty-set detection does not preserve meet, even though it is monotone.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0\ne1\wedge1
  - limits: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - Meet and join on each side belong to their indicated lattices.
    - Binary-operation preservation does not by itself impose bound preservation.
    - A counterexample pair disproves homomorphism status.

## Glossary

- Item:
  - id: local-lattice-homomorphisms-lattice-homomorphism
  - title: Lattice homomorphism
  - definition: A map preserving binary meet and binary join.
  - example: Intersection with a fixed subset gives such a map into its power set.
  - symbols:
    []
- Item:
  - id: local-lattice-homomorphisms-bound-preserving-map
  - title: Bound-preserving map
  - definition: A map that also sends source zero and one to target zero and one.
  - example: A constant-one map fails zero preservation in a nontrivial target.
  - symbols:
    []
- Item:
  - id: local-lattice-homomorphisms-monotone-map
  - title: Monotone map
  - definition: A map taking ordered source pairs to ordered target pairs.
  - example: The nonempty-set test is monotone but not a lattice homomorphism.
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
  - target: math:concept:function
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:lattice-homomorphisms
- renderer id: lattice-homomorphisms-visual-model
- renderer version: 1
- model id: lattice-homomorphisms-visual-model
- model revision: 1
- expression id: ast:lattice-homomorphisms:expression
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
      - case-1: Keep only r
      - case-2: A binary membership summary
      - case-3: Collapse a chain edge
      - case-4: A constant map
      - case-5: A monotone map that fails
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
  - Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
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
  - prompt: Which maps preserve the way two lattice elements combine?
  - answer: A lattice homomorphism preserves binary meet and binary join. It therefore preserves order, but an order-preserving map need not preserve both operations. Preserving zero and one is an additional requirement when working with bounded lattices and bound-preserving maps.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Keep only r
  - mapping: This map preserves both operations and the source and target bounds.
  - limitations: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
  - evidence kind: constructed_example
  - example ref: math:example:lattice-homomorphisms:case-1
- Item:
  - context: A binary membership summary
  - mapping: The analogous union-or rule gives maximum, so both lattice operations are preserved.
  - limitations: Preserving order alone is weaker than preserving both lattice operations; the source and target signatures must be specified.
  - evidence kind: constructed_example
  - example ref: math:example:lattice-homomorphisms:case-2

## Source Refs

- source:local-completion:lattice-homomorphisms

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:lattice-homomorphisms. [Original offline authoring: Lattice homomorphisms](). Locator: content/planning/local-math-completion.json · lattice-homomorphisms. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
