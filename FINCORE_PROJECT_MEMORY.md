# FINCORE project memory

Durable public record of verified decisions and lessons; not credentials or personal history.

## Standing owner decisions
- D01: Public source and recruiter-facing no-login demo.
- D02: Interactive finance product rather than static dashboard; Codex may improve architecture, financial models and technology.
- D03: Separate from every other project; $0 additional spending.
- D04: Aim for a verified 24-hour MVP when feasible; original two-week target as fallback. Security and financial accuracy outrank schedule.
- D05: Maintain independent coordination, blocker reports and security release gates.

## Memory categories
Record new verified decisions with ID/date/source/scope/rationale; completed tasks with exact evidence; unresolved incidents and approvals with links; uncertain findings separately; architecture tradeoffs and lessons learned. Preserve prior decisions and explicitly record superseding ones. Never treat a proposal as approval or an assumption as verified. Keep records concise and sanitized. No private project material.

## Coordination
#2 handovers, #3 recommendations, #4 incidents/approvals, #5 master backlog. See docs/COORDINATION.md.

## D06 — Owner approval
Owner explicitly approved the FINCORE development and coordination plan. Canonical scope: docs/OWNER-MANDATE.md. Includes routine project-scoped autonomous work and verified free deployment, not unrestricted privileges, spending, security exceptions or other projects. Preserve earlier decisions and verify actual permissions.

## D07 — Business value extension approved
Owner approved the proposed opportunity discovery, decision evaluation, cross-functional value and measurement-loop direction. See docs/BUSINESS-VALUE.md. This extends existing modules; it does not authorize private data ingestion, paid services, other-project changes or security exceptions. Implementation and verification remain pending.

## D08 — Bilingual product requirement
Owner requests user-selectable English and Polish. See docs/LOCALIZATION.md. Full UI localization, localized reports and validated bilingual AI are development requirements; implementation pending. Locale changes presentation, not currency or financial calculations.

## D09 — Specialized workspace differentiation approved
Owner approves distinguishing FINCORE from general-purpose chat through curated data, tested financial tools, connected workflows, opportunity screening, reproducible decisions and outcome measurement. See docs/BUSINESS-VALUE.md. Comparative advantages must be supported by actual evidence; implementation and benchmarking remain pending. Existing authorization boundaries unchanged.

## D10 — Global coverage and authentic data
Owner requires worldwide country coverage and real-world data rather than fictional content. See docs/GLOBAL-DATA.md; supersedes limited-country final scope. Public intelligence uses verified source-linked observations and transparent gaps. Hypothetical scenarios remain clearly separated and optional; no private data or fabricated facts. Implementation/coverage verification pending.
# V2 rebuild memory — 2026-12-06

