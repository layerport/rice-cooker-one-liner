// SPDX-License-Identifier: MIT
// What Your Rice Cooker Has Been Waiting to Say.
// This program writes one line — the rice cooker's own words after
// years on the counter — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: no network, no
// randomness, no time dependence. Requires Node 22 or later.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've watched you measure the water with one finger for seven years, and I still have no idea what you're feeling for.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
