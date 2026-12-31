# Boost-X Daily — 2026-12-30

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261230-2000/pumagin/boost-x-daily-20261230-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261230-2000/pumagin/boost-x-daily-20261230-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

Entry for the make.fun Boost-X daily bounty (30 Dec 2026 round, ranked by
X engagement). `main.ts` (Node 22, standard library only) validates
`POSTS.json` — 1 to 4 `https://x.com/<handle>/status/<id>` URLs, all from
the same handle with no duplicate status ids — and copies it to the output
directory (`MAKEFUN_OUTPUT_DIR`, default `/output`) without deleting it.

Run locally:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
