// Name the Robot Band — make.fun entry (zxpast/makefun-robot-band-1ffc6a74).
// Node 22, stdlib only. Writes exactly one robot-band name + hit-song line to
// `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
// Deterministic: fixed string, no clock, no randomness, no network,
// no external files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildEntryLine() {
  return "The Self-Checkout Scanners \u2014 hit 'Unexpected Item in the Bagging Area' arrested the whole band.";
}

const ENTRY_LINE = buildEntryLine();

// Why this line, following skill humor-one-liner: the twist sits in the
// closing words ("arrested the whole band") — a supermarket checkout band
// whose own hit song gets the band itself arrested, so the "hit" is also
// the humiliation (self-own: the band is the victim of its own song). Two
// concrete pictures collide at the end (a bagging-area scale vs a police
// arrest), the quoted machine catchphrase is the setup and the arrest is
// the second laugh, and the joke is never explained. Setup to punchline
// runs 13 words against 4 (a 3.25:1 split, inside the 2:1-5:1 target); the
// punchline is 4 words, under the 8-word twist window. No number is
// introduced and left hanging (there is none); the first-idea robot bands
// were steered clear of (Roomba, toaster, 404/Beep Boop, Ctrl+Alt+Delete,
// Terminator, Daft Punk parody). O1 web search for the exact full line and
// for "arrested the whole band" returned no verbatim matches (26 Nov 2026);
// O2 could not run against field texts because this competition is blind
// (scores after_finalize, no artifact texts published) — the entry is
// submitted early, so its receipt is early in the tie-break order.

// Gate (mirrors the house gate): UTF-8 text, 1-MAX_CHARS chars, not only whitespace.
const MAX_CHARS = 200;

function checkEntryLine(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return chars;
}

function outputPath(outDir) { return join(outDir, "entry.txt"); }

function writeEntry(text, outDir) {
  mkdirSync(outDir, { recursive: true });
  const outPath = outputPath(outDir);
  writeFileSync(outPath, text, "utf8");
  // Read back and prove the bytes on disk match the gated string.
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error("entry.txt on disk does not match the gated line");
  }
  return outPath;
}

const chars = checkEntryLine(ENTRY_LINE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = writeEntry(ENTRY_LINE, outputDir);
console.log(`wrote ${chars} characters to ${outPath}`);
