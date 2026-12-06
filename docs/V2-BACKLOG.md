# FINCORE V2 bounded implementation queue

The queue follows the owner-approved dependency order. Each ticket is deliberately small enough to receive its own commit, tests and issue #2 receipt. `P0` items are prerequisites for any V2 production release.

| Ticket | Priority | Bounded deliverable | Exit evidence | Status |
| --- | --- | --- | --- | --- |
| V2-P0-01 | P0 | Shared catalog, source registry, normalized indicator records and 248-entry country/territory join | Schema/provenance/null tests and coverage matrix update | Complete — local tests and hosted V2 acceptance 47654532403 |
| V2-P0-02 | P0 | CC0 Natural Earth world geometry adapter with ISO join and accessible SVG map | Geometry feature count, keyboard activation and browser smoke | Complete — local tests and hosted V2 acceptance 47654532403 |
| V2-P0-03 | P0 | Poland path: country profile → region/city selection → explicit regional unavailable state | Poland browser journey; no invented local values | Complete — hosted V2 acceptance 47654532403 |
| V2-P0-04 | P0 | Map/chart/table/text view registry, comparison state and source drilldown | View-state tests, missing-data tests and accessible table | In progress — first map/chart/table/text slice plus a source-aware visualization capability registry verified; hosted acceptance [47660515491](https://github.com/Amir-dev-stack/fincore/actions/runs/47660515491); richer linked renderers queued |
| V2-P0-05 | P0 | EN/PL V2 shell, responsive layout, export of selected sourced records | Locale/state/export tests and cross-browser smoke | In progress — foundation shell and CSV/JSON verified; full report exports queued |
| V2-P0-06 | P0 | V2 security review, source/license record, no-network runtime check and deployment preview | Security checklist receipt; no production Pages deploy before gate | In progress — executable static gate and hosted browser/security checks pass in [47659636793](https://github.com/Amir-dev-stack/fincore/actions/runs/47659636793); V2 deployment preview remains intentionally unavailable while Pages serves V1 |
| V2-P1-01 | P1 | GUS/BDL Poland regional adapter for Pomorskie and Gdańsk where licensed observations exist | Retrieved snapshot, coverage and freshness tests | Complete for population slice — official annual 2020–2025 snapshot, regional evidence and export; hosted acceptance 47657115065; other indicators queued |
| V2-P1-02 | P1 | Time series and comparison controls for World Bank macro indicators | Comparable period/unit tests and chart/table/export evidence | Complete — official 2020–2025 history asset, period/history table, period-aware comparison and exports; hosted acceptance 47655497884 |
| V2-P1-03 | P1 | Investor report table with source appendix and CSV/JSON export | Reproducible report and formula-injection test | Complete — multi-indicator evidence brief, source appendix and report JSON; hosted acceptance [47657870737](https://github.com/Amir-dev-stack/fincore/actions/runs/47657870737) |
| V2-P1-04 | P1 | Tourism and infrastructure source adapters with explicit gaps | Poland tourism acceptance path and source review | In progress — official Statistics Poland 2024 tourism table and 2024 passenger-car infrastructure slice for Poland/Pomorskie added; Gdańsk remains unavailable. Tourism hosted in [47658914941](https://github.com/Amir-dev-stack/fincore/actions/runs/47658914941); infrastructure hosted in [47661345657](https://github.com/Amir-dev-stack/fincore/actions/runs/47661345657); broader history and other infrastructure metrics remain queued |
| V2-P2-01 | P2 | Company/startup/wealth directories from permitted official disclosures | Entity provenance and no-fabrication tests | Queued |
| V2-P2-02 | P2 | Risk, travel, work, study and benefits modules with freshness metadata | Module-specific source-backed browser journeys | Queued |
| V2-P2-03 | P2 | Visualization registry and valid chart adapters (38 named types staged by data shape) | Capability tests; unsupported combinations explain why | In progress — 38-type capability registry and unsupported-shape explanations implemented; hosted acceptance [47660515491](https://github.com/Amir-dev-stack/fincore/actions/runs/47660515491); renderer adapters remain queued |
| V2-P2-04 | P2 | Dashboard/report builder with keyboard alternative to drag/drop | Persistence, export, mobile and accessibility evidence | Queued |

## Working rule

Do not mark a ticket complete from a mockup, placeholder, specification or a static label. Every completed ticket must identify the exact source vintage, implementation commit, local tests, hosted browser evidence and remaining coverage. Keep the archived V1 rollback path documented and do not push V2 to the production Pages source until V2-P0-06 passes.
