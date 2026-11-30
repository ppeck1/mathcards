# Local release review validation

Date: 2026-11-29. Parent: `b00f85dc`.
Branch: `codex/local-roadmap-completion`. All work remains local.

Next checkpoint: the [atlas depth expansion](ATLAS_DEPTH_MATRIX.md) and its
[validation](ATLAS_DEPTH_VALIDATION.md). The counts, fingerprints and measured
observations below retain their original release-review scope.

## Scope and unchanged data

The catalog is still 363 cards, 1,819 examples and 733 declared views. Its
canonical content SHA-256 remains
`be7c6634aa6b091bc17f5bbc7b4f49a9927bbe62233f83c6063de16ecab9356f`.
No card, formula, example, unit definition, index entry or supplied book claim
is added, removed or rewritten by this checkpoint. The preceding mathematical
and notation audits remain historical evidence for the unchanged content.

## Runtime changes

Reference hydration retains eager projection checks and deep freezing while
deferring folded full-text rows until the first reference search call, including
the blank query used when opening Index. Card search separately
defers its complete recursive text projection until a nonempty card/combined
query. Both caches preserve the same searchable text, complete records, usage scopes,
source evidence and ranking for the compiled catalog and inert JSON reference.
The first nonempty combined/header query pays both preparation costs if neither
cache has been used. This moves one-time work; it does not eliminate it. Empty
queries and initial empty header mounting do not construct card rows. Definition,
area and roadmap requests also skip card rows, but can still prepare reference
rows through their index search.

Provider routing caches only the first successful owner, preserving precedence
and retrying unknown IDs. Model evaluation still runs on every request; no
mathematical result is cached. Registry copying reuses only branches already checked
as deeply immutable with ordinary same-realm prototypes. Hidden children and
parameters keep their prior independent-copy semantics. Generic registration
still validates defaults and output ports immediately. Installed factories now
materialize a requested module before exposing it, so unused modules do not
run their checks during startup. Workbench listing explicitly materializes the
complete catalog in its original order. Unknown or invalid modules are never
silently skipped. A private installation guard rejects synchronous reentrancy,
clears on failure and leaves the pending factory retryable. Unregistering either
a pending or active module cannot resurrect it; custom registration retains
generic duplicate/accessor validation. These paths have deterministic VM tests
and a separate read-only source review.

Sparse usage/context arrays, cycles and enumerable throwing accessors still
fail during hydration. Non-enumerable JavaScript getters cannot occur in the
prepared JSON; their side effects are outside the parity claim and may now
fail when first searched instead of during hydration.

## Browser-discovered repairs

Desktop compact controls all occupied grid row 1. Actual Chrome rectangles
confirmed four sliders at identical coordinates. Automatic rows separate them
and keep playback alongside the last control. Existing one-variable and guided
layouts retain their ordering.

The thermal diagrams encoded their result geometrically but hid the numerical
answer inside a calculation disclosure. These stories now request the shared
visible result band. Other compact scenes retain their own visible values and
gain a non-live text alternative. Values use the existing pacing and text-node
reuse; the change adds no clock or parameter store.

Opening modular arithmetic from a later Explore page exposed a shared mount
error: 28 older stories omit `sourceRefs` and `assumptions`. The host now uses explicit story
references when supplied and otherwise accepts the card's canonical references.
An explicit empty list remains empty, only HTTPS links are rendered and no
slug, title or keyword infers new attribution. Missing assumptions similarly
fall back to the canonical card conditions; explicit arrays, including empty
ones, take precedence.

Two mobile pages also overflowed horizontally because property derivations
placed long display MathML in ordinary paragraphs. The shared formula stylesheet
now gives only those paragraphs local horizontal scrolling. Full formulas and
font size remain intact; the page itself is not cropped. Six final-artifact
layouts record both edge glyphs reachable and native focus for each
needed local scroller; desktop formulas fit without a scroller. These results
are attached as `formulaScrollers` in the browser evidence.

## Evidence

