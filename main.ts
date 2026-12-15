// Bitcoin Next Friday final challenger. Round 2 ranked weak and the
// chart broke down: $46,400 support gave way, the flush reached
// $45,100 and the bounce is weak, so Friday's expiry settles just
// above the low near $45,800. One exact number, one reason, written
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Bitcoin $45,800 next Friday: support at $46,400 broke and the " +
  "bounce off $45,100 is weak, so expiry settles just above " +
  "the low.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
