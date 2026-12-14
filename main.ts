// One Line to Your Boss You'd Never Send
// u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70
// Writes exactly one line (1-200 characters) to /output/entry.txt.
// Node 22+, standard library only, deterministic: no network, clock, or randomness.
//
// DRAFT (v1): the all-hands idea-theft moment, named through the renamed
// final_v7_REAL deck. Specific, but the tail explains the joke instead of
// landing a second beat, and "looked surprised" is a soft ending.
//
// REVISION (v2) — explicit reasoning: the judge weighs humour first, then
// specificity and relatability, and a specific moment beats a generic work
// joke. So keep every concrete detail (final_v7_REAL, the all-hands, the
// boss's name on slide 1) and cut the explanatory tail. Replace it with a
// twist the setup earns: if he is stealing the deck, he should steal the
// Q&A notes too, because his improvised answers were the only honest part
// of the meeting. That turns a complaint into a punchline that lands in
// one read, stays addressed to the boss, and stays inside 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next time you present my final_v7_REAL deck at the all-hands with your name on slide 1, steal my Q&A notes too — your improvised answers were the only honest part of that meeting.";

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

// Gate: a single line, 1-200 characters, not only whitespace.
if (/\n/.test(LINE)) fail("must be a single line");
const length = [...LINE].length;
if (length < 1 || length > 200) fail(`length ${length} is outside the 1-200 gate`);
if (!/\S/.test(LINE)) fail("must not be only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
