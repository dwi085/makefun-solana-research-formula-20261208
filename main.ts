// The Daily Solana Research Formula — make.fun entry
// Writes one deterministic workflow formula (1-600 chars) to /output/entry.txt.
// No network, no randomness, no dependencies. Node 22+.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "07:00 UTC daily: Helius webhooks stream SOL transfers, Birdeye prices, " +
  "Jupiter quotes and Dexscreener pairs into ClickHouse; dbt models clean " +
  "and join them. 07:15 a Python scheduler scores each token on 24h volume " +
  "change, holder growth and whale inflow; flag when volume +50% and " +
  "holders +5%. Telegram alerts: whale transfer >$100k, price -10% in 1h, " +
  "new pool TVL >$500k; 30-min cooldown per token plus an 18:00 digest. " +
  "Helius 429s back off 60s, retry x3, then queue; missing Birdeye data " +
  "marks rows stale, never zero; any failure exits non-zero and pages on-call.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate from RULES.txt: 1-600 chars, not only whitespace. Fail loudly, never
// silently emit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  console.error(`invalid entry: ${ENTRY.length} chars`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");

console.log(`wrote ${ENTRY.length} chars to ${outFile}`);
