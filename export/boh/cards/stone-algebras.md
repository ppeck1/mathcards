---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:stone-algebras", "id": "math:concept:stone-algebras", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:stone-algebras", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "13fc32d88e7cd3ea39f42bb10f62376b9faa02a635d8af6170c4938b2325dea4", "source_revision": "0.1.0-draft", "upstream_content_sha256": "7cf88486999512dbdbd7d95834e5ba27591c739c2ce297057fbf693805236324"}, "purpose": "What extra rule connects a pseudocomplement with its double application?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "7cf88486999512dbdbd7d95834e5ba27591c739c2ce297057fbf693805236324", "status": "draft", "title": "Stone algebras", "topics": ["mathematics", "order-theory", "stone algebras"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Stone algebras

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:stone-algebras; revision 0.1.0-draft. Setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top. Expression: $a^*\vee a^{**}=1$. Conditions required for a defined value (a case may test their violation): The lattice is bounded and distributive. Every element has a pseudocomplement. The displayed Stone identity is an additional requirement. This algebraic definition is distinct from a general topological representation theorem. Scope: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.

## Schema Version

0.1.0

## Id

math:concept:stone-algebras

## Slug

stone-algebras

## Type

concept

## Title

Stone algebras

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

- stone algebras

## Branches

- order-theory

## Expressive Job

- describe
- relate
- reason

## Purpose

What extra rule connects a pseudocomplement with its double application?

## Meaning

A Stone algebra is a bounded distributive pseudocomplemented lattice satisfying a star join a double-star equals one. Boolean algebras satisfy this identity, but the identity also permits non-Boolean examples. Pseudocomplementation alone does not guarantee it.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:pseudocomplements
  - math:concept:lattice-distributivity
- depth:
  []

## Definition

- setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top.
- formal latex: a^*\vee a^{**}=1
- signature:
  - a^*: pseudocomplement of a
  - a^{**}: pseudocomplement applied twice
  - \vee: lattice join
  - 1: greatest element
- conditions:
  - The lattice is bounded and distributive.
  - Every element has a pseudocomplement.
  - The displayed Stone identity is an additional requirement.
  - This algebraic definition is distinct from a general topological representation theorem.
- domain notes: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:stone-algebras

## Grammar

- pronunciation: Stone algebras
- expression latex: a^*\vee a^{**}=1
- formation rule: A Stone algebra is a bounded distributive pseudocomplemented lattice satisfying a star join a double-star equals one. Boolean algebras satisfy this identity, but the identity also permits non-Boolean examples. Pseudocomplementation alone does not guarantee it.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: a^*
    - role: pseudocomplement of a
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: a^{**}
    - role: pseudocomplement applied twice
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: \vee
    - role: lattice join
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: 1
    - role: greatest element
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:stone-algebras:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: a^*\vee a^{**}=1
      - scope ref: scope:stone-algebras
  - scopes:
    - Item:
      - id: scope:stone-algebras
      - kind: guidedConcept
      - domain condition: The lattice is bounded and distributive. Every element has a pseudocomplement. The displayed Stone identity is an additional requirement. This algebraic definition is distinct from a general topological representation theorem.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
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
  - claim: For middle a in a three-element chain, the greatest disjoint element is zero.
  - status: author-derived guided explanation; review pending
  - conditions: The lattice is bounded and distributive. Every element has a pseudocomplement. The displayed Stone identity is an additional requirement. This algebraic definition is distinct from a general topological representation theorem.
  - derivation: a^*=0
- Item:
  - claim: The pseudocomplement of zero is one.
  - status: author-derived guided explanation; review pending
  - conditions: The lattice is bounded and distributive. Every element has a pseudocomplement. The displayed Stone identity is an additional requirement. This algebraic definition is distinct from a general topological representation theorem.
  - derivation: a^{**}=1
- Item:
  - claim: The two starred values join to one, even though a itself has no Boolean complement.
  - status: author-derived guided explanation; review pending
  - conditions: The lattice is bounded and distributive. Every element has a pseudocomplement. The displayed Stone identity is an additional requirement. This algebraic definition is distinct from a general topological representation theorem.
  - derivation: a^*\vee a^{**}=0\vee1=1

