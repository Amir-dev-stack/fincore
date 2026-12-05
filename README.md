# FINCORE | Virtual CFO Experience

A public interactive finance portfolio project. Play the CFO of a fictional distribution company, investigate invoice exceptions, adjust financial policies and see the effect on a 13-week cash forecast. All data are synthetic; this is an educational simulation, not financial advice.

**Release target:** December 20, 2026. **Incremental spending limit:** $0.

## Run locally
```sh
python -m http.server 8000
# open http://localhost:8000
node --test tests/model.test.mjs
```

No dependencies, API keys, accounts or external network access are required for the core demo. Use a modern browser and Node 20+. The public website is planned for GitHub Pages after release checks.

## Recruiter experience
- CFO mission: maintain a $15,000 reserve.
- Interactive policy sliders with a baseline-versus-scenario forecast and cash reconciliation.
- Invoice control room with explainable duplicate, missing PO and high-value review flags.
- Exportable decision brief with inputs, results, assumptions and reviewed invoices.

## Development
- [Codex charter](AGENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [14-day roadmap](docs/ROADMAP.md)
- [Acceptance criteria](docs/ACCEPTANCE.md)
- [Actual status](docs/STATUS.md)

Starter prototype, not a finished release. The live URL, browser evidence and license selection are pending. Codex may improve the architecture and financial model under AGENTS.md. All work is isolated to FINCORE.
