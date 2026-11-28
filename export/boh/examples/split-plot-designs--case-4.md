---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:example:split-plot-designs:case-4", "id": "math:example:split-plot-designs:case-4", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:split-plot-designs", "example_id": "math:example:split-plot-designs:case-4", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "60aef9fdee473189bba68f0d893c41b2cbef8cfa84978774cc05a7df6fcb12e6", "source_revision": "0.1.0-draft", "upstream_content_sha256": "69f7c253e3bb7803653c290bdd996ac4fc0f81c39ba2b302846be4fc1f7df583"}, "purpose": "Which unit was actually assigned each factor?", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "69f7c253e3bb7803653c290bdd996ac4fc0f81c39ba2b302846be4fc1f7df583", "status": "draft", "title": "More subplots, same hard-factor replication", "topics": ["mathematics", "experimental-design", "split plot designs"], "type": "reference", "updated": "2026-11-10T00:00:00Z", "version": "0.1.0-draft"}
---

# More subplots, same hard-factor replication

Parent card: math:concept:split-plot-designs; revision 0.1.0-draft. Original worked draft; independent review pending.

Definition unit math:concept:split-plot-designs; revision 0.1.0-draft. Setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred. Expression: $N=WS,\qquad R_{\mathrm{hard},\mathrm{per\ setting}}=W/2$. Conditions required for a defined value (a case may test their violation): Two whole-plot factor settings with equal assignment counts. Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated. An analysis must respect both randomization levels. Scope: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.

Case unit math:example:split-plot-designs:case-4. Setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred. Inputs: {"description": "Four whole plots have two hard-factor settings assigned equally; change from two to six measured subplots per whole plot."}. Result: {"conclusion": "24 measurements still give two whole-plot assignments per hard setting."}. Limits: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.

## Complete worked case

- id: math:example:split-plot-designs:case-4
- title: More subplots, same hard-factor replication
- role: original_guided_example
- question: More subplots, same hard-factor replication
- setting: A fictional greenhouse assigns a lamp schedule to enclosed bays, then randomizes two small-pot treatments within each bay. No growing recommendation is inferred.
- assumptions:
  - Use exactly the stated case givens: Four whole plots have two hard-factor settings assigned equally; change from two to six measured subplots per whole plot.
- inputs:
  - description: Four whole plots have two hard-factor settings assigned equally; change from two to six measured subplots per whole plot.
- steps:
  - Item:
    - index: 1
    - expression: N_{\mathrm{before}}=4(2)=8,\quad N_{\mathrm{after}}=4(6)=24
    - reason: Count the increased subplot measurements.
  - Item:
    - index: 2
    - expression: R_{\mathrm{hard},\mathrm{per\ setting}}=4/2=2
    - reason: The whole-plot assignment count did not change.
- result:
  - conclusion: 24 measurements still give two whole-plot assignments per hard setting.
- interpretation: More within-bay observations can inform within-bay variation without manufacturing extra independent lamp-schedule assignments.
- independent check:
  - method: Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.
  - expected: 24 measurements still give two whole-plot assignments per hard setting.
- limits: This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
- preset: null
- provenance:
  - kind: original worked derivation
  - mathematical review: offline author-derived; independent verification pending
  - external source refs:
    []
- conditions to check:
  - Two whole-plot factor settings with equal assignment counts.
  - Subplot assignments occur within each whole plot; measurements within a whole plot may be correlated.
  - An analysis must respect both randomization levels.

## Written exploration recipe

- component id: component:split-plot-designs
- renderer id: split-plot-designs-visual-model
- renderer version: 1
- model id: split-plot-designs-visual-model
- model revision: 1
- expression id: ast:split-plot-designs:expression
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
      - case-1: 4 whole plots × 2 subplots
      - case-2: 6 whole plots × 2 subplots
      - case-3: 4 whole plots × 3 subplots
      - case-4: More subplots, same hard-factor replication
      - case-5: Design backward from whole-plot replication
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
  - This card counts assignment units. It does not supply a mixed-model fit, variance-component estimate, or universal split-plot degrees-of-freedom formula.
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

## Parent-card sources (case derivation provenance is listed above)

- Source ID: source:local-completion:split-plot-designs. [Original offline authoring: Split-plot designs](). Locator: content/planning/local-physical-completion.json · split-plot-designs. Verification: offline author-derived; source verification pending. Rights: Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.
