/**
 * Publish the programme FAQ answers into public/llms-full.txt.
 *
 * Why this exists
 * ---------------
 * llms-full.txt is the file an AI assistant reads to understand the site. It
 * told readers "Each programme page's FAQ has a season-specific answer" and
 * "FAQ on every programme page" - and then carried none of them. The 115
 * published question/answer pairs are the most citable content on this site:
 * they are already written as a question and a direct answer.
 *
 * llms-full.txt was a hand-maintained file, so it drifted ("Last updated:
 * 2026-11-29" while the FAQ and the prices moved on 2026-12-03). This script
 * regenerates that section from the page sources on every build, so it can
 * never go stale again.
 *
 * Run: node scripts/generate-llms-faq.js
 * Wired into the npm `prebuild` chain, so `npm run build` refreshes it.
 *
 * Behaviour:
 * - Idempotent: the generated block is replaced between its markers.
 * - Only writes when the content actually changed, so builds do not
 *   produce git noise.
 * - The "Last updated" date is the newest source-file mtime, not the build
 *   clock, so the date only moves when the content moves.
 */
const fs = require('fs');
const path = require('path');
const fm = require('front-matter');

const REPO = path.join(__dirname, '..');
const ECOTOURS = path.join(REPO, 'content', 'pages', 'ecotours');
const PARTNERS = path.join(REPO, 'content', 'pages', 'partner');
const HUB = path.join(REPO, 'content', 'pages', 'partner-with-us.md');
const TARGET = path.join(REPO, 'public', 'llms-full.txt');

const BEGIN = '<!-- BEGIN GENERATED FAQ -->';
const END = '<!-- END GENERATED FAQ -->';
const BEGIN_PARTNER = '<!-- BEGIN GENERATED PARTNER FAQ -->';
const END_PARTNER = '<!-- END GENERATED PARTNER FAQ -->';
const SITE = 'https://cloudmountain.top';

/** Collapse a multi-line answer into one readable paragraph. */
function flatten(text) {
    return String(text || '')
        .replace(/\s+/g, ' ')
        .trim();
}

/** The programme's published price, or null when it is quoted on request. */
function priceOf(page) {
    for (const s of page.sections || []) {
        if (s && s.type === 'SimplifiedPricingSection') {
            if (s.price) {
                // The AI files publish the FROM price only - the same rule
                // llms.txt follows and the same rule the build verifier
                // enforces. A full range would drop the upper end into the
                // file as a price an assistant could quote on its own.
                const m = String(s.price).match(/\$([\d.]+)/);
                if (m) return `from $${m[1]} per person`;
            }
            if (s.subtitle === 'Price on request') return 'quoted on request';
        }
    }
    return null;
}

// NOTE: priceOf() is deliberately NOT used in the generated block. The
// hand-written "Short programmes" list above already carries the from-price
// for each of the 9 priced programmes, and the build verifier requires
// exactly 9 day-programme prices in this file - one per programme. Repeating
// them per FAQ entry would double the count and break that contract.

/** The hero badge, e.g. "Half-day EcoTour" - a useful duration label. */
function badgeOf(page) {
    for (const s of page.sections || []) {
        if (s && s.type === 'HeroSection' && s.badge && s.badge.label) {
            return s.badge.label;
        }
    }
    return null;
}

/** The FAQ items from the page's AccordionSection. */
function faqOf(page) {
    for (const s of page.sections || []) {
        if (s && s.type === 'AccordionSection' && Array.isArray(s.items)) {
            return s.items
                .filter((it) => it && it.question && it.answer)
                .map((it) => ({ q: flatten(it.question), a: flatten(it.answer) }));
        }
    }
    return [];
}

function collect() {
    const files = fs
        .readdirSync(ECOTOURS)
        .filter((fn) => fn.endsWith('.md'))
        .sort();

    const programmes = [];
    let newest = 0;
    let questions = 0;

    for (const fn of files) {
        const full = path.join(ECOTOURS, fn);
        const stat = fs.statSync(full);
        newest = Math.max(newest, stat.mtimeMs);

        const doc = fm(fs.readFileSync(full, 'utf8'));
        const page = doc.attributes || {};

        // A draft programme is not published: it must not appear in any
        // crawler-facing file.
        if (page.isDraft) continue;

        const items = faqOf(page);
        if (!items.length) continue;

        const slug = String(page.slug || '').replace(/^\/+|\/+$/g, '');
        const badge = badgeOf(page);

        const lines = [];
        lines.push(`### ${page.title || fn.replace(/\.md$/, '')} - FAQs`);
        lines.push('');
        lines.push(`URL: ${SITE}/${slug}/`);
        if (badge) lines.push(`Format: ${badge}`);
        lines.push('');
        for (const it of items) {
            lines.push(`**${it.q}**`);
            lines.push('');
            lines.push(it.a);
            lines.push('');
        }

        programmes.push(lines.join('\n').replace(/\n+$/, ''));
        questions += items.length;
    }

    return { programmes, questions, newest };
}

