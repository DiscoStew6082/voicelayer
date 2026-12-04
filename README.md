<div align="center">

# VoiceLayer

![Agents, Everywhere hackathon — OpenAI, CopilotKit, OpenRouter, Exa, Auth0, and Ambiguous AI](assets/banner.png)

**Keep the interface visible. Speak intent. Operate the app.**

[Run the demo](apps/web/) · [Developer docs](dev-docs/) · [Hackathon submission](SUBMISSION.md)

</div>

## Hackathon project: VoiceLayer

VoiceLayer adds voice to a web app without replacing its interface. OpenAI
Realtime and CopilotKit chat use separate model sessions but share app-owned
actions for selecting records, scrolling, filling fields, and going back.
Neither controls other sites or simulates pointer coordinates.

Turn on the microphone in the incident workspace. Ask to send a follow-up, then
review the title and details. Nothing is submitted until you say “yes, confirm”
while approval is pending or click **Approve**. Say “no, cancel” or click
**Cancel** to decline. The voice tool rechecks the selected incident and draft
before saving. The [web guide](apps/web/README.md#run-the-60-second-voice-demo)
walks through both outcomes.

Incidents are fictional. Submitted records live in browser memory and disappear
on refresh; the demo does not write to an external workplace. Voice is not
offline: microphone audio and context used by the voice agent go to OpenAI over
the Realtime session. The on-screen transcript shows conversation and tool
activity, not a complete audit log. Use sample data and avoid speaking or entering
sensitive information.

## Get started

Use the Node version in [`.nvmrc`](.nvmrc) and check supported ranges in
[`package.json`](package.json):

```bash
git clone https://github.com/DiscoStew6082/voicelayer.git
cd voicelayer
npm ci
cp .env.example .env
```

Set the selected chat provider's key and an available `MODEL` in root `.env`.
Voice additionally requires microphone permission and an `OPENAI_API_KEY` with
Realtime access, even if chat uses [OpenRouter](dev-docs/model-switching.md).
Check the account, model access, and pricing before making live calls. Get
approval before provisioning resources or incurring charges. Keep long-lived
credentials server-side and out of Git, chat, logs, and recordings.

```bash
npm run dev:web
```

Open <http://127.0.0.1:3100>. Voice runs on the main page; `/voice` redirects
there. `npm run verify` runs workspace typechecks and offline tests, not live
provider, hardware, or deployment checks.

### CopilotKit onboarding

**Model-only.** The existing CopilotKit integration runs with a configured chat
provider. It does not need an Intelligence account.

**Optional Intelligence.** To connect Intelligence, tell your coding agent to read [AGENTS.md](AGENTS.md) and the [web guide](apps/web/README.md)
and use CopilotKit's [current official onboarding instructions](https://docs.copilotkit.ai/llms.txt)
for the existing app. Use a fresh run ID for `onboard start` and keep the same ID
and agent session for that run. Review the plan, any upgrades, and the account
and project before authorizing sign-in or provisioning. Preserve the app, model
provider, tools, and approval behavior; verify them before and after integration.
Installing skills or adding a key alone does not connect Intelligence.

## Overview

VoiceLayer adapts the CopilotKit web starter from AI Tinkerers’
[Agents, Everywhere: Bots, Channels, & More](https://aitinkerers.org/hackathons/global/agents-everywhere)
hackathon, September 12–13, 2026. The voice demo uses OpenAI Realtime and
CopilotKit. See the [submission package](SUBMISSION.md) for starter credit,
event work, and the recorded demo. The [overview](hackathon-overview.md) and
[rules](hackathon-rules.md) document the event; local organizers are the authority
on their requirements.

Publishing or submitting is a separate action that requires the team's explicit
authorization. Distinguish inherited work from new work and sample results from
live evidence; redact credentials and sensitive data before sharing.

For [optional provider capabilities](using-sponsor-tools.md) and
[deployment boundaries](dev-docs/deploy.md), see the [developer docs](dev-docs/).
