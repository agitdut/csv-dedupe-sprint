// Emits the entry text: a complete Node program, main.mjs, that
// deduplicates CSV rows in one pass. The text is the entry; this
// file only writes it to /output/entry.txt, byte for byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs - deduplicate CSV rows in one fast pass.
// Usage: node main.mjs /input/<id>.in /output/<id>.out
import { readFileSync, writeFileSync } from "node:fs";

const [inputPath, outputPath] = process.argv.slice(2);
const lines = readFileSync(inputPath, "utf8").split("\\n");

// A single trailing empty line (the final newline) is not a row.
if (lines[lines.length - 1] === "") lines.pop();
if (!lines.length) { writeFileSync(outputPath, ""); process.exit(0); }

const clean = (line) => (line.endsWith("\\r") ? line.slice(0, -1) : line);
const [header, ...rows] = lines;

// One Set lookup per data row: O(n), no re-scanning. Rows are kept
// only at first occurrence, compared whole; header out once, unchanged.
const seen = new Set();
const kept = [clean(header)];
for (const raw of rows) {
  const row = clean(raw); // tolerate CRLF endings
  if (!seen.has(row)) {
    seen.add(row);
    kept.push(row);
  }
}

writeFileSync(outputPath, kept.join("\\n") + "\\n");
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", entry);
