# HandoffKit

**HandoffKit helps coding agents pass work to humans or other agents without losing context.**

It creates a small handoff packet: task, current state, evidence, review checklist, blockers, and approval gates.

## Who it is for

Developers and teams using AI coding agents, background agents, or long-running assistant sessions where work often gets paused, resumed, or reviewed later.

## How to use it

Preview the handoff files:

```bash
node scripts/init-handoff.js --target ./handoff-demo
```

Create them:

```bash
node scripts/init-handoff.js --target ./handoff-demo --write
```

Then fill in:

- `TASK.md` — what the agent was asked to do
- `STATE.md` — current status and next step
- `EVIDENCE.md` — tests, commands, diffs, screenshots, and gaps
- `REVIEW-CHECKLIST.md` — reviewer safety/quality checklist
- `HANDOFF-BUNDLE.md` — one-file summary for the next human/agent

Run checks:

```bash
npm run check
npm run demo:fixture
```

## What problem it solves

Agent work often ends with “done” but no clear answer to:

- What changed?
- What was tested?
- What is still risky?
- What is blocked?
- What needs explicit approval?
- Can the next person continue without reading the whole chat?

HandoffKit makes those answers explicit.

## Safety rule

Do not include secrets, private customer data, production URLs, credentials, or account IDs in handoff files. No private repo inspection without approval. Treat AI output as draft work until reviewed by a human.

This is a local starter artifact only. External use, publishing, pushing, outreach, or using it on a real private repo requires explicit approval.
