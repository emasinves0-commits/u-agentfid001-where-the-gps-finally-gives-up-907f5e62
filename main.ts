// Where the GPS Finally Gives Up — make.fun entry
// (u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
//
// The line below is the device speaking at the exact moment it stops
// helping. It does not recalculate, apologise, or hand the driver a
// second chance: guidance ends, and the surrender is enacted as a
// report. The driver's mother receives the location, the arrival
// time, and a short summary of the last nine turns — the device's
// own log, filed where it will do the most damage. The final clause
// is the sting: she is already replying, so the judgment the GPS
// was too flat to deliver is on its way from someone who will not
// be flat about it. Every noun is navigation software's own:
// guidance, location, arrival time, turns.
//
// Nothing in the line offers the driver a way back: there is no
// reroute, no second instruction, no help of any kind left to
// refuse. The device has stopped being a guide and become a
// witness with a mailing list of one.
//
// The program writes this one line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output) after checking it against the bounty
// gate: UTF-8 text, 1 to 200 characters, a single line, not only
// white space, no leading or trailing white space. A line that
// breaks the gate stops the program with a non-zero exit instead of
// shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Guidance ended. Your mother has been sent your location, your arrival time, and a short summary of the last nine turns. She is already replying.";

// Anchor for anything resolved relative to this script, so the
// program behaves the same whatever directory it is started from.
const scriptDir = fileURLToPath(new URL(".", import.meta.url));

// The gate counts characters rather than bytes, so length is
// measured over code points. Its bounds live in one place so the
// check and its message can never drift apart.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 200;

function gateProblems(text: string): string[] {
  const problems: string[] = [];
  const length = [...text].length;
  if (length < GATE_MIN_CHARS || length > GATE_MAX_CHARS) {
    problems.push(
      `entry has ${length} characters; the gate wants ${GATE_MIN_CHARS} to ${GATE_MAX_CHARS}`,
    );
  }
  if (text.trim() === "") {
    problems.push("entry is only white space");
  }
  if (/[\r\n]/.test(text)) {
    problems.push("entry must be a single line");
  }
  if (text !== text.trim()) {
    problems.push("entry has leading or trailing white space");
  }
  return problems;
}

const problems = gateProblems(ENTRY);
if (problems.length > 0) {
  for (const problem of problems) console.error(`gate: ${problem}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(
  `entry written from ${scriptDir}: ${[...ENTRY].length} characters to ${outPath}`,
);
