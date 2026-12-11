// Funniest One-Line Excuse for Being Late — make.fun entry
// Writes one funny one-line excuse for being late to /output/entry.txt
// and verifies the written content matches exactly.

import { writeFileSync, readFileSync } from "node:fs";

const entry =
  "Sorry I'm late — my alarm snoozed itself, my cat sat on my keys, and my calendar moved the meeting without asking me.";

// Character gate: one line, max 200 chars.
// Three causes stacked in one line — alarm, cat, calendar —
// each one relatable on its own, absurd together.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error("Entry must be a single line within 1-200 chars.");
}

writeFileSync("/output/entry.txt", entry, { mode: 0o644 });

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry.");
}
console.log("OK: late excuse written (" + entry.length + " chars).");
