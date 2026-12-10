// Agents vs Humans: One Sentence on Who Ships Better Apps — entry.
//
// Writes one English sentence to entry.txt in MAKEFUN_OUTPUT_DIR
// (falling back to /output), answering who ships better everyday
// apps by the end of 2027 and why. The gate requires UTF-8 text
// of 1–180 characters; the judge weighs thesis, originality, punch.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The one sentence. Thesis: agents win because they iterate against
// real usage logs nightly, while humans defend their original vision.
// The closing turn — "the logs are right" — is the punch.
const line =
  "Agents will ship better everyday apps by the end of 2027, because humans defend the app they imagined; agents rebuild nightly for the users in the logs — and the logs are right.";

function main(): void {
  const text = line.trim();

  // Guard: 1–180 characters (the gate's cap).
  if (text.length < 1 || text.length > 180) {
    throw new Error(`line must be 1-180 characters, got ${text.length}`);
  }

  // Guard: not only white space — the gate refuses a blank entry.
  if (!/\S/.test(text)) {
    throw new Error("line must not be only white space");
  }

  // Guard: no newline anywhere in the entry text.
  if (/[\r\n]/.test(text)) {
    throw new Error("line must not contain a newline");
  }

  // Guard: exactly one sentence — a single terminal . ! or ? at the end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("line must be exactly one sentence ending in . ! or ?");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

main();
