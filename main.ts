// Boost X daily entry (2026-12-27): validate POSTS.json from the bot
// directory, then copy its raw bytes unchanged to the output directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// https://x.com/<handle>/status/<id> (twitter.com also accepted)
const postUrlPattern =
  /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/(\d+)\/?$/;

let raw: Buffer;
try {
  raw = readFileSync(join(botDir, "POSTS.json"));
} catch {
  fail(`could not read POSTS.json from ${botDir}`);
}

if (raw.toString("utf8").trim().length === 0) {
  fail("POSTS.json is empty");
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object with a "posts" array');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('"posts" must be an array of 1 to 4 post URLs');
}

const seenIds = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") fail('every entry in "posts" must be a string URL');
  const match = postUrlPattern.exec(post);
  if (!match) fail(`not a valid X post URL: ${post}`);
  if (seenIds.has(match[1])) fail(`duplicate status id: ${match[1]}`);
  seenIds.add(match[1]);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
} catch {
  fail(`could not write POSTS.json to ${outputDir}`);
}
