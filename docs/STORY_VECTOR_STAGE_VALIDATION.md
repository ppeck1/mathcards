# Vector story stage validation

Date: 2026-11-24. Local branch: `codex/local-roadmap-completion`.
This local checkpoint follows `19c8d02b`. Nothing is pushed or deployed.

The [matrix](STORY_STAGE_MATRIX.md) now covers ten existing stories. This pair
adds scalar triple product and vector projection; it adds no mathematical
model, public card or declared playground view. The catalog remains 359 cards,
1,799 examples and 725 views, with 192 bounded guided introductions.

## Geometry and ownership

`src/story-vector-stage.js` is a pure adapter over the existing model facade.
It uses the shared stage tools and host, preserving actual model coordinates,
the four volume controls, six projection controls, one animation clock,
readable-number pacing, semantic quantity bindings and cleanup. The camera
changes only projection. Unsupported settings return to the established view.
All eight prior compact and desktop proof PNGs remain byte-identical.

The frame has edges u=(a,0,0), v=(s,b,0), w=(1,0.5,h) metres. Its eight vertices
are the base parallelogram and a copy translated by w. Base area is ab, signed
triple product is abh and nonnegative geometric volume is |abh|. Shear changes
the actual solid without changing these perpendicular dimensions. Negative
height reverses orientation; a zero base extent or height collapses the solid.
The model's v×w result is used in the calculation, not mistaken for u×v.

Projection uses the actual input vectors, signed scalar component, parallel
vector p and residual u−p. The residual is orthogonal to the nonzero guide;
the two parts reconstruct u. A fixed-extent dashed line shows the guide span,
while its input arrow retains the actual guide length. Positive rescaling and
reversal of the guide preserve p; reversal changes the scalar component's sign.
A zero guide removes the projection geometry and displays the provider's
undefined-direction explanation. Returning to a nonzero guide restores it.

All spatial axes use a uniform, viewport-based metre scale, independent of the
selected values. A right-angle marker describes the world relationship, which
can appear oblique after projection. New story narratives, formulas and typed
quantity descriptions follow the same evaluated values, with no raw TeX.

## Current verification

| Check | Result | Scope |
|---|---|---|
| Focused integration | Pass: 60 tests, including 34 stage checks | Independent geometry, all inputs, semantic bindings, bounds, zero-guide recovery, camera, playback and cleanup |
| JavaScript suite | Pass: 1,512 tests, zero failures/skips | Complete application regression contracts |
| Python pipeline and notation | Pass: 35 tests; 161,112 notation occurrences, zero unresolved/review items | Independent references, 6,390 contract cases, deterministic generation, private boundaries and preview |
| Source and formatting | Pass: 276 authored files; declared Prettier scope passes | Authored syntax and whitespace |
| Shared SVG markup | Pass: 3,259 fragments, 8,361 IDs, 7,810 references and 1,450 slot pairs | All existing views, resource references and slot namespaces |
| Source scene proofs | Pass: 1,748 scenes, 9,699 labels, zero glyph issues | Twenty default scenes and 1,728 boundary scenes at four widths and three viewing angles |
| Startup | Pass: three of three; median 929.1 ms, maximum 974.5 ms | Unchanged 1,500 ms Node/V8 proxy gate, every attempt retained |
| Offline artifact and ZIP | Pass: standalone parity, one embedded script, zero external resources; ZIP CRC/source parity/private exclusions | Final archive audit repeated after retaining the current results and browser evidence |
| Fresh local instance | Pass: opened and preserved a new desktop volume-story tab | Height −2 to 1 changed signed output −12 to 6 m³; shear 1 to −1 changed the solid while preserving 6 m³. Restored height 1 and shear 1. |
| Phone and assistive technology | Open | Physical touch, fonts, keyboard, screen reader and complete manual flow review |

The [overview](presentation-story-vector-stage/overview.png),
[volume desktop](presentation-story-vector-stage/scalar-triple-product-desktop.png),
[projection desktop](presentation-story-vector-stage/vector-projection-desktop.png)
and [glyph audit](presentation-story-vector-stage/glyph-audit.json) are generated
from the actual renderer. Boundary cases include all volume-control corners,
all 64 signed component corners for projection, zero displacement, parallel and
perpendicular vectors, earlier-story boundaries and camera endpoints. The
undefined-guide state is checked separately, since it has no projection mesh.
These proofs do not qualify HTML/CSS layout or physical-device legibility.

The [desktop browser capture](presentation-story-vector-stage/browser-review.jpg)
shows the actual loopback preview with the story, calculation and solid together.
The review instance is `http://127.0.0.1:63737/#card/scalar-triple-product`.
This is a local desktop smoke check, not complete browser, phone or accessibility
qualification. The vector-projection browser flow remains open for manual review.

The pre-existing untracked `.local/` directory is untouched and excluded from
the archive. The preview helper serves only the built app and identity endpoint
on loopback; it exposes neither that directory nor the workspace filesystem.

## Startup identity and limits

Report: [STARTUP_STORY_VECTOR_STAGE.json](STARTUP_STORY_VECTOR_STAGE.json).
Every predeclared attempt is retained; none were discarded. This Node/V8 proxy excludes delivery, HTML/CSS parsing, layout, paint,
storage restoration, main-view mounting and native MathML. Source strings are
read before the timer and operating-system caches are not flushed. A separate
built-inline diagnostic is not a substitute for the acceptance gate.

| Identity | SHA-256 |
|---|---|
| Standalone artifact | `0e8ed05d590632cff72de3f39ca589d98ee586fca7a32afadf27bd070cfa2480` |
| Canonical catalog | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured source scripts | `aa4b18d97b74979096ecfe62976bcdabee331a8aa6880b287e3b8f80fdbf5b58` |
| Measured qualification inputs | `cfcb0cdbab011c0d97a4e95cfac9b2a40aa4765d49ee694e11ddd73610368918` |

Prior results in the [eight-story validation](STORY_GEOMETRY_STAGE_VALIDATION.md)
remain historical for that artifact. Independent mathematical and teaching
review remains open.

The three gate attempts took 974.5, 929.1, 898 ms. The separate built-inline diagnostic
measured median 831.608 ms and maximum 886.507 ms; it does not replace the gate.
The standalone file is 24,825,110 bytes; a local gzip-level-6 estimate
of 3,170,531 bytes is not a production transfer measurement.
