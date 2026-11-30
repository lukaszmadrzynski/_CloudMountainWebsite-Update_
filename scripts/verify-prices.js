#!/usr/bin/env node
/**
 * Price consistency check.
 *
 * The pricing split (2026-11-29) publishes a per-person price for the nine
 * half-day and one-day programmes. The price lives in the tour page YAML, and
 * the same number is repeated in a few other places: the catalogue cards, the
 * home cards, the home meta description, the two AI files, and a FAQ answer.
 * Those copies are hand-written, so this check fails if any of them drifts.
 *
 *   npm run verify:prices
 *
 * Exit code 1 lists every mismatch.
 */
const fs = require('fs');
const path = require('path');
const fm = require('front-matter');

const ROOT = path.join(__dirname, '..');
const PAGES = path.join(ROOT, 'content', 'pages');
const TOURS = path.join(PAGES, 'ecotours');
const PUBLIC = path.join(ROOT, 'public');

const failures = [];
const notes = [];

function fail(msg) {
  failures.push(msg);
}
function read(file) {
  return fs.readFileSync(file, 'utf8');
}
function loadPage(file) {
  return fm(read(file)).attributes;
}
function tourFiles() {
  return fs
    .readdirSync(TOURS)
    .filter((f) => f.endsWith('.md'))
    .map((f) => path.join(TOURS, f));
}
function sectionOf(attrs, type) {
  return (attrs.sections || []).find((s) => s && s.type === type);
}
function numbers(text) {
  return (String(text || '').match(/\d+/g) || []).map(Number);
}
function priceSet(text) {
  return new Set((String(text || '').match(/\$[0-9]+/g) || []));
}
function priceNums(set) {
  return [...set].map((s) => Number(s.replace('$', '')));
}
function cardUrl(item) {
  if (item && typeof item.url === 'string') return item.url;
  const actions = item && Array.isArray(item.actions) ? item.actions : [];
  for (const a of actions) {
    if (a && typeof a.url === 'string') return a.url;
  }
  return null;
}
function slugOfUrl(url) {
  if (!url) return null;
  return String(url).replace(/^https?:\/\/[^/]+/, '').split('?')[0].replace(/\/$/, '');
}

// ---------------------------------------------------------------------------
// 1. The tour pages: the price block is the source of truth
// ---------------------------------------------------------------------------
const tours = new Map(); // slug -> { file, from, max, note, ladder, priced }

for (const file of tourFiles()) {
  const attrs = loadPage(file);
  const slug = attrs.slug;
  const name = path.basename(file);
  if (!slug) {
    fail(`${name}: no slug`);
    continue;
  }
  const pricing = sectionOf(attrs, 'SimplifiedPricingSection');
  if (!pricing) {
    fail(`${name}: no SimplifiedPricingSection`);
    continue;
  }
  const price = pricing.price;
  const note = pricing.priceNote || '';
  const label = pricing.priceLabel || '';
  const ladder = priceSet(note);
  const ladderNums = priceNums(ladder);

  if (price) {
    const priceNums = numbers(price);
    if (priceNums.length < 2) {
      fail(`${name}: price "${price}" should carry a range (from–to)`);
    }
    const from = Math.min(...priceNums);
    const to = Math.max(...priceNums);
    if (!ladder.has(`$${from}`) || !ladder.has(`$${to}`)) {
      fail(
        `${name}: priceNote does not cover the published range ${from}-${to}: ${note}`
      );
    }
    const mid = ladderNums.filter((n) => n !== from && n !== to);
    if (mid.length && mid.some((n) => n < from || n > to)) {
      fail(`${name}: priceNote has a tier outside the published range: ${note}`);
    }
    if (label !== 'per person') {
      fail(`${name}: priceLabel is "${label}", expected "per person"`);
    }
    if (!/solo travellers/i.test(note)) {
      fail(`${name}: priceNote lost the solo-traveller on-request clause`);
    }
    if (pricing.subtitle) {
      fail(`${name}: a priced page must not also say "${pricing.subtitle}"`);
    }
    tours.set(slug, { file: name, from, to, note, priced: true, ladder });
    notes.push(`PRICED  ${slug.padEnd(38)} $${from}-$${to}`);
  } else {
    if (pricing.subtitle !== 'Price on request') {
      fail(
        `${name}: a page with no price must say "Price on request", got "${pricing.subtitle}"`
      );
    }
    if (/\$\d/.test(note) || /\$\d/.test(JSON.stringify(pricing.included || {}))) {
      fail(`${name}: a page with no price must not carry a $ amount`);
    }
    tours.set(slug, { file: name, from: null, to: null, priced: false });
    notes.push(`REQUEST ${slug.padEnd(38)} Price on request`);
  }
}

const pricedSlugs = new Set([...tours.entries()].filter(([, t]) => t.priced).map(([s]) => s));
const requestSlugs = new Set([...tours.entries()].filter(([, t]) => !t.priced).map(([s]) => s));

