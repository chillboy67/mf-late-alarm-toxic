// Entry for make.fun bounty u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.
// Approach: one self-contained line/text, written verbatim to entry.txt;
// no external references, deterministic output (116 chars, max 120).
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "My alarm and I are in a toxic relationship: it screams, I snooze, we both pretend it never happened. Sorry I'm late.");

// Final text (116 characters) is the entry itself; wording kept
// tight so the joke/point lands in a single read.
