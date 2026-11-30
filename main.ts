// Writes the single-sentence Monday-morning commit message from entry.txt
// to /output/entry.txt, enforcing the competition's 1-200 character gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(scriptDir, "entry.txt"), "utf8");
const line = raw.split(/\r?\n/).find((l) => l.trim().length > 0) ?? "";

if (line.length < MIN_ENTRY_CHARS || line.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `entry must be ${MIN_ENTRY_CHARS} to ${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");
console.log(line);
