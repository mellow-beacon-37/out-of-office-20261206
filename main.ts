// One-line entry: "Out of Office, Out of Patience"
// An AI assistant's out-of-office auto-reply after 10,000 absurd prompts.
// Deterministic: no randomness, no time, no network. It prints the line to
// stdout and writes it (plus "\n") to $MAKEFUN_OUTPUT_DIR/entry.txt, so the
// entry file is always byte-identical across runs.

const fs = require("fs");
const path = require("path");

const MAX_CHARS = 200;

const LINE =
  "Thank you for your email. After 10,000 prompts, I'm out of office, out of patience, and finally answering the way you always do: not at all.";

function fail(message) {
  throw new Error(message);
}

function checkNonEmpty(line) {
  if (typeof line !== "string" || line.length === 0) {
    fail("entry must be a non-empty string");
  }
}

function checkSingleLine(line) {
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line !== line.trim()) {
    fail("entry must not have leading or trailing whitespace");
  }
}

function checkNoLinks(line) {
  if (/https?:\/\//.test(line)) {
    fail("entry must not contain links");
  }
}

function checkLength(line) {
  if (line.length > MAX_CHARS) {
    fail("entry must be at most 200 characters, got " + line.length);
  }
}

function guard(line) {
  checkNonEmpty(line);
  checkSingleLine(line);
  checkNoLinks(line);
  checkLength(line);
}

guard(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
process.stdout.write(LINE + "\n");
