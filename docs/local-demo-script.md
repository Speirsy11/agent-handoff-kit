# Agent Handoff Kit — 5-Minute Local Demo Script

> Fictional/local demo only. This is not approval to inspect a real repository, create a remote, push, publish, deploy, contact anyone, change credentials, or create a paid offer.

Use this script to show the value of the kit quickly without touching private code or external systems.

## Demo goal

Show that the kit can turn an interrupted AI coding-agent session into a reviewable handoff packet with:

- task context;
- current state;
- evidence and skipped verification;
- reviewer checklist;
- explicit approval gates;
- a safe blocked-case example.

## Setup

From the repository root:

```bash
npm run check
node scripts/init-handoff.js --target ./handoff-demo
npm run demo:fixture
```

Expected result: validation passes, the initializer prints `DRY RUN: no files will be written`, and the fixture script creates, verifies, and cleans up a temporary fictional handoff folder. Do not use `--write` during this demo unless Charlie separately approves writing to the exact target folder.

## Minute-by-minute walkthrough

### Minute 1 — purpose and guardrails

Open `README.md` and point to:

- local starter artifact only;
- no secrets, credentials, customer data, production URLs, or account IDs;
- no deploy, publish, push, spend, outreach, or credential changes without explicit approval;
- AI output stays draft work until human review.

Reviewer question: "Could someone mistake this for permission to act externally?"

Expected answer: no; the guardrails are repeated in the README, templates, samples, review packet, and preflight docs.

### Minute 2 — core handoff flow

Open these files in order:

1. `templates/TASK.md`
2. `templates/STATE.md`
3. `templates/EVIDENCE.md`
4. `templates/HANDOFF-BUNDLE.md`
5. `templates/REVIEW-CHECKLIST.md`

Narrate the flow:

- `TASK.md` defines scope and stop conditions.
- `STATE.md` prevents hidden context loss.
- `EVIDENCE.md` records commands, tests, diffs, screenshots, and blockers.
- `HANDOFF-BUNDLE.md` gives a reviewer one place to decide next action.
- `REVIEW-CHECKLIST.md` blocks premature completion claims.

Reviewer question: "Can a next agent continue without reading the whole chat?"

Expected answer: mostly yes, if the handoff files are filled in honestly.

### Minute 3 — completed fictional sample

Open `samples/fictional-agent-handoff.md`.

Look for:

- fictional/toy scope;
- verification evidence;
- no secrets or private data;
- private-repo approval called out as a requirement for real use.

Reviewer question: "What evidence would be missing before claiming a real task is done?"

Expected answer: repo-specific tests, diff review, human review, and any approved project-specific commands.

### Minute 4 — blocked fictional sample

Open `samples/fictional-blocked-handoff.md`.

Look for:

- `[blocked]` status;
- skipped checks marked `not run`;
- production config, secrets, dashboard access, retries, deployment, and customer-impacting actions treated as approval-gated;
- a safe next action that asks for local fixtures, redacted logs, or explicit non-production approval.

Reviewer question: "Does the handoff hide skipped verification?"

Expected answer: no; skipped verification is explained and the approval gap is explicit.

### Minute 5 — externalization and next-step safety

Open:

1. `docs/externalization-preflight.md`
2. `docs/public-repo-metadata-draft.md`
3. `docs/review-packet.md`
4. `docs/adoption-readiness-checklist.md`

Run:

```bash
npm run check
git status --short --branch
```

Expected result: validation passes and the repo is clean after committed work.

Reviewer question: "What is the safest next step?"

Expected answer: keep local unless Charlie approves exactly one path: more fictional examples, private backup, public-safe prep, or a specific local-repo test. Use the adoption readiness checklist before any real-repo pilot.

## Demo pass criteria

The demo passes if a reviewer can answer yes to all of these:

- The kit is understandable in five minutes.
- Dry-run mode demonstrates the initializer without writing files.
- The demo fixture proves template copying in a temporary folder and cleans up by default.
- The templates make handoff quality easier to judge.
- The blocked example makes approval limits obvious.
- No real private repo, secret, customer data, production URL, contact detail, remote, deployment, or external account is needed.
- The next action remains approval-gated.

## Demo fail criteria

Stop and revise if any are true:

- The reviewer needs a real private repo to understand the value.
- The initializer appears to write files by default.
- The demo fixture leaves temporary files behind without `--keep`.
- The samples imply real-world outcomes or paid traction.
- The docs imply permission to push, publish, deploy, contact users, inspect private repos, or change credentials.
- Skipped verification can be confused with a pass.
