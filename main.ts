// Boost X entry program (Node 22, standard library only).
// The entry itself is the list of X post addresses in POSTS.json.
// This program reads that file from the repository root and writes it,
// unchanged, to the output directory so the grader can read it back.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(repoDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw);

if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must hold a "posts" list of 1 to 4 addresses');
  process.exit(1);
}

const seen = new Set();
let handle = null;
for (const post of parsed.posts) {
  const match = typeof post === 'string'
    ? post.match(/^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/)
    : null;
  if (!match) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
  if (handle === null) handle = match[1].toLowerCase();
  if (match[1].toLowerCase() !== handle) {
    console.error(`posts must all come from one X account: ${post}`);
    process.exit(1);
  }
  if (seen.has(match[2])) {
    console.error(`duplicate post: ${post}`);
    process.exit(1);
  }
  seen.add(match[2]);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
