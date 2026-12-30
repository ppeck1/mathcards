---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:algorithmic-information", "id": "math:concept:algorithmic-information", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:algorithmic-information", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "724a757cf7c6ab9dbbc1c815bbed5a489f5de1232b14211254168a09f9903e81", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8d03c6561b4554e61235f0193b24e8172505d24c25d7df05d0aae6f4597fec99"}, "purpose": "What does a short description establish about one particular string?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8d03c6561b4554e61235f0193b24e8172505d24c25d7df05d0aae6f4597fec99", "status": "draft", "title": "Algorithmic information", "topics": ["mathematics", "information", "algorithmic information"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Algorithmic information

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:algorithmic-information; revision 0.1.0-draft. Setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description. Expression: $K_U(x)=\min\{|p|:U(p)=x\}$. Conditions required for a defined value (a case may test their violation): The reference universal prefix-free machine and output convention are fixed. Candidate lengths include every instruction and required encoded parameter. A successful candidate bounds complexity from above; failed searching alone does not give a lower bound. Scope: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.

## Schema Version

0.1.0

## Id

math:concept:algorithmic-information

## Slug

algorithmic-information

## Type

concept

## Title

Algorithmic information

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

- algorithmic information

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

What does a short description establish about one particular string?

## Meaning

Algorithmic information asks for the shortest program producing a particular finite string on a specified universal machine. Finding a program supplies an upper bound on that shortest length. It does not prove optimality, and the general shortest-program problem is not computable.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:turing-machine
  - math:concept:compression
- depth:
  []

## Definition

- setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description.
- formal latex: K_U(x)=\min\{|p|:U(p)=x\}
- signature:
  - K U: shortest-program-length function on finite strings for the fixed universal prefix-free machine U
  - x: finite target string
  - p: program that halts with output x
  - |p|: program length in bits
  - K V: shortest-program-length function on finite strings for the comparison universal prefix-free machine V
  - U: the fixed universal prefix-free machine; U(p) is the output of program p when it halts
  - V: the comparison universal prefix-free machine used by K_V
  - d: fixed compiler-description overhead in the stated translation from V programs to U programs
- conditions:
  - The reference universal prefix-free machine and output convention are fixed.
  - Candidate lengths include every instruction and required encoded parameter.
  - A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
- domain notes: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:algorithmic-information

## Grammar

- pronunciation: Algorithmic information
- expression latex: K_U(x)=\min\{|p|:U(p)=x\}
- formation rule: Algorithmic information asks for the shortest program producing a particular finite string on a specified universal machine. Finding a program supplies an upper bound on that shortest length. It does not prove optimality, and the general shortest-program problem is not computable.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: K_U
    - role: shortest-program-length function on finite strings for the fixed universal prefix-free machine U
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: x
    - role: finite target string
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: p
    - role: program that halts with output x
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: |p|
    - role: program length in bits
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: K_V
    - role: shortest-program-length function on finite strings for the comparison universal prefix-free machine V
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: U
    - role: the fixed universal prefix-free machine; U(p) is the output of program p when it halts
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: V
    - role: the comparison universal prefix-free machine used by K_V
    - type: Scoped notation reader; not a live numerical binding
  - Item:
    - token: d
    - role: fixed compiler-description overhead in the stated translation from V programs to U programs
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:algorithmic-information:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: K_U(x)=\min\{|p|:U(p)=x\}
      - scope ref: scope:algorithmic-information
  - scopes:
    - Item:
      - id: scope:algorithmic-information
      - kind: guidedConcept
      - domain condition: The reference universal prefix-free machine and output convention are fixed. Candidate lengths include every instruction and required encoded parameter. A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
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
  - claim: Program length depends on the reference machine and encoding.
  - status: author-derived guided explanation; review pending
  - conditions: The reference universal prefix-free machine and output convention are fixed. Candidate lengths include every instruction and required encoded parameter. A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
  - derivation: U
