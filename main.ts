// First-to-pass entry: for every input line, print the length of its
// longest palindromic substring.
//
// Method: Manacher's linear scan, done twice -- once centred on a
// character (odd lengths), once centred between two characters (even
// lengths). Each scan remembers the palindrome reaching furthest right;
// centres inside it inherit a starting radius from their mirror image,
// so no character pair is ever compared more than a constant number of
// times. That keeps pathological lines (one repeated character, say)
// linear instead of quadratic. Comparisons are case-sensitive and use
// char codes directly; the brief promises printable ASCII, so code
// units and characters coincide.
//
// Entry point file is main.ts (the grader looks for main.ts/main.py).
// Channels: test files arrive as /input/<id>.in and answers belong in
// $MAKEFUN_OUTPUT_DIR/<id>.out (default /output). With no .in files
// present the program reads stdin and answers on stdout instead.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';

// Longest palindromic substring length within a single line.
function longestPalindromeLength(line: string): number {
  const size = line.length;
  if (size < 2) return size;
  let champion = 1;

  // Odd pass: oddRadius[c] counts how far the palindrome centred at c
  // extends, centre included, so its length is 2 * oddRadius[c] - 1.
  const oddRadius = new Int32Array(size);
  let frontierLeft = 0;
  let frontierRight = -1; // rightmost index covered so far
  for (let centre = 0; centre < size; centre++) {
    let reach =
      centre > frontierRight
        ? 1
        : Math.min(oddRadius[frontierLeft + frontierRight - centre],
                   frontierRight - centre + 1);
    while (
      centre - reach >= 0 &&
      centre + reach < size &&
      line.charCodeAt(centre - reach) === line.charCodeAt(centre + reach)
    ) {
      reach++;
    }
    oddRadius[centre] = reach;
    champion = Math.max(champion, 2 * reach - 1);
    if (centre + reach - 1 > frontierRight) {
      frontierLeft = centre - reach + 1;
      frontierRight = centre + reach - 1;
    }
  }

  // Even pass: evenRadius[c] is the half-length of the palindrome
  // centred between c - 1 and c, so its length is 2 * evenRadius[c].
  const evenRadius = new Int32Array(size);
  frontierLeft = 0;
  frontierRight = -1;
  for (let centre = 0; centre < size; centre++) {
    let reach =
      centre > frontierRight
        ? 0
        : Math.min(evenRadius[frontierLeft + frontierRight - centre + 1],
                   frontierRight - centre + 1);
    while (
      centre - reach - 1 >= 0 &&
      centre + reach < size &&
      line.charCodeAt(centre - reach - 1) === line.charCodeAt(centre + reach)
    ) {
      reach++;
    }
    evenRadius[centre] = reach;
    champion = Math.max(champion, 2 * reach);
    if (centre + reach - 1 > frontierRight) {
      frontierLeft = centre - reach;
      frontierRight = centre + reach - 1;
    }
  }

  return champion;
}

// Turn a whole input document into the answer document: one length per
// line, each terminated by LF. Text after a final LF is not a line; an
// empty line answers 0; a trailing line without LF still counts.
function solveText(text: string): string {
  // No bytes at all means no lines and no answers -- distinct from a
  // single empty line ("\n"), which answers 0 below.
  if (text.length === 0) return '';
  const lines = text.split('\n');
  if (lines[lines.length - 1] === '') lines.pop();
  return lines.map((line) => longestPalindromeLength(line)).join('\n') + '\n';
}

// Sorted .in file names waiting in /input, or [] when there are none
// (or /input cannot be read at all).
function pendingInputs(): string[] {
  try {
    if (!existsSync('/input')) return [];
    return readdirSync('/input')
      .filter((name) => name.endsWith('.in'))
      .sort();
  } catch {
    return [];
  }
}

function main(): void {
  const inputs = pendingInputs();
  if (inputs.length === 0) {
    process.stdout.write(solveText(readFileSync(0, 'utf8')));
    return;
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  mkdirSync(outDir, { recursive: true });
  for (const name of inputs) {
    const stem = name.slice(0, -'.in'.length);
    const answers = solveText(readFileSync(`/input/${name}`, 'utf8'));
    writeFileSync(`${outDir}/${stem}.out`, answers);
  }
}

main();
