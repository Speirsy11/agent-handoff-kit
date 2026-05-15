#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const requiredFiles = [
  'README.md',
  'templates/TASK.md',
  'templates/STATE.md',
  'templates/EVIDENCE.md',
  'templates/REVIEW-CHECKLIST.md',
  'templates/HANDOFF-BUNDLE.md',
  'samples/fictional-agent-handoff.md',
  'samples/fictional-blocked-handoff.md',
  'docs/service-note.md',
  'docs/offer-snapshot.md',
  'docs/review-packet.md',
  'docs/externalization-preflight.md',
  'docs/public-repo-metadata-draft.md',
  'docs/local-demo-script.md',
  'docs/adoption-readiness-checklist.md',
  'docs/review-worksheet.md',
  'scripts/init-handoff.js',
  'scripts/demo-fixture.js',
  'package.json',
];

const requiredPhrases = [
  'local starter artifact only',
  'Do not include secrets',
  'explicit approval',
  'STATE.md',
  'EVIDENCE.md',
  'REVIEW-CHECKLIST.md',
  'No secrets or private data included',
  'No private repo inspection without approval',
  'Treat AI output as draft work until reviewed by a human',
  'Handoff Bundle',
  'Reviewer decision',
  'Approval gates',
  'Go / no-go criteria',
  'Choose exactly one later',
  '[blocked]',
  'not run',
  'No approval for production config',
  'Skipped verification is explained',
  'Externalization Preflight',
  'Sensitive-data check',
  'Release blockers',
  'Do not create a remote',
  'Public-Safe Metadata Draft',
  'Suggested public-safe topics',
  'Do not claim',
  'Approval request wording for later',
  'dry-run/default-safe initializer',
  'DRY RUN: no files will be written',
  'Refusing unsafe target',
  'does not inspect repositories',
  '5-Minute Local Demo Script',
  'Demo pass criteria',
  'Demo fail criteria',
  'Adoption Readiness Checklist',
  'Fit signals',
  'Poor-fit signals',
  'Minimal pilot shape',
  'Stop criteria',
  'demo:fixture',
  'Demo fixture created and verified',
  'Demo fixture cleaned up',
  'temporary fictional handoff folder',
  'Review Worksheet',
  'Package readiness score',
  'Offer Snapshot',
  'One-line positioning',
  'Candidate delivery shapes later',
  'Later approval request template',
  'This worksheet cannot approve external action or real-repo inspection',
  'package-level scorecard before any approval-gated next step',
  'DRY RUN: no files will be written',
];

let corpus = '';
const failures = [];
for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    failures.push(`Missing required file: ${rel}`);
    continue;
  }
  corpus += '\n' + fs.readFileSync(full, 'utf8');
}
for (const phrase of requiredPhrases) {
  if (!corpus.includes(phrase)) failures.push(`Missing required phrase: ${phrase}`);
}
if (failures.length) {
  console.error('Validation failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}
console.log('Agent handoff kit validation passed.');
