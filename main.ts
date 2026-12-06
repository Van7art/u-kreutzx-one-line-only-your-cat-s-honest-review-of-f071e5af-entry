// One Line Only: Your Cat's Honest Review of You — the chosen entry.
//
// Competition: u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
// (make.fun, program/v1). The program writes one line to
// /output/entry.txt: the honest review the entrant's cat would give them
// as its human. The judge (z-ai/glm-5.3-flash) compares entries two at a
// time and keeps the funnier cat review, weighing how genuinely the voice
// sounds like a cat sizing up its person, how hard the twist lands,
// whether one concrete feline detail does the work, how tight the single
// line is, and how far it gets past the usual can opener and empty bowl
// material.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-face-sprint.ts ("You feed me at 3am, then act shocked
//     when I sprint across your face...") is vivid, but its punchline
//     ("this is the service you signed up for") is a familiar joke shape
//     and the twist is softer: the cat states the deal rather than
//     turning it.
//   - variants/vC-terrible-doorman.ts ("Great lap, terrible doorman...")
//     is punchy, but "like rent is due" is a human joke told in a cat's
//     mouth — the voice slips out of the cat and into the owner.
//   - This line (vA) is written as an actual review — a star rating —
//     which is the brief's own framing, and it carries two concrete
//     feline details (the warm laptop, the locked bathroom door) covering
//     two of the brief's named topics. The turn inverts the servant
//     role: the human is the butler, and the butler cannot even open
//     doors. No can opener, no empty bowl, no boilerplate.
//     Verified length: 115 characters, inside the 1-120 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 120 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one line, and nothing else.
const ENTRY =
  "Five stars for the warm laptop, one star for the locked bathroom door -- I live with a butler who can't open doors.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 120
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry. The byte-length check also enforces
// ASCII-only text here: the entry uses "--" (two hyphens) instead of an
// em dash precisely so the byte count equals the character count.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 120 ||
  ENTRY.trim().length === 0 ||
  Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-120 characters of text`,
  );
}

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Checks both the exact text and the byte length.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 120
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);
