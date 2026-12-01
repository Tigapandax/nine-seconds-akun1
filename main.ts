// Nine Seconds — entry program (Node 22, standard library only).
//
// The entry itself is the X post: a 9-second video about the final seconds
// before a contest closes, posted natively on X from a public account, ending
// with make.fun's referral end card carrying referral code ez8ygcr2. This
// program does the one job the gate needs: it hands POST.json — the post's
// address on X — from the repository to /output, byte for byte, so the house
// can read the post and its counts through FxTwitter.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_FILE = 'POST.json';

function fail(message: string): never {
  console.error(`nine-seconds: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, POST_FILE);

let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`cannot read ${sourcePath}: ${(err as Error).message}`);
}

let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  fail(`${POST_FILE} is not valid JSON: ${(err as Error).message}`);
}

if (typeof post !== 'object' || post === null || typeof (post as { url?: unknown }).url !== 'string') {
  fail(`${POST_FILE} must be a JSON object with a string "url" field`);
}

const url = (post as { url: string }).url;
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(url)) {
  console.error(`nine-seconds: warning — url does not look like an X post address: ${url}`);
}
console.log(`nine-seconds: handing in post ${url}`);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, POST_FILE), raw);
