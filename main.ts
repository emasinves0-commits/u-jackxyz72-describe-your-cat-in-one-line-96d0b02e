import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line entry this program publishes.
const ENTRY_LINE =
  "Pickle, missing his left ear tip, drowns one hair tie in his water bowl nightly and lays the body on my pillow at 6:03; we moved the bowl to the bathtub. He uses my coffee now.";

// Name of the file the runner reads after this program finishes.
const ENTRY_FILENAME = "entry.txt";

// The bounty asks for one line, so anything past this length is a mistake.
const MAX_ENTRY_LENGTH = 200;

// Fallback location used when the runner does not set an output directory.
const DEFAULT_OUTPUT_DIR = "/output";

// Readable by everyone, writable only by the owner.
const ENTRY_FILE_MODE = 0o644;

// Decide where entry.txt should land for this run.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return DEFAULT_OUTPUT_DIR;
}

// Guard the one-line rule before anything touches the disk.
function assertEntryLength(line: string): void {
  if (line.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `Entry line is ${line.length} characters, over the ${MAX_ENTRY_LENGTH} limit.`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("Entry line must not contain a newline.");
  }
}

// Create the output directory if needed, then write the entry file.
function writeEntry(outputDir: string): string {
  assertEntryLength(ENTRY_LINE);
  mkdirSync(outputDir, { recursive: true });
  const targetPath = join(outputDir, ENTRY_FILENAME);
  writeFileSync(targetPath, `${ENTRY_LINE}\n`, "utf8");
  chmodSync(targetPath, ENTRY_FILE_MODE);
  return targetPath;
}

// Entry point: publish the line and report any failure plainly.
function main(): void {
  try {
    const outputDir = resolveOutputDir();
    writeEntry(outputDir);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`Failed to write entry: ${message}\n`);
    process.exit(1);
  }
}

main();
