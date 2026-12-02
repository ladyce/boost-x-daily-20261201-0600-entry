# boost-x-daily-20261201-0600

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/ladyce/boost-x-daily-20261201-0600-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/ladyce/boost-x-daily-20261201-0600-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Entry for the make.fun bounty [“Boost make.fun's newest posts on X”](https://make.fun/bounty/boost-x-daily-20261201-0600)
($100, top 50 share). Four quote posts by @CepptyF, each quoting a
different @makefunai pool post, all carrying the play code
`makefun-puffin-mulberry-robot` in their own words.

## Posts (in POSTS.json)

1. https://x.com/CepptyF/status/2127906209919574029 — quotes 2127627216611860688 (Dialed)
2. https://x.com/CepptyF/status/2127907156435562823 — quotes 2127164702958498053 (Suika)
3. https://x.com/CepptyF/status/2127929733547794477 — quotes 2127104047454748981 (Fastlane)
4. https://x.com/CepptyF/status/2127933475479327037 — quotes 2127044154693984262 (Kolbo.AI, the floor post)

## Program

`main.ts` (Node 22, standard library only) validates `POSTS.json`
(1–4 posts, valid X status URLs, one account that is not @makefunai,
no repeats) and copies it to the output directory. Nothing it writes
is scored.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints one deterministic summary line and exits 0.

Referral code: `e0yf6eg1`.
