import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";

// The honest popup: reassurance first, then the sting — Chrome saves the
// tabs, the unsaved essay does not. One scene, one twist, no checklist.
const LINE = "Restart now to finish updating. Chrome will restore your 47 tabs — your unsaved essay won't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);

// Self-check: read back and verify exactly one line, identical to LINE,
// within the 199-char gate (and the team's <=100-char target).
const back = readFileSync("/output/entry.txt", "utf8");
const lines = back.replace(/\n$/, "").split("\n");
if (lines.length !== 1 || lines[0] !== LINE || LINE.length > 199) {
  throw new Error("output check failed");
}
console.log(`wrote ${LINE.length} characters`);
