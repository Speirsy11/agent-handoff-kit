#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const templateFiles = [
  'TASK.md',
  'STATE.md',
  'EVIDENCE.md',
  'REVIEW-CHECKLIST.md',
  'HANDOFF-BUNDLE.md',
];

function usage(exitCode = 0) {
  const text = `Agent Handoff Kit initializer\n\nUsage:\n  node scripts/init-handoff.js --target ./handoff-demo [--write]\n\nDefault mode is dry-run. It prints planned files and writes nothing.\nUse --write only after reviewing the target path.\n\nSafety rules:\n  - refuses root, home, repository root, templates directory, and hidden/system-looking targets\n  - refuses paths that already contain handoff files unless --force is also supplied\n  - does not inspect repositories, run git commands, deploy, push, publish, or contact anyone\n`;
  console.log(text.trim());
  process.exit(exitCode);
}

const args = process.argv.slice(2);
let targetArg = null;
let write = false;
let force = false;
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === '--help' || arg === '-h') usage(0);
  if (arg === '--write') {
    write = true;
    continue;
  }
  if (arg === '--force') {
    force = true;
    continue;
  }
  if (arg === '--target') {
    targetArg = args[i + 1];
    i += 1;
    continue;
  }
  if (arg.startsWith('--target=')) {
    targetArg = arg.slice('--target='.length);
    continue;
  }
  console.error(`Unknown argument: ${arg}`);
  usage(1);
}

if (!targetArg) {
  console.error('Missing required --target path.');
  usage(1);
}

const target = path.resolve(process.cwd(), targetArg);
const home = process.env.HOME ? path.resolve(process.env.HOME) : null;
const templatesDir = path.join(root, 'templates');
const forbiddenExact = new Set([
  path.parse(target).root,
  root,
  templatesDir,
]);
if (home) forbiddenExact.add(home);

function fail(message) {
  console.error(`Refusing unsafe target: ${message}`);
  process.exit(1);
}

if (forbiddenExact.has(target)) fail(target);
if (target.includes(`${path.sep}.git${path.sep}`) || target.endsWith(`${path.sep}.git`)) fail('inside a .git directory');
if (path.basename(target).startsWith('.')) fail('hidden directory target');
if (target === process.cwd() && !force) fail('current working directory requires --force');
if (target.startsWith(templatesDir + path.sep)) fail('inside source templates directory');

const planned = templateFiles.map((file) => ({
  from: path.join(templatesDir, file),
  to: path.join(target, file),
}));

for (const item of planned) {
  if (!fs.existsSync(item.from)) {
    console.error(`Missing source template: ${path.relative(root, item.from)}`);
    process.exit(1);
  }
}

const existing = planned.filter((item) => fs.existsSync(item.to));
if (existing.length && !force) {
  console.error('Refusing to overwrite existing handoff files without --force:');
  for (const item of existing) console.error(`- ${item.to}`);
  process.exit(1);
}

console.log(write ? 'WRITE MODE: copying handoff templates.' : 'DRY RUN: no files will be written.');
console.log(`Target: ${target}`);
for (const item of planned) {
  console.log(`- ${path.relative(root, item.from)} -> ${item.to}`);
}

if (!write) {
  console.log('Dry-run complete. Re-run with --write to create files.');
  process.exit(0);
}

fs.mkdirSync(target, { recursive: true });
for (const item of planned) {
  fs.copyFileSync(item.from, item.to);
}
console.log('Created handoff template files. Review and edit them before use.');
