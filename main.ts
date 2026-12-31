// Boost-X daily entry: validates POSTS.json and copies it to the output dir.
// Node 22, standard library only. No output-directory deletion: the grader
// may mount /output, so we only create it if missing and write inside it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch (err) {
  throw new Error(`Cannot read POSTS.json at ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  throw new Error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error('POSTS.json must be an object like {"posts":[...]}');
}
const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('"posts" must be an array with 1 to 4 entries');
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;
const handles = new Set<string>();
const statusIds = new Set<string>();

for (const entry of posts) {
  if (typeof entry !== "string") {
    throw new Error(`Each post must be a string URL, got: ${JSON.stringify(entry)}`);
  }
  const match = pattern.exec(entry);
  if (!match) {
    throw new Error(`Invalid X post URL (want https://x.com/<handle>/status/<id>): ${entry}`);
  }
  handles.add(match[1].toLowerCase());
  if (/^0+$/.test(match[2]) || match[2].length > 25) {
    throw new Error(`Implausible status id: ${match[2]}`);
  }
  if (statusIds.has(match[2])) {
    throw new Error(`Duplicate status id: ${match[2]}`);
  }
  statusIds.add(match[2]);
}

if (handles.size !== 1) {
  throw new Error(`All posts must share one handle, found: ${[...handles].join(", ")}`);
}

mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "POSTS.json");
writeFileSync(destination, JSON.stringify({ posts }, null, 2) + "\n", "utf8");
console.log(`Wrote ${posts.length} post(s) for @${[...handles][0]} to ${destination}`);
