// Entry program for boost-x-daily-20261201-0600 (Node 22, standard library only).
//
// The entry is four quote posts on X by @CepptyF, each answering a different
// @makefunai pool post from the bounty floor on. They are listed in POSTS.json
// at this repository's root; this program only proves that list is well
// formed, then copies it to the output directory and exits 0. Nothing it
// writes is scored: the house reads POSTS.json from the repository and the
// posts' counts straight from X.
//
// The four posts (handle CepptyF, one account, four different pool posts):
//   1. 2127906209919574029 answers pool 2127627216611860688 (Dialed)
//   2. 2127907156435562823 answers pool 2127164702958498053 (Suika)
//   3. 2127929733547794477 answers pool 2127104047454748981 (Fastlane)
//   4. 2127933475479327037 answers pool 2127044154693984262 (Kolbo.AI, floor)
// Every post's own words carry @makefunai and the play code
// makefun-puffin-mulberry-robot.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X status address as X shows it. twitter.com reads the same as x.com,
// www. and mobile. prefixes are ignored, and /i/web/status/<id> is the same
// address as /status/<id>.
const STATUS_RE =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/]+)\/(status|i\/web\/status)\/(\d+)$/;

interface Entry {
  url: string;
  handle: string;
  id: string;
}

function die(reason: string): never {
  console.error(`entry invalid: ${reason}`);
  process.exit(1);
}

function parseOne(raw: unknown): Entry {
  if (typeof raw !== 'string') {
    die('every item in "posts" must be a string URL');
  }
  const m = STATUS_RE.exec(raw);
  if (m === null) {
    die(`not an X status URL: ${raw}`);
  }
  return { url: raw, handle: m[3], id: m[5] };
}

function loadEntries(): Entry[] {
  let text: string;
  try {
    text = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
  } catch (err) {
    die(`cannot read POSTS.json in ${BOT_DIR}: ${(err as Error).message}`);
  }
  let data: unknown;
  try {
    data = JSON.parse(text!);
  } catch (err) {
    die(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }
  if (
    typeof data !== 'object' ||
    data === null ||
    !Array.isArray((data as { posts?: unknown }).posts)
  ) {
    die('POSTS.json must be an object of the list form {"posts": [...]}');
  }
  const raw = (data as { posts: unknown[] }).posts;
  if (raw.length < 1 || raw.length > 4) {
    die(`expected 1 to 4 posts, found ${raw.length}`);
  }
  const entries = raw.map(parseOne);
  const handles = new Set(entries.map((e) => e.handle.toLowerCase()));
  if (handles.size !== 1) {
    die('all posts must come from one X account');
  }
  if (handles.has('makefunai')) {
    die('posts must not come from @makefunai itself');
  }
  const ids = new Set(entries.map((e) => e.id));
  if (ids.size !== entries.length) {
    die('each post must be listed once');
  }
  return entries;
}

const entries = loadEntries();

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  die(`cannot copy POSTS.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

// One deterministic line: same input bytes always print this same line.
console.log(`ok: ${entries.length} posts, @${entries[0].handle}`);
