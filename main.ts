// Saturday 28 November 2026 news-image entry.
// Copies the entry.png that sits beside this file into
// $MAKEFUN_OUTPUT_DIR/entry.png (or /output/entry.png when unset).
// Standard library only. Throws unless that file is a PNG whose
// IHDR says exactly 1024 by 1024 and whose size is at most 1 MiB.

import { closeSync, copyFileSync, fstatSync, mkdirSync, openSync, readSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const SIDE = 1024;
const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(destDir, 'entry.png');

function pngFacts(path: string): { bytes: number; width: number; height: number } {
  const fd = openSync(path, 'r');
  try {
    const bytes = fstatSync(fd).size;
    const head = Buffer.alloc(24);
    const got = readSync(fd, head, 0, 24, 0);
    if (got < 24) {
      throw new Error(`entry.png is only ${bytes} bytes, too short for a PNG header`);
    }
    for (let i = 0; i < PNG_SIG.length; i++) {
      if (head[i] !== PNG_SIG[i]) {
        throw new Error('entry.png does not begin with the PNG signature');
      }
    }
    const kind = head.subarray(12, 16).toString('ascii');
    if (kind !== 'IHDR') {
      throw new Error(`entry.png first chunk is "${kind}", expected IHDR`);
    }
    return {
      bytes,
      width: head.readUInt32BE(16),
      height: head.readUInt32BE(20),
    };
  } finally {
    closeSync(fd);
  }
}

const facts = pngFacts(source);
if (facts.width !== SIDE || facts.height !== SIDE) {
  throw new Error(`entry.png is ${facts.width}x${facts.height}; need exactly ${SIDE}x${SIDE}`);
}
if (facts.bytes > MAX_BYTES) {
  throw new Error(`entry.png is ${facts.bytes} bytes; the cap is ${MAX_BYTES}`);
}

mkdirSync(destDir, { recursive: true });
copyFileSync(source, dest);
