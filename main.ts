// One Line Only: Your Cat's Honest Review of You
// Writes the cat's honest review of its human (one line, <= 120 chars)
// to /output/entry.txt and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He shut the bedroom door to stop the 3 a.m. zoomies, so now I run them across his chest instead.";

// The gate only accepts 1-120 characters: refuse to write an invalid line.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  console.error(`Line must be 1-120 characters, got ${LINE.length}.`);
  process.exit(1);
}

const OUT_DIR = "/output";

try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch {
  // /output is mounted by the grader; if it already exists, carry on.
}

try {
  writeFileSync(`${OUT_DIR}/entry.txt`, LINE, "utf8");
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}
