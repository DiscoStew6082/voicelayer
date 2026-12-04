# A complete incident demo

Historical starter rehearsal, not a runnable walkthrough for VoiceLayer. The
workplace flow below describes the original template, not a mounted Ambiguous
integration. For the current demo, see the [voice walkthrough](../apps/web/README.md#run-the-60-second-voice-demo).
See [build eligibility](../hackathon-rules.md#build-eligibility) for the event record.

## Browser: ambient context and approved workplace actions

```bash
npm run dev:web
```

Open `http://localhost:3100` and select an incident. Try:

> What is happening with the selected incident? Show an incident card and a timeline.

> Propose a follow-up for this incident to investigate the retry spike. Show me the exact task before it is saved.

> Select the other incident and tell me what changed.

Expected: `incident_card`, `timeline`, `propose_followup`, `retrieve_followup`, `refresh_followups`, and `select_incident` as appropriate. The context is derived from the displayed sample data and the Ambiguous records retrieved for the selected incident. The agent prepares a proposal; the page approval button performs the write. Web chat does not register Exa search.

### Add a persistent workplace record

In the starter rehearsal, the operator proposed an exact task, approved it,
and retrieved the same ID after refresh. In VoiceLayer the browser demo never
writes a workplace record. See the [retained API boundary](../using-sponsor-tools.md#ambiguous-ai)
for checks required before claiming a real write.

## Record a focused video

1. Show the surface and existing context.
2. Ask a question that relies on that context.
3. Show the assessment and one complete action or returned research result.
4. Open the actual record or source link.
5. Explain what the surrounding context made possible.

State what is sample data, what changed locally, and what reached a real service. See [SUBMISSION.md](../SUBMISSION.md) for the event checklist.

For the event rehearsal, use the [four judging criteria](../hackathon-overview.md#judging-criteria). Show your original interaction, one verified outcome, appropriate user control, and a relevant failure or cancellation case. Sponsor usage should explain how the result became possible.