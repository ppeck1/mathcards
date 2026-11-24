# Geometry story stage validation

Date: 2026-11-24. Local branch: `codex/local-roadmap-completion`.
This checkpoint follows `d2da2b50`. No push or deployment is part of this work.

The [matrix](STORY_STAGE_MATRIX.md) now covers eight existing stories. The two
additions are cross product and sphere measurement. The catalog remains 359
cards, 1,799 examples and 725 declared playground views. Existing reference
meanings and the 192 guided introductions retain their prior scope.

## Representation and ownership

`src/story-geometry-stage.js` is a pure adapter over the existing model facade.
The shared stage tools provide a fixed, uniform xyz fit and center translation;
raw geometry and SVG metadata preserve actual model coordinates and units.
The original six compact and desktop proof images remain byte-identical.
The shared host retains all mathematical controls, one animation clock,
readable-number pacing, semantic focus, camera isolation and cleanup.
Provider-declared views are unchanged; the spatial story stage is an opt-in
presentation selected by the host.

The frame scene uses actual three-metre and two-metre edges. Its patch area is
the magnitude of the cross product, and the signed perpendicular component
determines orientation. A gold normal glyph has a fixed 0.9 display length and
conveys direction only; square-metre components are not plotted as metre
lengths. A collapsed frame has zero area and no normal-direction glyph.
Story wording refers to the fixed input plane rather than the display page.

The sphere mesh samples points whose distance from the center is the selected
radius. Its viewport scale stays fixed across radii. The great circle has area
πr², the entire surface 4πr² and the volume 4πr³/3. Its volume bar retains the
provider's fixed 0–550 m³ scale; small volumes are not artificially enlarged.
Fixed geometric lighting conveys depth, not another measured quantity.

## Current verification

| Check | Result | Scope |
|---|---|---|
| Focused integration | Pass: 62 tests, including 25 stage checks | Model values, degeneracy, units, uniform scaling, volume bar, bounds, fallback, provider views, clock, pacing and cleanup |
| JavaScript suite | Pass: 1,503 full-suite tests; the final readable-formula correction rechecked by 62 focused tests | Complete feature regressions, then focused story/geometry/controller and family integration on the final text |
| Python pipeline | Pass: 35 tests | Full pipeline before the final story-string correction; canonical mathematics unchanged, final deterministic build and notation checks repeated |
| Public notation | Pass: 161,061 occurrences, zero unresolved/review items | Final readable-formula text and reference coverage |
| Source and formatting | Pass: 275 authored files; declared Prettier scope passes | Authored syntax and whitespace |
| Shared SVG markup | Pass: 3,259 fragments, 8,361 IDs, 7,810 references and 1,450 slot pairs | Existing views, resource references and slot namespaces |
| Source scene proofs | Pass: 484 scenes, 4,475 labels, zero glyph issues | Four widths, three camera positions, angle reversals/collapses, radius endpoints and original-story regressions |
| Preview server | Pass: one integration test | Loopback bind, GET/HEAD parity, fresh rebuilt bytes, identity route, private/unknown/traversal-route rejection |
| Startup | Pass: three of three; median 919.4 ms, maximum 937.2 ms | Final artifact; unchanged 1,500 ms Node/V8 proxy gate, every attempt retained |
| Offline artifact and ZIP | Pass: standalone parity, one embedded script, zero external resources, ZIP CRC and source parity | Manifest, notices, local links and private-path exclusions including .local; final archive audit repeated after retaining these results |
| Fresh local instance | Opened and preserved in the in-app browser; readable formula and radius-to-volume update verified | Sphere radius 2 m gives 33.5103 m³; the server identity matches the final artifact |
| Physical phone and accessibility | Open | Touch, real fonts, keyboard and screen-reader behavior; source renders do not qualify these |

The [overview](presentation-story-geometry-stage/overview.png),
[frame desktop](presentation-story-geometry-stage/cross-product-desktop.png),
[sphere desktop](presentation-story-geometry-stage/sphere-measurement-desktop.png)
and [glyph audit](presentation-story-geometry-stage/glyph-audit.json) come from
the actual model and renderer. A boundary pass caught overlapping zero-area
and negative-normal annotations; both were repositioned before qualification.
The legacy compact-story assertion is preserved for ordinary book stories;
the cross-product branch explicitly tests its intentional full-stage policy.

## Local preview and private boundaries

`python tools/preview.py` serves only the built `dist/index.html` and an identity
endpoint over `127.0.0.1`, on an available port by default. It serves no directory
listing or workspace files. GET and HEAD are read-only, and cache-control is
`no-store`. A fresh origin gives a separate local review instance.

The pre-existing, untracked `.local/` directory is left untouched. Packaging
explicitly excludes that directory; the final ZIP audit checks the exclusion.
The earlier local-file URL opening remained unqualified. This checkpoint's
requested instance uses the built-in local HTTP preview route; no browser
security settings or permission barriers are changed.

## Startup identity and limits

Report: [STARTUP_STORY_GEOMETRY_STAGE.json](STARTUP_STORY_GEOMETRY_STAGE.json).
All three predeclared attempts are retained; none were discarded. The Node/V8 proxy excludes delivery, HTML/CSS parsing, layout,
paint, storage restoration, main-view mounting and native MathML. Source strings
are read before its timer, and operating-system caches are not flushed. It is
not a phone loading guarantee. Any separate built-inline diagnostic is reported
as such and does not replace the acceptance gate.

| Identity | SHA-256 |
|---|---|
| Standalone artifact | `c58d348af78339e816fe9275c13447396e7c86c6726d1b582dc135194e00d242` |
| Canonical catalog | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured source scripts | `9456f37f6428e542133dd7936118a46ef24d6734c138b4e0b920109ac4dd3925` |
| Measured qualification inputs | `a9624e9a59da89202dc938d3341df9270e2b2b9d2e7e3a86f2143888ee5925a4` |

Independent mathematical and teaching review remains open. Prior results in the
[six-story validation](STORY_STAGE_EXPANSION_VALIDATION.md) remain historical
evidence for its own artifact.

The final gate attempts took 937.2, 915.1, 919.4 ms. The separate built-inline diagnostic
measured median 849.011 ms and maximum 851.077 ms. It does not replace the gate.

## Desktop review outcome

The new tab is left on the sphere story at radius 2 m, with the complete scene
and its two controls visible. Its live formula and current volume (33.5103 m³)
were checked in the accessibility tree. The [browser screenshot](presentation-story-geometry-stage/browser-review.jpg)
records that state. This is a desktop smoke check, not full browser, phone or
assistive-technology qualification.

The browser check exposed literal TeX commands in the introductory story step.
That story-only formula now uses readable Unicode mathematics; canonical TeX
is unchanged. A host regression rejects leaked TeX commands in these stories.
The 62 focused tests, notation, source, formatting, build and three fixed
startup attempts were repeated for the corrected text. The earlier measurement
is retained separately in [the pre-correction report](STARTUP_STORY_GEOMETRY_STAGE_BEFORE_FORMULA.json).

The first detached sandbox server ended with its launch command, and its
replacement was isolated from the desktop. The working instance uses an
approved persistent host session, still bound only to 127.0.0.1. No firewall,
privacy or browser security setting was changed. The failed temporary tab is
not the delivered instance.
