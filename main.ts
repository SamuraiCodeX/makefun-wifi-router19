import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-liner bounty: your Wi-Fi router confesses why it dies at the worst
// moment every night — one sentence, specific, absurd, deadpan.
// Revised draft: tighter inventory of nightly abuse (four streams, two
// games, one doorbell camera) and a flatter, more exhausted sign-off.
const line: string =
  "Every night at 9:03 I fake my own death, because four streams, two games, and a doorbell camera is a lot to ask of one blinking plastic box.";

if (line.includes("\n") || line.includes("\r") || line !== line.trim()) {
  throw new Error("Entry must be a single line with no surrounding whitespace.");
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be empty.");
}
// Single sentence: exactly one terminal punctuation mark, at the end.
const sentenceEnders = line.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !/[.!?]$/.test(line.trim())) {
  throw new Error("Entry must be a single sentence ending with . ! or ?");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