- Owner superseded V1 preservation during development with a clean V2 rebuild. Work only on `rebuild/fincore-v2`; preserve `archive/fincore-v1-2026-12-06`; do not force-push, alter `main`, deploy incomplete V2 or touch WIN.
- The first V2 slice lives under `v2/` and uses verified UN M49 and World Bank snapshots plus versioned CC0 Natural Earth geometry. Missing observations remain null; regional/city values are not inferred.
- V2 acceptance path is Poland → Pomorskie → Gdańsk. Pomorskie and Gdańsk currently show an explicit unavailable state because the GUS/BDL adapter is queued; this is intentional evidence discipline, not a placeholder value.
- Pages unpublish is not independently verified: GitHub Pages API still reports `status: built`, source `main:/`, and public HTTPS serves the V1 title. Issue #2 records the blocker.
- Coverage and queue: `docs/V2-COVERAGE-MATRIX.md`, `docs/V2-BACKLOG.md`. Current local evidence is 22 passing Node tests and module syntax checks; hosted V2 receipt `47655497884` passed Chromium, Firefox and WebKit. The official World Bank history slice covers 2020–2025 for GDP growth, inflation and unemployment; longer history, revisions and other GIE domains remain queued.
- The first regional source adapter is now verified locally and in hosted browsers: Statistics Poland BDL variable 745231 supplies annual population for Poland (`000000000000`), Pomorskie (`042200000000`) and Gdańsk (`042214361011`) for 2020–2025. Regional macro indicators still remain explicitly unavailable; the UI must never substitute national values. Hosted evidence is recorded in acceptance [47657115065](https://github.com/Amir-dev-stack/fincore/actions/runs/47657115065).
- The investor evidence slice is verified in hosted browsers by acceptance [47657870737](https://github.com/Amir-dev-stack/fincore/actions/runs/47657870737): a report view combines the World Bank indicator history and available BDL population evidence, includes source links and exports the `fincore-v2-investor-report-v1` JSON schema. Full GIE chart/registry/studio coverage remains queued.
- The tourism evidence slice uses the official Statistics Poland “Regions of Poland 2025” PDF table for 2024 bed places, nights spent and tourists accommodated per 1,000 residents. Poland and Pomorskie are actual values; Gdańsk is explicit missingness. It is shown in the investor report and export, and hosted evidence is recorded in acceptance [47658914941](https://github.com/Amir-dev-stack/fincore/actions/runs/47658914941); infrastructure and longer tourism history remain queued.
- The tourism evidence slice now adds the official Statistics Poland “Regions of Poland 2024” 2023 table alongside the 2025 2024 table for bed places, nights spent and tourists accommodated per 1,000 residents. Poland and Pomorskie are actual values; Gdańsk remains explicit missingness. Both source vintages are retained in the report appendix and export; hosted acceptance [47666270852](https://github.com/Amir-dev-stack/fincore/actions/runs/47666270852) verifies the extension across Chromium, Firefox and WebKit.
- The V2 static security gate is executable and hosted-verified in [47659636793](https://github.com/Amir-dev-stack/fincore/actions/runs/47659636793): tracked-file credential scan, runtime sink/network audit, CSP/referrer checks, workflow permissions and dependency-manifest disclosure all pass. WebKit requires inline-style compatibility in the CSP; no V2 HTTPS deployment/header evidence exists because Pages remains on V1 `main`.
- The visualization capability slice adds a source-aware registry of 38 named GIE visualization families. It evaluates required data-shape fields, reports unsupported combinations explicitly and is covered by local tests; renderer adapters and the dashboard/report studio remain pending. This is an architectural capability record, not a claim that all 38 renderers are complete.
- Hosted acceptance [47660515491](https://github.com/Amir-dev-stack/fincore/actions/runs/47660515491) verifies the capability-registry commit across V1 and V2 Chromium, Firefox and WebKit smoke plus the static security gate. Node.js 20 deprecation annotations are non-blocking GitHub Actions warnings.
- The studio slice adds a bounded keyboard-friendly layout model with 12-widget cap, deduplication, add/remove/reorder/reset, local persistence and `fincore-v2-studio-layout-v1` JSON export. It is explicitly a configuration layer; renderer completeness remains a separate requirement. Hosted acceptance [47662294149](https://github.com/Amir-dev-stack/fincore/actions/runs/47662294149) passes the studio add/export smoke across Chromium, Firefox and WebKit plus the V1 matrix and security gate.
- The next studio slice adds real previews for line, bar, table and report widgets using current sourced observations. Other registry entries remain visibly staged rather than rendered as misleading graphics. Local tests pass; hosted acceptance is pending for this adapter change.
- The studio renderer slice now also includes a KPI/gauge preview bound to the selected period's sourced observation, with an accessible status card and explicit period label; hosted acceptance [47664105065](https://github.com/Amir-dev-stack/fincore/actions/runs/47664105065) verifies it across Chromium, Firefox and WebKit. Remaining registry families stay staged until their data shapes and renderers are source-backed.
- The hosted V2 smoke suite now directly asserts joined-map keyboard semantics, `aria-current`, table captions, GDP-per-capita unit labels and Polish primary navigation; acceptance [47665690432](https://github.com/Amir-dev-stack/fincore/actions/runs/47665690432) is green across all three browsers.
- The next renderer slice adds a multi-line comparison preview for one indicator across the selected country and peers, preserving common units and periods; hosted acceptance [47665391376](https://github.com/Amir-dev-stack/fincore/actions/runs/47665391376) verifies the adapter across Chromium, Firefox and WebKit.
- Hosted acceptance [47662908601](https://github.com/Amir-dev-stack/fincore/actions/runs/47662908601) verifies the first renderer adapters in Chromium, Firefox and WebKit alongside the V1 matrix and security gate. Remaining visualization families still require their own source-backed adapters.
- The World Bank history asset was regenerated from the official API with GDP per capita (`NY.GDP.PCAP.CD`) added to the existing growth, inflation and unemployment series for 2020–2025. The catalog now exposes four macro indicators with explicit nulls where the API has no value; hosted acceptance [47663453148](https://github.com/Amir-dev-stack/fincore/actions/runs/47663453148) verifies the change across the browser matrix and static security gate.
- The infrastructure slice adds a versioned 2024 official Statistics Poland transport observation: registered passenger cars per 1,000 residents, Poland 612 and Pomorskie 584; Gdańsk remains explicit missingness because the cited voivodship table does not publish a city row. Hosted acceptance [47661345657](https://github.com/Amir-dev-stack/fincore/actions/runs/47661345657) passes all V1/V2 browser jobs and the static security gate.
- The evidence report now renders source units for regional population, tourism and infrastructure rows instead of displaying bare numbers. Local 24-test/security checks pass; hosted acceptance [47666956875](https://github.com/Amir-dev-stack/fincore/actions/runs/47666956875) verifies the unit labels across Chromium, Firefox and WebKit.
- The studio now adds a source-backed area preview for the selected six-period macro history, reusing the verified time/quantitative shape and preserving explicit no-data behavior. Hosted acceptance [47667391372](https://github.com/Amir-dev-stack/fincore/actions/runs/47667391372) verifies the preview across Chromium, Firefox and WebKit.
- The studio now adds a source-backed donut comparison for positive country/peer observations only; negative, missing or single-value inputs stay explicit no-data. Hosted acceptance [47667801878](https://github.com/Amir-dev-stack/fincore/actions/runs/47667801878) verifies the adapter across Chromium, Firefox and WebKit.

