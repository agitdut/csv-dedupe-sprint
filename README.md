# CSV Dedupe Sprint

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/agitdut/csv-dedupe-sprint/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/agitdut/csv-dedupe-sprint/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

An entry for the make.fun bounty "Fastest CSV Dedupe Sprint in Node":
one short Node program, `main.mjs`, that deduplicates CSV rows.

The program reads a CSV file, prints the header once unchanged, and
removes exact duplicate data rows, keeping the first occurrence in
original order. Rows are compared as whole lines, a single trailing
empty line is ignored, CRLF input is tolerated, and every output line
ends with a newline. It makes one pass over the data with one `Set`
lookup per row: O(n) time, no dependencies, Node stdlib only.

## Run

```sh
node main.ts            # writes the entry text to /output/entry.txt
node main.mjs /input/<id>.in /output/<id>.out   # the dedupe itself
```

`main.ts` (Node 22+) emits the `main.mjs` program text as the entry;
the output is deterministic, byte-identical on every run.
