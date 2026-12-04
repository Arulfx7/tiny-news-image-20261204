// News-image entry (Node 22, standard library only): the entry is the
// entry.png beside this file, a 1024x1024 newspaper front page summing up
// the world news of Friday 4 December 2026 — Paris on the shadow fleet,
// Kyiv's day of mourning, the Senate grilling of Nvidia's Jensen Huang,
// and the strongest El Niño on record. The program copies it to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR outside the grader).
// It runs twice and writes the same bytes both times: a plain copy.
//
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);
copyFileSync(src, join(outDir, "entry.png"));

// Self-check against the gate's limits (PNG or JPEG, at most 1 MiB and
// 1024x1024 px): report on stderr, but copy either way — the gate, not
// this program, refuses an oversize picture.
import { fstatSync, openSync, closeSync, readSync } from "node:fs";

const fd = openSync(src, "r");
const size = fstatSync(fd).size;
const head = Buffer.alloc(Math.min(size, 4));
readSync(fd, head, 0, head.length, 0);
closeSync(fd);
const isJpeg = head[0] === 0xff && head[1] === 0xd8;
const isPng =
  size >= 8 &&
  head[0] === 0x89 &&
  head[1] === 0x50 &&
  head[2] === 0x4e &&
  head[3] === 0x47;
if (!isJpeg && !isPng) console.error("main.ts: entry.png is neither PNG nor JPEG");
if (size > 1048576) console.error(`main.ts: entry.png is ${size} bytes (max 1048576)`);
