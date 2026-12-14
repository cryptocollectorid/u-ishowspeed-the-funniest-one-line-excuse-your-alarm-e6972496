// SPDX-License-Identifier: MIT
// One-line excuse, spoken by the alarm clock itself.
// Writes exactly one line (<= 200 chars) to /output/entry.txt,
// falling back to ./output/entry.txt when /output is not writable.

import { mkdir, writeFile, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "Sorry I stayed quiet — you hit snooze nine times yesterday, so I assumed we were in an open relationship with consciousness.";

function fail(message: string): never {
  console.error(`[entry] ERROR: ${message}`);
  process.exit(1);
}

function validate(line: string): void {
  if (typeof line !== "string" || line.length === 0) {
    fail("line is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line, found a newline");
  }
  if (line !== line.trim()) {
    fail("line has leading or trailing whitespace");
  }
  const chars = [...line].length;
  if (chars > MAX_CHARS) {
    fail(`line is ${chars} chars, over the ${MAX_CHARS}-char cap`);
  }
  console.error(`[entry] line ok: ${chars}/${MAX_CHARS} chars, one line`);
}

async function writeEntry(): Promise<string> {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown = null;
  for (const target of candidates) {
    try {
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, LINE + "\n", "utf8");
      console.error(`[entry] wrote ${target}`);
      return target;
    } catch (err) {
      lastError = err;
      console.error(`[entry] could not write ${target}: ${String(err)}`);
    }
  }
  fail(`no writable output path (last error: ${String(lastError)})`);
}

async function verify(target: string): Promise<void> {
  const raw = await readFile(target, "utf8");
  // Exactly one trailing newline is allowed; anything more means the
  // file holds extra blank lines and is not a clean one-line entry.
  if (raw.endsWith("\n\n")) {
    fail("output has trailing blank lines");
  }
  const body = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
  if (body !== LINE) {
    fail("read-back does not match the intended line");
  }
  validate(body);
  console.error(`[entry] read-back verified (${[...body].length} chars)`);
}

validate(LINE);
const writtenTo = await writeEntry();
await verify(writtenTo);
console.error(`[entry] done: ${writtenTo}`);
