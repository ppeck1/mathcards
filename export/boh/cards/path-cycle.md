---
boh: {"authority_state": "non_authoritative", "canonical_layer": "supporting", "document_class": "reference", "document_id": "math:concept:path-cycle", "id": "math:concept:path-cycle", "project": "Mathematical Expression Atlas", "provenance": {"card_id": "math:concept:path-cycle", "exporter_version": "0.2.1", "hash_scope": "sorted compact Unicode card JSON; not generated Markdown bytes", "mode": "math_atlas_projection_v0_1", "source_registry_sha256": "cc72d4df44d8c5c6f04bec5947f1feffcd0dde084e271a11432dc00c971a55aa", "source_revision": "0.1.0-draft", "upstream_content_sha256": "8f0401383556aa9fd42b0a71d5071ec39f24e601d9de29e58c4840f622ef2061"}, "purpose": "A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning.", "review_state": "none", "rubrix": {"operator_intent": "capture", "operator_state": "observe"}, "source_hash": "8f0401383556aa9fd42b0a71d5071ec39f24e601d9de29e58c4840f622ef2061", "status": "draft", "title": "Walks, simple paths and cycles", "topics": ["mathematics", "discrete-computation", "modeling", "path cycle"], "type": "reference", "updated": "2026-11-11T00:00:00Z", "version": "0.1.0-draft"}
---

# Walks, simple paths and cycles

Draft teaching specimen. A registered interactive renderer is available in the accompanying application; retained source fields describe the original specimen and its pending review.

Definition unit math:concept:path-cycle; revision 0.1.0-draft. Setting: A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning. Expression: $W=(v_0,\ldots,v_n),\quad\{v_{i-1},v_i\}\in E,\qquad K=|\{v_0,\ldots,v_n\}|$. Conditions required for a defined value (a case may test their violation): The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE. The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable. The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0. A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex. Scope: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.

## Schema Version

0.1.0

## Id

math:concept:path-cycle

## Slug

path-cycle

## Type

concept

## Title

Walks, simple paths and cycles

## Revision

0.1.0-draft

## Publication Status

draft

## Updated

2026-11-11T00:00:00Z

## Review

- mathematics: Original derivation; independent review pending
- history: No sources browsed or priority claims made
- interaction: Implemented quantitative model with independent reference fixtures; device review pending

## Source Policy

Original offline mathematical construction. Finite examples and independent arithmetic fixtures do not certify general theories or establish historical or book-page claims.

## Aliases

- path cycle

## Branches

- discrete-computation
- modeling

## Expressive Job

- evaluate
- visualize
- compare

## Purpose

A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning.

## Meaning

A walk in a graph is a vertex sequence whose consecutive vertices are joined by edges. A simple path has no repeated vertex. A closed walk returns to its first vertex; in a simple undirected graph a simple cycle has at least three edges and repeats no vertex except its start at the end. Reusing an edge or backtracking can make a closed walk fail to be a simple cycle. The model traces actual edge prefixes and counts distinct visited vertices.

## Prerequisites

- required:
  []
- helpful:
  - math:concept:graph-theory
  - math:concept:set
- depth:
  []

## Definition

- setting: A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning.
- formal latex: W=(v_0,\ldots,v_n),\quad\{v_{i-1},v_i\}\in E,\qquad K=|\{v_0,\ldots,v_n\}|
- signature:
  - n: Actual number of traversed edges
  - K: Number of distinct visited vertices
  - r: Number of repeated edge traversals
- conditions:
  - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
  - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
  - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
  - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
- domain notes: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
- proof status: Definition and original bounded derivations. Finite fixtures are not a proof for arbitrary objects.
- source refs:
  - source:essential-space:path-cycle

## Grammar

