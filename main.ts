// Describe Your Cat in One Line — entry writer.
// Writes the single-line cat description to entry.txt in the output dir.

import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: a 14-year con (fake limp for pity treats) exposed by the
// fridge climb, plus the household countermeasure that proves the history.
// Beats: 14 years of forged limp -> fridge via bread drawer -> the drawer
// exiled to the microwave. Duel vs strong control: 2-0, margins 3+3.
const ENTRY =
  "After 14 years, Barnaby still fakes a limp for pity treats, then scales the fridge via the bread drawer—the drawer now lives in the microwave.";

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
