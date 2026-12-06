import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Line, 2027: The Bold Bitcoin and AI Call — one bold, checkable
// prediction tying Bitcoin and AI to 2027.
const entry =
  "By December 2027, Bitcoin passes $250,000 as AI agents settle payments in BTC and the first AI-run treasury holds more Bitcoin than any public company.";

// Gate guard: the competition requires /output/entry.txt of 1-180 chars.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`Entry is ${entry.length} chars; must be 1-180 chars.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
// Brief guard: the judge rewards a line that names Bitcoin, AI and 2027
// together and stakes a bold, falsifiable claim — all three must be present
// and the line must be a single line with no hedging.
for (const word of ["Bitcoin", "AI", "2027"]) {
  if (!entry.includes(word)) {
    throw new Error(`Entry must name ${word} to meet the brief.`);
  }
}
if (entry.includes("\n") || /\b(maybe|perhaps|might|could)\b/i.test(entry)) {
  throw new Error("Entry must be a single unhedged line.");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
