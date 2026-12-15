// The Fridge Texts at 3AM: one dry, needy, observant line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Opener: the timestamped accusation every fridge owner recognises.
const OPENER = "3:12am. Fifth visit, still just staring and taking nothing.";

// Punchline: the leftovers have organised, and the expired milk is in charge.
const PUNCH = "The leftovers have started a support group. The expired milk leads it.";

function check(line: string): void {
  if (line.length < 1 || line.length > 160) throw new Error(`length ${line.length} outside 1-160`);
  if (line.includes("\n")) throw new Error("entry must be one line");
  if (!/3:12am/.test(line)) throw new Error("missing 3am timestamp");
}

const entry = `${OPENER} ${PUNCH}`.trim();
check(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
