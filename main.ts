import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "Startday";
if (word.includes(" ") || word.length === 0 || word.length > 20) {
  throw new Error("entry must be one word of at most 20 characters");
}
const primaryDir = "/output";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), word, "utf8");
}

try {
  writeEntry(primaryDir);
} catch {
  writeEntry(import.meta.dirname);
}
