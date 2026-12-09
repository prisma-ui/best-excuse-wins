// Best Excuse Wins — the best excuse, in one line.
//
// A great excuse has a shape: the setup is plausible (the alarm went
// off), the middle is absurd (negotiating with an alarm), and the
// punchline reveals the deal was rigged from the start — the alarm
// snoozes forever and you show up whenever. It admits the lateness
// while making the negotiation the joke.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My alarm went off, I negotiated with it, and we agreed on a compromise: it snoozes forever and I show up whenever.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 140 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`excuse line is ${LINE.length} characters, outside the 1-140 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
