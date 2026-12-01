# Spatial story stage validation

Date: 2026-11-13. Local branch: `codex/local-roadmap-completion`.
This presentation checkpoint follows `4f482d21`. Nothing is pushed or deployed.

## Scope

Three existing stories opt into an original spatial stage: gradient,
directional derivative and tangent plane. The standalone catalog remains
359 cards, 1,799 examples, 725 playground views and 2,158 written exports.
All 192 guided introductions and the 295 book-subject identities keep their
existing scope. This checkpoint adds no mathematical model or reference term.

The [design](STORY_STAGE_DESIGN.md) and [matrix](STORY_STAGE_MATRIX.md) describe
the presentation and source inspirations. `src/story-stage.js` is a pure
adapter over the existing model evaluator and field mesh. The original
Geometry, Graph and general Spatial views stay available in the playground.
The new stage explicitly accepts the authored fixed hill and declared story
controls; other settings fall back to the established provider.

The 16-by-16 mesh samples the actual quadratic on the square from minus two
to two; its vertices have exact model heights and its faces are a sampled
representation between those vertices. Colors follow cell height. All three
world-coordinate axes use the same metre scale before orthographic projection.
The camera changes that projection, not the model, its inputs or its results.

Cyan and violet coordinate slices meet at the gradient's selected point.
The gradient lies in the horizontal input plane at a fixed 0.7 display scale;
it is neither the surface normal nor a simulated trajectory. The directional
story uses the actual bearing-aligned surface slice, its local tangent and
the two signed height contributions over a half-metre run. The tangent-plane
patch stays fixed over the declared displacement window; predicted and actual
points share horizontal coordinates, with actual minus predicted as the error.

The host retains its existing follower, clock, readable-number pacing,
quantity bindings, pause and cleanup. Camera input is excluded from the
mathematical slider trace handlers. Mobile token selection brings the scene
into view even though calculation panels now sit below the controls. The
duplicate reader and timeline are hidden only in these opted-in stories;
chapter buttons, one mathematical slider and the view-only slider remain.

## Verification

| Check | Result | Scope |
|---|---|---|
| New geometry and host tests | Pass: 11 tests | Authoritative world values, camera invariance, projection units, zero-gradient behavior, bounded geometry, scoped resources, fallback, camera events and lifecycle |
| Focused existing and new checks | Pass: 26 tests | Calculus/local-change integration, discrete story behavior and the new adapter/controller |
| Mobile token scrolling | Pass: extended controller assertion | Actual token handler targets the spatial scene; ordinary stories retain their old scroll target |
| Full JavaScript suite | Pass: 1,489 tests, zero failures or skips | Existing application contracts and the new story presentation |
| Full Python pipeline | Pass: 34 tests | Canonical schema, independent references, 6,390 contract cases and deterministic generation |
| Public notation | Pass: 161,026 inspected occurrences, zero unresolved or review entries | Declared mathematical content and reference coverage |
| Source and formatting | Pass: 271 source files and declared Prettier scope | Authored source syntax and whitespace |
| Shared SVG markup | Pass: 3,259 fragments, 8,361 IDs, 7,810 references and 1,450 slot pairs | Existing playground views and independent slot namespaces |
| Spatial source proofs | Pass: 114 scenes, 1,140 labels, zero glyph issues | Six default scenes and 108 boundary scenes across four widths and three viewing angles |
| Offline artifact and package | Pass: one embedded script, zero external resources; 3,417 ZIP entries | Source-byte parity, bundled notices, local links, private-path exclusions, CRC and standalone/manifest identity |
| Startup | Pass: three of three fixed attempts; median 900.3 ms, maximum 984.6 ms | Unchanged 1,500 ms Node/V8 proxy gate; every attempt retained |

The new tests call the actual model and story/controller modules. The
controller harness uses the actual CalculationFlow and Motion code with a
small DOM adapter; it does not implement HTML parsing or CSS layout. A camera
pointer sequence changes the SVG projection without changing parameters,
output, focus, active clocks or trace phase. Math sliders still trigger the
existing trace/follower, and destruction clears handlers and frames.

## Source proofs and review limits

The source-generated [overview](presentation-story-stage/overview.png) and
individual [gradient](presentation-story-stage/gradient-compact.png),
[direction](presentation-story-stage/directional-derivative-compact.png) and
[plane](presentation-story-stage/tangent-plane-compact.png) scenes were
inspected. Desktop [gradient](presentation-story-stage/gradient-desktop.png),
[direction](presentation-story-stage/directional-derivative-desktop.png) and
[plane](presentation-story-stage/tangent-plane-desktop.png) proofs accompany
them. They come from the actual model and renderer, not a proposed screenshot.

The [glyph audit](presentation-story-stage/glyph-audit.json) checks source text
bounds at widths 300, 360, 500 and 760 and camera positions 0, 0.65 and 1.
It does not qualify native font fallback, CSS composition, touch, focus,
screen-reader behavior or frame rate on a physical browser or phone.

Browser review remains open. A prior local-file opening was rejected by the
browser URL security policy; it was not retried through another surface.
The reference demonstrations were examined through their source, not watched
as rendered animations. No third-party code, shader, screenshot or artwork
was copied. Their source and MIT-license links are recorded in the matrix.

## Startup and artifact identity

Final report: [STARTUP_STORY_STAGE.json](STARTUP_STORY_STAGE.json). The three
predeclared gate attempts took 984.6, 855.7 and 900.3 ms. No attempts were
discarded or repeated to obtain a pass. A separate built-inline-script
diagnostic took a median 840.306 ms and maximum 842.553 ms; it does not replace
the unchanged gate. All source and qualification inputs remained stable.

The standalone HTML is 24,765,343 bytes; a local gzip-level-6 estimate is
3,155,132 bytes. That estimate is not a production delivery measurement.
A Node/V8 proxy is
not a measurement of phone loading, delivery, HTML/CSS parsing, layout, paint,
storage restoration or native MathML. Source strings are read before the timer
and operating-system caches are not flushed.

| Identity | SHA-256 |
|---|---|
| `dist/index.html` and `START_HERE.html` | `58ecf8ba42e0582e88a4dda8ebf3744e52720043557be394a7d957e2a1087e3e` |
| Canonical catalog content | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured source scripts | `f4a7003e9bff7ea663cb8fbf5a096a4df0ec2ee9a30168357aa1a2dd26b9bbfb` |
| Measured qualification inputs | `371bbda63f2e5d98eaa320f6f21e16bb052142aa2262e018e32b9291f0740722` |

Independent mathematical/teaching review and real browser, phone and
accessibility review remain open. Live publishing is outside this checkpoint.
