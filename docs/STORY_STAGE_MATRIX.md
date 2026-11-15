# Story stage presentation matrix

Local review branch: `codex/local-roadmap-completion`. Date: 2026-11-15.
This local visual expansion follows the three-story checkpoint `da32094d`.
The live site is unchanged. It adds no cards, mathematical models, reference meanings or declared
views: the catalog remains at 359 cards, 1,799 examples and 725 views, with all
192 guided introductions and supplied book-subject evidence unchanged.

The stage now covers six existing stories:
[Partial derivative](../START_HERE.html#card/partial-derivative),
[Gradient](../START_HERE.html#card/gradient),
[Directional derivative](../START_HERE.html#card/directional-derivative) and
[Tangent plane](../START_HERE.html#card/tangent-plane), plus
[Gradient descent](../START_HERE.html#card/gradient-descent) and
[Gradient flow](../START_HERE.html#card/gradient-flow). The active chapter,
controls and calculation remain tied to the same evaluated quantities. General
Geometry, Graph and Spatial playground views remain available independently.

| Existing story | Connected visual and calculation | Representation boundary | Current review state |
|---|---|---|---|
| Partial derivative | A fixed-y surface section, gold local tangent and signed rise connect the changing x input to its partial derivative. | The local tangent's rise is a linear contribution, distinct from the actual curved section. | Source geometry and host checks pass; browser/phone review open. |
| Gradient | Analytic gradient components and their combined input-plane arrow follow the same evaluated hill. | The input-plane arrow retains the declared fixed 0.7 display multiplier. | Source checks pass; original compact proof unchanged. |
| Directional derivative | A unit bearing selects the surface section and local tangent, with signed component contributions. | The direction is a unit vector; a camera turn does not change the directional derivative. | Source checks pass; original compact proof unchanged. |
| Tangent plane | Plane prediction, actual surface point and signed error remain separate against fixed contextual bounds. | The plane is a local approximation, not the actual surface. | Source checks pass; original compact proof unchanged. |
| Gradient descent | Four evaluated discrete updates are lifted to the cost bowl, with the next endpoint highlighted. | Update points follow the existing discrete rule. The connecting path is not a claim that the updates are continuous gradient flow. | Source geometry and host checks pass; browser/phone review open. |
| Gradient flow | The exact exponential response from `(2,1)` is shown with its analytic local velocity and cost-rate tangent. Time and both bowl coefficients remain available as story inputs. | Cost x/y coordinates are normalized. The cost axis is fixed at 0–8, and the height-display factor is 0.45; this is not metre-for-metre physical height. | Source geometry and host checks pass; browser/phone review open. |

| Reference idea | Actual pilot implementation | Mathematical and implementation limits | Review state |
|---|---|---|---|
| [MathBox hyperbolic example](https://github.com/unconed/mathbox/blob/master/examples/math/hyperbolic.html): a quiet wire surface with two accented sections | A height-colored, depth-sorted mesh provides context while selected sections, points and outputs remain distinct. | The hill adapter retains `f(x,y)=4−0.5x²−0.25y²`; the cost adapter represents its own existing cost model. Neither adds the reference's saddle or a hyperbolic-geometry lesson. Mesh cells are sampled approximations; analytic readings come from the existing models. | Current geometry and binding checks pass; actual browser and phone layout review open. |
| [MathBox procedural example](https://github.com/unconed/mathbox/blob/master/examples/math/procedural.html): layered surface, grid and vector marks | The gradient story shows the actual analytic gradient on an input plane with a declared fixed 0.7 display multiplier. Directional change uses a unit bearing, its real surface section, a local tangent and signed component contributions. | The reference's procedural vectors are not the gradient of its shown surface. The pilot uses evaluated derivatives rather than copying those index/time expressions. No ambient vector motion or new timer is introduced. | Current encoding regressions pass; human interpretation review open. |
| [MathBox Hopf example](https://github.com/unconed/mathbox/blob/master/examples/math/hopf.html): a highlighted structure against subdued spatial context | The tangent-plane story keeps a quiet surface and plane context while distinguishing the plane prediction, actual surface point and signed error. Active story roles emphasize the relevant marks. | This is an existing tangent-plane calculation, not a Hopf fibration, four-dimensional projection or topology lesson. The reference's random deformation and autonomous wobble are not transferred. | Current source and fixed-bound checks pass; teaching and depth-perception review open. |
| [Grafar reactive data flow](https://github.com/thoughtspile/grafar/blob/master/README.md): mapped data and separate representations | Shared pure tools support separate hill and cost adapters behind the story-stage facade. The host retains parameters, reading pace and animation ownership. | No Grafar or MathBox engine, demo code or assets are installed. The adapters opt in only to the six authored story profiles and their allowed bounds; other settings fall back to the normal provider. | Current adapter and fallback regressions pass; browser lifecycle review remains separate. |
| Scene-first presentation | The responsive stage uses actual available width. Controls sit beside the scene, calculations follow the controls, and only the active chapter's prose is shown. Duplicate “Read this step” and timeline presentations are hidden for this pilot. | A larger scene does not replace the formula or imply a new mathematical quantity. Default compact framing is 360×460 and desktop framing is 760×520; narrower widths use their declared layout rather than simply shrinking a desktop SVG. | Current source proofs pass at 300, 360, 500 and 760 pixels; actual CSS and touch review remain open. |
| Stable spatial comparison | The hill stage retains uniform world-unit scaling before orthographic projection. The cost stage declares normalized x/y coordinates and a fixed 0.45 height-display factor. A separate view slider changes only camera orientation. | Screen lengths depend on projection and the declared profile scale; cost is not treated as metres. Mathematical parameters and reported results stay fixed through camera changes. Tangent-plane context uses fixed story-control bounds. | Current camera and geometry-invariance checks pass; physical input and reduced-motion preference review open. |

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

| Current expansion verification | Result and scope | Still needed |
|---|---|---|
| JavaScript and focused regressions | Pass: 1,496 full-suite tests, zero failures/skips; 31 focused tests include 18 stage tests | Actual browser and physical-device behavior remain separate. |
| Python pipeline and notation | Pass: 34 tests and 161,064 resolved notation occurrences; zero unresolved/review items | Independent mathematical and teaching review. |
| Source, formatting and shared SVG markup | Pass: 273 authored files, declared Prettier scope and 3,259 markup fragments with 1,450 isolated slot pairs | Browser layout and accessibility-tree behavior. |
| Expanded presentation proofs | Pass: 372 scenes, 3,767 labels, zero glyph issues; original three compact proofs byte-identical | Actual CSS, touch, phone legibility and short tangents near convergence. |
| Startup and offline delivery | Pass: three fixed attempts; median 1088.8 ms, maximum 1125.6 ms under 1,500 ms. Embedded resources, parity and ZIP checks pass. | Phone loading, delivery and memory; exact identities and proxy limits are in the expansion validation. |
| Browser, phone and accessibility | Open. The earlier local-file security rejection is not bypassed through another surface. | Layout, touch, keyboard, focus, motion preferences, storage and screen-reader review. |
| Publishing | Excluded. | A future explicit instruction before any push or deployment. |

## Historical three-story checkpoint

The following results belong to local commit `da32094d` (2026-11-13), before
this expansion and shared-tool extraction. They are retained as observations
of that artifact and do not qualify the current six-story source.

| Prior verification | Result and scope | Still needed at that checkpoint |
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

The historical [overview proof](presentation-story-stage/overview.png) and separate
[gradient desktop](presentation-story-stage/gradient-desktop.png),
[directional-derivative desktop](presentation-story-stage/directional-derivative-desktop.png)
and [tangent-plane desktop](presentation-story-stage/tangent-plane-desktop.png)
boards are source-generated renders. Compact proofs are retained for
[gradient](presentation-story-stage/gradient-compact.png),
[directional derivative](presentation-story-stage/directional-derivative-compact.png)
and [tangent plane](presentation-story-stage/tangent-plane-compact.png).
They do not qualify an actual browser or physical device.

The historical [startup report](STARTUP_STORY_STAGE.json) records every fixed
attempt. Its separate built-inline-script diagnostic has an 840.306 ms median
and 842.553 ms maximum; it does not replace the acceptance gate. The proxy
excludes delivery, HTML/CSS parsing, layout, paint, storage restoration,
main-view mounting, native MathML, physical touch and assistive technology.
These measurements are observations in this environment, not evidence of a
causal speedup or a phone load-time guarantee.

The [earlier validation record](STORY_STAGE_VALIDATION.md) retains the prior
artifact identities and check boundaries. The
[current expansion validation](STORY_STAGE_EXPANSION_VALIDATION.md) carries
the six-story results, current proofs and startup identity. Its new proof
[overview](presentation-story-stage-expansion/overview.png) is generated as part
of that qualification, separately from the retained earlier boards.
