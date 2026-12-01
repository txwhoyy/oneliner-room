// oneliner-room — writes a single-line programmer joke to /output/entry.txt.
// The joke (72 characters, line + trailing newline = 73 bytes total,
// well under the 140-character limit):
// "My pull request's open so long the review comments are getting reviewed."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My pull request's open so long the review comments are getting reviewed.";

const MAX_LINE_CHARS = 140;

if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be blank.");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("Joke must be a single line.");
}
if (JOKE.length > MAX_LINE_CHARS) {
  throw new Error(
    `Joke is ${JOKE.length} characters, over the ${MAX_LINE_CHARS} limit.`,
  );
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE + "\n", "utf8");

console.log(JOKE);
console.log(`Characters: ${JOKE.length}`);
