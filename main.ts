// Sum up 4 December's world news in one image — make.fun entry.
//
// The entry is the newspaper front page in entry.png (1024x1024),
// "THE WORLD IN ONE DAY — FRIDAY, 4 DECEMBER 2026": four pictured
// stories (Paris shadow fleet, Kyiv mourns, Jensen Huang grilled,
// strongest El Niño on record) plus six more in the "ALSO TODAY"
// strip. This program copies that image to the output directory the
// harness reads from, so the graded artifact is byte-for-byte the
// file in this repo. Deterministic: same bytes in, same bytes out.
// No network, no randomness, no input files beyond entry.png.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const TARGET = join(OUT_DIR, "entry.png");

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

const bytes = statSync(TARGET).size;
const sourceBytes = statSync(SOURCE).size;
if (bytes !== sourceBytes) {
  throw new Error(`copy mismatch: ${bytes} bytes written, ${sourceBytes} in source`);
}
console.log(`Wrote entry.png (${bytes} bytes) to ${OUT_DIR}`);
