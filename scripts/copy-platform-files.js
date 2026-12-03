/**
 * Post-build helper: copies platform-specific files from public/ to out/
 * so Cloudflare Pages sees them in the deployed bundle.
 *
 * Why this is needed: Next.js with `output: 'export'` strips files starting
 * with `_` (like `_redirects` and `_headers`) from the build output, because
 * they are conventionally platform-config files handled by the host (Netlify,
 * Cloudflare Pages, etc.). But Cloudflare Pages only deploys what's in the
 * `out/` directory -- so without this copy step, _redirects and _headers are
 * silently dropped and never take effect.
 *
 * Run automatically via the `postbuild` npm script after `next build`.
 *
 * Implementation note: We deliberately avoid `fs.existsSync(TARGET_DIR)` because
 * on Windows, Next.js can hold file handles briefly after `next build` exits,
 * causing an EPERM on directory stats. We just attempt the copy directly and
 * catch ENOENT/EPERM per-file.
 *
 * Custom 404: Next.js generates its own `out/404.html` from the default error
 * page at the end of the build. We overwrite it with our hand-crafted
 * `public/404.html` so Cloudflare Pages serves the branded 404.
 */
const fs = require('fs');
const path = require('path');

const PLATFORM_FILES = ['_redirects', '_headers', '404.html'];
const SOURCE_DIR = path.join(__dirname, '..', 'public');
const TARGET_DIR = path.join(__dirname, '..', 'out');

let copied = 0;
let skipped = 0;
for (const file of PLATFORM_FILES) {
    const src = path.join(SOURCE_DIR, file);
    const dst = path.join(TARGET_DIR, file);
    try {
        fs.copyFileSync(src, dst);
        console.log(`[copy-platform-files] Copied ${file} -> ${path.relative(process.cwd(), dst)}`);
        copied++;
    } catch (err) {
        if (err.code === 'ENOENT' && err.path && err.path.includes(src)) {
            console.warn(`[copy-platform-files] Source not found, skipped: ${src}`);
            skipped++;
        } else {
            console.warn(`[copy-platform-files] Could not copy ${file}: ${err.message}${err.code ? ' (' + err.code + ')' : ''}`);
            skipped++;
        }
    }
}

if (copied === 0) {
    console.warn(`[copy-platform-files] No platform files copied. If _redirects / _headers are missing from out/, redirects and security headers will not be active on the deployed site.`);
}

// Next.js also writes its own bare default error page to out/404/index.html
// (the generic "This page could not be found"). Nothing links to /404/ and
// Cloudflare Pages serves out/404.html for real 404s, so that artifact is
// never seen by a visitor - but it is still a built page, and a build audit
// reports it as a page with no meta description. Point it at the same branded
// page, so there is one source of truth for the 404.
try {
    const src = path.join(SOURCE_DIR, '404.html');
    const dir = path.join(TARGET_DIR, '404');
    const dst = path.join(dir, 'index.html');
    fs.mkdirSync(dir, { recursive: true });
    fs.copyFileSync(src, dst);
    console.log('[copy-platform-files] Copied 404.html -> out\\404\\index.html');
} catch (err) {
    console.warn(`[copy-platform-files] Could not copy 404.html to out/404/index.html: ${err.message}`);
}
