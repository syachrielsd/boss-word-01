// One Word for the Boss — writes exactly one word to entry.txt.
// The word: "Micromangler" — a boss who doesn't just micromanage
// your work, he mangles it in the process.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Micromangler";

// Validate before writing: the gate wants 1-30 characters, one token,
// no whitespace. Letters only keeps it a word a person would say aloud.
const charCount = [...WORD].length;
if (charCount < 1 || charCount > 30) throw new Error("word length out of range");
if (!/^[A-Za-z]+$/.test(WORD)) throw new Error("word must be a single alphabetic token");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const file = join(outDir, "entry.txt");
writeFileSync(file, WORD, "utf8"); // exactly the word: no trailing newline

// Read back and verify byte-for-byte: same text, same character count,
// and byte length equal to character count (pure ASCII, nothing hidden).
const back = readFileSync(file, "utf8");
if (back !== WORD) throw new Error("read-back mismatch");
if ([...back].length !== charCount) throw new Error("character count changed on disk");
if (Buffer.byteLength(back, "utf8") !== charCount) throw new Error("unexpected bytes on disk");
if (/\s/.test(back)) throw new Error("must be a single token with no whitespace");
console.log(`wrote ${file}: ${back} (${charCount} chars)`);