- pronunciation: Walks, simple paths and cycles
- expression latex: W=(v_0,\ldots,v_n),\quad\{v_{i-1},v_i\}\in E,\qquad K=|\{v_0,\ldots,v_n\}|
- formation rule: A walk in a graph is a vertex sequence whose consecutive vertices are joined by edges. A simple path has no repeated vertex. A closed walk returns to its first vertex; in a simple undirected graph a simple cycle has at least three edges and repeats no vertex except its start at the end. Reusing an edge or backtracking can make a closed walk fail to be a simple cycle. The model traces actual edge prefixes and counts distinct visited vertices.
- precedence: Use the declared representation, grouping, units and graph conventions before evaluation.
- symbols:
  - Item:
    - token: n
    - role: Actual number of traversed edges
    - type: Declared model input or measured mathematical result
  - Item:
    - token: K
    - role: Number of distinct visited vertices
    - type: Declared model input or measured mathematical result
  - Item:
    - token: r
    - role: Number of repeated edge traversals
    - type: Declared model input or measured mathematical result
- ast:
  - id: ast:path-cycle:expression
  - root: n:output
  - nodes:
    - Item:
      - id: n:prefix
      - kind: variable
      - type: Declared model input
      - symbol: prefix
      - scope ref: scope:path-cycle
    - Item:
      - id: n:walk
      - kind: variable
      - type: Declared model input
      - symbol: walk
      - scope ref: scope:path-cycle
    - Item:
      - id: n:rule
      - kind: functionRef
      - type: Bounded mathematical relation
      - ref: W=(v_0,\ldots,v_n),\quad\{v_{i-1},v_i\}\in E,\qquad K=|\{v_0,\ldots,v_n\}|
    - Item:
      - id: n:partial-0
      - kind: apply
      - type: Declared model result
      - function: n:rule
      - argument: n:prefix
    - Item:
      - id: n:output
      - kind: apply
      - type: Declared model result
      - function: n:partial-0
      - argument: n:walk
  - scopes:
    - Item:
      - id: scope:path-cycle
      - kind: modelExpression
      - free variables:
        - prefix
        - walk
      - external parameters:
        - Fixed basis or graph; stated model laws
      - domain condition: The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE. The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable. The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0. A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
- parse errors:
  - Item:
    - input: Use an unsupported parameter or ignore the declared representation
    - status: model mismatch
    - reason: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
- ast coverage: Typed application outline; the provider implements the bounded relation rather than evaluating formula text.
- output symbol bindings:
  - n: prefix
  - K: output
  - r: repeatedEdges

## Properties

- Item:
  - claim: A walk must respect adjacency at every step.
  - conditions: The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE. The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable. The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0. A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - derivation: \{v_{i-1},v_i\}\in E\quad(1\le i\le n)
  - status: Original definition or stated-model consequence; independent review pending
  - example ref: math:example:path-cycle:case-1
- Item:
  - claim: A simple path has n+1 distinct visited vertices.
  - conditions: The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE. The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable. The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0. A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - derivation: K=n+1\quad\text{for a simple path of }n\text{ edges}
  - status: Original definition or stated-model consequence; independent review pending
  - example ref: math:example:path-cycle:case-1
- Item:
  - claim: A simple cycle closes and has at least three edges with distinct internal vertices.
  - conditions: The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE. The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable. The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0. A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - derivation: v_n=v_0,\quad n\ge3,\quad|\{v_0,\ldots,v_{n-1}\}|=n
  - status: Original definition or stated-model consequence; independent review pending
  - example ref: math:example:path-cycle:case-1
- Item:
  - claim: A closed walk need not be a simple cycle.
  - conditions: The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE. The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable. The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0. A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - derivation: A,B,C,B,A\quad\text{repeats both }AB\text{ and }BC
  - status: Original definition or stated-model consequence; independent review pending
  - example ref: math:example:path-cycle:case-1

## History

- status: source_gap
- claims:
  []
- research tasks:
  - Verify source and notation history before making priority assertions.
- reader text: No historical attribution or exact-edition book page was checked offline.

