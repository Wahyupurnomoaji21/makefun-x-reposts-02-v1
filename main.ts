// Entry program for the make.fun bounty "Get the most reposts and likes on
// make.fun's newest X posts" (makefun-x-reposts-02).
//
// The entry itself is the X posts listed in POSTS.json: posts from one public
// account, each quoting or directly replying to a different one of make.fun's
// newest posts on x.com/makefunai, carrying make.fun (or @makefunai) and the
// play code in their own words. This program does nothing with those posts
// beyond handing their addresses to the grader: it reads POSTS.json from the
// repository root, checks that it really names at least one post, and copies
// it byte-for-byte into the output directory, where the house reads it.
//
// Node 22, standard library only. No network, no clock, no files outside
// the repository. Run it the way the grader does:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(sourcePath, 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts) || data.posts.length === 0) {
  console.error('POSTS.json must contain a non-empty "posts" array');
  process.exit(1);
}

for (const post of data.posts) {
  if (
    typeof post !== 'string' ||
    !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(post)
  ) {
    console.error(`POSTS.json contains an invalid post address: ${String(post)}`);
    process.exit(1);
  }
}

console.log(`Copying ${data.posts.length} post(s) from POSTS.json`);
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(sourcePath, join(OUTPUT_DIR, 'POSTS.json'));
