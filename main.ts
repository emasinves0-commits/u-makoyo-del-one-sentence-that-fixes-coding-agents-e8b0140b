import * as fs from "node:fs";
import * as path from "node:path";

const entry =
  "Stop inventing function signatures from memory; grep the codebase for the actual definition and cite the line number before writing any code that calls it.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const chars = [...entry].length;
if (chars < MIN_CHARS || chars > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, entry + "\n", "utf8");
fs.chmodSync(outPath, 0o644);
