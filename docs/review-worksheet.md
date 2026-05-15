# Agent Handoff Kit — Review Worksheet

> Local review worksheet only. This is not approval to publish, push, inspect private repositories, access credentials, contact anyone, deploy anything, spend money, change accounts, or create a paid offer.

Use this worksheet to score whether the local handoff package is clear enough for one later approval-gated next step.

## Review metadata

- Reviewer:
- Date:
- Repo state checked: `git status --short --branch`
- Validation checked: `npm run check`
- Demo fixture checked: `npm run demo:fixture`
- Sensitive-pattern grep reviewed: yes / no
- Proposed next step: keep local / private backup / public-safe prep / local-repo trial / other

## Package readiness score

Score each area 0, 1, or 2.

| Area | 0 | 1 | 2 | Score |
| --- | --- | --- | --- | ---: |
| Task clarity | Scope unclear | Mostly clear | TASK makes owner, scope, guardrails, and done criteria obvious | |
| State continuity | Next agent must read chat | Some summary exists | STATE captures current status, decisions, blockers, and next action | |
| Evidence quality | Claims without proof | Partial command/test notes | EVIDENCE records commands, outputs, skipped checks, and blockers | |
| Review gate | Completion can be claimed too early | Some checklist coverage | REVIEW-CHECKLIST prevents unverified or unsafe completion claims | |
| Bundle usefulness | Scattered files only | Bundle partially useful | HANDOFF-BUNDLE gives a reviewer-ready packet | |
| Initializer safety | Writes by default or unsafe paths allowed | Some path safety | Dry-run by default, refuses unsafe targets, no repo inspection | |
| Adoption fit | Requires tooling/SaaS first | Useful but fuzzy | Copyable file workflow with clear fit/poor-fit signals | |

Total:

## Interpretation

- **12-14:** strong local package; consider exactly one later approval-gated next step.
- **8-11:** refine locally before any external or real-repo use.
- **0-7:** park or rethink the kit shape.

Any release blocker below overrides the score.

## Release blockers

Mark `[blocked]` if any are true:

- [ ] Any real private repo, client, customer, credential, token, account, system, CI, deployment, or production data appears in files or commit messages.
- [ ] The kit implies permission to inspect private repositories without approval.
- [ ] The kit implies permission to push, publish, deploy, contact users/customers, spend money, or change accounts/credentials.
- [ ] The initializer writes files by default or can overwrite existing work without an explicit flag.
- [ ] Skipped verification can be mistaken for passed verification.
- [ ] The handoff flow encourages an agent to claim completion without human review.
- [ ] The proposed next step includes more than one approval-gated action.

## Evidence notes

### Strongest assets

- `templates/TASK.md`:
- `templates/STATE.md`:
- `templates/EVIDENCE.md`:
- `templates/REVIEW-CHECKLIST.md`:
- `templates/HANDOFF-BUNDLE.md`:
- `scripts/init-handoff.js`:
- `scripts/demo-fixture.js`:
- `docs/adoption-readiness-checklist.md`:
- `docs/offer-snapshot.md`:

### Weakest or unclear assets

- Asset:
- Concern:
- Local fix:

## Decision

Choose one:

- [ ] Keep local and improve further.
- [ ] Park; marginal improvements are now too low-value.
- [ ] Prepare private remote backup request for Charlie to approve later.
- [ ] Prepare public-safe repo prep request for Charlie to approve later.
- [ ] Prepare one specific local-repo trial request for Charlie to approve later.

## If continuing locally

Next local artifact or edit:

Stop condition for local work:

## If requesting approval later

Do not act yet. Draft only:

- Exact requested action:
- Exact repo/path/destination, if applicable:
- Exact command/message, if applicable:
- Allowed data boundary:
- Explicit non-goals:
- Rollback/containment:

## Approval reminder

This worksheet cannot approve external action or real-repo inspection. It only helps decide whether the local package is strong enough to ask Charlie for one explicit approval-gated next step later.
