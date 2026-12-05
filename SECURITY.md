# Security policy

FINCORE is a public, educational financial simulation. Security is a release gate, not a feature to defer for a deadline.

## Reporting vulnerabilities
Use GitHub's private vulnerability reporting if enabled for this repository. If it is unavailable, contact the project owner privately through an existing trusted channel. Do not open a public issue containing exploitable details, credentials, sensitive logs or personal data. Public issue #2 may contain a sanitized status and owner action only. Do not test against systems without authorization. The owner should enable private vulnerability reporting if available.

## Scope and data
The initial release is a static client-side site, using fictional fixtures plus a reviewed, versioned public World Bank snapshot. It needs no authentication, backend, paid API, secrets or personal financial information. The Ask FINCORE slice uses a project-authored local intent model with no network access, model download or prompt retention; it selects allowlisted deterministic evidence tools and is not generative investment advice. Do not collect, transmit or persist visitor personal data, upload financial statements, or add tracking by default. No real employer data. Never expose tokens, environment variables, local paths or other project resources. Any later backend, external model, data import or generative AI integration requires its own threat model, authorization checks, privacy/license review and tests before publication.

## Response
Triaged findings must have evidence, severity, affected version, mitigation, remediation and verification. Stop affected releases for unresolved critical/high security findings, credible secret exposure, or unverified security controls. If a credential leaks, revoke/rotate it through the authorized owner/provider promptly; do not merely delete a commit. Assess history, artifacts and deployment exposure. Roll back or unpublish compromised releases through authorized controls. Continue unrelated safe work. Never claim a scan passed unless it ran. See docs/SECURITY-CHECKLIST.md.
