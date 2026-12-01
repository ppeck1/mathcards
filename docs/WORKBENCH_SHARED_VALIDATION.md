# Shared Workbench validation

Date: 2026-11-30. Parent: `d14f426e`.
Local branch: `codex/local-roadmap-completion`.

The [matrix](WORKBENCH_SHARED_MATRIX.md) records the corrected architecture.
Library content remains 367 draft cards, 1,839 worked examples, 741 views and
3,613 index entries. The preceding [atlas-depth validation](ATLAS_DEPTH_VALIDATION.md)
retains its own artifact and measurements.

| Check | Evidence |
|---|---|
| State, host, graph, links and portable recovery | 162 focused cases pass (session, overlay, host, links, workspace store/runtime/library, registry and Plot) |
| Source preflight | Initial 16 cases / 93 checks and 21 responsive follow-up checks pass |
| Final built browser replay | [16 cases / 102 checks pass](BROWSER_SHARED_WORKBENCH.json): 1365, 390 and 320 px plus a separate moving-input case |
| All-library initial mounts | 734 checks pass: every card at desktop and 390 px, no uncaught page error or page-wide overflow |
| Syntax, formatting and whitespace | 304 authored files pass syntax/whitespace; pinned formatting and diff checks pass |
| Startup | [3/3 pass](STARTUP_SHARED_WORKBENCH.json): 583.3 / 554.5 / 570.1 ms, unchanged 1,500 ms Node/V8 proxy; source stable |
| Offline and archive | Static resource/hash audit passes; 3,662-entry local archive passes CRC, current-source-byte, privacy and standalone parity checks |

Graph overlays currently require two states of the same model and exact Plot
axis descriptors. Different bounds, units or scales, custom graphs and relevant
non-null inspector settings decline the overlay and retain the selected view.
Only inert peer curves, dots and current markers are copied; input handles,
backgrounds, axes, IDs and active quantity keys remain owned by the selected
host. Invalid current input cannot create a new malformed comparison pin;
valid parameters whose result is undefined remain pinnable demonstrations.

Saved records retain both independent views and inspector states. The selected
module is a viewing choice; restoring keeps the current selection when possible.
The backup schema and existing work-0/work-1 identities have not changed.

Physical-phone touch, Safari, screen-reader speech, complete keyboard tours and
independent teaching review remain open. No files are pushed or deployed.

The browser run checks one stage/transport after switching, replacement and
navigation; independent camera/view/pin state; inactive typed links in both
directions; blocked/resuming values; receiving edits; UI save/export/import and
restore; exact shared graph coordinates; native keyboard/pointer input; linked
peer positions during follower interpolation; responsive node/focus retention;
and cleanup of media listeners. These are bounded headless Chrome flows, not a
physical-device or exhaustive accessibility certification.

A navigation check caught a Workbench-only callback reference in the Explore
demo during development; it was scoped back to its own function and both final
navigation and library mounts pass. The phone layout was also checked visually:
inputs follow the stage before optional readouts and guided experiments.

Offline artifact SHA-256: `a8d17cd00aa81068d05dde5c95d02ce783ba0d788205da26875422c2b30f0481`.
Canonical content SHA-256: `62885f294ea03461db433fb2ce017e93b2a6915c7e03e3e2e86a25cee8075723` (unchanged).

[Resource audit](ARTIFACT_SHARED_WORKBENCH.json).
[Desktop shared graph](shared-workbench-proofs/1365-shared-graph-shared-boltzmann-graph.png).
[Phone graph](shared-workbench-proofs/390-shared-graph-shared-probability-graph.png).
[Phone controls](shared-workbench-proofs/390-independent-state-single-host.png).

The local archive is `math_cards_v0_34_0.zip`, with 3,662 entries. Selection uses
tracked/staged public project paths only, so unrelated untracked work is not
traversed or included. Private working directories, QA captures and publication
working copies remain excluded. Archive hashes stay in ignored local QA output
to avoid a self-referential package digest. The byte audit is repeated after
this record is included. Nothing is pushed or deployed.
