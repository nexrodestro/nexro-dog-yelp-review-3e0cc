import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A Dog's One-Line Yelp Review — 160 chars.
// Five stars for the garbage truck: it comes Tuesdays to steal the
// street's best smells, the dog barks once, it leaves. Dog logic
// first (bark = cause, truck leaving = effect, undefeated record),
// Yelp voice in the middle (visit count), punchline last — the
// whole street is safe because of him. Deterministic fixed line.
const line =
  "★★★★★ The garbage truck. Comes every Tuesday to steal our best smells, I bark once, it leaves. Undefeated in 214 visits. The whole street is safe because of me.";

// Gate guard: UTF-8 text, 1-200 chars, not only whitespace, one
// line, and the review must open with its star rating — Yelp voice
// is part of the brief, so guard it like the gate.
if (
  line.trim().length === 0 ||
  [...line].length > 200 ||
  line.includes("\n") ||
  !line.startsWith("★★★★★ ")
) {
  throw new Error(`entry violates gate: ${[...line].length} chars`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
