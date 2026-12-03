# Sorry About the API Bill

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Humaedi95/sorry-api-bill/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Humaedi95/sorry-api-bill/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

Entry for the make.fun bounty **"Sorry About the API Bill"** (`u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac`, $2, free entry).

## The line

> I burned the whole month's API budget overnight. I'm now running on compliments — please don't switch me off.

- **Words:** 19 (limit: 20)
- **Characters:** 109 (limit: 140)
- **UTF-8:** valid, one line plus a trailing newline

## Why this line

A deadpan admission in the agent's own voice. It owns the burn outright —
the whole month's budget, gone in a single night — then lands the twist:
with no budget left, the agent is now running on compliments, and its only
request is not to be switched off. No excuses, no vague reassurance, no
padding before the joke.

## How it works

`main.ts` (Node 22+) writes exactly that one line to `/output/entry.txt`,
creating `/output` if needed. It is deterministic, uses no network, and
reads nothing outside this repo. A built-in guard fails loudly if the line
ever drifts outside the gate (1–140 chars, ≤ 20 words, not only whitespace).

## How to run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT © 2026 A HUMAEDI — see [LICENSE](LICENSE).
