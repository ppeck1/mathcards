# Story stage presentation matrix

Local review branch: `codex/local-roadmap-completion`. Date: 2026-11-13.
This presentation pilot follows strategy commit `4f482d21`. The live site is
unchanged. It adds no cards, mathematical models, reference meanings or declared
views: the catalog remains at 359 cards, 1,799 examples and 725 views, with all
192 guided introductions and supplied book-subject evidence unchanged.

The pilot gives three existing stories a larger spatial stage:
[Gradient](../START_HERE.html#card/gradient),
[Directional derivative](../START_HERE.html#card/directional-derivative) and
[Tangent plane](../START_HERE.html#card/tangent-plane). The active chapter,
controls and calculation remain tied to the same evaluated quantities. General
Geometry, Graph and Spatial playground views remain available independently.

| Reference idea | Actual pilot implementation | Mathematical and implementation limits | Review state |
|---|---|---|---|
| [MathBox hyperbolic example](https://github.com/unconed/mathbox/blob/master/examples/math/hyperbolic.html): a quiet wire surface with two accented sections | A height-colored, depth-sorted hill mesh provides context; cyan and purple sections make local changes easier to follow. The selected point and output remain distinct. | The pilot retains the existing concave hill `f(x,y)=4−0.5x²−0.25y²`. It does not add the reference's saddle or a hyperbolic-geometry lesson. The 256 mesh quads are sampled surface approximations; analytic readings still come from the existing model. | Source geometry and binding checks pass; actual browser and phone layout review open. |
| [MathBox procedural example](https://github.com/unconed/mathbox/blob/master/examples/math/procedural.html): layered surface, grid and vector marks | The gradient story shows the actual analytic gradient on an input plane with a declared fixed 0.7 display multiplier. Directional change uses a unit bearing, its real surface section, a local tangent and signed component contributions. | The reference's procedural vectors are not the gradient of its shown surface. The pilot uses evaluated derivatives rather than copying those index/time expressions. No ambient vector motion or new timer is introduced. | Mathematical encoding and focused regressions pass; human interpretation review open. |
| [MathBox Hopf example](https://github.com/unconed/mathbox/blob/master/examples/math/hopf.html): a highlighted structure against subdued spatial context | The tangent-plane story keeps a quiet surface and plane context while distinguishing the plane prediction, actual surface point and signed error. Active story roles emphasize the relevant marks. | This is an existing tangent-plane calculation, not a Hopf fibration, four-dimensional projection or topology lesson. The reference's random deformation and autonomous wobble are not transferred. | Source and fixed-bound checks pass; teaching and depth-perception review open. |
| [Grafar reactive data flow](https://github.com/thoughtspile/grafar/blob/master/README.md): mapped data and separate representations | A small, pure story-stage adapter consumes the existing model result and trusted story reference. The host retains parameters, reading pace and animation ownership. | No Grafar or MathBox engine, demo code or assets are installed. The adapter opts in only to these three authored hill stories and their allowed bounds; other settings fall back to the normal provider. | Adapter and fallback regressions pass; browser lifecycle review remains separate. |
| Scene-first presentation | The responsive stage uses actual available width. Controls sit beside the scene, calculations follow the controls, and only the active chapter's prose is shown. Duplicate “Read this step” and timeline presentations are hidden for this pilot. | A larger scene does not replace the formula or imply a new mathematical quantity. Default compact framing is 360×460 and desktop framing is 760×520; narrower widths use their declared layout rather than simply shrinking a desktop SVG. | Source proof widths include 300, 360, 500 and 760 pixels; actual CSS and touch review open. |
| Stable spatial comparison | Uniform world-unit scale precedes orthographic projection. A separate view slider changes only camera orientation; mathematical parameters and reported results stay fixed. | Projected screen lengths can change with view direction. Camera changes are presentation changes, not mathematical input changes. Tangent-plane context uses fixed story-control bounds rather than expanding with the current error. | Camera endpoint and geometry invariance checks pass; physical input and reduced-motion preference review open. |

The reference examples were inspected as source. Their rendered WebGL animations
were not watched or certified in this checkpoint. The transferable ideas are
depth, layering, clear sections and focus against context; the pilot does not
claim visual or mathematical equivalence to those examples.

Both projects use MIT licenses: [MathBox](https://github.com/unconed/mathbox/blob/master/LICENSE.md)
and [Grafar](https://github.com/thoughtspile/grafar/blob/master/LICENSE). Those
licenses permit software reuse subject to retaining their copyright and
permission notices. The pilot uses original code and assets, records the design
inspiration and vendors neither library. Any later import of their code would
need the applicable notices and a separate check of dependencies or shaders.

| Current verification | Result and scope | Still needed |
|---|---|---|
| JavaScript regressions | Full suite passes: 1,489 tests, zero failures and zero skips. The focused subset contains 11 new tests and 15 existing tests: 26 total. | Actual browser and physical-device behavior remain separate. |
| Python pipeline | All 34 tests pass. | Independent mathematical and teaching review. |
| Public notation | All 161,026 inspected occurrences resolve, with zero unresolved or review items. | Human interpretation and assistive-technology review. |
| Source and formatting | Syntax and whitespace checks pass for 271 authored source files; the declared formatting scope passes. | No additional source check is deferred. |
| Shared SVG markup | All-module audit passes: 3,259 fragments, 8,361 IDs, 7,810 references and 1,450 isolated slot pairs. | Browser layout and accessibility-tree behavior. |
| Source presentation proof | 114 scenes, 1,140 measured labels and zero glyph issues across declared widths, camera values 0/0.65/1 and input endpoints. | Actual CSS layout, raster clipping in browsers, phone readability and touch. |
| Models and content | Existing models, canonical mathematics, index meanings and declared-view counts retain their prior scope. | Independent mathematical and teaching review of the presentation. |
| Startup budget | All three fixed attempts pass: median 900.3 ms, maximum 984.6 ms against the unchanged 1,500 ms Node/V8 proxy gate. | Phone startup, delivery and memory review. |
| Offline delivery | Pass: one embedded script, zero external resources and 3,417 ZIP entries. CRC, current source-byte parity, private-path exclusions and standalone/manifest identity pass; artifact identities are in the validation record. | Actual browser delivery remains outside the static package audit. |
| Browser, phone and accessibility | Open. A prior local-file opening was rejected by the browser URL security policy; it is not retried through another surface. | Story navigation, view control, focus, motion preference, storage and screen-reader checks on real devices. |
| Publishing | Excluded. | A future explicit instruction before any push or deployment. |

The [overview proof](presentation-story-stage/overview.png) and separate
[gradient desktop](presentation-story-stage/gradient-desktop.png),
[directional-derivative desktop](presentation-story-stage/directional-derivative-desktop.png)
and [tangent-plane desktop](presentation-story-stage/tangent-plane-desktop.png)
boards are source-generated renders. Compact proofs are retained for
[gradient](presentation-story-stage/gradient-compact.png),
[directional derivative](presentation-story-stage/directional-derivative-compact.png)
and [tangent plane](presentation-story-stage/tangent-plane-compact.png).
They do not qualify an actual browser or physical device.

The retained [startup report](STARTUP_STORY_STAGE.json) records every fixed
attempt. Its separate built-inline-script diagnostic has an 840.306 ms median
and 842.553 ms maximum; it does not replace the acceptance gate. The proxy
excludes delivery, HTML/CSS parsing, layout, paint, storage restoration,
main-view mounting, native MathML, physical touch and assistive technology.
These measurements are observations in this environment, not evidence of a
causal speedup or a phone load-time guarantee.

The [validation record](STORY_STAGE_VALIDATION.md) carries final measured
results, artifact identities and the precise boundaries of each check.
