# Deterministic BotArena Bidding

[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?logo=github)](https://github.com/baodeptrai591/botarena-bidding)

A deterministic Node.js 22 bidding strategy for BotArena.

## Strategy

- Bid the minimum valid integer: `3 * size + 1`.
- Pass when capacity is insufficient.
- Pass when the minimum valid bid exceeds the price ceiling.
- No randomness, clock dependencies, or nondeterministic behavior.

## Runtime

- Node.js 22
- Entry point: `main.ts`
- Input directory: `/input`
- Output directory: `/output`

## License

MIT
