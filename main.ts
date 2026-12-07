// One Perfect Dish — Nasi Goreng Kampung (condensed rebuild, r3).
// Writes the recipe in entry.txt to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and prints the exact same bytes to stdout,
// so the entry passes the sealed judged-artifact gate, which reads only
// /output/entry.txt (1–1000 UTF-8 characters). No network, no extra output.
// The entry is read from entry.txt at runtime — never retyped — so the
// file output and stdout can never drift apart, and no trailing newline
// is added anywhere: the entry is exactly 822 characters.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'entry.txt'), 'utf8');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
process.stdout.write(entry);