if (pricedSlugs.size !== 9) {
  fail(`expected 9 priced programmes, found ${pricedSlugs.size}`);
}
if (requestSlugs.size !== 6) {
  fail(`expected 6 on-request programmes, found ${requestSlugs.size}`);
}

// ---------------------------------------------------------------------------
// 2. Cards on the catalogue and the home page carry the same from-price
// ---------------------------------------------------------------------------
function checkCards(file, label) {
  const attrs = loadPage(file);
  let items = [];
  for (const type of ['EcotourFilterSection', 'FeaturedItemsSection']) {
    const sec = sectionOf(attrs, type);
    if (sec) items = items.concat(sec.items || []);
  }
  if (!items.length) {
    fail(`${label}: no card items found`);
    return [];
  }
  const seen = [];
  for (const item of items) {
    const slug = slugOfUrl(cardUrl(item));
    const tour = slug ? tours.get(slug) : null;
    const subtitle = String(item.subtitle || '');
    if (!tour) {
      fail(`${label}: card "${item.title}" does not resolve to a tour page`);
      continue;
    }
    seen.push(slug);
    if (tour.priced) {
      const expected = `from $${tour.from} per person`;
      if (subtitle !== expected) {
        fail(
          `${label}: card "${item.title}" says "${subtitle}", expected "${expected}"`
        );
      }
    } else if (subtitle !== 'Price on request') {
      fail(
        `${label}: card "${item.title}" says "${subtitle}", expected "Price on request"`
      );
    }
  }
  return seen;
}

const catalogueSlugs = checkCards(path.join(PAGES, 'ecotours.md'), 'ecotours.md');
const homeSlugs = checkCards(path.join(PAGES, 'index.md'), 'index.md');

if (catalogueSlugs.length !== 15) {
  fail(`ecotours.md: expected 15 cards, found ${catalogueSlugs.length}`);
}
if (homeSlugs.length !== 3) {
  fail(`index.md: expected 3 cards, found ${homeSlugs.length}`);
}

// ---------------------------------------------------------------------------
// 3. Home meta description carries the same prices as the home cards
// ---------------------------------------------------------------------------
{
  const attrs = loadPage(path.join(PAGES, 'index.md'));
  const meta = String((attrs.seo || {}).metaDescription || '');
  for (const slug of homeSlugs) {
    const tour = tours.get(slug);
    if (!tour || !tour.priced) continue;
    if (!meta.includes(`$${tour.from}`)) {
      fail(`index.md metaDescription does not carry the $${tour.from} from-price`);
    }
  }
  if (/Prices on request/.test(meta)) {
    fail('index.md metaDescription still says "Prices on request"');
  }
}

// ---------------------------------------------------------------------------
// 4. FAQ answers that talk about cost must not contradict the price block
// ---------------------------------------------------------------------------
for (const file of tourFiles()) {
  const attrs = loadPage(file);
  const slug = attrs.slug;
  const tour = tours.get(slug);
  if (!tour) continue;
  for (const sec of attrs.sections || []) {
    if (!sec || sec.type !== 'AccordionSection') continue;
    for (const item of sec.items || []) {
      const question = String(item.question || '');
      const answer = String(item.answer || '');
      if (!/(cost|price|quot)/i.test(question)) continue;
      const mentioned = priceSet(answer);
      if (tour.priced) {
        for (const amount of mentioned) {
          if (!tour.ladder.has(amount)) {
            fail(
              `${tour.file}: FAQ answer mentions ${amount}, which is not in the published ladder`
            );
          }
        }
      } else if (mentioned.size) {
        fail(`${tour.file}: FAQ answer mentions a price on a page with no price`);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 5. The AI files carry the same from-price per programme
// ---------------------------------------------------------------------------
for (const file of ['llms.txt', 'llms-full.txt']) {
  const text = read(path.join(PUBLIC, file));
  const lines = text.split('\n');
  for (const [slug, tour] of tours.entries()) {
    const needle = `cloudmountain.top${slug}`;
    const matching = lines.filter((l) => l.includes(needle));
    if (!matching.length) {
      fail(`${file}: no entry for ${slug}`);
      continue;
    }
    if (tour.priced) {
      if (!matching.some((l) => l.includes(`from $${tour.from} per person`))) {
        fail(`${file}: ${slug} does not carry "from $${tour.from} per person"`);
      }
    } else if (matching.some((l) => /\$\d/.test(l))) {
      fail(`${file}: ${slug} carries a price but is a quote-on-request programme`);
    }
  }
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
console.log(notes.join('\n'));
console.log('');
if (failures.length) {
  console.log(`PRICE CHECK FAILED (${failures.length})`);
  failures.forEach((f) => console.log(`  - ${f}`));
  process.exit(1);
}
console.log(
  `PRICE CHECK PASSED — ${pricedSlugs.size} priced programmes, ${requestSlugs.size} on request, all copies consistent`
);
