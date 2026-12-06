import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In 2027, the ATM gives you $200 a week and the queue starts at 4 a.m. \u2014 chaos is rationing, not a recession.";

// Gate: the entry must be 1-140 characters, so refuse to write an over-long line.
if (LINE.length === 0 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
