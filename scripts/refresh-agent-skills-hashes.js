/**
 * Post-build helper: refresh the sha256 values in the Agent Skills Discovery
 * index so they describe the files THIS build produced.
 *
 * Why this is needed: the index at /.well-known/agent-skills/index.json tells an
 * AI agent the sha256 of each machine-readable resource, so the agent can check
 * that what it fetched is what the publisher published. Three of those resources
 * cannot have a stable hash across builds:
 *
 *   - every HTML page carries Next.js' per-build id, so its bytes change on
 *     every build
 *   - sitemap.xml derives its <lastmod> from file mtimes
 *   - llms-full.txt carries a "Last updated" line
 *
 * So hashes computed on one machine (or one build) are wrong on the next
 * deployment, and the live index advertised hashes that did not match the live
 * files - four of six mismatched. Computing them here, after the build, means
 * every deployment publishes an index that matches its own output.
 *
 * The file itself is hand-maintained (the descriptions and the vocabulary are
 * editorial), so the values are patched in place rather than re-serialised: the
 * formatting stays exactly as it was written and only the hashes and the
 * generation date change.
 *
 * Run automatically via the `postbuild` npm script after `next build`.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const PUBLIC_INDEX = path.join(ROOT, 'public', '.well-known', 'agent-skills', 'index.json');
const OUT_INDEX = path.join(ROOT, 'out', '.well-known', 'agent-skills', 'index.json');
const OUT_DIR = path.join(ROOT, 'out');
const ORIGIN = 'https://cloudmountain.top';

/**
 * Map a published URL to the built file that serves it. A directory URL serves
 * its index.html; a file URL serves itself.
 */
function targetFor(url) {
    let p = String(url);
    if (p.startsWith(ORIGIN)) p = p.slice(ORIGIN.length);
    p = p.replace(/^\/+/, '').replace(/\/+$/, '');
    if (!p) return path.join(OUT_DIR, 'index.html');
    const full = path.join(OUT_DIR, ...p.split('/'));
    if (!path.extname(p)) return path.join(full, 'index.html');
    return full;
}

let text;
try {
    text = fs.readFileSync(PUBLIC_INDEX, 'utf8');
} catch (err) {
    console.error(`[refresh-agent-skills] Cannot read ${PUBLIC_INDEX}: ${err.message}`);
    process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
text = text.replace(/"generated":\s*"[^"]*"/, `"generated": "${today}"`);

const entries = Array.from(
    text.matchAll(/"url":\s*"([^"]+)",\s*\n\s*"sha256":\s*"([0-9a-f]{64})"/g)
);

if (entries.length === 0) {
    console.error('[refresh-agent-skills] No url/sha256 pairs found in the index - refusing to write it.');
    process.exit(1);
}

let updated = 0;
let missing = 0;
for (const entry of entries) {
    const url = entry[1];
    const oldHash = entry[2];
    const file = targetFor(url);
    let buf;
    try {
        buf = fs.readFileSync(file);
    } catch (err) {
        console.warn(`[refresh-agent-skills] Built file not found, keeping the old hash: ${path.relative(ROOT, file)}`);
        missing++;
        continue;
    }
    const hash = crypto.createHash('sha256').update(buf).digest('hex');
    if (hash === oldHash) continue;
    text = text.replace(`"sha256": "${oldHash}"`, `"sha256": "${hash}"`);
    console.log(`[refresh-agent-skills] ${url.replace(ORIGIN, '') || '/'}  ${oldHash.slice(0, 12)} -> ${hash.slice(0, 12)}`);
    updated++;
}

// The served copy first, then the repo copy, so the committed file matches the
// last local build and the deployed file matches the deployed build.
try {
    fs.mkdirSync(path.dirname(OUT_INDEX), { recursive: true });
    fs.writeFileSync(OUT_INDEX, text);
    console.log(`[refresh-agent-skills] Wrote ${path.relative(ROOT, OUT_INDEX)}`);
} catch (err) {
    console.warn(`[refresh-agent-skills] Could not write out/: ${err.message}`);
}

try {
    fs.writeFileSync(PUBLIC_INDEX, text);
    console.log(`[refresh-agent-skills] Wrote ${path.relative(ROOT, PUBLIC_INDEX)}`);
} catch (err) {
    console.warn(`[refresh-agent-skills] Could not write public/: ${err.message}`);
}

console.log(`[refresh-agent-skills] ${entries.length} resources, ${updated} hash(es) refreshed, ${missing} missing.`);