## Connections

- Item:
  - target: math:concept:graph-theory
  - type: uses
  - conditions: Use the linked lesson only under its own declared conditions.
  - reason: Preparation for this bounded mathematical construction.
  - target status: available
  - evidence status: Original editorial mathematical connection; independent review pending
  - source refs:
    []
- Item:
  - target: math:concept:set
  - type: uses
  - conditions: Use the linked lesson only under its own declared conditions.
  - reason: Preparation for this bounded mathematical construction.
  - target status: available
  - evidence status: Original editorial mathematical connection; independent review pending
  - source refs:
    []

## Examples

- Item:
  - id: math:example:path-cycle:case-1
  - title: Four-edge simple path
  - role: original_worked_derivation
  - question: Four-edge simple path
  - setting: A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning.
  - assumptions:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - inputs:
    - prefix: 4
    - walk: path
  - steps:
    - Item:
      - index: 1
      - expression: n = 4; W = (A,B,C,D,E)
      - reason: Each consecutive vertex pair must be an edge of the fixed undirected graph.
    - Item:
      - index: 2
      - expression: Distinct stations = {A,B,C,D,E}; distinct edges = 4
      - reason: A,B,C,D,E are all different and every consecutive pair is an edge.
    - Item:
      - index: 3
      - expression: K = 5 vertices; repeated traversals = 0
      - reason: Four traversals visit five distinct stations.
  - result:
    - approximate: 5
  - interpretation: Four traversals visit five distinct stations.
  - independent check:
    - method: Independent adjacency-set validation of the selected vertex sequence, followed by prefix enumeration of distinct vertices and undirected edges; tools/essential_space_reference.py.
    - expected: 5
  - limits: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
  - preset:
    - prefix: 4
    - walk: path
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
- Item:
  - id: math:example:path-cycle:case-2
  - title: Four-edge simple cycle
  - role: original_worked_derivation
  - question: Four-edge simple cycle
  - setting: A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning.
  - assumptions:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - inputs:
    - prefix: 4
    - walk: cycle
  - steps:
    - Item:
      - index: 1
      - expression: n = 4; W = (A,B,C,D,A)
      - reason: Each consecutive vertex pair must be an edge of the fixed undirected graph.
    - Item:
      - index: 2
      - expression: Distinct stations = {A,B,C,D}; distinct edges = 4
      - reason: A,B,C,D,A closes with distinct internal vertices and four edges.
    - Item:
      - index: 3
      - expression: K = 4 vertices; repeated traversals = 0
      - reason: The start is counted once, giving four distinct stations.
  - result:
    - approximate: 4
  - interpretation: The start is counted once, giving four distinct stations.
  - independent check:
    - method: Independent adjacency-set validation of the selected vertex sequence, followed by prefix enumeration of distinct vertices and undirected edges; tools/essential_space_reference.py.
    - expected: 4
  - limits: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
  - preset:
    - prefix: 4
    - walk: cycle
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
- Item:
  - id: math:example:path-cycle:case-3
  - title: Repeated use of one link
  - role: original_worked_derivation
  - question: Repeated use of one link
  - setting: A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning.
  - assumptions:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - inputs:
    - prefix: 4
    - walk: repeating
  - steps:
    - Item:
      - index: 1
      - expression: n = 4; W = (A,B,A,B,C)
      - reason: Each consecutive vertex pair must be an edge of the fixed undirected graph.
    - Item:
      - index: 2
      - expression: Distinct stations = {A,B,C}; distinct edges = 2
      - reason: A,B,A,B,C uses AB three times and BC once.
    - Item:
      - index: 3
      - expression: K = 3 vertices; repeated traversals = 2
      - reason: There are three distinct vertices, two distinct edges and two repeated traversals.
  - result:
    - approximate: 3
  - interpretation: There are three distinct vertices, two distinct edges and two repeated traversals.
  - independent check:
    - method: Independent adjacency-set validation of the selected vertex sequence, followed by prefix enumeration of distinct vertices and undirected edges; tools/essential_space_reference.py.
    - expected: 3
  - limits: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
  - preset:
    - prefix: 4
    - walk: repeating
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
- Item:
  - id: math:example:path-cycle:case-4
  - title: Closed is not necessarily a cycle
  - role: original_worked_derivation
  - question: Closed is not necessarily a cycle
  - setting: A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning.
  - assumptions:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - inputs:
    - prefix: 4
    - walk: closed
  - steps:
    - Item:
      - index: 1
      - expression: n = 4; W = (A,B,C,B,A)
      - reason: Each consecutive vertex pair must be an edge of the fixed undirected graph.
    - Item:
      - index: 2
      - expression: Distinct stations = {A,B,C}; distinct edges = 2
      - reason: A,B,C,B,A returns to A but repeats B and both used links.
    - Item:
      - index: 3
      - expression: K = 3 vertices; repeated traversals = 2
      - reason: It is a closed walk with three distinct vertices, not a simple cycle.
  - result:
    - approximate: 3
  - interpretation: It is a closed walk with three distinct vertices, not a simple cycle.
  - independent check:
    - method: Independent adjacency-set validation of the selected vertex sequence, followed by prefix enumeration of distinct vertices and undirected edges; tools/essential_space_reference.py.
    - expected: 3
  - limits: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
  - preset:
    - prefix: 4
    - walk: closed
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
- Item:
  - id: math:example:path-cycle:case-5
  - title: The starting station counts
  - role: original_worked_derivation
  - question: The starting station counts
  - setting: A courier follows links among five stations A,B,C,D,E. The only undirected edges are AB,BC,CD,DA and DE. Choose a full four-edge itinerary and reveal its integer prefix. Repeated traversals use separate numbered lanes; drawn edge lengths carry no distance or cost meaning.
  - assumptions:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - inputs:
    - prefix: 0
    - walk: path
  - steps:
    - Item:
      - index: 1
      - expression: n = 0; W = (A)
      - reason: Each consecutive vertex pair must be an edge of the fixed undirected graph.
    - Item:
      - index: 2
      - expression: Distinct stations = {A}; distinct edges = 0
      - reason: The prefix contains only A. No edge is traversed.
    - Item:
      - index: 3
      - expression: K = 1 vertex; repeated traversals = 0
      - reason: One vertex is visited before the first move.
  - result:
    - approximate: 1
  - interpretation: One vertex is visited before the first move.
  - independent check:
    - method: Independent adjacency-set validation of the selected vertex sequence, followed by prefix enumeration of distinct vertices and undirected edges; tools/essential_space_reference.py.
    - expected: 1
  - limits: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
  - preset:
    - prefix: 0
    - walk: path
  - provenance:
    - kind: original worked derivation
    - mathematical review: author-derived; independent review pending
    - external source refs:
      []
  - conditions to check:
    - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
    - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
    - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
    - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.

