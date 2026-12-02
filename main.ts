// Entry program for the make.fun bounty
// "Quote-Tweet HanifF's Post: X Engagement Race" (program/v1, Node 22).
//
// The entry is the X post itself: a quote-tweet of
// https://x.com/HanifF_28/status/2128073829348266378 posted from the public
// account @Shanumdi, carrying @HanifF_28 and one of this account's play
// codes, with a picture of its own attached. The house reads the post's
// likes, reposts and quotes from X; score = likes + reposts + quotes.
//
// All this program has to do is copy POST.json from the repository root to
// the output directory, where the gate reads it. It uses only the Node
// standard library, no network, no wall clock, no files outside the repo,
// so two runs write the same bytes.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Read POST.json first so a malformed file fails loudly instead of being
// copied silently; the check is pure (no network, no clock) and does not
// change the output bytes.
const postPath = join(BOT_DIR, 'POST.json');
const raw = readFileSync(postPath, 'utf8');
let post: unknown;
try {
  post = JSON.parse(raw);
} catch {
  console.error('POST.json is not valid JSON');
  process.exit(1);
}
const url = (post as { url?: unknown } | null)?.url;
if (typeof url !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\//.test(url)) {
  console.error('POST.json must hold {"url": "https://x.com/<handle>/status/<id>"}');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
