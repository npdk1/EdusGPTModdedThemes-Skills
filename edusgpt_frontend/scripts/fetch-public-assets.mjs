import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(await readFile(join(root, "asset-lock.json"), "utf8"));
const base = new URL(process.env.EDUSGPT_ASSET_BASE || manifest.base);
const local = base.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(base.hostname);
if (!(base.protocol === "https:" || local) || base.username || base.password || base.search || base.hash) {
  throw new Error("Use an HTTPS asset mirror or a local HTTP server.");
}
if (!base.pathname.endsWith("/")) base.pathname += "/";

const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const matches = (bytes, entry) => bytes.length === entry.bytes && hash(bytes) === entry.sha256;
const paths = new Set();
for (const entry of manifest.assets) {
  const safe = entry.path?.split("/").every(part => /^[\w.-]+$/.test(part) && part !== "." && part !== "..");
  if (!safe || !Number.isSafeInteger(entry.bytes) || entry.bytes < 1 ||
      !/^[0-9a-f]{64}$/.test(entry.sha256) || paths.has(entry.path)) {
    throw new Error("Malformed asset lock.");
  }
  paths.add(entry.path);
}

async function materialize(entry) {
  const file = join(root, "public", entry.path);
  const existing = await readFile(file).catch(error => {
    if (error.code === "ENOENT") return null;
    throw error;
  });
  if (existing && matches(existing, entry)) return false;

  let failure;
  for (const delay of [0, 250, 1000]) {
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    try {
      const response = await fetch(new URL(entry.path, base), {
        redirect: "error",
        signal: AbortSignal.timeout(25000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      if (!matches(bytes, entry)) throw new Error("Content does not match asset lock");
      await mkdir(dirname(file), { recursive: true });
      const temporary = `${file}.${randomUUID()}.tmp`;
      try {
        await writeFile(temporary, bytes);
        await rename(temporary, file);
      } finally {
        await rm(temporary, { force: true });
      }
      return true;
    } catch (error) {
      failure = error;
    }
  }
  throw failure;
}

let cursor = 0;
let verified = 0;
let downloaded = 0;
const failures = [];
async function worker() {
  while (cursor < manifest.assets.length) {
    const entry = manifest.assets[cursor++];
    try {
      if (await materialize(entry)) downloaded++;
      verified++;
      if (verified % 500 === 0) console.log(`${verified}/${manifest.assets.length} assets verified`);
    } catch (error) {
      failures.push(`${entry.path}: ${error.message}`);
    }
  }
}

await Promise.all(Array.from({ length: 8 }, worker));
console.log(`${verified}/${manifest.assets.length} verified, ${downloaded} downloaded`);
if (failures.length) {
  for (const failure of failures.slice(0, 12)) console.error(failure);
  throw new Error(`${failures.length} assets failed to verify`);
}
