# FINCORE development notes

Coordination: [GitHub issue #2](https://github.com/Amir-dev-stack/fincore/issues/2). This file is the durable handover; issue #2 is the owner-facing update thread. Read both at session start. Update at meaningful checkpoints, before handover, and whenever a blocker appears, changes or is resolved.

## Open items

| ID | State | Item | Evidence / next action | Owner action |
|---|---|---|---|---|
| N01 | Pending verification | Browser integration | Run tests/browser-smoke.py in an authorized browser environment; previous environment blocked execution | None established |
| N02 | Pending verification | Public website | Run release checks, verify authorized free hosting and publish; confirm real URL | Only if hosting permission unavailable |
| N03 | Pending verification | Persistent Codex execution | Verify actual project registration, goal and runtime availability | Only if external authorization necessary |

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