## Interactive

- component id: component:path-cycle
- renderer id: path-cycle-visual-model
- renderer version: 1
- model id: path-cycle-visual-model
- model revision: 1
- expression id: ast:path-cycle:expression
- interaction status: implemented
- description: A walk in a graph is a vertex sequence whose consecutive vertices are joined by edges. A simple path has no repeated vertex. A closed walk returns to its first vertex; in a simple undirected graph a simple cycle has at least three edges and repeats no vertex except its start at the end. Reusing an edge or backtracking can make a closed walk fail to be a simple cycle. The model traces actual edge prefixes and counts distinct visited vertices.
- controls:
  - Item:
    - id: prefix
    - type: number
    - default: 4
    - min: 0
    - max: 4
    - step: 1
  - Item:
    - id: walk
    - type: enum
    - default: path
    - values:
      - path
      - cycle
      - repeating
      - closed
      - invalid
    - value labels:
      - path: Simple path ABCDE
      - cycle: Simple cycle ABCDA
      - repeating: Repeated edge ABABC
      - closed: Closed walk ABCBA
      - invalid: Invalid itinerary ACBDE
- expected cases:
  - Item:
    - input:
      - prefix: 0
      - walk: path
    - status: valid
    - output: 1
  - Item:
    - input:
      - prefix: 1
      - walk: path
    - status: valid
    - output: 2
  - Item:
    - input:
      - prefix: 2
      - walk: path
    - status: valid
    - output: 3
  - Item:
    - input:
      - prefix: 3
      - walk: path
    - status: valid
    - output: 4
  - Item:
    - input:
      - prefix: 4
      - walk: path
    - status: valid
    - output: 5
  - Item:
    - input:
      - prefix: 0
      - walk: cycle
    - status: valid
    - output: 1
  - Item:
    - input:
      - prefix: 1
      - walk: cycle
    - status: valid
    - output: 2
  - Item:
    - input:
      - prefix: 2
      - walk: cycle
    - status: valid
    - output: 3
  - Item:
    - input:
      - prefix: 3
      - walk: cycle
    - status: valid
    - output: 4
  - Item:
    - input:
      - prefix: 4
      - walk: cycle
    - status: valid
    - output: 4
  - Item:
    - input:
      - prefix: 0
      - walk: repeating
    - status: valid
    - output: 1
  - Item:
    - input:
      - prefix: 1
      - walk: repeating
    - status: valid
    - output: 2
  - Item:
    - input:
      - prefix: 2
      - walk: repeating
    - status: valid
    - output: 2
  - Item:
    - input:
      - prefix: 3
      - walk: repeating
    - status: valid
    - output: 2
  - Item:
    - input:
      - prefix: 4
      - walk: repeating
    - status: valid
    - output: 3
  - Item:
    - input:
      - prefix: 0
      - walk: closed
    - status: valid
    - output: 1
  - Item:
    - input:
      - prefix: 1
      - walk: closed
    - status: valid
    - output: 2
  - Item:
    - input:
      - prefix: 2
      - walk: closed
    - status: valid
    - output: 3
  - Item:
    - input:
      - prefix: 3
      - walk: closed
    - status: valid
    - output: 3
  - Item:
    - input:
      - prefix: 4
      - walk: closed
    - status: valid
    - output: 3
  - Item:
    - input:
      - prefix: 4
      - walk: path
    - status: valid
    - output: 5
  - Item:
    - input:
      - prefix: 4
      - walk: cycle
    - status: valid
    - output: 4
  - Item:
    - input:
      - prefix: 4
      - walk: repeating
    - status: valid
    - output: 3
  - Item:
    - input:
      - prefix: 4
      - walk: closed
    - status: valid
    - output: 3
  - Item:
    - input:
      - prefix: 0
      - walk: path
    - status: valid
    - output: 1
  - Item:
    - input:
      - prefix: -0.01
      - walk: path
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: 4.01
      - walk: path
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: true
      - walk: path
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: 2
      - walk: path
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: null
      - walk: path
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: 4
      - walk: unknown
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: 4
      - walk: null
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: 4
      - walk: true
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: 2.5
      - walk: path
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: 4
      - walk: invalid
    - status: invalid_parameters
  - Item:
    - input:
      - prefix: 2.25
      - walk: path
    - status: invalid_parameters
