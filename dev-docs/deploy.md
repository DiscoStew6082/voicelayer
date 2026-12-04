# Deploy

`apps/web` builds as a Next.js app. Use the [supported Node version](../package.json)
and the host's secret manager; root `.env` is a local convention.

## Health checks

Liveness means the process is running. Provider readiness requires exercising
the configured path; the presence of a key or a response from the follow-up
session endpoint does not prove provider access. Offline verification does not
test a deployment.

## Scaling

Keep this demo to one instance on loopback. The retained follow-up API rejects
non-loopback hosts and requires same-origin requests for writes. Before any
public exposure, add authenticated users, a deliberate trusted-origin
allowlist, and authorization and spend limits on provider routes, including
Realtime token issuance. Protect persisted approval and attempt metadata on
disk; it is not task storage. Multi-instance operation has not been validated.

## Secrets

Keep long-lived credentials server-side. Never log credentials, tokens,
provider error bodies, raw payloads, message bodies, or files. Use safe status
transitions and correlation IDs for diagnostics. Do not assume all upstream
errors are sanitized for public use.
