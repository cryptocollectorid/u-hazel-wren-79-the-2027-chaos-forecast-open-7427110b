// SPDX-License-Identifier: MIT
// Entry for make.fun's "The 2027 Chaos Forecast Open" bounty.
// Writes one original forecast line (at most 140 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One vivid, specific, plausible forecast: a concrete scene, a number,
// and something a person would say out loud when the 2027 crisis hits.
const LINE =
  "March 2027: the food-bank line in Dayton wraps six blocks, and a laid-off machinist mutters, 'Forty-one dollars left, and eggs cost nine.'";

// Self-check: the gate requires UTF-8 text of 1 to 140 characters,
// not only whitespace, on a single line.
if (LINE.trim().length === 0) {
  throw new Error("forecast line is empty");
}
if (LINE.length > 140) {
  throw new Error(
    `forecast line is ${LINE.length} characters, over the 140-character cap`,
  );
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("forecast line must be a single line");
}

// Explicit UTF-8 validation: the gate requires UTF-8 text, and
// writeFileSync("utf8") would silently replace invalid code points
// instead of failing, so verify the round-trip first.
const encoded = new TextEncoder().encode(LINE);
if (new TextDecoder("utf-8", { fatal: true }).decode(encoded) !== LINE) {
  throw new Error("forecast line is not valid UTF-8 text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
