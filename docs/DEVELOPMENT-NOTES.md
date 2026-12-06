# FINCORE development notes

Coordination: [GitHub issue #2](https://github.com/Amir-dev-stack/fincore/issues/2). This file is the durable handover; issue #2 is the owner-facing update thread. Read both at session start. Update at meaningful checkpoints, before handover, and whenever a blocker appears, changes or is resolved.

## Open items

| ID | State | Item | Evidence / next action | Owner action |
|---|---|---|---|---|
| N01 | Resolved | Browser integration | Hosted acceptance [47639222394](https://github.com/Amir-dev-stack/fincore/actions/runs/47639222394) passed 19 Node tests plus Chromium, Firefox, and WebKit; the public smoke URL returned 200 | None |
| N02 | Resolved | Public website | GitHub Pages deployment [47639221714](https://github.com/Amir-dev-stack/fincore/actions/runs/47639221714) passed for `9b4d232`; HTTPS demo returned 200 with the worldwide directory, public-data pulse, Ask FINCORE and EN/PL selector | None |
| N03 | Resolved for review continuity | Persistent Codex execution | Codex automation `fincore-health-review` is active with a daily heartbeat; it checks tests, hosted acceptance, Pages status and the backlog without silently pushing changes. Saved FINCORE Cloud environment is ready/runnable with public `main` mounted. | No separate remote development run receipt is claimed; autonomous code changes still require a verified run and normal repository gates |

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
