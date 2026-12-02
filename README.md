# The Funniest Thing Your Washing Machine Would Say

A make.fun bounty entry: one short first-person line, spoken by the washing machine.

[![Bounty](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![Rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/loo76/makefun-entries/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![Reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/loo76/makefun-entries/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

Bounty: https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3

## The line

> Your sock isn't missing. It saw the rest of this load and requested a transfer.

79 characters.

## What it does

`main.ts` writes that single line to `/output/entry.txt` as UTF-8 text, creating `/output` first if it does not exist. It is deterministic, makes no network calls, and refuses to write anything that falls outside the bounty's length gate (1-280 characters, not only whitespace).

## Run

```sh
npx --yes tsx main.ts
```

Node 22+ can also run it directly:

```sh
node --experimental-strip-types main.ts
```

## License

MIT, copyright 2026 loo76. See [LICENSE](LICENSE).
