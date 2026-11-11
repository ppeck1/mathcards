---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:genetic-code", "id": "math:concept:genetic-code", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:genetic-code", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "ac1e1847e0e44e655a06b8de5b5de28b912d86eadf4e60f13a542f4bdacd7cf5"}, "purpose": "How do triplets and reading frames turn a sequence into a bounded translation?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "ac1e1847e0e44e655a06b8de5b5de28b912d86eadf4e60f13a542f4bdacd7cf5", "status": "draft", "title": "Genetic code", "topics": ["mathematics", "information", "genetic code"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# Genetic code

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:genetic-code; revision 0.1.0-draft. Setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings. Expression: $4^3=64\ \text{possible triplets};\qquad C:\mathrm{codons}\to\mathrm{amino\ acids}\cup\{\mathrm{Stop}\}$. Conditions required for a defined value (a case may test their violation): The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code. Translation starts at the explicitly selected position; initiation is not inferred. Codons outside the fragment are not assigned a result by this lesson. Scope: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.

## Schema Version

0.1.0

## Id

math:concept:genetic-code

## Slug

genetic-code

## Type

concept

## Title

Genetic code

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

- genetic code

## Branches

- information

## Expressive Job

- describe
- relate
- reason

## Purpose

How do triplets and reading frames turn a sequence into a bounded translation?

## Meaning

The genetic code relates nucleotide triplets to amino acids or termination signals in a translation context. More than one codon can specify the same amino acid. Reading frame, initiation, and code variant matter, so a string alone is not a full prediction of protein production.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:hamming-code
  - math:concept:permutation-count
- depth:
  []

## Definition

- setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings.
- formal latex: 4^3=64\ \text{possible triplets};\qquad C:\mathrm{codons}\to\mathrm{amino\ acids}\cup\{\mathrm{Stop}\}
- signature:
  - C: the code mapping from triplets to amino-acid labels or Stop in the specified context
- conditions:
  - The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code.
  - Translation starts at the explicitly selected position; initiation is not inferred.
  - Codons outside the fragment are not assigned a result by this lesson.
- domain notes: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
- proof status: Definition-level or bounded worked derivation; general theorems are not established by finite examples.
- source refs:
  - source:local-completion:genetic-code

## Grammar

- pronunciation: Genetic code
- expression latex: 4^3=64\ \text{possible triplets};\qquad C:\mathrm{codons}\to\mathrm{amino\ acids}\cup\{\mathrm{Stop}\}
- formation rule: The genetic code relates nucleotide triplets to amino acids or termination signals in a translation context. More than one codon can specify the same amino acid. Reading frame, initiation, and code variant matter, so a string alone is not a full prediction of protein production.
- precedence: Read the declared symbols and grouping under the conditions shown for this guide.
- symbols:
  - Item:
    - token: C
    - role: the code mapping from triplets to amino-acid labels or Stop in the specified context
    - type: Scoped notation reader; not a live numerical binding
- ast:
  - id: ast:genetic-code:expression
  - root: n:relation
  - nodes:
    - Item:
      - id: n:relation
      - kind: functionRef
      - type: Declarative concept relation; not an executable expression tree
      - ref: 4^3=64\ \text{possible triplets};\qquad C:\mathrm{codons}\to\mathrm{amino\ acids}\cup\{\mathrm{Stop}\}
      - scope ref: scope:genetic-code
  - scopes:
    - Item:
      - id: scope:genetic-code
      - kind: guidedConcept
      - domain condition: The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code. Translation starts at the explicitly selected position; initiation is not inferred. Codons outside the fragment are not assigned a result by this lesson.
- parse errors:
  - Item:
    - input: Read the finite example as a proof of the general theory
    - status: scope error
    - reason: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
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
  - claim: An explicit starting position fixes groups of three.
  - status: author-derived guided explanation; review pending
  - conditions: The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code. Translation starts at the explicitly selected position; initiation is not inferred. Codons outside the fragment are not assigned a result by this lesson.
  - derivation: AUG\mid UUU\mid UAA
- Item:
  - claim: Read each listed triplet in the declared fragment.
  - status: author-derived guided explanation; review pending
  - conditions: The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code. Translation starts at the explicitly selected position; initiation is not inferred. Codons outside the fragment are not assigned a result by this lesson.
  - derivation: AUG\mapsto\mathrm{Met},\quad UUU\mapsto\mathrm{Phe}
