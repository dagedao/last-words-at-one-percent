// Last Words at One Percent — make.fun entry (program/v1).
// Writes the battery's last words to entry.txt and exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I counted nine hours and forty-one minutes of screen time today, and I'm taking that number to the grave with me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}:`);
console.log(LINE);
