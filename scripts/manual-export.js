#!/usr/bin/env node
/**
 * Manual export — replicates what `next build`'s `output: 'export'` step
 * should do when it stalls at "Collecting build traces".
 *
 * For each prerendered page at `.next/server/pages/<name>.html`, write
 * `out/<slug>/index.html` (matching the trailingSlash: true routing).
 * Then copy `.next/static/` → `out/_next/static/` and `public/*` → `out/`.
 *
 * Usage: node scripts/manual-export.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NEXT_PAGES_DIR = path.join(ROOT, '.next', 'server', 'pages');
const NEXT_STATIC_DIR = path.join(ROOT, '.next', 'static');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_DIR = path.join(ROOT, 'out');

function rmrf(p) {
    if (!fs.existsSync(p)) return;
    fs.rmSync(p, { recursive: true, force: true });
}
function copyRecursive(src, dst) {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    const stat = fs.statSync(src);
    if (stat.isDirectory()) {
        fs.mkdirSync(dst, { recursive: true });
        for (const entry of fs.readdirSync(src)) {
            copyRecursive(path.join(src, entry), path.join(dst, entry));
        }
    } else {
        fs.copyFileSync(src, dst);
    }
}

// 1. Clear & recreate out/
console.log('[manual-export] clearing out/');
rmrf(OUT_DIR);
fs.mkdirSync(OUT_DIR, { recursive: true });

// 2. For each .next/server/pages/<name>.html, write out/<slug>/index.html
if (!fs.existsSync(NEXT_PAGES_DIR)) {
    console.error('[manual-export] FATAL: .next/server/pages/ does not exist');
    process.exit(1);
}
const pages = fs
    .readdirSync(NEXT_PAGES_DIR)
    .filter((f) => f.endsWith('.html') && !f.startsWith('_'));
console.log(`[manual-export] found ${pages.length} prerendered pages`);
let written = 0;
for (const file of pages) {
    const stem = file.replace(/\.html$/, '');
    // Map to URL slug. Next.js with [[...slug]] + trailingSlash uses page metadata,
    // but for the catch-all pages, the prerendered file is named after the URL.
    // For top-level pages like `blog-improved.html`, slug = 'blog-improved'.
    // For nested like `blog/first-year...html`, slug = 'blog/first-year...'.
    let outPath;
    if (file === 'index.html') {
        outPath = path.join(OUT_DIR, 'index.html');
    } else if (file === '404.html' || file === '500.html') {
        // 404 handled by public/404.html (overwritten by postbuild). 500 is fallback.
        outPath = path.join(OUT_DIR, '500.html');
        fs.copyFileSync(path.join(NEXT_PAGES_DIR, file), outPath);
        console.log(`  ${file} -> 500.html`);
        written++;
        continue;
    } else {
        outPath = path.join(OUT_DIR, stem, 'index.html');
    }
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.copyFileSync(path.join(NEXT_PAGES_DIR, file), outPath);
    console.log(`  ${file} -> ${path.relative(OUT_DIR, outPath)}`);
    written++;
}
console.log(`[manual-export] wrote ${written} HTML pages`);

// 3. Copy .next/static -> out/_next/static
if (fs.existsSync(NEXT_STATIC_DIR)) {
    console.log('[manual-export] copying .next/static/ -> out/_next/static/');
    copyRecursive(NEXT_STATIC_DIR, path.join(OUT_DIR, '_next', 'static'));
}

// 4. Copy public/* -> out/*
if (fs.existsSync(PUBLIC_DIR)) {
    console.log('[manual-export] copying public/* -> out/');
    for (const entry of fs.readdirSync(PUBLIC_DIR)) {
        const src = path.join(PUBLIC_DIR, entry);
        const dst = path.join(OUT_DIR, entry);
        // Skip the leading-dot files that Next.js auto-handles (like .well-known/,
        // .gitignore, etc.). We DO want .well-known though.
        copyRecursive(src, dst);
    }
}

// 5. Copy platform files (_headers, _redirects, 404.html) like postbuild does
const PLATFORM_FILES = ['_redirects', '_headers', '404.html'];
for (const f of PLATFORM_FILES) {
    const src = path.join(PUBLIC_DIR, f);
    const dst = path.join(OUT_DIR, f);
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dst);
        console.log(`[manual-export] copied platform file: ${f}`);
    }
}

console.log('[manual-export] DONE');