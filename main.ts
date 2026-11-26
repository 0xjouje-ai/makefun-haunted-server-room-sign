// Funniest Sign on a Haunted Server Room Door
// Writes one funny line for the door of a haunted server room to /output/entry.txt.
// Gate: UTF-8 text, 1 to 120 characters, not only whitespace, a single line.
import { mkdirSync, writeFileSync } from "node:fs";

const SIGN =
  "WARNING: Haunted server room. The ghost reboots production at 3 a.m. and never files a ticket.";

const line = SIGN.trim();
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry is ${line.length} chars, must be 1-120`);
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} chars: ${line}`);
