# Surface map

[VoiceLayer](../apps/web/README.md) runs as one web app:

- **Chat:** CopilotKit gets live incident context and app-owned frontend tools.
  It does not register Exa or raw workplace write tools.
- **Voice:** A separate OpenAI Realtime session uses semantic page context and
  app actions. Review and explicit approval precede session-only submission.
  Use the main page's microphone; `/voice` redirects to it.
- **Retained server capabilities:** Exa has a server search route, not a
  registered voice tool. The shared factory's optional workplace MCP tools
  are disabled for the web chat runtime. The retained Ambiguous follow-up API
  is separate from the demo's browser records.

For real external writes, use an isolated demo workspace and enforce approval
on the exact write in server code. See [deployment boundaries](deploy.md).
