// Entry for "Best One-Line Roast of AI Agents Wins" (make.fun)
// Builds the roast line from parts, then writes exactly one line to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Step 1 — assemble the roast from parts (setup, then the sharp turn).
const setup = "Your AI agent aced the keynote demo,";
const turn = "then quietly filed a support ticket asking how to do its own job.";
const line = `${setup} ${turn}`;

// Step 2 — validate the gate, then write exactly one line (no trailing newline).
if (line.length < 1 || line.length > 160) {
  throw new Error(`roast must be 1-160 chars, got ${line.length}`);
}
if (line.trim().length === 0 || line.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("roast must be a single sentence");
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`wrote ${line.length} chars to ${outPath}`);
console.log(line);
