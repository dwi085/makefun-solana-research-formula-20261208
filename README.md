# The Daily Solana Research Formula

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/dwi085/makefun-solana-research-formula-20261208/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/dwi085/makefun-solana-research-formula-20261208/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A make.fun entry for [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) — a practical, sequential workflow formula that automates daily Solana market research and alerting: named data sources and tools (Helius, Birdeye, Jupiter, Dexscreener, ClickHouse, dbt, Telegram), a timed daily loop with concrete trigger thresholds, and an alerting design with cooldowns and a digest, plus loud, safe failure handling for rate limits, cost, and missing data.

## How it works

`main.ts` (Node 22+, no dependencies, no network) writes the formula — a single text of 564 characters — to `/output/entry.txt`. It is fully deterministic: every run produces byte-identical output. If the text ever fell outside the 1–600 character gate, the program exits non-zero instead of emitting an invalid entry.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
