#!/usr/bin/env node
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const keep = process.argv.includes('--keep');
const unknown = process.argv.slice(2).filter((arg) => arg !== '--keep' && arg !== '--help' && arg !== '-h');

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`Agent Handoff Kit demo fixture\n\nUsage:\n  node scripts/demo-fixture.js [--keep]\n\nCreates a temporary fictional handoff folder under the OS temp directory, copies templates with the safe initializer, verifies expected files, then removes the folder unless --keep is supplied.\n\nThis script does not inspect repositories, run git commands, push, publish, deploy, contact anyone, change credentials, or use private data.`);
  process.exit(0);
}

if (unknown.length) {
  console.error(`Unknown argument(s): ${unknown.join(', ')}`);
  process.exit(1);
}

const expected = [
  'TASK.md',
  'STATE.md',
  'EVIDENCE.md',
  'REVIEW-CHECKLIST.md',
  'HANDOFF-BUNDLE.md',
];

const fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-handoff-demo-'));
let cleaned = false;

function cleanup() {
  if (!keep && fs.existsSync(fixtureRoot)) {
    fs.rmSync(fixtureRoot, { recursive: true, force: true });
    cleaned = true;
  }
}

try {
  const initScript = path.join(root, 'scripts', 'init-handoff.js');
  const result = spawnSync(process.execPath, [initScript, '--target', fixtureRoot, '--write'], {
    cwd: root,
    encoding: 'utf8',
  });

  if (result.status !== 0) {
    process.stdout.write(result.stdout || '');
    process.stderr.write(result.stderr || '');
    throw new Error(`initializer failed with status ${result.status}`);
  }

  const missing = expected.filter((file) => !fs.existsSync(path.join(fixtureRoot, file)));
  if (missing.length) throw new Error(`missing expected fixture files: ${missing.join(', ')}`);

  const unexpectedGit = fs.existsSync(path.join(fixtureRoot, '.git'));
  if (unexpectedGit) throw new Error('fixture unexpectedly contains .git directory');

  console.log('Demo fixture created and verified.');
  console.log(`Fixture path: ${fixtureRoot}`);
  for (const file of expected) console.log(`- ${file}`);

  cleanup();
  if (cleaned) console.log('Demo fixture cleaned up.');
  else console.log('Demo fixture kept because --keep was supplied. Remove it manually when done.');
} catch (error) {
  cleanup();
  console.error(`Demo fixture failed: ${error.message}`);
  process.exit(1);
}
