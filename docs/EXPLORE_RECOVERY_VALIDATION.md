# Explore recovery and lesson navigation validation

Date: 2026-11-28. Local branch: `codex/local-roadmap-completion`.
Parent checkpoint: `4729dad4`. No push, pull-request update or deployment.

The [matrix](EXPLORE_RECOVERY_MATRIX.md) separates implemented behavior from
manual review. Canonical content and model definitions remain unchanged.

## Problems and boundaries

A whole-atlas search with no matches offered Search all ideas, which retained
the same query and scope and returned the same empty result. Recovery now offers
one clear action. A narrower search can still broaden to the whole atlas while
retaining its query. Clear labels identify the selected section or topic, and
the empty state does not duplicate that control above the results.

Lesson section focus previously depended on a valid Explore return record.
Directly opened lessons could scroll to a section while leaving keyboard focus
behind. Activating the same section URL could also leave its disclosure closed,
because no hashchange fired. Definitions targets an outer section whose actual
vocabulary disclosure needs to open. Malformed percent encoding in a card leaf
could throw after the main content had been cleared. Unknown or empty targets
also need to bring the fallback heading onscreen when entered from a low scroll
position.

The existing pure lesson-navigation module owns leaf identity and safe decoding.
The application owns the current card's reveal/focus handoff and cleanup. This
pass adds no mathematical clock, alternate model state or runtime loader.

## Verification

| Check | Result | Scope |
|---|---|---|
| Targeted interface regressions | Pass: 92 broader checks, followed by 67 final focused checks after the fallback correction; suites overlap and are not additive | Actual app handlers, pure leaf resolution, search recovery, history, host cleanup and presentation |
| Authored source and formatting | Pass: 282 authored files and declared Prettier scope | Existing authored-source scope and declared formatting |
| Build and canonical identity | Pass: all 188 current runtime scripts embedded; canonical and prepared data unchanged | Deterministic generation and unchanged content hash |
| Startup | Open: 2 of 3 pass; median 1205.5 ms, maximum 1503.7 ms exceeds 1,500 ms | Three fixed attempts with the unchanged 1,500 ms Node/V8 proxy gate |
| Offline application and ZIP | Pass: standalone/resource parity, final CRC/current-source/private-boundary audit | Embedded resources, source-byte parity, CRC and private exclusions |
| Local preview | Ready at http://127.0.0.1:59721/; served identity matches the measured artifact; opening queued in Codex | Serve and open the rebuilt artifact locally |
| Browser, physical phone and assistive technology | Open | Browser-control calls aborted before dispatch; no new screenshots or browser verification are claimed |

The complete mathematical regression suite is not repeated for this interface
checkpoint. The earlier 1,562 JavaScript and 36 Python results belong to
`4729dad4`, recorded in [its validation](EXPLORE_ACCESSIBILITY_VALIDATION.md).
Current targeted results are listed above. The final focused run rechecks all changed handlers after the last fallback correction. No mathematical models,
canonical cards, notation definitions or build serializers change in this pass.

## Startup and artifact identity

Report: [STARTUP_EXPLORE_RECOVERY.json](STARTUP_EXPLORE_RECOVERY.json).

| Identity | SHA-256 |
|---|---|
| Standalone artifact | `81b11434173be7d34ecbba6d0926ec87256269a46563ee5fb51d1720bbc72619` |
| Canonical content | `4261c1ea6d84df6547a143250dafcffdc8532269b0fc6449280f3fac93c4ab73` |
| Measured runtime scripts | `eafc3838e3f03dc4eb608e79d1cbf82d0b263d9ecb8369c78cd2034cf8704699` |
| Qualification inputs | `a054580558b615d59882a241c07b6c98860f0a27f6555f4544421a260686160c` |

The three fixed gate times are 1503.7, 1205.5, 1093.3 ms. The first attempt failed; it is retained. No retiming or threshold change follows this failure. Overall startup qualification remains open.
The separate built-prefix diagnostic measured median 1041.443 ms, maximum 1184.899 ms; it is not the acceptance gate. Standalone bytes: 26,307,009; gzip-level-6 estimate: 3,231,480 bytes (not measured network transfer).


The startup gate measures a Node/V8 bootstrap proxy before storage and main-view
mounting. It excludes disk/network delivery, HTML/CSS parsing, layout, paint,
native MathML, real input and assistive technology. Source is read before timing;
OS caches are not flushed. All predeclared attempts are retained. These results
will not certify physical-device startup or full-page usability.

Previous screenshots remain evidence for their recorded artifact. This pass
does not substitute synthetic DOM tests for actual browser, touch or speech
review. The review build stays on loopback, and `.local/` stays outside the ZIP.
