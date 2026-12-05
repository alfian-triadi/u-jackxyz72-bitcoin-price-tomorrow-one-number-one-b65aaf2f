// Bitcoin Price Tomorrow: One Number, One Reason
// Entry program for https://make.fun/c/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
// Writes one short text to /output/entry.txt: one exact BTC price in USD for the
// Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07, plus one sentence of
// concrete reasoning. Runs on Node 22 with no dependencies and no network.

import { mkdirSync, writeFileSync } from "node:fs";

// The call, written 2026-12-05 ~23:30 WIB (16:30 UTC), with BTC around $42,450 on
// Binance after a -17% day: a $3.8B liquidation flush tagged the $42,000 low and
// the Dec 4 daily close was $45,500. Expectation: the $42,000 level holds as the
// flush exhausts, dip buyers defend it, and a short squeeze lifts the Dec 6 daily
// close part-way back toward $43,500 — below the Dec 4 close, above the flush low.
const ENTRY =
  "Bitcoin closes at $43,500. " +
  "After a $3.8B liquidation flush tagged the $42,000 low, dip buyers defend that level and squeeze shorts back up.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
