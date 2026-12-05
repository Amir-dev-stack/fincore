# FINCORE | Virtual CFO

FINCORE is an interactive finance portfolio project. Take the CFO seat at fictional Meridian Distribution, protect a $15,000 cash reserve, explain budget misses, and investigate invoice and bank reconciliation exceptions. The CFO model is synthetic and denominated in USD; a separate, versioned World Bank pulse adds clearly sourced public indicators, and Ask FINCORE provides a browser-local model-assisted evidence workflow.

[Open the live Virtual CFO demo](https://amir-dev-stack.github.io/fincore/) · [Automated acceptance checks](https://github.com/Amir-dev-stack/fincore/actions/workflows/acceptance.yml)

## Try it in 60 seconds

1. Inspect the 13-week baseline. Cash falls to −$23,000 and breaches the reserve in 12 weeks.
2. Apply the recovery scenario or move the three policy sliders yourself. Use Find a feasible plan to search the tested policy grid under the selected challenge cap. Inspect a week in the chart, then trace it through the reconciliation table.
3. Switch to the cost-capped challenge, explain the operating profit variance, compare income statements across two months, and apply the four bank reconciliation adjustments.
4. Download a decision brief with the evidence or open the forecast CSV in a spreadsheet.

![Desktop dashboard with the recovery scenario applied](docs/screenshots/dashboard.png)

[Mobile screenshot](docs/screenshots/mobile.png) · [Financial controls screenshot](docs/screenshots/controls.png) · [Recruiter case study](docs/CASE-STUDY.md)

## Run and test

Serve the repository root with Python 3 and use Node.js 20+ for model tests. The application has no runtime dependencies, build step, account, or API key.

```sh
python -m http.server 3000 --bind 127.0.0.1
node --test tests/*.test.mjs
```

Open port 3000 in a modern browser. The browser smoke suite requires Python Playwright and a compatible browser installation. It supports Chromium, Firefox and WebKit.

```sh
python tests/browser-smoke.py --browser chromium --executable /usr/bin/chromium
```

[Architecture and formulas](docs/ARCHITECTURE.md) · [Public-data dictionary](docs/PUBLIC-DATA-DICTIONARY.md) · [AI model card](docs/AI-MODEL-CARD.md) · [Release roadmap](docs/ROADMAP.md) · [Acceptance criteria](docs/ACCEPTANCE.md) · [Status and handover](docs/STATUS.md)

This educational project uses illustrative forecasts and does not provide financial advice.