## Examples

- Item:
  - id: math:example:stone-algebras:case-1
  - title: A non-Boolean Stone example
  - role: original_guided_example
  - question: A non-Boolean Stone example
  - setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top.
  - assumptions:
    - Use exactly the stated case givens: Use chain 0 < a < 1.
  - inputs:
    - description: Use chain 0 < a < 1.
  - steps:
    - Item:
      - index: 1
      - expression: a^*=0,\quad a^{**}=1
      - reason: Check the middle element; the endpoints satisfy the rule as well.
    - Item:
      - index: 2
      - expression: a^*\vee a^{**}=1,\quad a\vee a^*=a<1
      - reason: This chain satisfies the Stone rule without being Boolean.
  - result:
    - conclusion: a^*\vee a^{**}=1,\quad a\vee a^*=a<1
  - interpretation: This chain satisfies the Stone rule without being Boolean.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: a^*\vee a^{**}=1,\quad a\vee a^*=a<1
  - limits: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice is bounded and distributive.
    - Every element has a pseudocomplement.
    - The displayed Stone identity is an additional requirement.
    - This algebraic definition is distinct from a general topological representation theorem.
- Item:
  - id: math:example:stone-algebras:case-2
  - title: A Boolean subset menu
  - role: original_guided_example
  - question: A Boolean subset menu
  - setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top.
  - assumptions:
    - Use exactly the stated case givens: Use subsets of {r,s}, A={r}.
  - inputs:
    - description: Use subsets of {r,s}, A={r}.
  - steps:
    - Item:
      - index: 1
      - expression: A^*=\{s\},\quad A^{**}=\{r\}
      - reason: Take complements twice within the fixed universe.
    - Item:
      - index: 2
      - expression: A^*\cup A^{**}=\{r,s\}
      - reason: Boolean complementation is a special Stone case.
  - result:
    - conclusion: A^*\cup A^{**}=\{r,s\}
  - interpretation: Boolean complementation is a special Stone case.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A^*\cup A^{**}=\{r,s\}
  - limits: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice is bounded and distributive.
    - Every element has a pseudocomplement.
    - The displayed Stone identity is an additional requirement.
    - This algebraic definition is distinct from a general topological representation theorem.
- Item:
  - id: math:example:stone-algebras:case-3
  - title: The two-element chain
  - role: original_guided_example
  - question: The two-element chain
  - setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top.
  - assumptions:
    - Use exactly the stated case givens: Use elements 0,1.
  - inputs:
    - description: Use elements 0,1.
  - steps:
    - Item:
      - index: 1
      - expression: 0^*=1,\quad1^*=0
      - reason: Evaluate both possible inputs.
    - Item:
      - index: 2
      - expression: 0^*\vee0^{**}=1,\quad1^*\vee1^{**}=1
      - reason: Both elements satisfy the identity.
  - result:
    - conclusion: 0^*\vee0^{**}=1,\quad1^*\vee1^{**}=1
  - interpretation: Both elements satisfy the identity.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 0^*\vee0^{**}=1,\quad1^*\vee1^{**}=1
  - limits: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice is bounded and distributive.
    - Every element has a pseudocomplement.
    - The displayed Stone identity is an additional requirement.
    - This algebraic definition is distinct from a general topological representation theorem.
- Item:
  - id: math:example:stone-algebras:case-4
  - title: A product calculation
  - role: original_guided_example
  - question: A product calculation
  - setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top.
  - assumptions:
    - Use exactly the stated case givens: Use the product of chain 0 < a < 1 and the two-element chain.
  - inputs:
    - description: Use the product of chain 0 < a < 1 and the two-element chain.
  - steps:
    - Item:
      - index: 1
      - expression: (a,0)^*=(0,1),\quad(a,0)^{**}=(1,0)
      - reason: Apply each component’s operation separately.
    - Item:
      - index: 2
      - expression: (0,1)\vee(1,0)=(1,1)
      - reason: Componentwise pseudocomplement and join make the Stone equation hold.
  - result:
    - conclusion: (0,1)\vee(1,0)=(1,1)
  - interpretation: Componentwise pseudocomplement and join make the Stone equation hold.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: (0,1)\vee(1,0)=(1,1)
  - limits: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice is bounded and distributive.
    - Every element has a pseudocomplement.
    - The displayed Stone identity is an additional requirement.
    - This algebraic definition is distinct from a general topological representation theorem.
