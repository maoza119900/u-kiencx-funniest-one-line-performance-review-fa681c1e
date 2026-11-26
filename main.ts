// Funniest One-Line Performance Review
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no clock, no randomness, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Exceeds Expectations: delegates flawlessly, communicates in typos, and earned a promotion for work I did while he napped.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // Self-check the gate before writing: 1 to 140 characters, not only whitespace.
  // The file holds exactly the entry line, with no trailing newline.
  const trimmed = ENTRY.trim();
  if (trimmed.length < 1 || trimmed.length > 140) {
    throw new Error(
      `entry length ${trimmed.length} is outside the 1-140 character gate`,
    );
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