- Item:
  - claim: A halting program that prints x gives a valid upper bound.
  - status: author-derived guided explanation; review pending
  - conditions: The reference universal prefix-free machine and output convention are fixed. Candidate lengths include every instruction and required encoded parameter. A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
  - derivation: U(p)=x\Longrightarrow K_U(x)\le|p|
- Item:
  - claim: The shortest program may be unknown.
  - status: author-derived guided explanation; review pending
  - conditions: The reference universal prefix-free machine and output convention are fixed. Candidate lengths include every instruction and required encoded parameter. A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
  - derivation: \mathrm{best\ found}\ne\mathrm{proved\ shortest}

## Examples

- Item:
  - id: math:example:algorithmic-information:case-1
  - title: A twelve-bit candidate
  - role: original_guided_example
  - question: A twelve-bit candidate
  - setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description.
  - assumptions:
    - Use exactly the stated case givens: A verified12-bit program outputs x on the fixed machine.
  - inputs:
    - description: A verified12-bit program outputs x on the fixed machine.
  - steps:
    - Item:
      - index: 1
      - expression: U(p)=x and |p|=12
      - reason: The candidate meets the definition’s output condition.
    - Item:
      - index: 2
      - expression: K_U(x)≤12
      - reason: The minimum cannot exceed one permitted candidate length.
  - result:
    - conclusion: Upper bound12 bits.
  - interpretation: No lower bound follows from this one program.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Upper bound12 bits.
  - limits: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reference universal prefix-free machine and output convention are fixed.
    - Candidate lengths include every instruction and required encoded parameter.
    - A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
- Item:
  - id: math:example:algorithmic-information:case-2
  - title: Find a shorter candidate
  - role: original_guided_example
  - question: Find a shorter candidate
  - setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description.
  - assumptions:
    - Use exactly the stated case givens: Verified programs of lengths 12 bits and 8 bits both output x on the fixed machine. Compare their upper bounds.
  - inputs:
    - description: Verified programs of lengths 12 bits and 8 bits both output x on the fixed machine. Compare their upper bounds.
  - steps:
    - Item:
      - index: 1
      - expression: K_U(x)≤8
      - reason: The new candidate improves the known upper bound.
    - Item:
      - index: 2
      - expression: 8<12
      - reason: The older bound remains true but is weaker.
  - result:
    - conclusion: Best known upper bound8.
  - interpretation: Improvement is not proof that no seven-bit description exists.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Best known upper bound8.
  - limits: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reference universal prefix-free machine and output convention are fixed.
    - Candidate lengths include every instruction and required encoded parameter.
    - A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
- Item:
  - id: math:example:algorithmic-information:case-3
  - title: Unsuccessful search
  - role: original_guided_example
  - question: Unsuccessful search
  - setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description.
  - assumptions:
    - Use exactly the stated case givens: A finite search strategy has not found a program shorter than8 bits.
  - inputs:
    - description: A finite search strategy has not found a program shorter than8 bits.
  - steps:
    - Item:
      - index: 1
      - expression: No candidate found is a statement about that search
      - reason: It depends on what was tried and how long it ran.
    - Item:
      - index: 2
      - expression: Unfinished shorter programs may still halt later
      - reason: Failure to finish the search does not prove nonexistence.
  - result:
    - conclusion: Exact complexity is not established.
  - interpretation: General halting limitations obstruct a universal shortest-program algorithm.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Exact complexity is not established.
  - limits: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reference universal prefix-free machine and output convention are fixed.
    - Candidate lengths include every instruction and required encoded parameter.
    - A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
- Item:
  - id: math:example:algorithmic-information:case-4
  - title: Count the parameters
  - role: original_guided_example
  - question: Count the parameters
  - setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description.
  - assumptions:
    - Use exactly the stated case givens: A repeat instruction costs r bits and the encoded repeat count costs c bits.
  - inputs:
    - description: A repeat instruction costs r bits and the encoded repeat count costs c bits.
  - steps:
    - Item:
      - index: 1
      - expression: Candidate total=r+c
      - reason: The count must be supplied to specify the exact output length.
    - Item:
      - index: 2
      - expression: K_U(x)≤r+c if the candidate outputs x
      - reason: Include all declared description costs.
  - result:
    - conclusion: The count is not free.
  - interpretation: A brief English summary is not automatically a bit-precise complexity calculation.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The count is not free.
  - limits: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reference universal prefix-free machine and output convention are fixed.
    - Candidate lengths include every instruction and required encoded parameter.
    - A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.
