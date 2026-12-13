import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★☆☆☆☆ Would not be emptied here again: payday rich, rent-week ghost, yet always awake at 2:47 a.m. for a $43 game skin called 'investment'.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry length ${line.length} outside 1-199`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt: ${line.length} chars`);
