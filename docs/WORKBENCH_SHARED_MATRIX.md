# Shared Workbench matrix

Date: 2026-11-30. Parent: `d14f426e`.
Branch: `codex/local-roadmap-completion`. Local work only.

The Workbench is one mounted playground with two independent module records.
It no longer mounts two complete laboratories beside each other. Select A or B
to inspect its Geometry, Graph or Spatial view in that same space.

| Principle | Implementation | Verification / remaining work |
|---|---|---|
| One shared visual host | One playground, stage, transport and active inspector | 162 focused cases and final 102 browser checks pass |
| Plug-in modules retain state | Independent parameters, view, camera, pin and inspector behind stable slot proxies | Real fractal/chaos state and switching/rollback tests pass |
| Connections reach inactive modules | Existing typed A→B and B→A ports update records without another mount | Held values, resumption and receiving edits retain the previous link rules |
| Graphs share actual axes | Inert Plot axis descriptor; same model, matching axes, units, ranges and scale | Peer curves/points share one plot; unsupported/custom scenes remain selectable individually |
| Clear visual identities | Rose long dashes identify the other module; existing pin styling retained | Exact coordinate and native keyboard/pointer browser checks pass in source preflight |
| One animation owner | Selected host owns input, motion and paced readings | Peer overlay follows painted linked values without altering the saved target |
| Mobile controls remain near shapes | Same input nodes move below the scene; optional experiments collapse | 29 px from stage to first input; exact node/focus/value survives resize; physical phone review remains open |
| Saved work remains portable | Existing slot IDs, module revisions and backup schema preserved | Capture/restore/import and failed-state recovery contracts pass |
| Existing card library | 367 cards, 1,839 examples, 741 declared views | Mathematical content and reference index are unchanged |
| Startup | No eager scene/overlay creation | 3/3 pass; maximum 583.3 ms under unchanged 1,500 ms Node/V8 proxy |
| Offline artifact | One self-contained app and local archive | Pass: static resources, hashes, standalone parity and 3,662-entry archive CRC/current-byte/privacy audit |
| Publication | Local branch only | No push, PR update or deployment |

Further work: adapters for legacy custom graphs and separately verified
cross-concept axes; physical touch, Safari, screen-reader speech and independent
teaching review. Geometry scenes with different meanings do not inherit an
invented common coordinate system.

[Validation and evidence](WORKBENCH_SHARED_VALIDATION.md).
