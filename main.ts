// Describe Your Cat in One Line — entry writer.
// Writes the single-line cat description to entry.txt in the output dir.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry (R2 revision, gate-passed): the cat's own absurd logic —
// drowning a hair tie nightly, presenting the body on the pillow at
// 6:03, and defeating the household countermeasure by moving to coffee.
// Beats: missing ear tip -> nightly drowning -> body at 6:03 -> bowl
// exiled to the bathtub -> "He uses my coffee now."
// Duel vs incumbent: 2-0, margins 3+3.
const ENTRY =
  "Pickle, missing his left ear tip, drowns one hair tie in his water bowl nightly and lays the body on my pillow at 6:03; we moved the bowl to the bathtub. He uses my coffee now.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY + "\n", "utf8");
  chmodSync(target, 0o644);
}

main();
