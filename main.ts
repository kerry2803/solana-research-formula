// The Daily Solana Research Formula — make.fun entry.
// Writes the tournament-winning formula (C11, 566 chars) to /output/entry.txt.
// No network, no secrets, no randomness: two runs are byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "1) Daily 00:00 UTC: Postgres stores CoinGecko price, Pyth SOL/USD, Binance volume, Helius tx/active wallets, Birdeye DEX volume, LunarCrush sentiment. 2) pandas z-scores vs 30d: price 30, volume 25, on-chain 25, sentiment 20; Isolation Forest flags outliers. 3) Tiers: score >85 = PagerDuty at once, >70 = Slack #sol-alerts, <40 = log only; night 00:00-06:00 UTC needs >90 to page. 4) Dedup by (signal, asset) 4h; cap 5/day per signal. 5) 429s back off 60s, 3 retries; missing input zeroes its weight; stale >15 min blocks alerts and pages DATA GAP; cost cap $5/day.";

// Gate: entry must be 1-600 UTF-8 chars, not whitespace-only. Fail loudly
// instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
