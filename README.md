# Agent Handoff Kit

A local-first template for coordinating coding-agent work without losing context, tests, guardrails, or reviewer evidence.

This repository is a **local starter artifact only**. It is not published, not pushed, not a SaaS product, and not permission to access private repos, credentials, customer data, CI systems, or deployment environments.

## Why this exists

Multi-agent coding workflows can move fast, but handoffs often fail because task context, current state, test evidence, and stop conditions are scattered across chat history. This kit turns a coding-agent handoff into a small file bundle that a human or next agent can review.

## Included files

- `templates/TASK.md` — task brief template with scope, guardrails, and definition of done.
- `templates/STATE.md` — current state and handoff notes template.
- `templates/EVIDENCE.md` — verification and review evidence template.
- `templates/REVIEW-CHECKLIST.md` — final reviewer checklist.
- `templates/HANDOFF-BUNDLE.md` — one-file reviewer-ready handoff packet.
- `samples/fictional-agent-handoff.md` — fictional sample handoff for a toy bugfix.
- `samples/fictional-blocked-handoff.md` — fictional blocked handoff showing approval limits and skipped verification.
- `docs/service-note.md` — local product/service positioning note for later validation.
- `docs/offer-snapshot.md` — compact local positioning draft for possible later offer shapes.
- `docs/review-packet.md` — local review packet with go/no-go criteria and approval-gated next steps.
- `docs/externalization-preflight.md` — local preflight for private backup, public-safe prep, or approved local-repo testing.
- `docs/public-repo-metadata-draft.md` — draft public-safe description, topics, claims, and approval wording.
- `docs/local-demo-script.md` — fictional 5-minute reviewer demo with dry-run initializer and blocked-case review.
- `docs/adoption-readiness-checklist.md` — local checklist for deciding whether the templates fit a team before any real-repo trial.
- `docs/review-worksheet.md` — package-level scorecard before any approval-gated next step.
- `scripts/validate.js` — validates required files and handoff guardrail phrases.
- `scripts/init-handoff.js` — dry-run/default-safe initializer for copying templates into a local target folder.
- `scripts/demo-fixture.js` — temporary fictional fixture generator that verifies copied templates and cleans up by default.

## Handoff flow

1. Write the task in `TASK.md` before starting.
2. Keep `STATE.md` updated whenever ownership changes.
3. Record tests, commands, screenshots, diffs, and blockers in `EVIDENCE.md`.
4. Package the final state in `HANDOFF-BUNDLE.md`.
5. Use `REVIEW-CHECKLIST.md` before claiming completion.
6. Run `npm run check` before handing off.

## Local initializer

Preview template creation without writing files:

```bash
node scripts/init-handoff.js --target ./handoff-demo
```

Create files only after reviewing the target path:

```bash
node scripts/init-handoff.js --target ./handoff-demo --write
```

The initializer refuses unsafe targets such as root, home, this repository root, `.git` paths, hidden directories, and existing handoff files unless `--force` is supplied. It does not inspect repositories, run git commands, push, publish, deploy, or contact anyone.

Generate and clean up a temporary fictional fixture:

```bash
npm run demo:fixture
```

The fixture script writes only under the OS temp directory, verifies expected handoff files, and removes the folder by default. Use `-- --keep` only if you intentionally want to inspect the temporary files.

## Guardrails

- Do not include secrets, tokens, credentials, private customer data, production URLs, or account IDs in handoff files.
- Do not deploy, publish, push, spend, contact users, or change credentials from a handoff without explicit approval.
- Mark blockers clearly instead of hiding uncertainty.
- Prefer small, reviewable diffs and concrete verification evidence.
- Treat AI output as draft work until reviewed by a human.

## Later revenue shape

After local review, this could become a small developer template, CLI, or paid engineering-workflow review offer for teams adopting AI coding agents. Any public repo, package publish, outreach, payment setup, or use on a real private codebase requires Charlie's explicit approval first.
