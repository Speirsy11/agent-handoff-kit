# Agent Handoff Kit — Externalization Preflight

> Local preflight only. This is not approval to publish, push, create a remote, inspect private repositories, contact anyone, create a package, deploy anything, or create a paid offer.

Use this before any future private backup, public-safe repo prep, or test on a real local repository.

## Current status

- Repository: local/private only.
- Remote: no remote configured or pushed.
- Data: fictional samples only.
- Codebase access: no private repo inspected for this artifact.
- External actions: no publish, package release, outreach, payment setup, deployment, issue/PR comments, or customer/user contact.

## File inventory

### Core docs

- `README.md` — kit overview, flow, guardrails, and later revenue shape.
- `docs/review-packet.md` — local review order, go/no-go criteria, and next-step options.
- `docs/service-note.md` — internal product/service positioning note.
- `docs/offer-snapshot.md` — local-only positioning and later approval-request draft.
- `docs/local-demo-script.md` — fictional local reviewer walkthrough with no real repo access.
- `docs/adoption-readiness-checklist.md` — local team-fit checklist before any real-repo trial.
- `docs/review-worksheet.md` — package-level scorecard before any approval-gated next step.

### Templates

- `templates/TASK.md` — task brief.
- `templates/STATE.md` — current status and handoff notes.
- `templates/EVIDENCE.md` — verification evidence log.
- `templates/REVIEW-CHECKLIST.md` — final reviewer checklist.
- `templates/HANDOFF-BUNDLE.md` — one-file reviewer-ready handoff packet.

### Fictional samples

- `samples/fictional-agent-handoff.md` — successful toy bugfix handoff.
- `samples/fictional-blocked-handoff.md` — blocked production-config handoff with skipped verification explained.

## Sensitive-data check

Before any externalization, inspect for:

- secrets, tokens, credentials, API keys, private keys, account IDs, production URLs, private hostnames, or customer/user data;
- real repository names or private implementation details not approved for sharing;
- wording that implies permission to push, publish, deploy, inspect private repos, contact users, or change credentials.

Suggested local checks:

```bash
cd /Users/charliespeirs/Developer/agent-handoff-kit
npm run check
git status --short --branch
git grep -nE "(api[_-]?key|secret|token|password|passwd|bearer|sk-[A-Za-z0-9]|AKIA|private key|BEGIN .*PRIVATE|production URL|account ID|customer data|@|\+44)" -- . ':!docs/externalization-preflight.md'
```

Expected matches are guardrail/denylist language only. Any real secret, contact detail, private repo detail, account ID, or production URL blocks externalization.

## Approval gates by path

### Path A — keep local

No external approval needed. Continue improving fictional examples, templates, and validation locally.

### Path B — private remote backup

Requires Charlie approval for repository host, visibility, exact remote URL, and exact push command. The backup must not enable public discovery, issues, Pages, packages, releases, actions, outreach, or payment flows.

### Path C — public-safe repo prep

Local prep can draft public README wording, metadata, license options, and examples. `docs/public-repo-metadata-draft.md` is the current holding document for that wording. Public push, publishing, package release, GitHub Pages, social posts, and community sharing all require separate explicit approval.

### Path D — test on a real local repo

Requires Charlie approval for the exact local repo, task, files allowed, commands allowed, and forbidden actions. No push, deploy, issue/PR comment, private-data extraction, or credential access without separate approval.

## Release blockers

Block externalization if any are true:

- Non-fictional private repo details appear in docs or samples.
- Any real secret, credential, token, account ID, customer/user data, or private URL appears.
- The docs imply agents may push, deploy, publish, contact users, or change credentials without explicit approval.
- The value cannot be reviewed without inspecting private repositories.
- Skipped verification can be hidden instead of marked `[blocked]` or `not run`.

## Current recommendation

Keep this local. The public-safe metadata draft and dry-run/default-safe initializer are now available for review. Do not create a remote or test on a real repo without approval.
