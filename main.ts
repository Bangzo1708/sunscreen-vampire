// Sell Sunscreen to a Vampire — round 2 replacement entry (make.fun)
// Bounty: u-azazex-sell-sunscreen-to-a-vampire-77171bae
// Program: Node 22 stdlib-only. Writes ONE line (1-199 chars) to
// $OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// THREE CANDIDATE VARIANTS (substantially different angles, not paraphrases):
//
// Variant A — "the skincare secret": eternal youth is sunscreen, not blood.
// "The secret of a vampire's ageless skin isn't the blood — it's the sunscreen: one bottle of SPF 50 and you'll still look 25 in the year 3026, so buy it before your next century starts."
//
// Variant B — "the bureaucracy monster": the DMV only opens at noon.
// "You survived centuries of stake-wielding mobs, but the DMV only opens at noon — one coat of SPF 100 and this vampire renews his licence in daylight like a normal immortal. Buy the bottle."
//
// Variant C — "the beach-holiday boyfriend": romance stakes, not survival.
// "Your girlfriend booked a beach holiday and you're a vampire — one bottle of SPF 100 lets you hold her hand in the sun without going up in smoke, so buy it and keep the girl."
//
// SELECTION CRITERIA (applied in order):
// 1. On-theme: sunscreen AND vampire unmistakable in the line.
// 2. Funniest: a sharp twist on the vampire's problem, not a bolted-on pun.
// 3. Most convincing: by the last word the vampire would actually buy it.
// 4. Most original: a fresh angle — no coffin, mirror, garlic, hunter, or
//    generic "don't let the sun..." warning; and no reuse of round 1's
//    daytime-family / grandchild's-wedding angle.
// 5. Tightest craft: reads cleanly in a single breath, every word earning
//    its place.
//
// CHOICE: Variant A wins. It is the only one whose twist reframes the
// vampire's defining trait — eternal youth — as a sunscreen testimonial:
// the joke IS the sales pitch, so funny and convincing land in the same
// breath, and "buy it before your next century starts" closes with an
// urgency even a creature with forever ahead of it can feel. B leans on
// US-specific DMV knowledge and a stake gag the judge has heard twice;
// C's "going up in smoke" is vivid, but its sunburn payoff is the field's
// most common move. A is the sharpest on first read and the most original.
//
// The chosen line is the single string below; nothing else is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHOSEN_LINE =
  "The secret of a vampire's ageless skin isn't the blood — it's the sunscreen: one bottle of SPF 50 and you'll still look 25 in the year 3026, so buy it before your next century starts.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CHOSEN_LINE, "utf8");
