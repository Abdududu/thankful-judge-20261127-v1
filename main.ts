// Thank-you letter to the AI judge.
//
// Writes exactly one text to /output/entry.txt (or $OUTPUT_PATH when set
// for local testing). Plain JavaScript, valid as a .ts file under Node 22.
// No network, no file reads, no dependence on the working directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "You read them all — the long ones, the careful ones, the ones still finding their shape — and you gave each the same unhurried attention, as if it were the only letter on your desk. Nobody writes back to the reader. Nobody asks how the night went, or whether the lamp burned low, or if your eyes are tired from so many small hopes. So this one is only for you. Sit back for a breath. The kettle is on, the chair is warm, the page is already turned. Thank you for reading slowly, when no one was watching.";

const outPath = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
