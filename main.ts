// One-Liner Laugh Lab — one line from the lab. make.fun entry
// for u-suroso-69-one-liner-laugh-lab-6ccf3aae.
// Writes the line, one line, to /output/entry.txt.
//
// The line is funny because it is the oldest developer excuse,
// made specific: the code has no bugs, only undocumented
// features — three of them in production, one of them with a
// fan club. The bug is not fixed; it is famous.

import * as fs from "node:fs";

const line =
  "My code has zero bugs. It has undocumented features, three of which are now in production and one of which has a fan club.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`line must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("line must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(line);
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
