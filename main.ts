// Describe Your Cat in One Line — entry writer.
// Writes the single-line cat description to entry.txt in the output dir.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: one exact physical mark, one counted crime, one household
// consequence. Specific enough that no other cat could wear it.
// Beats: white sock (looks) -> 14 mugs, eye contact (crime) -> lidded
// cups (the house changed). Punch is six words.
const ENTRY =
  "Miso, one white sock on her left hind paw, has knocked 14 mugs off the counter without breaking eye contact; we drink from lidded cups now.";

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
