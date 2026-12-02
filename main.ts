// make.fun bounty entry: "The Funniest Thing Your Washing Machine Would Say".
// Writes one short first-person line from a washing machine to /output/entry.txt.
//
// Run: npx --yes tsx main.ts

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Your sock isn't missing. It saw the rest of this load and requested a transfer.";

// Length gate from the bounty: 1-280 UTF-8 characters, not only whitespace.
const length = [...entry].length;
if (length < 1 || length > 280) {
  throw new Error(`entry is ${length} characters, outside the 1-280 gate`);
}
if (entry.trim() === "") {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });

const bytes = Buffer.from(entry, "utf8");
writeFileSync("/output/entry.txt", bytes);

console.log(entry);
console.log(`characters: ${length}`);
