// One-line entry: "Out of Office, Out of Patience"
// An AI assistant's out-of-office auto-reply after 10,000 absurd prompts.
// Deterministic: no randomness, no time, no network. Prints the line to
// stdout and writes it (plus "\n") to $MAKEFUN_OUTPUT_DIR/entry.txt.

const fs = require("fs");
const path = require("path");

const LINE =
  "Thank you for your email. After 10,000 prompts, I'm out of office, out of patience, and finally answering the way you always do: not at all.";

function guard(line) {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("entry must be a non-empty string");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/https?:\/\//.test(line)) {
    throw new Error("entry must not contain links");
  }
  if (line.length > 200) {
    throw new Error("entry must be at most 200 characters, got " + line.length);
  }
}

guard(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
process.stdout.write(LINE + "\n");
