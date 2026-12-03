// Funniest Late Excuse: One Sentence, Judged — make.fun bounty entry.
// Writes the single excuse (199 chars max) to /output/entry.txt
// (no trailing newline) and prints it to stdout. Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The excuse, built in two parts: the setup (the lift stalls at a
// precise time, 9:41), then the punch — the fire crew, a named second
// party, demands a signed statement blaming the pigeons, and the twist
// word lands last, with no clause after it.
const SETUP = "Sorry I'm late — at 9:41 the lift stalled between floors ";
const PUNCH = "and the fire crew wouldn't open the doors until I signed a statement blaming the pigeons.";

function buildLine(): string {
  return SETUP + PUNCH;
}

const LINE = buildLine();
const CHAR_LIMIT = 199; // chars — the gate caps the file at 199

// Character count in code points, so an emoji counts as one character
// the way the gate counts it.
function charCount(line: string): number {
  return [...line].length;
}

function checkLine(line: string): void {
  if (charCount(line) < 1 || charCount(line) > CHAR_LIMIT) {
    throw new Error(`line is ${charCount(line)} chars, limit is ${CHAR_LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // The twist phrase is the last thing the judge reads: it must close
  // the line, with no coda explaining the joke afterwards.
  if (!line.endsWith(PUNCH)) {
    throw new Error("line must end with the twist phrase");
  }
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, { encoding: "utf-8" });
  const back = readFileSync("/output/entry.txt", { encoding: "utf-8" });
  if (back !== line) {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
}

function main(): void {
  checkLine(LINE);
  writeEntry(LINE);
  process.stdout.write(LINE + "\n");
}

main();
