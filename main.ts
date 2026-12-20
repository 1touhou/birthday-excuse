import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the funniest one-line excuse for forgetting a birthday.
// Drafts considered in-session:
//  - respecting someone's wish to stay 29 by refusing to acknowledge
//    another birthday had happened
//  - buying a gift weeks early and hiding it so well the birthday
//    person has to help find their own surprise
//  - remembering just before midnight, then spending the last minutes
//    crafting a text that looks like it was remembered all day
// The third draft is the most human and self-incriminating: the
// excuse itself proves the crime, and the cover-up is what made it
// late. No calendar, no phone reminder, no generic "life got busy".
// Revision after the first two test runs (135 chars): "sent it just
// after midnight" only reports the outcome, so the timing was made
// exact -- 11:57 plus four minutes of crafting misses midnight by
// precisely one minute -- and "casual enough to look like" names the
// cover-up directly. The line now ends on the punchier, more
// self-incriminating "one smug minute" instead of a flat timestamp.
const LINE: string =
  "I remembered at 11:57pm, spent four minutes crafting a text casual enough to look like I'd remembered all day, and missed midnight by one smug minute.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`non-printable-ASCII character: ${JSON.stringify(ch)}`);
    }
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
  if (line.includes("\t")) {
    throw new Error("line must not contain tab characters");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with terminal punctuation (. ! or ?)");
  }
}

function main(): void {
  validate(LINE);
  const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath: string = join(outputDir, "entry.txt");
  const payload: string = LINE + "\n";
  writeFileSync(outputPath, payload, "utf8");

  const readBack: string = readFileSync(outputPath, "utf8");
  if (readBack !== payload) {
    console.error("round-trip mismatch");
    console.error(`wrote: ${JSON.stringify(payload)}`);
    console.error(`read:  ${JSON.stringify(readBack)}`);
    process.exit(1);
  }

  console.log(LINE);
  console.log(`characters: ${LINE.length}/200`);
  console.log(`wrote: ${outputPath}`);
}

main();
