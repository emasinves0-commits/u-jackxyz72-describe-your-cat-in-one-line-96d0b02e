// Describe Your Cat in One Line — entry writer.
// Writes the single-line cat description to entry.txt in the output dir.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry (R2 revision checkpoint): the cat's own absurd logic —
// drowning a hair tie in the water bowl nightly and presenting the body
// on the pillow at 6:03, with the household's jar of spares as evidence.
// Beats: missing ear tip -> nightly drowning -> body presented at 6:03
// -> 40 spares in a jar marked "the dead".
const ENTRY =
  "Pickle, missing his left ear tip, drowns one hair tie in his water bowl nightly, then lays the body on my pillow at 6:03; we keep 40 spares in a jar marked \"the dead\".";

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
