# MVP status and handover

The 24-hour implementation follows GitHub issue #1 and the updated roadmap. The existing forecast model remains the source of truth for cash. The MVP adds a responsive workspace, two business challenges, risk guidance, a bounded feasible-plan search, a versioned World Bank public-data pulse, budget variance, two months of synthetic income statement analysis, an independent bank reconciliation exercise, and JSON and CSV downloads.

## Verified local checks

- `node --test tests/*.test.mjs` passed all nine tests, including every valid combination of the three policy inputs.
- `node --check app.mjs` passed.
- The browser smoke suite covers load and console errors, keyboard navigation, an accessibility-tree snapshot of the main workspace, chart and table agreement, recovery and reset, cost-cap rules, invoice review, reconciliation, both downloads, reduced-motion styling, and a 375 px viewport. GitHub Actions runs it across Chromium, Firefox and WebKit.
- Independent review checked both challenge presets, budget arithmetic and all 16 reconciliation subsets.
- The decision search is covered by a deterministic model test and the browser smoke workflow. It searches the selected challenge's tested policy grid, preserves integer-cent reconciliation, and includes the selected result in the JSON decision brief.
- The public-data snapshot is covered by a provenance and missing-value test, a source dictionary, and a reproducible build-time fetch script. It remains separate from synthetic CFO data and makes no real-time claim.

## Project memory

- Model money in integer cents. Convert at the interface and in the human-facing CSV only.
- Keep historical accrual budget figures and the separate bank close outside the forecast fixture.
- Any timing shifts must preserve total receipts and supplier obligations, including liabilities due after week 13.
- The application and visual assets ship without third-party runtime code, fonts or images. The repository has no explicit redistribution license selected.
 - A self-only meta CSP was added in the current release. It restricts scripts, images, fonts, connections, frames and forms to the static app. `style-src` includes `unsafe-inline` for WebKit compatibility, while no external style source is allowed. GitHub Pages response headers such as HSTS and frame-ancestors were not claimed or changed.
- The workflow is isolated to Fincore, uses synthetic data, and requires $0 additional spend.

## Known scope limits

Review state and policies live in the browser tab. No authentication, write-back, live data, probability estimates or multi-period budget history beyond the current-month plan and two actual periods. The automated accessibility-tree check does not replace testing with a physical assistive-technology setup.

## Release handover

## Security release evidence

At current head `f94c033`, the security checks completed with these results. Credential-pattern scanning found no matches in project files and no tracked environment or key files. No runtime dependency manifest exists. The workflow declares `contents: read` and has no write token. The DOM review found one fixed-template SVG `innerHTML` sink with numeric, source-controlled values and no `eval` or dynamic code execution. The nine model tests, malformed-input checks, local Chrome smoke suite, and hosted Chromium, Firefox, and WebKit matrix passed. The live HTTPS demo returned 200, served HSTS, and published the self-only CSP meta policy. GitHub Pages response-header controls such as CSP response headers and `frame-ancestors` remain outside repository control and are not claimed.

GitHub Pages can serve the root of `main` directly. Keep relative asset links and `.nojekyll`. After any deployment, verify the public URL over HTTPS and run `python tests/browser-smoke.py --browser chromium --executable /usr/bin/chromium --url <public-url>`.

### Publication checkpoint

The [public FINCORE demo](https://amir-dev-stack.github.io/fincore/) is served by GitHub Pages from the root of public `main`. The latest Pages deployment completed for commit `3151480`. The [cross-browser hosted acceptance run](https://github.com/Amir-dev-stack/fincore/actions/runs/47570950203) passed its nine Node model tests and Chromium, Firefox, and WebKit browser checks. Public HTTPS returned 200 without sign-in. Autonomous cloud development requires a separate verified Codex run.

The Windows development checkout is `C:\Users\PC\source\FINCORE`. The separately registered Codex folder under Documents refused file creation and is not the checkout. Use the development checkout or clone public `main` into a writable directory. Keep Git configuration project-scoped.

### Next development task

Verify screen-reader navigation. Consider unit volume and pricing fixtures for a revenue bridge after compatibility checks. Keep the recruiter demo available while improvements go through review. To recover the live site, identify the last green revision in Actions, revert the failing change on `main`, and run the public smoke suite after Pages redeploys.
