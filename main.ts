// One Line That Earns the Click for FastHan — make.fun program/v1 entry.
// Tournament winner, extra-mile shortened opening for one-breath repeat:
// landlord PDF + wrong-size photos, kettle-boils speed payoff.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Landlord wants one PDF, photos wrong size — fasthan.com merges and shrinks them free in your browser, no signup, done before the kettle boils.";

const MAX_CHARS = 200;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const lower = text.toLowerCase();
  for (const need of ["fasthan.com", "pdf", "photo", "free", "no signup", "browser", "merges", "shrinks"]) {
    if (!lower.includes(need)) throw new Error(`brief: missing ${need}`);
  }
  for (const banned of ["unlock", "supercharge", "game changer", "game-changer"]) {
    if (lower.includes(banned)) throw new Error(`brief: cliche ${banned} found`);
  }
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("verify: entry.txt byte length mismatch");
  }
  checkGate(written);
}

main();
