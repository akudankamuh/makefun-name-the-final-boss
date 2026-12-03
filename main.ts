// main.ts — make.fun program/v1 entry: Name the Final Boss.
// Prints the boss's name to stdout and writes it to entry.txt,
// answer.txt and output.txt inside MAKEFUN_OUTPUT_DIR
// (default /output). Deterministic: no input, no network.
const fs = require("node:fs");
const path = require("node:path");

// The final boss's name, kept as two named fragments:
// his given name and his title, joined with a comma below.
const NAME_PARTS = ["MALAKOR", "DEVOURER OF SAVE FILES"];
const NAME_SEPARATOR = ", ";

// Assemble the one-line entry text from its fragments.
const TEXT = NAME_PARTS.join(NAME_SEPARATOR);

// Where the entry files go, and the names they are written under.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const FILE_NAMES = ["entry.txt", "answer.txt", "output.txt"];

// Write the entry line into each output file, then print it.
try {
  fs.mkdirSync(outDir, { recursive: true });
  for (const name of FILE_NAMES) {
    fs.writeFileSync(path.join(outDir, name), TEXT + "\n");
  }
} catch (err) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");
