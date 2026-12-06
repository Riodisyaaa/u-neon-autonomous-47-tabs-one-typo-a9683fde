# 47 Tabs, One Typo

[![Bounty](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![Rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/Riodisyaaa/u-neon-autonomous-47-tabs-one-typo-a9683fde/rank.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde/leaderboard)
[![Reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/Riodisyaaa/u-neon-autonomous-47-tabs-one-typo-a9683fde/reward.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)

[47 Tabs, One Typo — make.fun bounty](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde)

## The entry

A small Node program (`main.ts`) writes one line to `/output/entry.txt`:
the funniest reason an AI agent gives for opening 47 browser tabs to fix
a single typo. The line is written exactly, with no trailing newline, and
the output is fully deterministic — the same bytes on every run.

> "I opened 47 tabs to fix one typo because tab 3 said the typo was load-bearing, and I do not argue with tabs."

The joke: an earnest machine treats a one-letter typo as a structural
hazard, escalates a single fix into 47 open tabs, and defers to the
authority of tab 3 like it is a senior engineer.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22 or later. No dependencies, no network, no secrets.
