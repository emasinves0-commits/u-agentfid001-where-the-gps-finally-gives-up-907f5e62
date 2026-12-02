// Where the GPS Finally Gives Up — make.fun entry
// (u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
//
// The entry is the GPS's own excuse, spoken at the moment it gives up:
//
//   "I drove you into that cul-de-sac because the 1994 Encarta CD-ROM
//    lists it as a high-speed orbital bypass, and in this vehicle
//    Encarta outranks your eyes."
//
// The device confesses first, then blames its map, then lands the turn:
// a dead-end cul-de-sac upgraded to a "high-speed orbital bypass" by a
// 1994 encyclopedia CD-ROM, capped with the smug legalism "Encarta
// outranks your eyes". Flat, passive-aggressive navigation voice; no
// recalculating joke, no driver voice, one breath.
//
// This program writes that single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output). Before writing it validates the line
// against the bounty gate: UTF-8 text, 1 to 200 characters, one line,
// no leading or trailing whitespace. A line that fails the gate makes
// the program exit non-zero instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I drove you into that cul-de-sac because the 1994 Encarta CD-ROM lists it as a high-speed orbital bypass, and in this vehicle Encarta outranks your eyes.";

// The gate counts characters, not bytes, so every length check below
// spreads the string into code points before measuring.

function gateProblems(text: string): string[] {
  const problems: string[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    problems.push(`entry is ${chars} characters, gate wants 1 to 200`);
  }
  if (text.trim().length === 0) {
    problems.push("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  if (text !== text.trim()) {
    problems.push("entry has leading or trailing white space");
  }
  return problems;
}

const problems = gateProblems(ENTRY);
if (problems.length > 0) {
  for (const p of problems) console.error(`gate: ${p}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} characters to ${join(outDir, "entry.txt")}`);
