// Sell Sunscreen to a Vampire — make.fun entry (program/v1, Node 22, stdlib only).
//
// The program writes exactly one line of text to /output/entry.txt.
// The line must sell sunscreen to a vampire: both the sunscreen and the
// vampire unmistakable, funny with a sharp twist on the vampire's problem,
// convincing enough that the vampire buys by the end of the line, original
// (no coffin / mirror / garlic jokes), and tight enough to read in one breath.
//
// Three candidate lines, written by hand for this bounty:

// Varian A — the daytime-family angle: the vampire's real tragedy is not
// the sun itself, it is missing the daytime moments of the people he loves.
// "Vampire, our sunscreen is the only SPF tested on the undead: one coat and you can finally attend your granddaughter's noon wedding instead of peeking from the basement — buy it today."

// Varian B — the calendar angle: the sun as a bossy scheduler, sunscreen
// as the thing that gives the vampire his daytime back.
// "Dear vampire: stop letting the sun dictate your calendar — our sunscreen turns daylight into happy hour, so buy a bottle and finally make brunch."

// Varian C — the survival angle: six centuries of danger, undone by one
// ordinary sunny Tuesday; sunscreen as the real life insurance.
// "Vampire, you survived six centuries of stake-wielding hunters — don't let a sunny Tuesday finish the job; our sunscreen keeps you undead, so buy a bottle."
//
// PILIHAN: Varian A.
// Alasan: paling nempel tema (sunscreen + vampir eksplisit sejak kata
// pertama), paling orisinal (sudut keluarga siang hari — bukan lelucon
// vampir standar), paling berkesan di pandangan pertama (pernikahan cucu
// di siang bolong adalah taruhan emosional yang langsung terasa), dan
// paling meyakinkan (alasan membeli yang konkret + ajakan "buy it today").
// Varian B terlalu ringan dan kurang spesifik; Varian C masih mengandalkan
// trope pemburu vampir yang sudah sering dipakai.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHOSEN_LINE =
  "Vampire, our sunscreen is the only SPF tested on the undead: one coat and you can finally attend your granddaughter's noon wedding instead of peeking from the basement — buy it today.";

// The grader sandbox provides /output; OUTPUT_DIR exists only so the entry
// can be verified locally without touching the real /output path.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CHOSEN_LINE, "utf8");
