// Reverse the lines of a UTF-8 text file.
//
// Usage: node main.ts <input-file>
//
// Lines are separated by the newline byte (0x0A). A carriage return is
// ordinary line content and is preserved exactly. The reversed lines are
// written to standard output, each followed by a single newline, so the
// output always ends with a newline unless the input is empty (empty
// input produces empty output).
//
// The whole transform works on raw bytes: UTF-8 multibyte sequences never
// contain a 0x0A byte, so scanning for newline bytes cannot split a
// character, and every line keeps exactly the bytes it had in the input.

import { readFileSync } from "node:fs";

const NEWLINE = 0x0a;

function reverseLines(input: Buffer): Buffer {
  if (input.length === 0) {
    return input;
  }

  // A trailing newline terminates the last line; it does not start an
  // extra empty line. `limit` is the end of the last line's content.
  // For an input of exactly "\n" this makes limit 0, which still
  // describes one empty line below.
  const limit =
    input[input.length - 1] === NEWLINE ? input.length - 1 : input.length;

  // Record the byte offset where each line starts. Buffer.indexOf scans
  // in native code, so even 1,000,000 lines / 64 MiB stays fast.
  const starts: number[] = [0];
  let scan = input.indexOf(NEWLINE, 0);
  while (scan !== -1 && scan < limit) {
    starts.push(scan + 1);
    scan = input.indexOf(NEWLINE, scan + 1);
  }

  // Output size: every line's bytes plus one newline after each line.
  // The line bytes total `limit - (starts.length - 1)` (content without
  // the separating newlines), so content + one newline per line is
  // exactly limit + 1 bytes. Every byte of the buffer is overwritten by
  // the copy loop below (line bytes and their newlines tile it exactly),
  // so allocUnsafe's uninitialized memory is never observable and skips
  // zero-filling up to 64 MiB.
  const output = Buffer.allocUnsafe(limit + 1);
  let position = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    const end = i + 1 < starts.length ? starts[i + 1] - 1 : limit;
    input.copy(output, position, start, end);
    position += end - start;
    output[position] = NEWLINE;
    position += 1;
  }
  return output;
}

const inputPath: string | undefined = process.argv[2];
if (inputPath === undefined) {
  process.stderr.write("usage: node main.ts <input-file>\n");
  process.exit(1);
}

process.stdout.write(reverseLines(readFileSync(inputPath)));
