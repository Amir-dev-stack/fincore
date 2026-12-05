# FINCORE local model card

## What is implemented

FINCORE now includes an opt-in, browser-local evidence workflow in **Ask FINCORE**. A project-authored multinomial Naive Bayes classifier (`FINCORE local intent model`, version `0.1.0`) classifies a short question into a bounded intent: public metric, public comparison, synthetic reserve analysis or synthetic feasible-plan search. The model is real inference over its published token-count weights; it is not a chatbot template and it does not generate financial numbers.

The selected intent is handed to deterministic, allowlisted tools. Those tools retrieve only the checked-in World Bank snapshot or the existing synthetic model, validate the result, and return source-linked evidence. Unsupported or low-confidence questions use a clearly labeled fallback. English and Polish question examples are covered by the model, and answer copy follows the selected locale; source names and identifiers remain canonical. The UI displays the model version, confidence and evidence links.

## Privacy, security and cost

- Inference runs in the browser with project JavaScript only. There is no model download, API key, third-party runtime, network request, prompt retention or visitor-data upload.
- Input is limited to 240 characters. The model has no URL fetching, shell, database, transaction or arbitrary tool capability.
- Answers are safe DOM text plus links selected from trusted snapshot/model constants. User text is never rendered as HTML.
- The feature is free to operate and preserves the static site's restrictive CSP and `connect-src 'none'` policy.

## Scope and limitations

This is the first verified AI slice: model-assisted intent selection plus grounded extractive answers. It is not generative Q&A, investment advice, fraud detection, probability estimation or a substitute for a reviewed open-weight language model. Confidence is a classifier signal, not truth. Missing values remain missing and unsupported questions abstain. The next AI phase may evaluate a separately reviewed small open-weight model only after licensing, benchmark, download-size, browser-memory, prompt-injection and bilingual-quality gates are met.

## Reproduction and evidence

- Model source and weights: `ai-intelligence.mjs`.
- Unit coverage: `tests/ai-intelligence.test.mjs`.
- Browser coverage: `tests/browser-smoke.py`.
- Model metadata, parameter count and network flag are exported as `modelCard` and tested. The current model contains 310 smoothed token parameters and a 240-character input limit.
- Every grounded response includes an evidence record with source ID, period/indicator or synthetic model target. Deterministic calculations remain reproducible outside the model.
