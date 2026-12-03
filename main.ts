// Funniest Late Excuse: One Sentence, Judged
// Writes one deterministic excuse line to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). No clock, no randomness, no network, no secrets.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — at 6:12 a.m. Mrs. Alvarez's parrot learned my boss's voice, cancelled this meeting by phone, and I've chased it down three flights for four hours because it keeps rescheduling.";

function main(): void {
  // Count Unicode code points, as the gate counts characters.
  const charCount = [...ENTRY].length;
  if (charCount < 1 || charCount > 199) {
    console.error(`entry must be 1-199 characters, got ${charCount}`);
    process.exit(1);
  }
  if (ENTRY.trim().length === 0) {
    console.error("entry must not be only whitespace");
    process.exit(1);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    console.error("entry must be a single line");
    process.exit(1);
  }
  // Exactly one sentence: no sentence-ending punctuation mid-entry.
  // "a.m." and "Mrs." are abbreviations, not sentence splits, so mask them first.
  const noAbbrev = ENTRY.replace(/a\.m\./g, "am").replace(/Mrs\./g, "Mrs");
  if (
    noAbbrev.includes(". ") ||
    ENTRY.includes("!") ||
    ENTRY.includes("?") ||
    !ENTRY.endsWith(".")
  ) {
    console.error("entry must be exactly one sentence");
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Re-read what landed on disk and confirm it is byte-identical to ENTRY:
  // a deterministic program must reproduce its own output exactly.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== ENTRY) {
    console.error("entry.txt on disk does not match the entry");
    process.exit(1);
  }
  console.log(`wrote ${charCount} characters to ${outPath}`);
}

main();
