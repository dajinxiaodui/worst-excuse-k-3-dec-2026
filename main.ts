// Entry for u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707: writes one
// funny one-line excuse for replying k to a three-paragraph message to
// /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original excuse for replying k to a three-paragraph message.
// Creative choice: the three paragraphs become a novel the speaker wept
// over, and the punchline is the thumb - "the world's laziest literary
// critic" - publishing a one-letter review, so the excuse is specific
// (a novel, a wept-over ending, a lazy critic), vivid, and lands on k.
// Structure of the joke: setup (read the epic twice, wept) -> twist
// (the thumb takes over as critic) -> punchline (a one-letter review, k).
// The final beat is the reply itself, so the excuse ends where the crime
// happened.
const line =
  "I read your three-paragraph novel twice, wept at the ending, and then my thumb — the world's laziest literary critic — published its review: k.";

// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 280, `entry.txt gate is 1-280 characters; this line is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
// The entry is one line only: no embedded newline, and the punchline must
// be the reply itself, so the line ends on k.
assert.ok(!line.includes("\n"), "entry must be a single line");
assert.ok(line.endsWith("k."), "excuse must land on the reply k");
assert.ok(
  line.includes("three-paragraph"),
  "excuse must name the three-paragraph message it answers",
);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read back what was written and confirm it is exactly the line, so a
// silent write failure can never pass as a valid entry. Verify the bytes
// as well as the string, and that the file holds exactly one line of text.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the line");
assert.equal(
  Buffer.byteLength(written, "utf8"),
  Buffer.byteLength(line, "utf8") + 1,
  "entry.txt byte length does not match the line plus one newline",
);
assert.equal(
  written.trim().split("\n").length,
  1,
  "entry.txt must hold exactly one line of text",
);
console.error(`wrote ${written.trim().length} characters to ${outPath}`);
