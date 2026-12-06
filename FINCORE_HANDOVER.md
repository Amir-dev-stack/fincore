# FINCORE handover

## V2 rebuild checkpoint — 2026-12-06

The owner-authorized clean rebuild is isolated on branch `rebuild/fincore-v2`, based on the preserved V1 archive commit `f8cfb5d`. V1 remains recoverable on `archive/fincore-v1-2026-12-06`; no `main` or WIN changes were made. The first V2 foundation slice is being built under `v2/` rather than cosmetically modifying the V1 layout: a normalized UN M49 + World Bank catalog, source registry, CC0 Natural Earth world geometry, accessible SVG map, country/profile/indicator controls, Poland → Pomorskie → Gdańsk navigation with explicit regional unavailability, peer comparison, view switching and CSV/JSON evidence exports. Coverage and bounded queue are tracked in [docs/V2-COVERAGE-MATRIX.md](docs/V2-COVERAGE-MATRIX.md) and [docs/V2-BACKLOG.md](docs/V2-BACKLOG.md).

Current local evidence: 24 Node tests pass, all V2 modules parse, the map asset has 177 country features joined against the 248-entry catalog, formula-injection protection and accessibility-safe map/table boundaries are tested, and the V2 workflow adds Chromium/Firefox/WebKit smoke on this branch. The time-series slice adds a reproducible official World Bank 2020–2025 history asset for four macro indicators including GDP per capita, a period control, history table and period-aware exports. The regional slice adds official Statistics Poland BDL population history for Poland, Pomorskie and Gdańsk, with regional macro gaps still explicit. The investor evidence slice adds a report view, source appendix and versioned report JSON export. The tourism slice adds official Statistics Poland 2024 bed-place, nights-spent and tourists-accommodated rates for Poland and Pomorskie; Gdańsk remains explicit missingness. The infrastructure slice adds official Statistics Poland 2024 registered passenger cars per 1,000 residents for Poland and Pomorskie; Gdańsk remains explicit missingness. The visualization slice adds a 38-type capability registry that evaluates data shape and explains unsupported forms without fabricating a renderer. The studio slice adds bounded add/remove/reorder/reset controls, local persistence and layout JSON export, plus first line/bar/table/report/KPI previews; unimplemented types remain explicitly staged. The executable static security gate reviews 74 tracked files and 9 V2 runtime modules locally; hosted acceptance [47664993681](https://github.com/Amir-dev-stack/fincore/actions/runs/47664993681) passes the gate, archived V1 matrix and all three V2 browsers with renderer-preview smoke, including the KPI and accessibility assertions. Local Python/Playwright is unavailable on the Windows checkout. Production deployment is intentionally gated. Independent GitHub Pages verification still reports `built` from `main` and serves V1; this owner/platform blocker is recorded in issue #2 and must not be represented as an unpublish success.

Next bounded tasks: broaden tourism history/receipts, implement renderer adapters and deepen dashboard/report studio behavior on top of the capability registry. Do not publish V2 until V2-P0-06 security and source gates pass.

## Session start
Read AGENTS.md, this handover, FINCORE_PROJECT_MEMORY.md, docs/STATUS.md, docs/DEVELOPMENT-NOTES.md, SECURITY.md and issues #2–#5. Check git status, current branch and head, open assignments and actual tool access. Preserve existing work; avoid duplicate claims.

## Current state
Public starter repository initialized. Active static-first architecture, financial simulator, invoice review, bounded decision search, worldwide UN M49 directory, full 2025 World Bank pulse, browser-local model-assisted Ask FINCORE workflow, EN/PL localization slice and automated test source committed. Current evidence at `9b4d232`: 19/19 Node tests, 26,691 policy combinations and a measured local model benchmark; hosted acceptance [47639222394](https://github.com/Amir-dev-stack/fincore/actions/runs/47639222394) and Pages deployment [47639221714](https://github.com/Amir-dev-stack/fincore/actions/runs/47639221714) passed. The active Codex heartbeat `fincore-health-review` performs daily evidence-based review without silently pushing changes; the saved FINCORE cloud environment is ready/runnable with public `main` mounted, and GitHub Actions provides the verified remote execution receipt. No separate Codex Cloud development-run receipt is claimed.

## FINCORE_HANDOFF_V1 template
- UTC timestamp, task ID, agent/session and execution environment
- Branch, base/head SHA, working tree state, PR/commit links; distinguish local from pushed
- Completed work and evidence class (planned / local verified / CI verified / live verified)
- Exact test commands and pass/fail results; security checks and limitations
- Recommendations, incident and approval IDs
- Remaining dependencies, precise blocker or owner action, next bounded assignment
- External operations actually performed, deployment state, $0 spending compliance

Update at meaningful checkpoints and before stopping. Post a concise sanitized receipt to issue #2. Record unknowns without inventing evidence. All records public; redact private data, tokens, sensitive paths and vulnerability details.
