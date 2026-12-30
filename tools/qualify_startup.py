"""Run twelve sequential browser reviews on the same local web artifact."""
import hashlib
import json
from pathlib import Path
import statistics
import subprocess
from threading import Thread

from preview import ROOT, create_server

ROUTES = ("#explore", "#card/ratio-scale", "#workbench")
BATCHES = 12


def qualify():
    digest = hashlib.sha256((ROOT / "dist/web/index.html").read_bytes()).hexdigest()
    expected = [(route, trial) for route in ROUTES for trial in (1, 2, 3)]
    print(f"Web entry SHA-256 {digest}", flush=True)
    valid = True
    times = []
    with create_server(web=True) as server:
        url = f"http://127.0.0.1:{server.server_port}/"
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            for batch in range(1, BATCHES + 1):
                run = subprocess.run(
                    ["node", "tools/review_browser.cjs", "--url", url, "--startup"],
                    cwd=ROOT, stdout=subprocess.PIPE, text=True, encoding="utf-8",
                )
                result = json.loads(run.stdout)
                report = json.loads(Path(result["receipt"]).read_text(encoding="utf-8"))
                attempts = report["startup"]
                if (report["web"]["index_sha256"] != digest or report["url"] != url
                        or [(r["route"], r["trial"]) for r in attempts] != expected):
                    raise RuntimeError("Unexpected build or incomplete set of launches")
                print(json.dumps({"batch": batch, "browser": report.get("browserVersion"),
                                  "passed": report["passed"], "checks": len(report["checks"]),
                                  "error": report.get("error"), "attempts": attempts}), flush=True)
                valid &= run.returncode == 0 and report["passed"] and bool(report["checks"])
                times.extend(r.get("framesMs") for r in attempts)
        finally:
            server.shutdown()
    measured = [t for t in times if t is not None]
    print(json.dumps({"total": len(times), "under1500": sum(t < 1500 for t in measured),
                      "medianMs": statistics.median(measured) if measured else None,
                      "maxMs": max(measured, default=None), "passed": valid}))
    return 0 if valid else 1


if __name__ == "__main__":
    raise SystemExit(qualify())
