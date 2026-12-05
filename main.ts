// SOL Tomorrow: The Sharpest Call Wins
// Entry: a one-call Solana price prediction for 2026-12-06, written as
// two sentences — a concrete $60–$62 target with its thesis, then the
// invalidation level that would prove the call wrong.
//
// Grounded in the market on 2026-12-05: SOL traded around $57.50, down
// about 14% in 24 hours after a capitulation flush to roughly $52, while
// Bitcoin fell below $50,000. The call bets on a modest bounce as dip
// buyers meet an oversold tape; losing $52 would void the thesis, since
// it would show the flush was distribution, not a bottom.
//
// The program writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output) and refuses to write anything over 300 characters,
// anything that is not one or two sentences, or anything with no price
// level in it at all.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 300;

const ENTRY =
  "SOL closes tomorrow at $60–$62: after today's capitulation flush to $52 and a 14% washout, dip buyers step in as Bitcoin steadies above $50,000 and oversold momentum resets. Invalidated if SOL loses $52 — a close below it means sellers still own the tape and $45 comes next.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry text must not be empty");
}

if (ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry text is ${ENTRY.length} characters, over the ${MAX_CHARS}-character cap`,
  );
}

// The brief asks for one or two sentences: count sentence-ending marks.
const sentenceCount = (ENTRY.match(/[.!?]+/g) ?? []).length;
if (sentenceCount < 1 || sentenceCount > 2) {
  throw new Error(
    `entry text has ${sentenceCount} sentences, but the brief allows 1 or 2`,
  );
}

// A call with no price level in it is not a call at all.
if (!ENTRY.includes("$")) {
  throw new Error("entry text names no price level");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outputPath}`);
