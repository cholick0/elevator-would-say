// What the Elevator Would Say — make.fun entry
// Writes one line, in the elevator's own voice, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 120;
const OUT_PATH = "/output/entry.txt";

const ENTRY =
  "You pressed the button three times. I heard you the first time \u2014 I'm an elevator, not a vending machine.";

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (!text.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  const text = ENTRY.trim();
  validateEntry(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, text, "utf8");
  // Read the file back and compare byte-for-byte: /output is shared with
  // other parallel builds, so confirm what actually landed on disk.
  const back = readFileSync(OUT_PATH, "utf8");
  if (!Buffer.from(back, "utf8").equals(Buffer.from(text, "utf8"))) {
    throw new Error("read-back mismatch: entry.txt was overwritten by another build");
  }
  console.log(`wrote ${text.length} chars to ${OUT_PATH} (read-back verified)`);
}

main();
