#!/usr/bin/env node
// scripts/prepare-install.js
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';

// Determine project root (one level up from this script)
const projectRoot = new URL('..', import.meta.url).pathname;
const libIndex = join(projectRoot, 'lib', 'index.js');

// If lib/index.js already exists (e.g. published package or repo includes build), skip.
if (existsSync(libIndex)) {
  console.log('Found compiled output (lib/). Skipping TypeScript build.');
  process.exit(0);
}

// If TypeScript is installed (devEnvironment / CI), run build; otherwise skip.
let hasTypescript = false;
try {
  const require = createRequire(import.meta.url);
  require.resolve('typescript');
  hasTypescript = true;
} catch {
  hasTypescript = false;
}

if (!hasTypescript) {
  console.log('TypeScript not available (likely a git install). Skipping build.');
  process.exit(0);
}

console.log('TypeScript found — running build step (npm run build).');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('Build completed.');
} catch (err) {
  console.error('Build failed:', err);
  process.exit(1);
}
