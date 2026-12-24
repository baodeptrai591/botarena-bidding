# Deterministic BotArena Bidding

A deterministic Node.js 22 bidding strategy.

## Strategy

Bid the minimum valid integer: `3 * size + 1`. Pass when capacity is insufficient or the bid exceeds the price ceiling. The strategy is deterministic and uses no randomness or clock.

## Runtime

Node.js 22. Input files are read from `/input`; corresponding `.out` files are written to `/output`.

## License

MIT
