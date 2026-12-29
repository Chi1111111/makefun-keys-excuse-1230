import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Look, we only locked ourselves inside because your gym bag smelled like old banana and the hallway mat at least lets us nap without being blamed for scratching your phone screen.";

if (sentence.length < 1 || sentence.length > 200) {
  throw new Error(`sentence length ${sentence.length} outside 1-200`);
}
if (sentence.includes("\n") || sentence.includes("\r")) {
  throw new Error("sentence must be one line");
}
const terminators = sentence.match(/[.!?]+(?=\s|$)/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(sentence)) {
  throw new Error("sentence must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
// Read back and confirm the file holds exactly the validated sentence.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== sentence + "\n") throw new Error("read-back mismatch");
console.log(`wrote ${sentence.length} chars to entry.txt (verified)`);
