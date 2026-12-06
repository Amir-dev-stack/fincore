# FINCORE development notes

Coordination: [GitHub issue #2](https://github.com/Amir-dev-stack/fincore/issues/2). This file is the durable handover; issue #2 is the owner-facing update thread. Read both at session start. Update at meaningful checkpoints, before handover, and whenever a blocker appears, changes or is resolved.

## Open items

| ID | State | Item | Evidence / next action | Owner action |
|---|---|---|---|---|
| N01 | Resolved | Browser integration | Hosted acceptance [47639222394](https://github.com/Amir-dev-stack/fincore/actions/runs/47639222394) passed 19 Node tests plus Chromium, Firefox, and WebKit; the public smoke URL returned 200 | None |
| N02 | Resolved | Public website | GitHub Pages deployment [47639221714](https://github.com/Amir-dev-stack/fincore/actions/runs/47639221714) passed for `9b4d232`; HTTPS demo returned 200 with the worldwide directory, public-data pulse, Ask FINCORE and EN/PL selector | None |
| N03 | Resolved for review continuity | Persistent Codex execution | Codex automation `fincore-health-review` is active with a daily heartbeat; it checks tests, hosted acceptance, Pages status and the backlog without silently pushing changes. Saved FINCORE Cloud environment is ready/runnable with public `main` mounted. | No separate remote development run receipt is claimed; autonomous code changes still require a verified run and normal repository gates |
| N04 | Open / owner-platform blocker | V2 clean rebuild and Pages state | `rebuild/fincore-v2` is isolated at the V1 baseline with the first country/map foundation in progress. GitHub Pages API still reports `built` from `main` and public HTTPS serves V1, so the reported unpublish is not independently verified. | Owner/platform must complete or verify Pages unpublish before any V2 production release; no V2 deploy has been attempted |
| N05 | Resolved for foundation slice | V2 country intelligence foundation | Local 22-test suite passes; hosted acceptance [47655497884](https://github.com/Amir-dev-stack/fincore/actions/runs/47655497884) passed the V1 regression matrix plus V2 Chromium, Firefox and WebKit smoke. V2 catalog, source registry, Natural Earth map, Poland regional no-data path, comparison and CSV/JSON exports are verified. | None; continue bounded work on `rebuild/fincore-v2` |
| N06 | Resolved for P1 time-series slice | World Bank history controls | Official World Bank country indicator API snapshot generated 4,464 records for 248 catalog entries × six annual periods × three indicators. Period control, history table, comparison values and period-aware exports are covered by local tests and hosted acceptance [47655497884](https://github.com/Amir-dev-stack/fincore/actions/runs/47655497884). | None; longer history and revisions remain queued |
| N07 | Resolved for population slice | GUS/BDL regional population adapter | Local tests pass for the official BDL annual population variable 745231 across Poland, Pomorskie and Gdańsk (2020–2025); the V2 profile shows regional evidence while selected regional macro indicators remain unavailable. Hosted acceptance [47657115065](https://github.com/Amir-dev-stack/fincore/actions/runs/47657115065) passed the V1 regression matrix plus V2 Chromium, Firefox and WebKit smoke. | None; expand only with separately verified variables |
| N08 | Resolved for investor evidence slice | Reproducible multi-indicator report | The V2 report view combines World Bank history with the available BDL population evidence, shows start/latest/change values and a source appendix, and exports the `fincore-v2-investor-report-v1` JSON payload. Local tests pass and hosted acceptance [47657870737](https://github.com/Amir-dev-stack/fincore/actions/runs/47657870737) passed the V1 regression matrix plus V2 Chromium, Firefox and WebKit smoke. | Full chart registry, narrative studio and broader GIE source coverage remain queued |
| N09 | Resolved for tourism evidence slice | Poland tourism context | Official Statistics Poland “Regions of Poland 2025” 2024 table values for bed places, nights spent and tourists accommodated per 1,000 residents are wired for Poland and Pomorskie, with Gdańsk explicit missingness. Local tests pass and hosted acceptance [47658914941](https://github.com/Amir-dev-stack/fincore/actions/runs/47658914941) passed the V1 regression matrix plus V2 Chromium, Firefox and WebKit smoke. | Infrastructure, longer tourism history and receipts/destinations remain queued |
| N10 | Resolved for static security gate | V2 security controls | `scripts/security-gate.mjs` reviews 71 tracked files and 7 V2 runtime modules for credential patterns, unsafe DOM/eval sinks, runtime network scope, CSP/referrer policy and workflow permissions. Local and hosted checks pass in [47659636793](https://github.com/Amir-dev-stack/fincore/actions/runs/47659636793), including Chromium, Firefox and WebKit. The CSP permits inline styles for WebKit harness compatibility; scripts, connections, objects, frames and form actions remain self/none constrained, and no unsafe runtime sink is present. | Actual V2 HTTPS deployment/header verification remains blocked by the deliberate V1 Pages source; no V2 deployment is claimed |
| N11 | Resolved for capability registry slice | GIE visualization coverage | `v2/src/visualizations.mjs` registers 38 named visualization families with minimum data-shape requirements; the report exposes supported count and explicit missing-field reasons. Local `node --test tests/*.test.mjs` passes 23 tests, and hosted acceptance [47660515491](https://github.com/Amir-dev-stack/fincore/actions/runs/47660515491) passes V1/V2 Chromium, Firefox and WebKit smoke plus the security gate. | Full renderer adapters, interactions and dashboard/report studio remain queued; this receipt does not claim 38 complete renderers |
| N12 | Resolved for bounded infrastructure slice | Infrastructure evidence | `v2/data/gus-infrastructure.mjs` records the official Statistics Poland 2024 transport table observation for registered passenger cars per 1,000 residents: Poland 612 and Pomorskie 584. Gdańsk is explicit missingness. The report and report JSON export include the row only when sourced evidence exists. Hosted acceptance [47661345657](https://github.com/Amir-dev-stack/fincore/actions/runs/47661345657) passes V1/V2 Chromium, Firefox and WebKit smoke plus the security gate. | Broader infrastructure metrics and longer history remain queued |

These are historical pending checks, not confirmed current failures. Reconcile with current evidence before reporting.

## Entry template

- Date/time and ticket:
- Status: working / blocked / awaiting owner / resolved
- Severity: critical / high / medium / low
- Problem and impact:
- Sanitized reproduction and verified evidence:
- Attempts and results:
- Workaround or alternative:
- Next action / exact owner action (or none):
- Commit/PR/test reference:
- Resolution evidence (when resolved):

## Reporting rules

Resolve problems independently where possible and continue unblocked work. Distinguish observations, hypotheses and confirmed causes. Record important model assumptions, limitations, architecture decisions and actual test results. Do not mark resolved without verification. If repeated checks show the same external blocker, stop redundant attempts and document the condition needed to resume. Use separate issues for larger non-sensitive bugs and link them here. Never include credentials, private paths, personal data, confidential records, raw sensitive logs or exploit details: this file and issue are public. Security-sensitive findings require authorized private reporting. No changes outside FINCORE; no paid resources. Keep the 24-hour MVP target conditional on verification; original two-week target remains the fallback.