- Item:
  - id: math:example:stone-algebras:case-5
  - title: Pseudocomplemented but not Stone
  - role: original_guided_example
  - question: Pseudocomplemented but not Stone
  - setting: A permissions menu applies the “greatest disjoint choice” operation twice. Compare a chain, a Boolean menu, and a constrained subset menu to see whether the two results jointly reach the top.
  - assumptions:
    - Use exactly the stated case givens: Use lower sets of poset p < r and q < r with p,q incomparable; A={p}.
  - inputs:
    - description: Use lower sets of poset p < r and q < r with p,q incomparable; A={p}.
  - steps:
    - Item:
      - index: 1
      - expression: A^*=\{q\},\quad A^{**}=\{p\}
      - reason: List the lower sets disjoint from each selected singleton.
    - Item:
      - index: 2
      - expression: A^*\cup A^{**}=\{p,q\}\ne\{p,q,r\}
      - reason: This finite distributive pseudocomplemented lattice fails the additional Stone identity.
  - result:
    - conclusion: A^*\cup A^{**}=\{p,q\}\ne\{p,q,r\}
  - interpretation: This finite distributive pseudocomplemented lattice fails the additional Stone identity.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: A^*\cup A^{**}=\{p,q\}\ne\{p,q,r\}
  - limits: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The lattice is bounded and distributive.
    - Every element has a pseudocomplement.
    - The displayed Stone identity is an additional requirement.
    - This algebraic definition is distinct from a general topological representation theorem.

## Glossary

- Item:
  - id: local-stone-algebras-stone-identity
  - title: Stone identity
  - definition: The equation a star join a double-star equals one in a bounded distributive pseudocomplemented lattice.
  - example: The middle element of a three-element chain satisfies it.
  - symbols:
    []
- Item:
  - id: local-stone-algebras-double-pseudocomplement
  - title: Double pseudocomplement
  - definition: The result of applying pseudocomplementation twice.
  - example: The chain middle element has double pseudocomplement one.
  - symbols:
    []
- Item:
  - id: local-stone-algebras-product-lattice
  - title: Product lattice
  - definition: A Cartesian product equipped with coordinatewise lattice operations.
  - example: The join of (0,1) and (1,0) is (1,1).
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
  - target: math:concept:pseudocomplements
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:lattice-distributivity
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:stone-algebras
- renderer id: stone-algebras-visual-model
- renderer version: 1
- model id: stone-algebras-visual-model
- model revision: 1
- expression id: ast:stone-algebras:expression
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
      - case-1: A non-Boolean Stone example
      - case-2: A Boolean subset menu
      - case-3: The two-element chain
      - case-4: A product calculation
      - case-5: Pseudocomplemented but not Stone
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
  - The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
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
  - prompt: What extra rule connects a pseudocomplement with its double application?
  - answer: A Stone algebra is a bounded distributive pseudocomplemented lattice satisfying a star join a double-star equals one. Boolean algebras satisfy this identity, but the identity also permits non-Boolean examples. Pseudocomplementation alone does not guarantee it.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A non-Boolean Stone example
  - mapping: This chain satisfies the Stone rule without being Boolean.
  - limitations: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
  - evidence kind: constructed_example
  - example ref: math:example:stone-algebras:case-1
- Item:
  - context: A Boolean subset menu
  - mapping: Boolean complementation is a special Stone case.
  - limitations: The examples distinguish Stone, Boolean, and general pseudocomplemented behavior; they do not classify all Stone algebras or prove a representation theorem.
  - evidence kind: constructed_example
  - example ref: math:example:stone-algebras:case-2

## Source Refs

- source:local-completion:stone-algebras

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:stone-algebras. [Original offline authoring: Stone algebras](). Locator: content/planning/local-math-completion.json · stone-algebras. Verification: Original offline editorial introduction and hand-worked examples. Local eight-book inventory guides topic selection only. Original pages, exact editions, historical claims, and external mathematical references have not been independently checked.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
