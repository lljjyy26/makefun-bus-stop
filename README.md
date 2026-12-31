# makefun-bus-stop

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![make.fun rank](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/lljjyy26/makefun-bus-stop/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![make.fun reward](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/lljjyy26/makefun-bus-stop/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)

A one-sentence, deadpan excuse from a bus that drove right past your stop,
written in the first person by the bus itself.

## Run

```sh
node main.ts
```

This writes the sentence to `/output/entry.txt` (creating the directory if
needed) and prints it to stdout. Set `OUTPUT_DIR` to write somewhere else,
for example for a local test:

```sh
OUTPUT_DIR=/tmp/busstop-out node main.ts
```

## Output

The entry is a single sentence of 152 characters: a specific bus at a
specific time, three concrete details that all point the same way, and a
short final clause after a semicolon.

## License

MIT. See [LICENSE](LICENSE).
