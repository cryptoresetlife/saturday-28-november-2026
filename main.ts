// Saturday 28 November 2026 — the day's world news as one 1024x1024 picture.
// entry.png is rendered ahead of time by src/make.mjs from the stories in src/day.mjs.
// At grading time this program just places that file in the output folder: no network, same bytes on every run.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
console.log('wrote', join(outDir, 'entry.png'));
