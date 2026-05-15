# Task Brief

> Do not paste secrets, private customer data, credentials, production URLs, or account IDs into this file.

## Objective

- Dogfood Agent Handoff Kit on its own repository.
- Create a concrete handoff bundle for a harmless local-only review task so Charlie can see what the kit produces.
- Demonstrate whether a next human/agent could understand the task without reading the full chat transcript.

## Scope

### In scope

- Use `scripts/init-handoff.js` to create a local handoff folder.
- Fill in task, state, evidence, review checklist, and handoff bundle files.
- Use only this repository and fictional/local context.
- Run local validation commands.
- Inspect diff/status.

### Out of scope

- Deployments
- Public pushes/publishing
- Credential/account changes
- Customer/user contact
- Unapproved production-data access
- Applying the kit to another private repository
- Claiming the kit is ready for sale

## Guardrails

- Approval required before external actions.
- Use sample or fictional data unless real data is explicitly approved.
- Stop and report if the task requires secrets, production access, or destructive changes.

## Definition of done

- [x] Handoff files are generated.
- [x] Handoff files are filled with a concrete local-only dogfood example.
- [x] Verification evidence is recorded in `EVIDENCE.md`.
- [x] Blockers and assumptions are documented.
- [x] Reviewer checklist is complete.
