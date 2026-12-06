# FINCORE V2 Global Intelligence Engine coverage matrix

This matrix is the authoritative scope ledger for the owner-approved Global Intelligence Engine epic in GitHub issue #6. A row is not complete because a screen exists: it needs a source, a tested implementation, and a public evidence receipt. `Foundation` means the current bounded slice is implemented; `Queued` means the requirement remains active work; `Blocked` means an external permission or source decision is required.

## Shared foundation and country journey

| Ticket | Requirement surface | Source / provenance | Implementation target | Verification | State |
| --- | --- | --- | --- | --- | --- |
| V2-G01 | Worldwide UN M49/ISO country and territory catalog; country/territory distinction | UN M49 snapshot, retrieved 2026-12-05 | `v2/src/catalog.mjs`, searchable catalog and source panel | Node catalog tests; Poland and missing-observation browser path | Foundation |
| V2-G02 | Canonical indicator dictionary, source registry, units, dates, frequency, status and coverage | World Bank indicator metadata plus UN M49 and Natural Earth CC0 metadata | `v2/src/catalog.mjs` normalized records | Provenance, null-preservation and schema tests | Foundation |
| V2-G03 | Actual selectable world geometry, map/list/search/continent filters, keyboard and mobile fallback | Natural Earth 110m countries, CC0, versioned asset | `v2/src/map.mjs`, SVG geometry renderer | Geometry join test; keyboard activation and browser smoke [47654532403](https://github.com/Amir-dev-stack/fincore/actions/runs/47654532403) | Foundation verified |
| V2-G04 | Poland national → Pomorskie → Gdańsk navigation with honest regional gaps | Statistics Poland BDL population variable 745231, retrieved 2026-12-06; macro indicators remain unavailable at regional level | `v2/src/regions.mjs`, BDL population snapshot and explicit macro no-data state | BDL value/freshness tests; regional macro no-data test; no local value is invented | Foundation verified for regional population |
| V2-G05 | Country profile, category tree, indicator search, period and view controls | World Bank 2025 snapshot; source dictionary | `v2/index.html`, `v2/src/app.mjs` | Poland end-to-end browser acceptance [47654532403](https://github.com/Amir-dev-stack/fincore/actions/runs/47654532403) | Foundation verified |
| V2-G06 | Map / chart / table / text switcher and selected-country comparison | Same canonical records; missing values preserved | `v2/src/views.mjs` | View-state and comparison tests | Foundation |
| V2-G07 | CSV/JSON export with source, units, dates and coverage | Canonical catalog records | `v2/src/export.mjs` | Export schema and formula-injection tests; hosted download smoke [47654532403](https://github.com/Amir-dev-stack/fincore/actions/runs/47654532403) | Foundation verified |
| V2-G08 | EN/PL state-preserving language switch for V2 shell | Project locale catalog; source names remain canonical | `v2/src/i18n.mjs` | Locale/state tests and browser smoke [47654532403](https://github.com/Amir-dev-stack/fincore/actions/runs/47654532403) | Foundation verified |
| V2-G09 | Expandable 31-domain taxonomy and selected-period source-backed rankings | `v2/src/taxonomy.mjs`; UN M49/Natural Earth, World Bank history and Statistics Poland regional records | `v2/src/app.mjs`, taxonomy tree and ranking panel | Hosted smoke [47676808652](https://github.com/Amir-dev-stack/fincore/actions/runs/47676808652) verifies selected country/region/period coverage, geography evidence, regional evidence and rankings | Foundation slice verified; queued domains remain explicit |

## GIE-01 indicator domains

The domain rows below are the required expandable taxonomy. A domain is only promoted from `Queued` after an actual licensed source adapter and representative observation tests exist.

| Domain | Required coverage | Initial source candidates | State |
| --- | --- | --- | --- |
| 01 General/geography | Capital, area, borders, languages, currency, time zones, divisions | UN M49 and Natural Earth versioned snapshots | Foundation subset: UN M49/ISO classification, Natural Earth geometry and Natural Earth capital points are source-backed for the country spine; area, borders, languages, currency, time zones and divisions remain queued |
| 02 Demography | Population, growth, age/sex, density, births/deaths, fertility, longevity, migration, projections | World Bank, UN DESA, national statistics | Foundation slice: population, annual population growth and life-expectancy history are source-backed for the six-period World Bank asset; broader demographic coverage queued |
| 03 Macro | GDP nominal/real/PPP, growth, CPI, rates, reserves, FX, debt, FDI, productivity | World Bank, IMF, OECD, central banks | Foundation slice: growth, inflation, unemployment and GDP per capita are source-backed for 2020–2025; broader macro coverage queued |
| 04 Labor | Unemployment, participation, wages, occupations, shortages, vacancies, labor costs | World Bank modeled ILO estimates | Foundation slice: total labor participation and youth unemployment are source-backed for 2020–2025; wages, occupations, shortages, vacancies and labor costs remain queued |
| 05 Companies | Public-company facts, statements, formation/closures/insolvencies | Official exchanges, filings, registries | Queued |
| 06 Startups/innovation | Startups, funding, patents, AI, survival and support | Official registries, WIPO, national agencies | Queued |
| 07 Wealth/social | Income, wealth, poverty, inequality, pensions, purchasing power | World Bank, OECD, national statistics | Queued |
| 08 Banking | Institutions, assets, deposits, loans, rates, NPLs and stability | Central banks, IMF FSI | Queued |
| 09 Financial markets | Exchanges, indices, bonds, yields, market cap and liquidity | Official exchanges, central banks | Queued |
| 10 Tax | Corporate/personal/VAT/dividend/payroll/customs/property rates and dates | Tax authorities, OECD | Queued |
| 11 Accounting | Standards, audit, filing and disclosure obligations | Regulators, professional bodies | Queued |
| 12 Law/business | Incorporation, permits, labor/investment rules and compliance | Official legal/regulatory portals | Queued |
| 13 Trade | Products, partners, balance, tariffs and flows | World Bank World Development Indicators | Foundation slice: trade as a share of GDP is source-backed for 2020–2025; product/partner flows, tariffs and balance detail remain queued |
| 14 Industry | Output, value added, establishments, size, competition, profit and jobs | National accounts, Eurostat, regulators | Queued |
| 15 Real estate | Prices, rents, mortgages, taxes, trends and yields | National statistics, central banks | Queued |
| 16 Natural resources | Reserves/resources distinction, production and valuation | Official geological/resource agencies | Queued |
| 17 Energy | Mix, capacity, generation, consumption, prices and reliability | World Bank World Development Indicators | Foundation slice: renewable electricity output share is source-backed where published; mix, capacity, prices, imports and reliability remain queued |
| 18 Technology | Digital adoption, connectivity, R&D, patents and innovation | World Bank World Development Indicators | Foundation slice: individuals using the Internet is source-backed where published; connectivity cost, R&D, patents and innovation remain queued |
| 19 Education | Institutions, enrollment, attainment, graduates and spending | World Bank World Development Indicators | Foundation slice: government education spending share is source-backed where published; institutions, enrollment, attainment, graduates and skills remain queued |
| 20 Health | Hospitals, workforce, outcomes, spending and access | World Bank World Development Indicators | Foundation slice: current health expenditure share and under-5 mortality are source-backed where published; hospitals, workforce and access remain queued |
| 21 Infrastructure | Roads, rail, ports, airports, utilities, internet | Statistics Poland official 2024 transport table | Foundation slice: registered passenger cars per 1,000 residents for Poland and Pomorskie; Gdańsk remains unavailable; broader infrastructure queued |
| 22 Tourism | Arrivals, receipts, destinations and accommodation | Statistics Poland official Regions of Poland 2024–2025 tables | Foundation slice: 2023–2024 bed places, nights spent and tourists accommodated per 1,000 residents for Poland and Pomorskie; Gdańsk remains unavailable; broader tourism queued |
| 23 Consumer | Spending, retail, demand, purchasing power and e-commerce | National statistics, Eurostat | Queued |
| 24 Living | Cost of living, food, transport, housing and quality of life | Official price/statistical sources | Queued |
| 25 Public finance | Revenue, spending, budgets, deficit, debt and composition | World Bank World Development Indicators | Foundation slice: central government debt share is source-backed where published; revenue, spending, budgets, deficits and composition remain queued |
| 26 Safety/risk | Crime, disasters, credit, currency, banking and governance indicators | Official agencies, World Bank, IMF | Queued |
| 27 Environment | Climate, water, emissions, pollution, land and hazards | World Bank World Development Indicators | Foundation slice: CO2e emissions per capita and forest-area share are source-backed where published; climate, water, pollution and hazards remain queued |
| 28 Political/institutional | Institutions, governance, election dates and legal framework | Official government/election sources | Queued |
| 29 Regional statistics | Country → region → city → lower unit where supported | Statistics Poland BDL variable 745231, retrieved 2026-12-06 | Foundation: Poland population 2020–2025 at national/voivodeship/city is connected to the taxonomy and report; broader indicators queued |
| 30 Historical data | Long series, revisions and methodology changes | World Bank country indicator API snapshot, retrieved 2026-12-06 | Foundation: 2020–2025 annual history for 18 indicators is taxonomy-visible and period-aware; explicit nulls remain for unpublished country/indicator vintages; revisions/longer series queued |
| 31 Forecasts | Published projections with vintage, scenario and uncertainty | UN/World Bank/IMF and official forecasts | Queued |

## Expansion requirements and verification gates

| Scope | Required modules | State / next evidence |
| --- | --- | --- |
| GIE-01.T | Tourism investor intelligence, regional revenue or explicit unavailable, visitor/overnight proxy separation | Foundation slice: official Statistics Poland 2024 bed places, nights spent and tourists accommodated per 1,000 residents for Poland and Pomorskie; Gdańsk remains unavailable; broader tourism and infrastructure adapters queued |
| GIE-05–10 | Sector intelligence, money flows, cross-sector research, hotspots, company directory and unified research architecture | Queued; source adapters and canonical entity schemas required |
| GIE-11–15 | Lawful aggregate dark-economy, hidden-risk, environmental/geopolitical layers and integrity status | Queued; primary-source and privacy review required |
| GIE-16–19 | Separate traveler guide, arrival/transport/money/scam/attraction/itinerary workflows | Queued; official travel sources and freshness policy required |
| GIE-20–29 | Living, work, study, shopping, projects, benefits, culture, comparison, updates and purpose-first navigation | Queued; source registry and time-sensitive acceptance required |
| GIE-30–34 | 38 named visualization types, interaction/export engine, reports and dashboard studio | Foundation slice: report table/source appendix/JSON export, 38-type data-shape capability registry with explicit unsupported reasons, keyboard-friendly studio layout persistence/export, first sourced previews, and public Sites deployment; remaining renderer adapters and full drag/drop studio remain queued |

## Release truth

V1 is preserved on `archive/fincore-v1-2026-12-06`. V2 is developed on `rebuild/fincore-v2`; its verified foundation is publicly deployed through [FINCORE Global Intelligence Engine](https://fincore-global-intelligence.sunny-bat-5304.chatgpt.site), while the public Pages configuration still serves preserved V1 from `main`. No V2 data is presented as complete, universal or investment advice; queued domains and unsupported renderer combinations remain explicit.
