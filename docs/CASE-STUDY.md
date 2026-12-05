# FINCORE portfolio case study

## Business problem

Meridian Distribution, a fictional distributor, opens with $44,000 in cash and has a $15,000 weekly reserve target. Its baseline falls to −$23,000 and breaches the target in 12 of 13 weeks. The CFO must protect liquidity and explain how proposed policy changes affect suppliers and operating costs.

## Analysis and decision

I built a browser-based financial model that separates cash timing, operating savings, historical budget variance and accounting adjustments. The recovery preset combines 40% collections acceleration, 20% operating cost reduction and 30% supplier payment deferral. In this simulation, the lowest weekly close reaches $30,100 and week 13 closes at $71,800. Setting aside the $10,200 due in week 14 leaves $61,600. A second challenge limits spending cuts to 14%.

The budget bridge shows $9,400 actual operating profit against $24,000 budget, a $14,600 unfavorable variance. The $12,000 revenue shortfall is the largest adverse line. The historical income statements show operating margin falling from 6.0% to 4.1% across the two synthetic months. For the close, four bank and ledger adjustments bring both independent balances to $44,000. Invoice flags prompt investigation and review of supporting evidence.

## Evidence a recruiter can inspect

- **FP&A and controlling** — 13-week forecast, scenario comparison, cash reserve and budget variance bridge.
- **Accounting** — timing versus posting differences, explainable invoice controls and a reconciled synthetic close.
- **Analytics and BI** — interactive week inspection, auditable formulas, CSV export for spreadsheet or BI analysis, and a structured JSON decision brief.
- **Engineering** — integer-cent arithmetic, a test covering 26,691 valid policy combinations, and browser interaction tests.

[Desktop dashboard](screenshots/dashboard.png) · [Financial controls](screenshots/controls.png) · [Mobile dashboard](screenshots/mobile.png)

The figures describe the synthetic case. A finance team would validate collection commitments, supplier terms and service impacts before adopting a real policy.

## Suggested LinkedIn announcement

I built FINCORE, an interactive Virtual CFO portfolio project. It puts you in charge of a fictional distributor with a $15,000 cash reserve target. Test collections, operating costs and payment terms in a 13-week forecast, then explain a budget miss and reconcile a synthetic bank close. The repository includes the methodology, automated model and browser checks, and downloadable financial reports.

Try the public demo at https://amir-dev-stack.github.io/fincore/

Source and case study available at https://github.com/Amir-dev-stack/fincore

## CV project description

**FINCORE | Financial analytics portfolio project** — Built a browser-based Virtual CFO simulator with a 13-week cash forecast, policy scenarios, budget variance, invoice controls and bank reconciliation. Implemented integer-cent financial logic, JSON and CSV reporting, and tested cash reconciliation across 26,691 policy combinations.