- compute: W=(v_0,\ldots,v_n),\quad\{v_{i-1},v_i\}\in E,\qquad K=|\{v_0,\ldots,v_n\}|
- numeric tolerance: 2e-11
- invariants:
  - The graph is finite, simple, undirected and unweighted; its only edges are AB,BC,CD,DA,DE.
  - The entire selected itinerary must be a valid walk before a prefix is traced. The invalid A–C itinerary is explicitly unavailable.
  - The prefix n is an integer from0 to4 and counts traversed edges, including repeated use. The starting vertex is visited even when n=0.
  - A simple path uses no repeated vertex; a simple undirected cycle has at least three edges and repeats only its starting vertex.
  - The host owns time and interpolation; the provider is deterministic and clock-free.
  - Current and pinned quantities use the same fixed axes.
- limits:
  - Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
- fallback: Read the five worked examples and exact stated model without animation.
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
  - prompt: What does the primary output mean?
  - answer: The number K of distinct visited vertices in the actual traversed prefix, including the starting vertex.
- Item:
  - prompt: Does the finite display prove the whole subject?
  - answer: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.

## Representations

- Item:
  - kind: geometry
  - description: Actual numbered edge traversals on the fixed courier graph, with separate lanes for repeated traversals and marks for distinct visited vertices. Layout distances carry no weight or travel-time meaning.
