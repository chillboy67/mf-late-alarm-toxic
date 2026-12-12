// The Funniest One-Line Excuse for Being Late.
// A toxic relationship with the alarm clock.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  "My alarm and I are in a toxic relationship: it screams, I snooze, we both pretend it never happened. Sorry I'm late.";

writeFileSync(outDir + '/entry.txt', line);

// Under 120 characters; the apology at the end makes it human.
