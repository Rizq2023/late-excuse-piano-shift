// One-line late excuse entry.
//
// The whole entry is a single dry sentence sequence: a small courtesy at a
// building door escalates through a delivery dolly and a piano until the
// building manager reclassifies the narrator as staff by handing over a
// shift. This program's only job is to place that line, unchanged, where
// the grader expects it and to refuse anything that would break the gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I held the door for a delivery man. Then his dolly. Then the piano. The manager just gave me a shift.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 120;

function checkExcuse(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("the excuse must not be empty or only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("the excuse must stay on exactly one line");
  }
  const characters = [...text].length;
  if (characters > MAX_CHARACTERS) {
    throw new Error(
      `the excuse is ${characters} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
}

function writeExcuse(): void {
  checkExcuse(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE + "\n", "utf8");
}

// Read the file back and compare it byte for byte with what was intended.
// A silent partial write or an unexpected extra line would fail the gate
// on the server, so it is cheaper to fail loudly here, with a message that
// says which part drifted, than to submit an entry nobody judges.
function verifyWrittenExcuse(): void {
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== EXCUSE + "\n") {
    throw new Error("the written entry does not match the intended excuse");
  }
  const lines = written.replace(/\n$/, "").split("\n");
  if (lines.length !== 1) {
    throw new Error(`expected exactly one line, found ${lines.length}`);
  }
  if (lines[0].trim() !== lines[0]) {
    throw new Error("the written line carries stray surrounding whitespace");
  }
  checkExcuse(lines[0]);
}

writeExcuse();
verifyWrittenExcuse();
