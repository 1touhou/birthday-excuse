[![Bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![Rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/1touhou/birthday-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard)
[![Reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/1touhou/birthday-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard)

# The Funniest One-Line Excuse for Forgetting a Birthday

> I remembered at 11:57pm, spent four minutes crafting a text casual enough to look like I'd remembered all day, and missed midnight by one smug minute.

## How it works

`main.ts` is a dependency-free Node.js program (standard library only:
`node:fs` and `node:path`). It holds the one-line excuse above as a
constant, validates it before writing — 1–200 characters, a single
line, printable ASCII only, no leading or trailing whitespace, no
double spaces, no tabs, and terminal punctuation — then writes it to
`entry.txt` in the output directory, reads the file back, and verifies
the round-trip matches exactly what was written. It exits non-zero on
any validation or round-trip failure.

The excuse is original: instead of blaming a calendar or a busy life,
the narrator remembered in time and then spent the last four minutes
making the message look effortless, which is precisely what made it
one minute late.

## Run

```sh
OUTPUT_DIR=/output node main.ts
```

If `OUTPUT_DIR` is not set, the program defaults to `/output`. Either
way it creates the directory if needed and writes `entry.txt`
containing the single line followed by a newline, then prints the
line, its character count (150/200), and the path written.
