import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give every badge holder a personal invite link, and when a friend mints their first badge through it, both earn a shared streak badge that only grows if they both check in daily.";

// The gate requires 1-240 characters and a single line; fail loudly instead of writing an invalid entry.
if ([...SENTENCE].length < 1 || [...SENTENCE].length > 240) {
  throw new Error("sentence must be 1-240 characters");
}
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("sentence must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(SENTENCE);
