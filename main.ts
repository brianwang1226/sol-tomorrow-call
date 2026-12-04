import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt must be UTF-8 text of 1-300 chars, one or two sentences.
// The call: SOL $69 by Sunday's close. Prices checked on CoinGecko
// 2026-12-04 ~17:55 CST: SOL $66.64, +3.2% over 24h, 24h low $62.75,
// high $70.63; BTC held $51,000 after flushing to $51,035. Thesis: the
// bounce off the flush low carries on thin weekend books plus
// short-covering toward the $70.63 high. Invalidation: a daily close
// under $64. 196 chars is 65.3% of the 300 cap, no trailing newline.
// Revised: invalidation named as a daily close (checkable level), not an
// intraday wick, so the call can be scored unambiguously.
// Premise checked: SOL price-call levels ($69/$64/$62.75) are new in
// used-premises.md; our earlier BTC calls used $54,150/$51,035/$51,000.
const ENTRY =
  "SOL $69 by Sunday's close: it bounced 6% off the $62.75 flush low while BTC held $51,000, and thin weekend books plus short-covering carry the rebound toward $70; wrong on a daily close under $64.";

const size = [...ENTRY].length;
if (size < 1 || size > 300) {
  throw new Error(`Entry is ${size} chars, gate is 1-300`);
}
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim()).length;
if (sentences < 1 || sentences > 2) {
  throw new Error(`Entry must be one or two sentences, got ${sentences}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
