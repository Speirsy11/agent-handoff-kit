# Agent Handoff Kit — Offer Snapshot

> Local positioning draft only. This is not a live offer, not approval to publish, push, inspect private repositories, contact anyone, deploy anything, spend money, change credentials, or create a paid offer.

Use this page to explain the potential value quickly during local review. It keeps the revenue shape concrete without taking any external action.

## One-line positioning

A local Markdown handoff system for AI coding-agent work, designed to make task context, state, evidence, blockers, and review gates visible without relying on a long chat transcript.

## Buyer problem

Teams experimenting with AI coding agents often lose the handoff trail:

- task scope lives in chat rather than a reviewable file;
- current state and decisions are hard to reconstruct;
- test evidence is vague, missing, or mixed with optimistic summaries;
- blockers and skipped checks are easy to hide;
- reviewers cannot tell whether a task is actually safe to continue.

## Package promise

The kit helps a reviewer answer five questions before any completion claim:

1. What was the task?
2. What is the current state?
3. What evidence exists?
4. What is blocked or not run?
5. What approval gate applies before the next risky action?

## Candidate delivery shapes later

These are local drafts only, not approved offers.

| Shape | What it includes | Boundary |
| --- | --- | --- |
| Free template repo | Markdown templates, samples, dry-run initializer, demo fixture, local docs | No private repo inspection, no publishing without approval |
| Workflow review | Review one approved local workflow and recommend a handoff convention | Only after Charlie approves exact repo/path and data boundary |
| Setup assist | Help copy templates into one approved local repo or project folder | No push, deploy, CI, secrets, credentials, or production config |
| Lightweight CLI later | Initialize and validate handoff files | Local-only unless publication is separately approved |

## Good-fit buyer signals

- Uses or is trialling AI coding agents.
- Has work paused/resumed between people or agents.
- Human reviewers need clearer evidence before trusting changes.
- Current handoffs depend too much on chat history.
- The team accepts Markdown files and human review gates.
- The team values blocked/`not run` honesty over vague completion claims.

## Poor-fit buyer signals

- Wants fully autonomous agents with no human review.
- Wants deployment, CI, private-repo scanning, dashboards, billing, or integrations before validating the file workflow.
- Cannot separate local template review from production code access.
- Treats skipped verification as acceptable completion evidence.
- Expects compliance, security, or legal guarantees from a lightweight template kit.

## Proof points already local

- `templates/TASK.md`, `STATE.md`, `EVIDENCE.md`, `REVIEW-CHECKLIST.md`, and `HANDOFF-BUNDLE.md` cover the handoff flow.
- `samples/fictional-agent-handoff.md` shows a completed toy handoff.
- `samples/fictional-blocked-handoff.md` shows a correct stop when approval is missing.
- `scripts/init-handoff.js` is dry-run/default-safe and refuses unsafe targets.
- `scripts/demo-fixture.js` creates, verifies, and cleans up a temporary fictional fixture.
- `docs/review-worksheet.md` scores package readiness before any approval-gated next step.

## Later approval request template

Do not send or act on this without Charlie explicitly approving it later.

> I want to run a local-only Agent Handoff Kit trial on exactly `<approved local path>` for exactly `<approved low-risk task>`. Boundaries: no push, deploy, publish, private credential inspection, account changes, CI changes, production config, customer data, or external contact. The trial may copy Markdown handoff files into a temporary local folder and run only the approved verification commands listed here: `<commands>`. Stop if any boundary is needed.

## Current recommendation

Keep this as a local positioning draft. The kit is strong enough for local review; the next useful step is either one explicitly approved local trial later, or pivoting to a fresh opportunity rather than adding more polish.
