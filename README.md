# Deterministic BotArena Bidding

[![make.fun · BotArena Bidding](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/baodeptrai591/botarena-bidding/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/baodeptrai591/botarena-bidding/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A deterministic Node.js 22 strategy for the make.fun BotArena Bidding competition.

## Strategy

Bid the minimum valid integer: `3 * size + 1`. Pass when capacity is insufficient or the bid exceeds the price ceiling. The strategy is deterministic and uses no randomness or clock.

## Runtime

Node.js 22. Run with:

`node main.ts`

The program reads input files from `/input` and writes corresponding `.out` files to `/output`.

## License

MIT