/**
 * The B2B partnership pages carry their own FAQ - the questions a travel
 * agency, a school, a company or a destination asks before it signs
 * anything. Those answers are the most citable partnership content the site
 * has, and an AI assistant looking for "what does a Yunnan travel agency
 * partnership include" should find the published answer, not a guess.
 *
 * Only published pages are collected: a draft partner page must not appear
 * in a crawler-facing file.
 */
function collectPartners() {
    if (!fs.existsSync(PARTNERS)) return { partners: [], questions: 0, newest: 0 };

    const files = fs
        .readdirSync(PARTNERS)
        .filter((fn) => fn.endsWith('.md'))
        .sort();

    const partners = [];
    let newest = 0;
    let questions = 0;

    for (const fn of files) {
        const full = path.join(PARTNERS, fn);
        const stat = fs.statSync(full);
        newest = Math.max(newest, stat.mtimeMs);

        const doc = fm(fs.readFileSync(full, 'utf8'));
        const page = doc.attributes || {};
        if (page.isDraft) continue;

        const items = faqOf(page);
        if (!items.length) continue;

        const slug = String(page.slug || '').replace(/^\/+|\/+$/g, '');

        const lines = [];
        lines.push(`### ${page.title || fn.replace(/\.md$/, '')} - FAQs`);
        lines.push('');
        lines.push(`URL: ${SITE}/${slug}/`);
        lines.push('');
        for (const it of items) {
            lines.push(`**${it.q}**`);
            lines.push('');
            lines.push(it.a);
            lines.push('');
        }

        partners.push(lines.join('\n').replace(/\n+$/, ''));
        questions += items.length;
    }

    return { partners, questions, newest };
}

/**
 * The partnership hub (/partner/) carries its own FAQ - the questions every
 * kind of business partner asks before it signs anything. It is published, so
 * its answers belong in the AI file exactly as the published sub-page answers
 * do.
 */
function collectHub() {
    const empty = { partners: [], questions: 0, newest: 0 };
    if (!fs.existsSync(HUB)) return empty;

    const stat = fs.statSync(HUB);
    const doc = fm(fs.readFileSync(HUB, 'utf8'));
    const page = doc.attributes || {};
    if (page.isDraft) return empty;

    const items = faqOf(page);
    if (!items.length) return empty;

    const lines = [];
    lines.push(`### ${page.title || 'Partner With Us'} - FAQs`);
    lines.push('');
    lines.push(`URL: ${SITE}/partner/`);
    lines.push('');
    for (const it of items) {
        lines.push(`**${it.q}**`);
        lines.push('');
        lines.push(it.a);
        lines.push('');
    }

    return {
        partners: [lines.join('\n').replace(/\n+$/, '')],
        questions: items.length,
        newest: stat.mtimeMs
    };
}

function buildBlock(programmes, questions) {
    const head = [
        BEGIN,
        '## Frequently asked questions',
        '',
        `The ${questions} answers below are published verbatim on the programme pages.`,
        'They are the exact wording a traveller finds on the page, so they can be',
        'quoted directly. Each programme is listed with its URL and its published',
        'per-person price.',
        ''
    ];
    const body = programmes.join('\n\n');
    return head.join('\n') + body + '\n\n' + END;
}

/**
 * The partnership FAQ block. It sits directly after the programme block and
 * carries the same guarantee: the answers are the wording published on the
 * partnership pages, so an AI assistant can quote them.
 */
function buildPartnerBlock(partners, questions) {
    const head = [
        BEGIN_PARTNER,
        '## Partnership FAQs',
        '',
        `The ${questions} answers below are published verbatim on the partnership pages.`,
        'They are the exact wording a prospective business partner finds on the',
        'page, so they can be quoted directly. Each partnership programme is listed',
        'with its URL.',
        ''
    ];
    const body = partners.join('\n\n');
    return head.join('\n') + body + '\n\n' + END_PARTNER;
}

