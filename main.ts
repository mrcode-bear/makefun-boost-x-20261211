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

if (!Array.isArray(parsed.posts)) {
  console.error('POSTS.json must hold a "posts" list');
  process.exit(1);
}

for (const post of parsed.posts) {
  if (typeof post !== 'string' || !post.startsWith('https://x.com/')) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
