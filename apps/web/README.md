# VoiceLayer: accessible voice control inside your web app

VoiceLayer keeps the app visible while voice navigates incidents, scrolls,
fills fields, and requests submission. OpenAI Realtime and CopilotKit chat are
separate sessions that reuse app-owned [semantic actions](src/lib/app-actions.ts)
rather than simulating pointer input.

## Run locally

Follow the [root quickstart](../../README.md#get-started), then open
<http://127.0.0.1:3100>. Turn on the floating microphone on the main page and
allow browser access. The compatibility path `/voice` redirects to the main
page. Voice needs an OpenAI key with Realtime access regardless of chat provider.
The [token route](src/app/api/realtime-token/route.ts) exchanges the server-side
key for a short-lived browser credential. Optional voice settings are
`NEXT_PUBLIC_REALTIME_MODEL` and `NEXT_PUBLIC_REALTIME_VOICE`.

Use fictional data. Microphone audio goes to OpenAI over WebRTC, and the agent
can send page context and tool results to OpenAI. Keep sensitive data out of
the microphone, form, and recordings. The submitted demo records themselves
stay in browser memory, disappear on refresh, and are not sent as workplace
writes.

## Run the 60-second voice demo

1. Turn on voice control. Say “Show available incidents,” then “Select the
   second one.” Verify the visible selection changes.
2. Say “Fill the title with Check notification backlog” and “Fill the details
   with Confirm the queue is drained by 10:30.”
3. Say “Send it.” Review the title and details and check that no new follow-up
   appears yet. An earlier utterance or the send request is not approval.
4. Say “No, cancel” or click **Cancel**. Verify nothing was submitted. Ask to
   send again, review, then say “Yes, confirm” or click **Approve**. Verify
   the follow-up appears under **Submitted in this session**.
5. Check the on-screen transcript and action feedback. The transcript is not
   a complete log of everything that occurred.

## Architecture

The [page](src/app/page.tsx) owns the selected incident, draft, and local
records. [AppControl](src/components/app-control.tsx) publishes context and
frontend tools for CopilotKit. [VoiceControl](src/components/voice-control.tsx)
uses the same app actions through Realtime tools. It accepts a new, explicit
response while approval is pending; negative language takes precedence and
ambiguous responses leave the approval pending. The voice tool rechecks the
incident and exact draft against the current page before saving; stale
selections or drafts are not submitted.

## Verify

From the repository root, run `npm run verify` for typechecks and offline tests
and `npm run build --workspace web` to build. Automated checks do not prove
microphone operation or a live Realtime session. Before recording, exercise both
cancellation and approval in the target browser.