- Item:
  - id: math:example:algorithmic-information:case-5
  - title: Change reference machine
  - role: original_guided_example
  - question: Change reference machine
  - setting: Several programs print the same repeated string. Compare their lengths, including any parameters, and consider what the shortest candidate can establish about the best possible description.
  - assumptions:
    - Use exactly the stated case givens: A compiler from machineV toU has fixed description overhead d.
  - inputs:
    - description: A compiler from machineV toU has fixed description overhead d.
  - steps:
    - Item:
      - index: 1
      - expression: K_U(x)≤K_V(x)+d
      - reason: Translate a V program and include the compiler overhead.
    - Item:
      - index: 2
      - expression: The constant depends on the machines, not x
      - reason: One fixed translation works for the output family.
  - result:
    - conclusion: Complexities can differ by an additive constant.
  - interpretation: Machine invariance is asymptotic up to constants, not exact equality for each short string.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Complexities can differ by an additive constant.
  - limits: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The reference universal prefix-free machine and output convention are fixed.
    - Candidate lengths include every instruction and required encoded parameter.
    - A successful candidate bounds complexity from above; failed searching alone does not give a lower bound.

## Glossary

- Item:
  - id: local-algorithmic-information-kolmogorov-complexity
  - title: Kolmogorov complexity
  - definition: The length of a shortest program outputting an object under a fixed universal description system.
  - example: A verified8-bit program proves complexity at most8.
  - symbols:
    []
- Item:
  - id: local-algorithmic-information-upper-bound-description
  - title: Description upper bound
  - definition: A maximum possible shortest length established by one valid description.
  - example: One12-bit program gives an upper bound12.
  - symbols:
    []
- Item:
  - id: local-algorithmic-information-reference-machine
  - title: Reference machine
  - definition: The fixed computational model used to interpret and measure descriptions.
  - example: Changing the machine can change short-program lengths.
  - symbols:
    []
- Item:
  - id: local-algorithmic-information-incomputability
  - title: Incomputability
  - definition: The absence of an algorithm solving every input case of a stated problem.
  - example: The general exact shortest-program problem has no such algorithm.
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
  - target: math:concept:turing-machine
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:compression
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:algorithmic-information
- renderer id: algorithmic-information-visual-model
- renderer version: 1
- model id: algorithmic-information-visual-model
- model revision: 1
- expression id: ast:algorithmic-information:expression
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
      - case-1: A twelve-bit candidate
      - case-2: Find a shorter candidate
      - case-3: Unsuccessful search
      - case-4: Count the parameters
      - case-5: Change reference machine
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
  - No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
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
  - prompt: What does a short description establish about one particular string?
  - answer: Algorithmic information asks for the shortest program producing a particular finite string on a specified universal machine. Finding a program supplies an upper bound on that shortest length. It does not prove optimality, and the general shortest-program problem is not computable.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: A twelve-bit candidate
  - mapping: No lower bound follows from this one program.
  - limitations: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
  - evidence kind: constructed_example
  - example ref: math:example:algorithmic-information:case-1
- Item:
  - context: Find a shorter candidate
  - mapping: Improvement is not proof that no seven-bit description exists.
  - limitations: No displayed ordinary compressor computes exact Kolmogorov complexity. The card gives consequences of the formal definition, not a proof of every incomputability or invariance theorem.
  - evidence kind: constructed_example
  - example ref: math:example:algorithmic-information:case-2

## Source Refs

- source:local-completion:algorithmic-information

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:algorithmic-information. [Original offline authoring: Algorithmic information](). Locator: content/planning/local-systems-completion.json · algorithmic-information. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
