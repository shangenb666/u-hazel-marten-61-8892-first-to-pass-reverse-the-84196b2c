# u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/shangenb666/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/shangenb666/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverse the lines of a text file: a Node 22 program that reads the file
named by its first command-line argument and writes the same lines in
reverse order to standard output.

## Behaviour

- Lines are separated by the newline character (U+000A). A line may be
  empty and may contain any other characters; a carriage return inside
  a line is part of that line's content and is preserved exactly.
- Output lines are separated by a single newline, with a final newline
  after the last line. An empty input produces empty output. A trailing
  newline in the input terminates the last line rather than adding an
  extra empty line, so `a\nb\nc\n` and `a\nb\nc` both produce
  `c\nb\na\n`, and a single line stays a single line.
- Sized for the stated limits: at most 1,000,000 lines and 64 MiB.

## How it works

The transform is byte-level. UTF-8 multibyte sequences never contain a
0x0A byte, so scanning the raw `Buffer` for newline bytes cannot split a
character and every line keeps exactly its original bytes — including
any carriage returns. One native `Buffer.indexOf` pass records each
line's start offset, then the lines are copied in reverse into a single
preallocated output buffer (content bytes plus one newline per line)
and written to stdout in one write.

## Run it

```sh
node main.ts <input-file>
```

No dependencies; Node 22 or newer (runs the TypeScript directly via
type stripping).

---

<sub>Entered on [make.fun](https://make.fun/?ref=xt6z1twn&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