- Item:
  - kind: graph
  - description: The number of distinct visited vertices against the integer edge-prefix count; samples are discrete and are not joined as a continuous quantity.
- Item:
  - kind: substitution
  - description: W=(v_0,\ldots,v_n),\quad\{v_{i-1},v_i\}\in E,\qquad K=|\{v_0,\ldots,v_n\}|

## Applications

- Item:
  - context: Four-edge simple path
  - mapping: Four traversals visit five distinct stations.
  - limitations: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
  - evidence kind: constructed_example
  - example ref: math:example:path-cycle:case-1
- Item:
  - context: Four-edge simple cycle
  - mapping: The start is counted once, giving four distinct stations.
  - limitations: Only the stated five-vertex graph and listed itineraries are implemented. Geometry is layout, not a distance metric. Dots at integer prefixes do not describe fractional walks. Directed graphs, multigraph cycles, shortest-path costs and route enumeration require separate models.
  - evidence kind: constructed_example
  - example ref: math:example:path-cycle:case-2

## Source Refs

- source:essential-space:path-cycle

## Review Gaps

- Independent mathematical and teaching review.
- Primary-source and exact-edition verification.
- Browser, phone and assistive-technology review.

## Change Log

- Local essential-space lesson: real quantitative controls, connected story and two measured views.

## Glossary

- Item:
  - id: essential-space-path-cycle-walk
  - title: Walk
  - definition: A vertex sequence with every consecutive pair joined by an edge; repetitions are allowed.
  - example: A–B–A–B–C is a valid walk on the stated graph.
  - symbols:
    []
- Item:
  - id: essential-space-path-cycle-simple-path
  - title: Simple path
  - definition: A walk with no repeated vertex. This convention permits the zero-edge path at one vertex.
  - example: A–B–C–D–E is a four-edge simple path.
  - symbols:
    []
- Item:
  - id: essential-space-path-cycle-simple-cycle
  - title: Simple undirected cycle
  - definition: A closed walk with at least three edges and no repeated vertex except the start at the end.
  - example: A–B–C–D–A is a simple cycle in this graph.
  - symbols:
    []
- Item:
  - id: essential-space-path-cycle-closed-walk
  - title: Closed walk
  - definition: A nonzero-edge walk whose final vertex equals its first.
  - example: A–B–C–B–A closes but is not a simple cycle.
  - symbols:
    []
- Item:
  - id: essential-space-path-cycle-walk-prefix
  - title: Walk prefix
  - definition: The initial segment containing the specified number of edge traversals.
  - example: Prefix zero visits A and traverses no edge.
  - symbols:
    []

## Referenced source registry

- Source ID: source:essential-space:path-cycle. [Original offline construction: Walks, simple paths and cycles](). Locator: src/essential-space.js; tools/essential_space_reference.py. Verification: Original offline author derivation with an independent arithmetic implementation. No external source or exact-edition page was consulted; independent mathematical and teaching review remains open.. Rights: Original scenarios, worked examples and code-native graphics; no external exercise, illustration or dataset reproduced.
