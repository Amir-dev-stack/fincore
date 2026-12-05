# MVP status and handover

The 24-hour implementation follows GitHub issue #1 and the updated roadmap. The existing forecast model remains the source of truth for cash. The MVP adds a responsive workspace, two business challenges, risk guidance, budget variance, an independent bank reconciliation exercise, and JSON and CSV downloads.

## Verified local checks

- `node --test tests/*.test.mjs` passed all eight tests, including every valid combination of the three policy inputs.
- `node --check app.mjs` passed.
- Chromium smoke covers load and console errors, keyboard navigation, chart and table agreement, recovery and reset, cost-cap rules, invoice review, reconciliation, both downloads, reduced-motion styling, and a 375 px viewport.
- Independent review checked both challenge presets, budget arithmetic and all 16 reconciliation subsets.

## Project memory

- Model money in integer cents. Convert at the interface and in the human-facing CSV only.
- Keep historical accrual budget figures and the separate bank close outside the forecast fixture.
- Any timing shifts must preserve total receipts and supplier obligations, including liabilities due after week 13.
- The application and visual assets ship without third-party runtime code, fonts or images. The repository has no explicit redistribution license selected.
- The workflow is isolated to Fincore, uses synthetic data, and requires $0 additional spend.

## Known scope limits

Review state and policies live in the browser tab. No authentication, write-back, live data, probability estimates or multi-period budget history. Check Firefox, WebKit and assistive technology in a subsequent compatibility pass.

## Release handover

GitHub Pages can serve the root of `main` directly. Keep relative asset links and `.nojekyll`. After any deployment, verify the public URL over HTTPS and run `python tests/browser-smoke.py --chromium /usr/bin/chromium --url <public-url>`.

### Publication checkpoint

The [public FINCORE demo](https://amir-dev-stack.github.io/fincore/) is served by GitHub Pages from the root of public `main`. The [initial Pages deployment](https://github.com/Amir-dev-stack/fincore/actions/runs/47570296814) succeeded for commit `12430fd`. The [first hosted acceptance run](https://github.com/Amir-dev-stack/fincore/actions/runs/47570266392) passed its Node model and Chromium browser checks. Public HTTPS returned 200 without sign-in. Pages and hosted acceptance use GitHub's public-repository infrastructure. The hosted workflow verifies changes and captures screenshots. Autonomous cloud development requires a separate verified Codex run.

The Windows development checkout is `C:\Users\PC\source\FINCORE`. The separately registered Codex folder under Documents refused file creation and is not the checkout. Use the development checkout or clone public `main` into a writable directory. Keep Git configuration project-scoped.

### Next development task

Extend historical statement analysis with a reconciled multi-period synthetic income statement and distinguish margin, volume and pricing effects only where the fixtures support each attribution. Add WebKit and Firefox checks and verify screen-reader navigation. Keep the recruiter demo available while improvements go through review. To recover the live site, identify the last green revision in Actions, revert the failing change on `main`, and run the public smoke suite after Pages redeploys.