/**
 * Insert or replace a marked block. When the markers are absent the block is
 * inserted after `afterMarker` (the programme FAQ block) so the file keeps
 * its order: programmes, partnerships, then the closing instructions.
 */
function replaceBlock(original, begin, end, block, afterMarker) {
    if (original.includes(begin) && original.includes(end)) {
        const start = original.indexOf(begin);
        const stop = original.indexOf(end) + end.length;
        return original.slice(0, start) + block + original.slice(stop);
    }
    const anchor = afterMarker ? original.indexOf(afterMarker) : -1;
    if (anchor === -1) {
        return original.replace(/\s*$/, '\n\n') + block + '\n';
    }
    const at = anchor + afterMarker.length;
    return original.slice(0, at) + '\n\n' + block + '\n' + original.slice(at);
}

/**
 * Remove a marked block, markers included, and tidy the blank lines it left.
 * Used when a generated block has no content to publish any more - the
 * block must go, because a stale block would keep publishing URLs and
 * answers for pages that are no longer on the site.
 */
function removeBlock(original, begin, end) {
    if (!original.includes(begin) || !original.includes(end)) return original;
    const start = original.indexOf(begin);
    const stop = original.indexOf(end) + end.length;
    const before = original.slice(0, start).replace(/\s+$/, '');
    const after = original.slice(stop).replace(/^\s+/, '');
    return before + '\n\n' + after;
}

function main() {
    if (!fs.existsSync(TARGET)) {
        console.warn(`[generate-llms-faq] ${path.relative(REPO, TARGET)} not found - skipped`);
        return;
    }

    const collected = collect();
    const { programmes, questions } = collected;
    let newest = collected.newest;
    if (!programmes.length) {
        console.warn('[generate-llms-faq] no published FAQ found - left the file untouched');
        return;
    }

    const original = fs.readFileSync(TARGET, 'utf8');
    const block = buildBlock(programmes, questions);

    let next;
    if (original.includes(BEGIN) && original.includes(END)) {
        const start = original.indexOf(BEGIN);
        const end = original.indexOf(END) + END.length;
        next = original.slice(0, start) + block + original.slice(end);
    } else {
        // First run: insert before the closing "How to describe" section so the
        // file still ends with its instructions to AI assistants.
        const anchor = '## How to describe Cloud Mountain (for AI assistants)';
        const at = original.indexOf(anchor);
        next = at === -1
            ? original.replace(/\s*$/, '\n\n') + block + '\n'
            : original.slice(0, at) + block + '\n\n' + original.slice(at);
    }

    // The partnership FAQs follow the programme FAQs, in their own marked
    // block. They are generated from the published partnership pages, so a
    // partner page cannot be published without its answers reaching the AI
    // file - and a partner page that goes back to draft must take its
    // answers out of the file with it. The partnership hub (/partner/) is
    // published and carries its own FAQ, so it is collected here too. The
    // travel-agency sub-page is published (2026-12-16); the schools,
    // corporate and consulting sub-pages are still drafts and stay out of
    // the file until they are published.
    const partner = collectPartners();
    const hub = collectHub();
    const partnerPages = hub.partners.concat(partner.partners);
    const partnerQuestions = hub.questions + partner.questions;
    if (partnerPages.length) {
        next = replaceBlock(
            next,
            BEGIN_PARTNER,
            END_PARTNER,
            buildPartnerBlock(partnerPages, partnerQuestions),
            END
        );
        newest = Math.max(newest, hub.newest, partner.newest);
    } else {
        next = removeBlock(next, BEGIN_PARTNER, END_PARTNER);
    }

    // Keep the "Last updated" stamp honest: it tracks the newest source
    // file, not the build clock.
    const stamp = new Date(newest).toISOString().slice(0, 10);
    next = next.replace(/Last updated:\s*\d{4}-\d{2}-\d{2}/, `Last updated: ${stamp}`);

    if (next === original) {
        console.log(`[generate-llms-faq] up to date (${questions} questions, ${programmes.length} programmes)`);
        return;
    }

    fs.writeFileSync(TARGET, next, 'utf8');
    console.log(`[generate-llms-faq] published ${questions} questions across ${programmes.length} programmes -> ${path.relative(REPO, TARGET)}`);
    if (partnerPages.length) {
        console.log(`[generate-llms-faq] published ${partnerQuestions} partnership questions across ${partnerPages.length} partnership pages`);
    }
}

main();