- Item:
  - claim: A stop signal ends this toy readout rather than adding an amino acid.
  - status: author-derived guided explanation; review pending
  - conditions: The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code. Translation starts at the explicitly selected position; initiation is not inferred. Codons outside the fragment are not assigned a result by this lesson.
  - derivation: UAA\mapsto\mathrm{Stop}

## Examples

- Item:
  - id: math:example:genetic-code:case-1
  - title: Read a short fragment
  - role: original_guided_example
  - question: Read a short fragment
  - setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings.
  - assumptions:
    - Use exactly the stated case givens: Selected frame: AUG UUU UAA; use the declared mapping.
  - inputs:
    - description: Selected frame: AUG UUU UAA; use the declared mapping.
  - steps:
    - Item:
      - index: 1
      - expression: AUG→Met; UUU→Phe
      - reason: Both triplets have listed amino-acid mappings.
    - Item:
      - index: 2
      - expression: UAA→Stop
      - reason: Termination adds no amino-acid label.
  - result:
    - conclusion: Readout Met–Phe, then stop.
  - interpretation: The result is bounded to the selected frame and mapping.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Readout Met–Phe, then stop.
  - limits: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code.
    - Translation starts at the explicitly selected position; initiation is not inferred.
    - Codons outside the fragment are not assigned a result by this lesson.
- Item:
  - id: math:example:genetic-code:case-2
  - title: Two codons, same output
  - role: original_guided_example
  - question: Two codons, same output
  - setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings.
  - assumptions:
    - Use exactly the stated case givens: Compare AUG UUU UAA with AUG UUC UAA.
  - inputs:
    - description: Compare AUG UUU UAA with AUG UUC UAA.
  - steps:
    - Item:
      - index: 1
      - expression: UUU→Phe and UUC→Phe
      - reason: The differing codons share the declared amino-acid mapping.
    - Item:
      - index: 2
      - expression: Both readouts are Met–Phe, then stop
      - reason: The other codons are unchanged.
  - result:
    - conclusion: The listed amino-acid readout is identical.
  - interpretation: Code degeneracy does not prove the two sequences have identical biological effects.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: The listed amino-acid readout is identical.
  - limits: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code.
    - Translation starts at the explicitly selected position; initiation is not inferred.
    - Codons outside the fragment are not assigned a result by this lesson.
- Item:
  - id: math:example:genetic-code:case-3
  - title: A stop is not an amino acid
  - role: original_guided_example
  - question: A stop is not an amino acid
  - setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings.
  - assumptions:
    - Use exactly the stated case givens: Selected first triplet UAA.
  - inputs:
    - description: Selected first triplet UAA.
  - steps:
    - Item:
      - index: 1
      - expression: C(UAA)=Stop
      - reason: Use the declared termination entry.
    - Item:
      - index: 2
      - expression: No amino-acid label is appended at that triplet
      - reason: Stop is a signal category, not a residue name.
  - result:
    - conclusion: Immediate termination in this toy readout.
  - interpretation: The output type matters as much as the symbol count.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Immediate termination in this toy readout.
  - limits: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code.
    - Translation starts at the explicitly selected position; initiation is not inferred.
    - Codons outside the fragment are not assigned a result by this lesson.
- Item:
  - id: math:example:genetic-code:case-4
  - title: Count codons
  - role: original_guided_example
  - question: Count codons
  - setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings.
  - assumptions:
    - Use exactly the stated case givens: Four RNA symbols; triplet length3.
  - inputs:
    - description: Four RNA symbols; triplet length3.
  - steps:
    - Item:
      - index: 1
      - expression: Each position has4 choices
      - reason: Use the declared alphabet.
    - Item:
      - index: 2
      - expression: 4×4×4=64
      - reason: Combine the three positions.
  - result:
    - conclusion: 64 possible triplets.
  - interpretation: This does not imply64 distinct amino acids because the mapping is many-to-one and includes stops.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: 64 possible triplets.
  - limits: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code.
    - Translation starts at the explicitly selected position; initiation is not inferred.
    - Codons outside the fragment are not assigned a result by this lesson.
