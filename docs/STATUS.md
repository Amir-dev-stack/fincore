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

The tested MVP is on public `main` at `4647709`. GitHub reports Pages disabled and returned HTTP 403, “Resource not accessible by integration”, when asked to enable branch deployment. A repository administrator can enable it under **Settings → Pages → Deploy from a branch → main → / (root)**. The current Cloud egress policy also denied the connection to the expected Pages hostname. Verify the published URL from an environment that can reach it, then add the verified demo link to the README and announcement.
