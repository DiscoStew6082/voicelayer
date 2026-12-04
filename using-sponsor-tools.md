# Using sponsor tools

VoiceLayer's demo uses OpenAI Realtime and CopilotKit React. OpenRouter is an
alternate chat provider. Exa and Ambiguous AI have retained server code, not
mounted tools in the current voice demo. For the full event roster, including
Auth0, see the [Agents, Everywhere event page](https://aitinkerers.org/hackathons/global/agents-everywhere).

Use the [root quickstart](README.md#get-started). Keep provider credentials in
server-side configuration, never frontend code, Git, transcripts, or
submissions. Before a live request, confirm the intended account, permissions,
model, and pricing. `npm run verify` does not check live access.

## OpenAI

Configure the server-side [project key](https://platform.openai.com/api-keys)
and an available [chat model](dev-docs/model-switching.md#openai). To use voice,
the key needs Realtime access even if another provider runs chat. The browser
gets a short-lived Realtime credential, not the project key. Follow the
[voice walkthrough](apps/web/README.md#run-the-60-second-voice-demo) with
sample data; audio and model context reach OpenAI.

## CopilotKit

The app already runs with a model provider. Try asking chat about the selected
incident and requesting a card: check that the result matches the page.
Intelligence is optional; use [onboarding](README.md#copilotkit-onboarding)
rather than assuming it is enabled. See the [CopilotKit docs](https://docs.copilotkit.ai/).

## OpenRouter

Use an [OpenRouter key](https://openrouter.ai/keys) and an available
[catalog slug](https://openrouter.ai/models) with tool support. See
[model switching](dev-docs/model-switching.md#openrouter) for configuration.
Restart, then check the response and tool results under that account.
OpenRouter chat needs no OpenAI key, but the separate Realtime session does.

## Exa

The [server search route](apps/web/src/app/api/search/route.ts) uses
`EXA_API_KEY` and optionally `EXA_SEARCH_TYPE`. It is not registered as a tool
in chat or voice. Use it for public web evidence, not private incident data;
open the returned source URLs to check that they support the result. See the
[Exa search guide](https://exa.ai/docs/reference/search-api-guide).

## Ambiguous AI

The [retained follow-up API](apps/web/src/app/api/followups/route.ts) can
write to a real workplace using a server-side `AMBIGUOUS_API_KEY`. This is
not the in-app demo's session-only submission. Use an isolated workspace you
control and follow that workspace's [authentication](https://www.ambiguous.ai/auth.md)
and [MCP](https://www.ambiguous.ai/agents/mcp) instructions for the intended
read/write permissions. The retained adapter connects to the provider over MCP
using a Bearer credential; the vendor CLI manages its credentials separately.

Before a real write, verify the workspace, identity, and live tool schema;
the [optional workplace check](apps/web/scripts/check-workplace.ts) is live,
not part of offline verification. Review and authorize the exact proposal at
the write boundary. A prompt or card does not enforce approval for arbitrary
MCP tools. Retrieve the same returned record ID before claiming success, and
open the actual provider link if returned. See the
[loopback and deployment limits](dev-docs/deploy.md).
