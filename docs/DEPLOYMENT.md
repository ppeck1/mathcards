# Mathcards deployment

The public source lives at [ppeck1/mathcards](https://github.com/ppeck1/mathcards).
The hosted application is [ppeck.me/mathcards](https://ppeck.me/mathcards/).
The project uses the account's existing GitHub Pages custom domain. This
repository does not change DNS or add a CNAME file.

## What updates the demo

The [Pages workflow](../.github/workflows/pages.yml) rebuilds the application
from canonical source on every push to `main`. It also accepts a manual run
from the repository's Actions tab. A successful run on `main` publishes only
`dist/web/` to GitHub Pages, after both the application tests and content checks
pass. A final generated-file gate also rejects uncommitted changes in the
offline app, web package, catalog, formula data, index and exports after
rebuilding. Generated text uses LF on every platform, and the manifests hash
the actual artifact bytes.
The deployment's `github-pages` environment links to the resulting URL.

The portfolio workstation also carries a versioned standalone copy under
public/demo/mathcards. Refresh its index.html and build-manifest.json together
from the reviewed dist directory. Confirm its pinned checksum and project
version before publishing the portfolio. The direct trial link uses the live
Pages app at /mathcards/#card/ratio-scale.

Pull requests into `main` build and run the same checks. They do not upload a
Pages artifact or deploy. A manual run from another branch validates that
branch without deploying it. A manual non-main run also uses the runner's
Chrome with a checksum-pinned Playwright driver to exercise all 108 cold
starts against the rebuilt entry on loopback. Main deployments share a queue; a pull request
can replace its own older validation run without cancelling a main deployment.

GitHub repository **Settings → Pages → Build and deployment → Source** must
use **GitHub Actions**. Pages and Actions must be enabled for the repository.
No personal access token, separate hosting account, scheduled job or copied
website content is required.

## Develop and validate locally

Use Node.js 22 and Python 3.11 to match CI. From the repository root, install
the pinned development tools and validation dependencies and run the checks
in workflow order:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run check:format
python -m pip install --requirement requirements-checks.txt
python tools/build.py
python tools/check_source.py
npm run check:scenes
npm test
python tools/check.py
python tools/check_generated.py
```

`npm test` uses two file workers so the startup budget check does not compete
with an unbounded number of reference compilers. The generated-file check
expects matching source and projections to be committed; use its
`--integrity-only` option to inspect artifact hashes before committing.

The application has no npm runtime dependencies. On systems whose Python
command is `python3`, substitute that command. The build regenerates the
catalog, written exports, offline documents and `dist/web/`. The content check
also verifies metadata, notation coverage and the export pipeline.

The [local validation matrix](PHASE_18_READINESS_MATRIX.md) distinguishes automated and
bounded browser evidence from physical-phone and independent-review work
still required for the teaching drafts. Passing CI does not perform that device
review or deploy a pull-request build.

Open `START_HERE.html` or `dist/index.html` directly to review the offline
application. They must remain byte-identical. Use the bounded loopback preview
for a served review:

```sh
python tools/preview.py
python tools/preview.py --web
```

Run one command for the delivery mode being reviewed and open the URL printed
by that process. `--port 8000` can select a fixed port. The default serves the
standalone document; `--web` serves the HTTP entry and only its manifest-listed
current/retained assets, offline download and manifest. Both bind to
`127.0.0.1` and expose no workspace directory. The preview reuses HTTP/1.1
connections with a ten-second idle timeout. The web server checks the initial
assets against their hashes, prepares gzip level 6 copies in memory and prints
`prepareMs` with its URL. Each request still checks the current manifest, path
and file metadata. Changed assets and deferred data use gzip level 1 on
request. These settings apply only to the local preview. The preview keeps
entry/download responses uncached and gives hashed assets an immutable
cache policy. Its identity endpoint is
`/__mathcards_preview__`.

The web entry uses relative asset and download URLs, so it works at the hosted
`/mathcards/` path. Review it over HTTP. For a portable file, use its
**Download the offline atlas** link or open `START_HERE.html` directly. The
downloaded `dist/web/standalone.html` has exactly the same bytes as the offline
application; the lightweight web entry itself is not the standalone download.

## Delivery artifacts and retention

`tools/asset_manifest.py` owns the ordered source stylesheet and script lists.
The builder uses those lists for development tags, the embedded offline page
and the web package. Add shared runtime files there in dependency order.
The web entry inlines `src/web-loading.js` before the deferred scripts to
report loading progress and provide recovery while the application is unavailable.
The standalone file contains its own scripts and skips this network helper.

`tools/web_delivery.py` writes one hashed stylesheet and ordered deferred
JavaScript chunks. The app targets 10 MiB at source-file boundaries.
The current entry uses one stylesheet and one startup script.
A larger source file remains whole. `dist/web/build-manifest.json` records the application
version, entry hash, offline-download hash and every asset's path, size, hash
and source basenames. Entry tags include SHA-256 Subresource Integrity.

For HTTP, [web_catalog.py](../tools/web_catalog.py) builds a smaller catalog
with comparison metadata, example IDs and the full first lesson of each path.
For the other lessons, the reference download carries searchable symbols,
example text, domain notes, proof status and definition source references.
Queries share this download with the definition index.
Other full lessons are grouped by a stable hash of the slug. When editing the
learning paths, update `STARTERS` to match their first steps. A pipeline test
checks those steps and reconstructs every original lesson.

The [provider index](../tools/web_providers.cjs) reads the installed families
in source order at build time. A [web adapter](../src/web-provider.js) answers
membership checks directly and initializes each family on first use.
The factory functions ship in the same script, so changing models is
synchronous. [Parity tests](../tests/web-provider.test.mjs) compare the
packaged web models, stories and previews with the complete source version.

Assets marked `on_demand` in the manifest supply these groups and the full
reference index. [web-data.js](../src/web-data.js) requests only the group
needed for a lesson. Search, vocabulary and Index share one reference request.
The entry supplies relative paths and SHA-256 integrity values for these
scripts too. Keep all groups in the web package. A retry fetches the missing
data in the current tab, preserving an unfinished comparison. The portable
file and development entry continue to include the complete data up front.

The HTTP build stores each compiled expression once. Lesson formulas reuse
their matching MathML through the catalog. The build checks all matches
against the complete formula table before publishing the web files.

The manifest's `assets` list describes the current entry. `retained_assets`
keeps assets from the immediately preceding distinct asset set that are no longer
current. This lets previously cached HTML fetch its own assets during the next
release. Rebuilding or editing only the HTML preserves that generation.
A change to the asset set can remove the older generation. A tab using
HTML from further back may need a refresh. Keep the manifest and its listed
files together when committing or moving the generated package; building into
an empty directory cannot recover a previous build's assets.

The builder removes only older manifest-owned hash assets. It leaves unknown
files untouched. `python tools/check_generated.py --integrity-only` verifies
the current and retained asset bytes, both entry hashes, exact standalone
parity and the package's file allowlist. Unexpected files fail that gate and
must not be uploaded. The full check also rejects generated Git drift. This
validation runs before the workflow uploads `dist/web/`.

## Add content once

Edit the canonical source and shared modules, then rebuild and validate before
pushing. See the main [README](../README.md) and
[architecture guide](ARCHITECTURE.md) for the content and application layout.
New cards need their registry entry, mathematical model, connected story,
visuals, definitions and notation links to agree. A new visual mechanism may
need a renderer; changing JSON alone does not implement it. Existing reusable
renderers can serve additional cards through the shared playground contract.

Once a validated change reaches `main`, the workflow rebuilds the live demo
from that same source. There is no second card collection to maintain on
ppeck.me. A failed build or check leaves the previously successful demo in
place; inspect the failed Actions step, correct the source and push again.

## Workflow maintenance

The workflow grants repository read access to validation. Only the deployment
job receives Pages write access and an OpenID Connect token, and it runs only
after validation succeeds on an eligible `main` run. Only `dist/web/` is uploaded;
repository notes, local QA captures and publication drafts are not part of the
hosted app.

Official GitHub actions are pinned to full revisions. Their release references
at setup were [checkout v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1),
[setup-node v7.1.0](https://github.com/actions/setup-node/releases/tag/v7.1.0),
[setup-python v7.1.0](https://github.com/actions/setup-python/releases/tag/v7.1.0),
[configure-pages v6.0.0](https://github.com/actions/configure-pages/releases/tag/v6.0.0),
[upload-pages-artifact v5.0.0](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.0)
and [deploy-pages v5.0.1](https://github.com/actions/deploy-pages/releases/tag/v5.0.1).
When updating an action, verify its official release and update both its pinned
revision and version comment. GitHub's
[custom Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
describes the deployment environment and permissions.

The native MathML projection uses a pinned, MIT-licensed Temml compiler under
`tools/vendor/temml/`. Its parser is used only during the build. The hosted and
offline apps receive the compiled formula markup and need no external font,
parser, CDN or network access to display it. The archived physical-terrain
prototype can be regenerated to an ignored `qa-atlas-terrain.js`; its obsolete
baked asset is not part of `src/` or the application.
