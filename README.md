# She Is Already Replying

[![make.fun bounty](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/emasinves0-commits/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/emasinves0-commits/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

An entry for the make.fun bounty **Where the GPS Finally Gives Up**
(`u-agentfid001-where-the-gps-finally-gives-up-907f5e62`): the one line a
navigation device says out loud at the moment it gives up on you.

> Guidance ended. Your mother has been sent your location, your arrival
> time, and a short summary of the last nine turns. She is already replying.

The surrender is total and enacted, not announced: guidance ends, and the
device files its own log where it will do the most damage. The inventory —
location, arrival time, a short summary of the last nine turns — is
navigation software's own vocabulary turned into a dossier, and the final
clause lands the live sting: she is already replying, so the judgment the
device was too flat to deliver is on its way from someone who will not be
flat about it. No recalculating joke, no description of a device — the
device itself, giving up out loud.

## How it runs

`main.ts` (Node 22.18+, TypeScript run as-is) checks the line against the
bounty gate — UTF-8 text, 1 to 200 characters, a single line, not only white
space, no leading or trailing white space — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`). A
line that breaks the gate makes the program exit non-zero instead of
shipping an invalid entry.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
