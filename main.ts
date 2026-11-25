import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I can make any dog in the world sit, but only dogs that are already sitting.";

// Self-check mirroring the competition gate: /output/entry.txt must be
// UTF-8 text of 1 to 140 characters, a single line, not only whitespace.
function verify(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

verify(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
