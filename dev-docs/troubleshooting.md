# Troubleshooting

## OpenRouter-only setup asks for an OpenAI key

OpenRouter chat only needs its own key and an available model slug. In-app
voice still needs OpenAI Realtime access. Check [provider selection](model-switching.md),
restart after changing root `.env`, and check credentials in the intended account.

## It will not compile

For a private `_debug` type mismatch, run `npm ls @ag-ui/client` and check the
[dedupe rule](../AGENTS.md). For a module-mode error, check the failing
workspace's manifest and runner rather than changing every package.

## The agent calls one tool and then gives up

Check the agent's step budget. The [shared factory](../packages/agent-core/src/agent.ts)
sets `maxSteps: 10` so the agent can use tool results.

## Verification versus live access

`npm run verify` runs typechecks and the configured Node test suites without
provider credentials. Diagnose dependency errors from the actual tree;
don't disable peer-dependency checks as a blanket fix. For voice, use the
[manual approval and cancel flow](../apps/web/README.md#run-the-60-second-voice-demo)
in the target browser.

## A web follow-up does not appear after refresh

This is expected for the main page's session-only demo. For a real write via
the separate Ambiguous API, verify the workspace and permissions, then read
back the same returned record ID. An approved draft alone is not proof of a
write. See the [Ambiguous boundary](../using-sponsor-tools.md#ambiguous-ai).
