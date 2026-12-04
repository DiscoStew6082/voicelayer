# Setup

Use the [root quickstart](../README.md#get-started) for the supported Node
version, locked install, root `.env`, and local launch. The app binds to
<http://127.0.0.1:3100>; keep it on loopback for the demo.

Choose [one chat provider](model-switching.md) and restart after editing
`.env`. In-app voice also needs microphone permission and OpenAI Realtime
access, regardless of chat provider. Add [optional integrations](../using-sponsor-tools.md)
only if you need them.

`npm run verify` needs no credentials. To demonstrate a live result, check the
intended account and model and use the [web walkthrough](../apps/web/README.md).
