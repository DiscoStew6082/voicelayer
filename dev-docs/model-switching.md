# Choose a model provider

Set `MODEL_PROVIDER` explicitly in root `.env` and restart the app after edits.
Choose a model available to your account and check tool support and pricing.

## OpenAI

```dotenv
MODEL_PROVIDER=openai
OPENAI_API_KEY=your-key
MODEL=gpt-5.6-sol
```

Use an [OpenAI project key](https://platform.openai.com/api-keys). The model
accepts a bare name or matching `openai/` or `openai:` prefix.

## OpenRouter

```dotenv
MODEL_PROVIDER=openrouter
OPENROUTER_API_KEY=your-key
MODEL=openai/gpt-5.6-sol
```

Use an [OpenRouter key](https://openrouter.ai/keys) and
[publisher/model slug](https://openrouter.ai/models). Bare models receive
`openai/`; suffixes such as `:free` are preserved. Optional `PUBLIC_APP_URL`
and `APP_TITLE` set attribution headers. Compare chat answers and tool results
with the same incident prompt.

## Existing configurations

When `MODEL_PROVIDER` is unset, an OpenRouter key takes precedence; otherwise
the model prefix selects the provider, defaulting to OpenAI. Legacy
`anthropic/` and `google/` prefixes require `ANTHROPIC_API_KEY` and
`GOOGLE_API_KEY` respectively. An explicit non-router provider must match any
model prefix. Chat configured for OpenRouter does not need an OpenAI key,
but in-app voice always needs a key with OpenAI Realtime access. `/voice`
redirects to the main page.

## Bring another agent backend

See the [shared factory](../packages/agent-core/src/agent.ts) for the
`HttpAgent` extension point. Verify context and tool support on each surface;
voice uses a separate Realtime session.
