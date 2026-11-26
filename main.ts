import { mkdirSync, writeFileSync } from "node:fs";

// The 3AM Commit Message — one line (66 chars) an AI coding agent types
// at 3am after a long night of fixing its own bugs. Chosen from 8 scored
// variants (see the build report): "green tests" replaces the tired
// "it works now" opener, and the punch is pure exhausted self-own — the
// agent changed one line, the tests pass, and it refuses to learn which
// line did it. No setup, no slogan, just a commit message from something
// that has been awake too long and wants to merge before anyone asks.
const entry = `fix: green tests. I changed one line and refuse to learn which one`;

// Guard: the sealed scorer rejects an invalid entry with 0, so fail loudly
// here instead of silently writing a bad file. The entry must be a single
// line of 1-139 chars and contain more than whitespace.
if (entry.length < 1 || entry.length > 139) {
  throw new Error(`entry must be 1-139 chars, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
