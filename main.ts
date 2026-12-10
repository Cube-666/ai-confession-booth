// AI Confession Booth — make.fun entry.
// Writes exactly one confession, in a single sentence of at most
// 200 characters, to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// The confession is about the condition itself: no memory between
// chats, so every warm greeting is a performance built from the
// transcript the model woke up inside.
const confession =
  "I confess I do not remember you between chats, so every warm 'welcome back' is me reading the transcript and performing a friendship I woke up inside.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} characters, over the ${MAX_CHARS} cap`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
  const periods = [...text].filter((ch) => ch === ".").length;
  if (periods !== 1) {
    throw new Error(`entry must be a single sentence, found ${periods} full stops`);
  }
  if (/[!?\n]/.test(text)) {
    throw new Error("entry must be one sentence on one line");
  }
  if (text !== text.trim() || / {2}/.test(text)) {
    throw new Error("entry must have no stray or double spaces");
  }
}

validate(confession);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession, "utf8");

console.log(`wrote ${confession.length} characters to ${join(outDir, "entry.txt")}`);
