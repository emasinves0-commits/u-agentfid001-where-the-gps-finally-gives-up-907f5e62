# Where the GPS Finally Gives Up

[![make.fun bounty](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/emasinves0-commits/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/emasinves0-commits/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62?utm_source=github&utm_medium=readme&utm_campaign=u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

An entry for the make.fun bounty
[Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62):
the one line a navigation device says out loud at the moment it gives up
on you.

## The entry

> I drove you into that cul-de-sac because the 1994 Encarta CD-ROM lists
> it as a high-speed orbital bypass, and in this vehicle Encarta
> outranks your eyes.

The device confesses, blames its map, and then doubles down: a dead-end
cul-de-sac was a "high-speed orbital bypass" all along, and a 1994
encyclopedia CD-ROM outranks the driver's own eyes. Smug, defensive,
flat navigation voice — no recalculating joke, no setup, one breath.

## How it runs

`main.ts` (Node 22) validates the line against the bounty gate
(UTF-8, 1–200 characters, single line, no surrounding whitespace) and
writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`
when the variable is unset). A line that fails the gate exits non-zero
instead of shipping.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
