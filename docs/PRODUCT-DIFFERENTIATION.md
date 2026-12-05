# FINCORE — Financial Decision Lab

## Product direction
Owner requests a useful, distinctive product, not another dashboard or clone. Build on the live MVP; keep it available during development. Target small-business owners, finance teams, analysts and recruiters. Distinct positioning is a transparent, no-login decision workbench that connects diagnosis, constrained action selection, scenario testing and an auditable management brief. Do not claim global uniqueness, perfect software, guaranteed results or professional advice.

## Flagship workflow (highest priority)
1. Diagnose: identify the first reserve breach, magnitude, causal cash drivers and invoice/control exceptions. Link each finding to underlying rows, assumptions and formulas.
2. Decide: user selects cash reserve, maximum cost cut, collections acceleration, supplier deferral constraints (assumed agreed terms), permitted actions and priorities. Offer a bounded deterministic search of feasible policies using existing tested integer-cent model (up to 26,691 combinations). Show whether each satisfies reserve, cost and obligation constraints; rank transparent alternatives by explicit criteria (e.g. smallest disruption, maximum reserve, minimal deferred liabilities). Never assume business costs or approval; clearly label any illustrative preference weights. Show infeasible if no strategy works; do not force a recommendation. Avoid claiming a global optimum outside the modeled grid.
3. Stress-test: compare strategies against explicitly defined baseline/adverse cash scenarios (e.g. delayed receipts, lower revenue or unexpected expenses). Preserve accounting and cash reconciliation. No fabricated probabilities; report exact scenario assumptions and failure thresholds. Reverse stress test: find maximum modeled shock before reserve breach with stated grid and limits; do not assume monotonicity without tests.
4. Explain: interactive waterfall / drill-through and action ledger from source row to effect; distinguish timing shifts, actual expense savings, outstanding liabilities, accrual profit and cash. Flag unmodeled operational risks. Explain why alternatives were rejected and what to monitor next.
5. Deliver: export human-readable management decision brief with inputs, scenario results, trade-offs, source/model version, evidence, limitations and concrete next steps. Include CSV/JSON structured results and printable view if useful. No real personal or employer records.

## Practical mode
First implement configurable hypothetical inputs with safe bounds and sample scenarios (distribution, retail, service) if feasible; keep curated demo default and reset. Provide downloadable blank CSV template and documented input schema. Any future client-only data import requires privacy/security threat review, limits, strict schema validation, no network transmission or persistence by default, injection-safe export, user consent and separate acceptance evidence. Until approved and tested, use synthetic/hypothetical data only. No external integrations or backend needed for core.

## Acceptance
- A user can move from finding a problem to evaluating an actionable plan in under three minutes in a tested walkthrough (measure, do not invent).
- Correct feasible/infeasible results, bounded search, deterministic ordering/ties, constraint validation, no hidden assumptions, independently verified fixtures, all financial invariants hold across policies and shocks.
- Distinguish cash timing from profit, account for horizon liabilities, show adverse failures, make calculation lineage and exported totals match UI.
- Accessible keyboard/mobile experience, fast interaction with measured performance, no unnecessary network calls, no paid resources.
- Existing live release remains stable until new changes pass financial, browser and security gates. Prioritize one polished end-to-end workflow over a long incomplete feature list. Maintain status/evidence and backlog. Codex may improve design/model after documenting tradeoffs within owner mandate.

## Benchmark references
Float (https://floatapp.com/product) already offers 13-week forecasting and what-if scenarios; FastFPA (https://github.com/predictivelabsai/FastFPA) and OpenVariance (https://github.com/wavebyrd/openvariance) already offer FP&A models and variance explanations. Differentiation is the integrated, explainable and constrained action workflow with no-login educational demo, not an unsupported first-in-market claim. Research competitors and candidate libraries without copying unlicensed code.
