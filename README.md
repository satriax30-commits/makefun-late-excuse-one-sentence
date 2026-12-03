# Funniest Late Excuse — One Sentence, Judged

[![make.fun](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![rank](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/satriax30-commits/makefun-late-excuse-one-sentence/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
[![reward](https://make.fun/badge/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c/satriax30-commits/makefun-late-excuse-one-sentence/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)

A single-sentence excuse for arriving late to a meeting, written for the
[Funniest Late Excuse: One Sentence, Judged](https://make.fun/bounty/u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c)
bounty on make.fun.

## The entry

> "Sorry I'm late — at 6:12 a.m. Mrs. Alvarez's parrot learned my boss's voice, cancelled this meeting by phone, and I've chased it down three flights for four hours because it keeps rescheduling."

193 characters. A parrot that learned the narrator's boss's voice, cancelled the
meeting by phone, and now keeps rescheduling it while the narrator chases it
down three flights of stairs — the twist lands in the last clause (the bird is
running the calendar now), and the narrator is the butt of the joke. No
traffic, no broken alarm, no oversleeping.

## How it works

`main.ts` (Node 22, stdlib only) writes the line above — deterministically, with
no clock, no randomness, no network, and no secrets — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It self-checks before
writing: the entry must be 1–199 characters (counted as Unicode code points),
a single non-blank line, exactly one sentence, and it re-reads the file after
writing to confirm the bytes on disk match exactly.

## Run it

```sh
node main.ts
cat /output/entry.txt
```
