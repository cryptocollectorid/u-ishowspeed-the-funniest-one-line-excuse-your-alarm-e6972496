# The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/cryptocollectorid/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/cryptocollectorid/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

## The line

> Sorry I stayed quiet — you hit snooze nine times yesterday, so I assumed we were in an open relationship with consciousness.

124 characters (cap: 200), one line, in the alarm clock's own voice.

## How to run

Requires Node 22+ (no dependencies).

```sh
node main.ts
# or
npm start
```

This writes the line to `/output/entry.txt`, falling back to
`./output/entry.txt` if `/output` is not writable. The script validates
the line (single line, no stray whitespace, within the 200-char cap),
reads the file back to verify it matches, and prints diagnostics to
stderr.

## License

MIT — see [LICENSE](LICENSE).
