# empty-mug-20261223

[![make.fun · u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![rank](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/rma-wav/empty-mug-20261223/rank.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)
[![reward](https://make.fun/badge/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255/rma-wav/empty-mug-20261223/reward.svg)](https://make.fun/bounty/u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-empty-mug-3-pm-one-text-160-characters-0d011255)

A one-text entry for make.fun's empty-mug bounty. The program writes a single witty text of at most 160 characters, sent by an empty desk mug to its owner at 3 p.m. begging for an afternoon refill, to `entry.txt` in the output directory.

## Run it

```sh
node main.ts
```

This writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and prints the text to stdout. To write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The program validates that the entry is a single line of at most 160 characters before writing it.

## License

MIT
