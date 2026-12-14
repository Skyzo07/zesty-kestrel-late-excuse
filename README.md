# The Funniest One-Line Late Excuse

A tiny TypeScript program that writes a single-sentence excuse for being
late to `/output/entry.txt`.

The joke is self-inflicted: rehearsing the apology is what caused the
lateness, and the rehearsal escalated into an argument with the mirror
about tone. It is one sentence, 107 characters, good-natured, and easy
to imagine someone actually saying it out loud while walking in late.
`main.ts` guards that shape at runtime — one line, 107 characters —
so the submitted line can never silently drift from the intended one.

## Run

```sh
node main.ts
cat /output/entry.txt
```