- Item:
  - id: math:example:genetic-code:case-5
  - title: Shift the reading frame
  - role: original_guided_example
  - question: Shift the reading frame
  - setting: A toy RNA reading desk uses the declared standard-code fragment AUG→Met, UUU→Phe, UUC→Phe, UAA→Stop. Group a sequence into triplets and follow only those specified mappings.
  - assumptions:
    - Use exactly the stated case givens: String CCAUGUUUUAA; compare starts at positions1 and3 using ordinary one-based counting.
  - inputs:
    - description: String CCAUGUUUUAA; compare starts at positions1 and3 using ordinary one-based counting.
  - steps:
    - Item:
      - index: 1
      - expression: Start1 groups CCA|UGU|UUU withAA left over
      - reason: The initial grouping follows the first position.
    - Item:
      - index: 2
      - expression: Start3 groups AUG|UUU|UAA
      - reason: Skipping two symbols changes all groups.
  - result:
    - conclusion: Only the second grouping can be fully read with the declared fragment.
  - interpretation: A frame is an essential input; unspecified codons cannot be silently invented.
  - independent check:
    - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
    - expected: Only the second grouping can be fully read with the declared fragment.
  - limits: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
  - preset: null
  - provenance:
    - kind: original worked derivation
    - mathematical review: offline author-derived; independent verification pending
    - external source refs:
      []
  - conditions to check:
    - The fragment AUG,UUU,UUC,UAA is declared for this illustration of the standard code.
    - Translation starts at the explicitly selected position; initiation is not inferred.
    - Codons outside the fragment are not assigned a result by this lesson.

## Glossary

- Item:
  - id: local-genetic-code-codon
  - title: Codon
  - definition: A nucleotide triplet interpreted under a specified translation code.
  - example: UUU is one listed codon for Phe.
  - symbols:
    []
- Item:
  - id: local-genetic-code-reading-frame
  - title: Reading frame
  - definition: The grouping into successive triplets determined by a starting position.
  - example: Starting at the third symbol yields AUG|UUU|UAA.
  - symbols:
    []
- Item:
  - id: local-genetic-code-code-degeneracy
  - title: Code degeneracy
  - definition: The property that multiple codons can specify the same amino acid.
  - example: UUU andUUC share the listed Phe output.
  - symbols:
    []
- Item:
  - id: local-genetic-code-termination-signal
  - title: Termination signal
  - definition: A code outcome that ends the translation readout rather than specifying an amino acid.
  - example: UAA is declared as Stop in the fragment.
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
  - target: math:concept:hamming-code
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:permutation-count
  - type: uses
  - conditions: Read each linked card under its own definitions and conditions.
  - reason: This guide uses language or structure explained in the linked card.
  - target status: available
  - evidence status: editorial mathematical connection; independent review pending
  - source refs:
    []

## Interactive

- component id: component:genetic-code
- renderer id: genetic-code-visual-model
- renderer version: 1
- model id: genetic-code-visual-model
- model revision: 1
- expression id: ast:genetic-code:expression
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
      - case-1: Read a short fragment
      - case-2: Two codons, same output
      - case-3: A stop is not an amino acid
      - case-4: Count codons
      - case-5: Shift the reading frame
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
  - The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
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
  - prompt: How do triplets and reading frames turn a sequence into a bounded translation?
  - answer: The genetic code relates nucleotide triplets to amino acids or termination signals in a translation context. More than one codon can specify the same amino acid. Reading frame, initiation, and code variant matter, so a string alone is not a full prediction of protein production.
- Item:
  - prompt: What does the stage control change?
  - answer: Only which explanation is emphasized. It is navigation, not a mathematical measurement.

## Applications

- Item:
  - context: Read a short fragment
  - mapping: The result is bounded to the selected frame and mapping.
  - limitations: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
  - evidence kind: constructed_example
  - example ref: math:example:genetic-code:case-1
- Item:
  - context: Two codons, same output
  - mapping: Code degeneracy does not prove the two sequences have identical biological effects.
  - limitations: The fragment omits initiation rules, regulation, translation machinery, code variants, and most codons. The amino-acid readout is not a protein-function, expression-level, mutation-safety, or clinical prediction.
  - evidence kind: constructed_example
  - example ref: math:example:genetic-code:case-2

## Source Refs

- source:local-completion:genetic-code

## Review Gaps

- Independent mathematical and pedagogical review remains pending.
- Offline work does not verify historical claims or exact-edition book attribution.
- Browser, phone and assistive-technology review remains open.

## Change Log

- Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.

## Referenced source registry

- Source ID: source:local-completion:genetic-code. [Original offline authoring: Genetic code](). Locator: content/planning/local-systems-completion.json · genetic-code. Verification: Original offline-authored bounded introduction. The local eight-book subject inventory guides topic selection; no original book pages, historical sources, biological measurements, or external references were checked in this pass. Mathematical examples are declared toy models; independent source and editorial review remain required.. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