| Check | Result |
|---|---|
| Targeted regression batches | Pass: 141 module/host/workspace cases, 21 full search/runtime/routing cases and 20 final presentation/mounted-reference cases |
| JavaScript functional regression | Broad run: 1,619/1,620 pass; one stale compact-output guard corrected and its complete six-test file passes. Fourteen mounted regression tests also pass |
| Authored source and formatting | Pass; 292 authored files and declared format scope |
| Final build | Pass; canonical content unchanged, standalone and fingerprint audit below |
| Final fixed startup qualification | Pass: 3/3; 1,140.2 / 742.8 / 769.2 ms; unchanged 1,500 ms test |
| Bounded story browser checks | Pass: 54 checks, including four controls per lesson, known results, zero/reversal states, handoff, Geometry/Graph, pins, readable node identity and dynamic reduced motion |
| Every-card browser smoke | Pass: all 363 initial stories at 1365 and 390 px (726 cases); no errors or page-wide overflow |
| Explore/index browser checks | Pass: 168 assertions in eight desktop/mobile cases covering scope, pagination, return/focus, empty recovery and linked symbol definitions |
| Keyboard, first-query and native MathML probes | Pass: native story/graph ArrowRight retain focus; visible conductivity token highlights its mark; fresh header queries and native math observed in two Chrome contexts |
| Offline artifact and package | Pass: one embedded app script, no external runtime resources, source/qualification/browser fingerprints agree; 3,592 ZIP entries pass CRC, current-byte and private-path checks |

The full functional run deliberately excludes the elapsed startup case, which
is run separately through the fixed three-attempt qualification. Its one
failure rejected all result nodes, including the newly required screen-reader
text alternative. The corrected guard still rejects a second visible result
band and now requires exactly one nonvisual current reading.

The earlier [three-attempt report](STARTUP_RELEASE_REVIEW.json) passed all
attempts for its earlier artifact (maximum 1,449.6 ms, median 1,083.6 ms).
It preceded the sparse-projection validation and legacy-reference repairs and
does not qualify the final artifact. A later [fixed report](STARTUP_RELEASE_FINAL.json)
for the repaired presentation still missed once at 1,520.7 ms (median 820.7 ms).
That result is retained and prompted per-module installation. The current
qualification is recorded separately below. The older [failed library report](STARTUP_DYNAMICS_LIBRARY.json)
is also retained. No threshold or startup-test assertion is changed.

Browser checks use an isolated headless Chrome profile with external requests
blocked. Viewports and browser accessibility trees are actual browser evidence,
not physical-phone touch or screen-reader speech certification. They do not
establish complete keyboard order, every interaction, first useful paint on a
phone, or mathematical correctness of a whole theory. Independent review and
exact-edition source verification remain open.

## Current artifact and observations

The [current fixed three-attempt qualification](STARTUP_MODULE_LOADING.json)
is complete, source-stable and passes all attempts. Its maximum is 1,140.2 ms
and median is 769.2 ms against the unchanged 1,500 ms limit. Separate inline
production-prefix diagnostics also pass; their maximum is 678.269 ms. These are
Node/V8 proxies excluding delivery, HTML/CSS layout, paint, storage restoration
and main-view mounting. OS caches were not flushed. All preceding failed and
passing reports remain available; the current report owns this artifact.

Artifact SHA-256: `5e8a1279d2fed2e0aaab592f937013ec95b7942d992b535dec839599b1e97f7c`.

The [browser evidence](BROWSER_RELEASE_REVIEW.json) records Chrome 157.0.8103.80
in fresh isolated contexts against the same served fingerprint. A first-character
header query (`e`) reached the next frame in 98.8 ms at desktop width and
90.9 ms at 390 px; subsequent `entropy` queries took 39.2 and 44.8 ms. These
are single observations per context, including the deferred preparation cost,
not new acceptance thresholds. Native MathML was visible and exposed mathematics
in Chrome's accessibility tree at both widths.

Actual browser captures: [desktop story](presentation-release-review/heat-conduction-desktop.png),
[mobile-width story](presentation-release-review/heat-conduction-mobile.png),
[Explore directory](presentation-release-review/explore-desktop.png),
and [linked symbol definition](presentation-release-review/index-mobile.png).

The initial browser pass found the missing source-reference/assumption fields
and two overflowing mobile derivations. The repairs were checked in the complete
rebuilt artifact, not only through a stylesheet override. Additional native
keyboard checks followed the visible resistance-calculation step into its
conductivity mark and then operated the graph point without losing focus.

The offline archive is assembled from this frozen, measured artifact using
the existing packager's file selection, private exclusions and fixed timestamps.
It is checked against all current archived source bytes without rebuilding
between measurement and bundling. `.local/`, repository metadata, credentials
and QA scratch artifacts are excluded. The static artifact audit also checks
55 documents, 726 local link targets and bundled vendor provenance.
