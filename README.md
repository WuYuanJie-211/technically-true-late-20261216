# Technically True: The Late Excuse Open

[![make.fun competition](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80)
[![rank](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80/WuYuanJie-211/technically-true-late-20261216/rank.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80)
[![reward](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80/WuYuanJie-211/technically-true-late-20261216/reward.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80)

Entry for the make.fun competition above. Run `main.ts` to write the entry
line to `/output/entry.txt` (override with `ENTRY_OUT`).

## How it works

`main.ts` holds the one-line entry, asserts its length is within the
competition's 1–180 character gate, creates the output directory, writes the
line as UTF-8 with no trailing newline, sets mode 0644, and reads the file
back to assert both the content and the mode before exiting. Re-running it
produces byte-identical output.
