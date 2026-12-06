# MVP status and handover

## V2 rebuild status — 2026-12-06

Active development is isolated on `rebuild/fincore-v2`; V1 remains recoverable on `archive/fincore-v1-2026-12-06`. The V2 foundation, World Bank 2020–2025 history slice across six indicators (growth, inflation, unemployment, GDP per capita, population and life expectancy), BDL regional population slice, investor evidence report, official 2023–2024 tourism and 2024 passenger-car infrastructure slices, executable static security gate, 38-type visualization capability registry, keyboard-friendly studio layout, first sourced renderer previews, a 31-domain expandable taxonomy and deterministic source-backed global rankings are implemented. The taxonomy now connects real Statistics Poland regional population, tourism and infrastructure adapters plus the six-period historical slice, with coverage recalculated when country, region or period changes. The report includes period-aware start/latest/change values, source-backed units for macro, population, tourism and infrastructure rows, a source appendix, tourism and infrastructure context for Poland/Pomorskie and reproducible JSON export; selected regional macro indicators and Gdańsk tourism/infrastructure remain explicitly unavailable. Local `node --test tests/*.test.mjs` passes all 26 tests. Hosted acceptance [47674649354](https://github.com/Amir-dev-stack/fincore/actions/runs/47674649354) passed the V1 regression matrix, V2 Chromium/Firefox/WebKit smoke, Node tests and security gate, including the regional taxonomy evidence path. Earlier taxonomy/ranking receipts remain [47671062966](https://github.com/Amir-dev-stack/fincore/actions/runs/47671062966) and [47671610938](https://github.com/Amir-dev-stack/fincore/actions/runs/47671610938). V2 is publicly deployed through [FINCORE Global Intelligence Engine](https://fincore-global-intelligence.sunny-bat-5304.chatgpt.site); GitHub Pages still independently serves V1 from `main`. Remaining work is the queued source adapters, domain expansion, renderer coverage and deeper studio behavior.

The 24-hour implementation follows GitHub issue #1 and the updated roadmap. The existing forecast model remains the source of truth for cash. The MVP adds a responsive workspace, two business challenges, risk guidance, a bounded feasible-plan search, a versioned worldwide World Bank public-data pulse joined to the UN M49 directory, a browser-local model-assisted Ask FINCORE workflow, budget variance, two months of synthetic income statement analysis, an independent bank reconciliation exercise, and JSON and CSV downloads.

## Verified local checks

- `node --test tests/*.test.mjs` passes all 24 tests, including the V1 financial/model suite and V2 catalog, source, visualization, studio and indicator-unit checks.
- `node --check app.mjs` passed.
- The browser smoke suite covers load and console errors, keyboard navigation, an accessibility-tree snapshot of the main workspace, chart and table agreement, recovery and reset, cost-cap rules, invoice review, reconciliation, both downloads, reduced-motion styling, and a 375 px viewport. GitHub Actions runs it across Chromium, Firefox and WebKit.
- Independent review checked both challenge presets, budget arithmetic and all 16 reconciliation subsets.
- The decision search is covered by a deterministic model test and the browser smoke workflow. It searches the selected challenge's tested policy grid, preserves integer-cent reconciliation, and includes the selected result in the JSON decision brief.
- The public-data snapshot is covered by a provenance and missing-value test, a source dictionary, and a reproducible build-time fetch script. It remains separate from synthetic CFO data and makes no real-time claim.
- Ask FINCORE is covered by model metadata, grounded-answer, citation, missing-value, unsupported-input and prompt-injection tests. The project-authored local model has 310 smoothed token parameters, a 240-character input cap, no network access and a measured mean classification time of 0.0068 ms in the Node benchmark; deterministic tools produce the financial values.
- The worldwide directory contains 248 deduplicated UN M49 country/area entries. The 2020–2025 World Bank history asset covers six indicators, including GDP per capita, population and life expectancy; missing observations remain explicit `null` values (Poland life expectancy is available through 2024, not yet 2025). The ingestion scripts verify pagination, stable ISO/M49 identifiers and official-source provenance.
- The V2 shell exposes all 31 required GIE domains as an expandable taxonomy. Source-backed foundation coverage now includes the six World Bank indicators, six-period historical records, Poland regional population, official tourism records and official infrastructure records; all other domains remain visibly queued rather than being presented as complete. Country rankings exclude null/non-numeric observations and are deterministic for the selected period and direction.
- The EN/PL localization slice now covers core navigation, KPI cards, forecast controls, decision lab, public-data/directory/Ask panels, budget tables, invoice/reconciliation labels and primary dynamic messages. Complete chart-axis, export-copy and accessibility-label audit remains a documented follow-up.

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

At the current public release commit `da8dc1c`, the security checks remain green. Credential-pattern scanning found no matches in project files and no tracked environment or key files. No runtime dependency manifest exists. The workflow declares `contents: read` and has no write token. The DOM review found one fixed-template SVG `innerHTML` sink with numeric, source-controlled values and no `eval` or dynamic code execution. The 19 model/public-data/localization/reconciliation tests, malformed-input checks, and hosted Chromium, Firefox, and WebKit matrix passed. The live HTTPS demo returned 200 and published the self-only CSP meta policy. GitHub Pages response-header controls such as CSP response headers and `frame-ancestors` remain outside repository control and are not claimed.

GitHub Pages can serve the root of `main` directly. Keep relative asset links and `.nojekyll`. After any deployment, verify the public URL over HTTPS and run `python tests/browser-smoke.py --browser chromium --executable /usr/bin/chromium --url <public-url>`.

### Publication checkpoint

The [public FINCORE demo](https://amir-dev-stack.github.io/fincore/) is served by GitHub Pages from the root of public `main`. The tested application release `da8dc1c` passed Pages deployment [47638603248](https://github.com/Amir-dev-stack/fincore/actions/runs/47638603248) and hosted acceptance [47638603797](https://github.com/Amir-dev-stack/fincore/actions/runs/47638603797), including 19 Node tests plus Chromium, Firefox and WebKit. The subsequent documentation release `19dbd2c` also passed Pages [47638877490](https://github.com/Amir-dev-stack/fincore/actions/runs/47638877490) and acceptance [47638878076](https://github.com/Amir-dev-stack/fincore/actions/runs/47638878076). Public HTTPS returned 200 without sign-in and includes the worldwide directory, public-data pulse, Ask FINCORE and EN/PL selector. The Codex heartbeat `fincore-health-review` is active for daily evidence-based review; it does not silently push changes. The saved FINCORE cloud environment is ready/runnable with `main` mounted; GitHub Actions provides the verified remote execution receipt for the public checks, while no separate Codex Cloud development-run receipt is claimed.
The [public FINCORE demo](https://amir-dev-stack.github.io/fincore/) is served by GitHub Pages from the root of public `main` and remains the preserved V1 release. The V2 rebuild is separately public at [FINCORE Global Intelligence Engine](https://fincore-global-intelligence.sunny-bat-5304.chatgpt.site), deployed from the saved Site version for the isolated branch build; this does not change `main` or the Pages source. The Codex heartbeat `fincore-health-review` is active for daily evidence-based review; it does not silently push changes. The saved FINCORE cloud environment is ready/runnable with `main` mounted; GitHub Actions provides the verified remote execution receipt for the public checks, while no separate Codex Cloud development-run receipt is claimed.

The Windows development checkout is `C:\Users\PC\source\FINCORE`. The separately registered Codex folder under Documents refused file creation and is not the checkout. Use the development checkout or clone public `main` into a writable directory. Keep Git configuration project-scoped.

### Next development task

Verify screen-reader navigation. Consider unit volume and pricing fixtures for a revenue bridge after compatibility checks. Keep the recruiter demo available while improvements go through review. To recover the live site, identify the last green revision in Actions, revert the failing change on `main`, and run the public smoke suite after Pages redeploys.
