# Active v1 architecture

## Experience
The recruiter enters a fictional distribution business with a liquidity challenge. In the first 10 seconds, show cash KPIs, a mission to protect a $15,000 reserve, and immediate feedback. Users adjust collection acceleration, recurring operating cost reductions and supplier payment deferrals, search the bounded policy grid for feasible plans, compare forecasts, investigate invoice exceptions and export a decision brief. Label every dataset and outcome synthetic.

## Layers
1. Deterministic synthetic fixtures: opening cash, 13 weeks of receipts and disbursements, invoice records, source-controlled. Define provenance and assumptions; never use real personal data.
2. Pure finance model: integer cents; no DOM, network or storage. simulate returns baseline/scenario weekly opening, receipts, supplier payments, opex, closing and minimum; preserve cash reconciliation. Collections accelerate a portion of each week's receipts to the previous week (week 1 stays unchanged in timing); deferral shifts a portion of supplier payments one week, including amounts deferred beyond the horizon. Show outstanding obligations. Cost reductions lower recurring opex only. Baseline policy sliders are zero. Assumptions are illustrative.
3. Controls: invoice flags from normalized supplier and invoice number, missing PO and high-value threshold. Flags are review leads, never confirmed fraud. Review alone does not alter cash.
4. Presentation: semantic HTML, CSS, JS ES modules, accessible SVG line chart with legend and table fallback, keyboard controls, mobile-first responsive cards. No login. All labels in English.
5. Evidence: tests, financial invariants, decision-brief export containing inputs, outputs, assumptions and review status; documentation, screenshots, short recording, CV bullet with verified facts only. SQL and Power BI are optional stretch goals.
6. Deployment: GitHub Pages static root or artifact, relative paths, HTTPS, no tracking or credentials. Verify direct navigation and mobile.

## Money and model
Whole integer percentages: collections 0–40, costs 0–20, deferral 0–30. Integer cents; deterministic rounding. closing = opening + receipts - supplier payments - opex; lowest = minimum weekly closing; reserve $15,000. Reconcile receipt totals, supplier totals including deferred liabilities and savings separately. Timing shifts are not new income. No probability or guaranteed outcomes. Hypothetical supplier deferral assumes agreed terms. Cost reduction risks are not modeled.

## Decision records
ADR-001: static-first rather than mandatory React/FastAPI/PostgreSQL to fit two weeks and $0. Codex may supersede with documented benefit without risking release.
ADR-002: deterministic finance rules rather than generative AI; optional AI only after accurate core results and release quality. Codex can improve all architecture and models under AGENTS.md.

## ADR-003: Extend the static workspace for the 24-hour MVP

Keep the original cash fixture and scenario engine in `model.mjs`. Add `analytics.mjs` for deterministic budget variance, challenge scoring, and bank reconciliation. The app works on a static hosting subpath using only relative asset URLs. All financial fixtures are fictional, local, and inspectable. CSS and the chart use system fonts and original markup.

| View | Calculation and boundary |
| --- | --- |
| Cash forecast | Weekly opening plus receipts less suppliers and operating costs. Supplier amounts moved out of week 13 remain a week 14 liability. |
| Budget variance | Actual less plan for revenue. Plan less actual for costs. The sum equals actual less budget operating profit. Prior-month accrual results are separate from the 13-week cash forecast. |
| Income statement | Compare prior-month actuals, latest-month budget and latest-month actuals. Gross profit is revenue less cost of sales. Operating profit deducts operating expenses. Margins divide the relevant profit by revenue. |
| Bank reconciliation | Apply deposits in transit and outstanding payments to the bank side. Apply unposted fees and interest to the book side. Difference equals adjusted bank less adjusted ledger. This exercise is separate from forecast cash. |
| Invoice review | Normalized vendor and number detect duplicate candidates. Separate checks flag missing POs and values of at least $15,000. Review status is local to the tab. |
| Challenge and risk | Challenge scoring checks each weekly close against the reserve and enforces the selected spending cap. The recommendation explains the largest reserve gap or the remaining deferred obligation. |
| Decision search | Enumerate the tested integer policy grid within validated reserve and challenge limits. Rank feasible plans by fewer timing changes, strongest reserve, lower deferred liability and deterministic policy tie-breakers. Report no plan when the constraints are infeasible. |
| Public-data pulse | Render a versioned World Bank snapshot with provider, period, indicator definitions and missing values preserved. Keep public observations separate from synthetic scenario calculations. |
| Worldwide directory | Use the versioned UN M49 baseline as the searchable country/area spine. Attach only verified observations; show directory-only entries and coverage gaps without substituting zero. |
| Ask FINCORE | Run a project-authored local intent model over a bounded question, then route to allowlisted deterministic evidence tools. Display model confidence, abstain on unsupported requests and cite every grounded source. |
| Exports | JSON records live inputs, integer-cent model output, challenge status, budget variance, selected decision-search result and control decisions. CSV reports the 13 weeks in USD to two decimal places. |

The preset is an illustrative policy combination. Collection and payment timing conserve amounts, while modeled operating cuts reduce forecast costs. Service impacts, supplier acceptance, and forecast probability are outside the fixture.
