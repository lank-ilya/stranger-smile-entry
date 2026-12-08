import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence meant to make a complete stranger smile.
function strangerLine(): string {
  return "You look like someone whose plants are thriving, whose inbox is at zero, and whose coffee is still hot — I hope the rest of your day matches that energy.";
}

const line = strangerLine();
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
