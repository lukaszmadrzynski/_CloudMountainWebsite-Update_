// src/utils/structured-data.js
//
// JSON-LD structured data for AI/LLM discoverability.
//
// LLMs (ChatGPT, Perplexity, Claude, Google AI Overviews) and AI-search engines
// (You.com, Phind, Bing Chat) lean heavily on schema.org JSON-LD to understand
// what a page is, who offers it, what it costs, and what questions it answers.
// Pages without JSON-LD are at a disadvantage for AI recommendations.
//
// Conventions:
//  - All schema is wrapped in @graph so we can put multiple @types on a single
//    page in one <script> tag. Reduces DOM noise vs one script per @type.
//  - Site-wide nodes (Organization, WebSite, LocalBusiness) are emitted on
//    every page so the entity graph is connected from any URL.
//  - Per-page nodes (TouristAttraction, FAQPage, Article, BreadcrumbList) are
//    added on top, based on page type.
//  - All nodes use stable @id URLs (https://cloudmountain.top/#...) so LLM
//    crawlers can deduplicate across pages.
//
// This file is consumed by DefaultBaseLayout (site-wide + per-page) and by
// PostLayout (Article). The function `generateStructuredData(page, site)`
// returns the @graph array; the layout is responsible for serializing it
// into a single <script type="application/ld+json"> tag.

import {
    TRIPADVISOR_REVIEW_COUNT,
    TRIPADVISOR_RATING_VALUE
} from './tripadvisor-reviews';

const SITE_NAME = 'Cloud Mountain';
// Registered legal name of the operating entity (USCC 91530702MAD534D13B).
// "Cloud Mountain" is the brand; this is the name a compliance desk, insurer
// or regulator will look up. The legal name must appear alongside the brand
// everywhere, and the two must match the business licence exactly.
const SITE_LEGAL_NAME_CN = '丽江云山教育咨询有限公司';
const SITE_LEGAL_NAME_EN = 'Lijiang Cloud Mountain Education Consulting Co., Ltd.';
const SITE_LEGAL_NAME = `${SITE_LEGAL_NAME_CN} (${SITE_LEGAL_NAME_EN})`;
const SITE_USCC = '91530702MAD534D13B';
const SITE_URL = 'https://cloudmountain.top';
const LOGO_URL = 'https://cloudmountain.top/images/shared/brand/cm-logo-color.png';

// All verified brand profiles used in sameAs arrays. Edit this list when a
// new official channel is opened. Unknown / unverified URLs are deliberately
// omitted — schema validators reject dead sameAs entries.
const SOCIAL_INSTAGRAM = 'https://www.instagram.com/cloud.mountain.ecotours/';
const SOCIAL_LINKEDIN  = 'https://www.linkedin.com/company/cloud-mountain-sustainability/';
const SOCIAL_YOUTUBE   = 'https://www.youtube.com/channel/UCAXEBGgeC7H_BqcGAE2Z35Q';
const SOCIAL_FACEBOOK  = 'https://www.facebook.com/cloud.mountain.lijiang';
const SOCIAL_X         = 'https://x.com/_CloudMountain_';
const SOCIAL_GITHUB    = 'https://github.com/lukaszmadrzynski';
const TRIPADVISOR_URL  = 'https://www.tripadvisor.com/Attraction_Review-g303783-d17638375-Reviews-Lijiang_Cloud_Mountain_Ecotours-Lijiang_Yunnan.html';

const ORG_ID    = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const BUSINESS_ID = `${SITE_URL}/#business`;
const LUKAS_ID  = `${SITE_URL}/#lukas`;
const LYNNE_ID  = `${SITE_URL}/#lynne`;
const NATUREFORALL_ID = `${SITE_URL}/#natureforall`;

// Lijiang Old Town approximate centroid — used for `geo` and per-tour
// `contentLocation`. Verified against Google Maps.
const LIJIANG_LAT = 26.8721;
const LIJIANG_LON = 100.2254;

// IUCN #NatureForAll — global initiative connecting people with nature via
// storytelling, communications, and partnership programs. Cloud Mountain is
// officially listed as a partner organization (see content/pages/why-us.md
// "Collaboration & Partnerships" section, lines 644-645). The primary URL
// points to the IUCN programme landing page; the knowledge hub is exposed
// via `sameAs` for entity-graph deduplication. Verify the IUCN URL with
// Lukas before relying on it for SEO/AI citation accuracy.
const IUCN_NATUREFORALL_URL = 'https://www.iucn.org/our-work/initiatives/natureforall';
const NATUREFORALL_HUB_URL  = 'https://natureforall.global/';

function getSocialSameAs() {
    // Single source of truth for the brand's verified profile URLs.
    // Used by both Organization and LocalBusiness so the two @graph nodes
    // stay perfectly aligned.
    return [
        SOCIAL_INSTAGRAM,
        SOCIAL_LINKEDIN,
        SOCIAL_YOUTUBE,
        SOCIAL_FACEBOOK,
        SOCIAL_X,
        SOCIAL_GITHUB,
        TRIPADVISOR_URL
    ];
}

// Target keywords for SEO and AI-search discoverability. The head terms
// + mid-tail we want to rank for. Long-tail variations (best time Yunnan,
// tour price, etc.) are answered in FAQPage schema on each tour page.
// Keep in sync with `llms.txt` and `llms-full.txt`.
//
// Spelling variants: many people type "eco tours" (two words) or "eco-tours"
// (hyphenated) instead of "ecotours" (one word). All three forms are
// included so the schema.org keywords field covers every common spelling.
//
// Keyword policy: no "<place> tour guide" phrasing. Cloud Mountain designs
// and interprets programmes — it is not a travel agency and does not sell
// tours — so that wording names a business the site is not. The "<place>
// guide" / "<place> local guide" / "<place> travel guide" forms describe the
// people who interpret the programmes and are kept.
const SITE_KEYWORDS = [
    'Yunnan ecotours', 'Yunnan eco tours', 'Yunnan eco-tours',
    'Yunnan tours', 'Yunnan guide',
    'Yunnan local guide', 'Lijiang tours', 'Lijiang local guide',
    'Shangri-La tours', 'Shangri-La tour', 'Dali tours', 'Kunming tours',
    'small group tours Yunnan', 'sustainable tourism Yunnan',
    'cultural tours Yunnan', 'Yunnan cultural heritage', 'Yunnan birding',
    'Yunnan endemic birding', 'Meili Snow Mountain tour', 'Kawagebo tour',
    'Tiger Leaping Gorge trek', 'Tea Horse Road tour', 'Naxi cultural tour',
    'Naxi heritage tour', 'Tibetan cultural tour Yunnan',
    'Bai cultural tour Dali', 'Jade Dragon Snow Mountain',
    'Yunnan small group travel', 'Yunnan private tour', 'China ecotours',
    'China eco tours', 'Yunnan travel guide', 'best time visit Yunnan',
    'sustainable travel China', 'Yunnan trekking', 'Yunnan hiking',
    'Yunnan 7 day tour',
    // Spelling variants for "ecotour(s)" - singular + hyphenated forms
    'ecotours', 'eco tours', 'eco-tours',
    'ecotour', 'eco tour', 'eco-tour',
    'Yunnan ecotour', 'Yunnan eco tour', 'Yunnan eco-tour',
    'responsible tourism Yunnan'
];

// Strip simple markdown wrappers from a string. Used to turn "**Price:**
// on request" into plain text before stuffing it into schema fields.
function stripMarkdown(s) {
    if (!s) return '';
    return String(s)
        .replace(/\*\*(.+?)\*\*/g, '$1')   // bold
        .replace(/\*(.+?)\*/g, '$1')        // italic
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // [text](url) -> text
        .replace(/`([^`]+)`/g, '$1')        // code
        .replace(/\r/g, '')
        .replace(/\n+/g, ' ')
        .trim();
}

// First sentence of a longer string — used for description fallbacks.
function firstSentence(s, max = 200) {
    if (!s) return '';
    const cleaned = stripMarkdown(s);
    const m = cleaned.match(/^[^.!?]+[.!?]/);
    const out = m ? m[0] : cleaned;
    return out.length > max ? out.slice(0, max - 1) + '…' : out;
}

// Strip HTML tags for plain-text schema fields (e.g. description).
function stripHtml(s) {
    if (!s) return '';
    return String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

// Absolute URL helper. If the input is already absolute, returns as-is.
// Otherwise prefixes with the canonical site URL.
function absoluteUrl(maybePath) {
    if (!maybePath) return null;
    if (/^https?:\/\//i.test(maybePath)) return maybePath;
    if (maybePath.startsWith('/')) return SITE_URL + maybePath;
    return SITE_URL + '/' + maybePath;
}

// ---------------------------------------------------------------------------
// Site-wide nodes (on every page)
// ---------------------------------------------------------------------------

function organizationNode() {
    return {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE_NAME,
        alternateName: SITE_LEGAL_NAME_EN,
        legalName: SITE_LEGAL_NAME_CN,
        url: SITE_URL,
        logo: LOGO_URL,
        description: 'Cloud Mountain (丽江云山教育咨询有限公司, USCC 91530702MAD534D13B) is a content and programme-design company based in Shuhe, Lijiang, Yunnan, China. We design and deliver small-group (2-6 guests) nature and culture programmes across northwest Yunnan: itinerary design, ecology survey methodology, original photography and English-language interpretation. Cloud Mountain is not a travel agency; travel products based on our programmes are contracted and operated by a licensed Yunnan travel agency.',
        keywords: SITE_KEYWORDS.join(', '),
        foundingLocation: 'Lijiang, Yunnan, China',
        areaServed: [
            { '@type': 'Place', name: 'Lijiang, Yunnan, China' },
            { '@type': 'Place', name: 'Shangri-La, Yunnan, China' },
            { '@type': 'Place', name: 'Dali, Yunnan, China' },
            { '@type': 'Place', name: 'Kunming, Yunnan, China' }
        ],
        // Founders as Person nodes — emit them on the Organization's own
        // founder field so the entity graph is anchored from any page.
        founder: [
            { '@id': `${SITE_URL}/#lukas` },
            { '@id': `${SITE_URL}/#lynne` }
        ],
        // Partnership / affiliation declarations. `affiliation` is the
        // schema.org property for partner organizations. For formal
        // membership, also add to `memberOf`. Cloud Mountain is an official
        // partner of the IUCN Task Force on Nature Education and a member
        // of the global #NatureForAll initiative — referenced from
        // content/pages/why-us.md (lines 644-645).
        affiliation: [
            { '@id': NATUREFORALL_ID }
        ],
        sameAs: getSocialSameAs(),
        contactPoint: [
            {
                '@type': 'ContactPoint',
                contactType: 'customer service',
                email: 'lukas@cloudmountain.top',
                availableLanguage: ['English', 'Chinese'],
                areaServed: 'Worldwide'
            },
            {
                '@type': 'ContactPoint',
                contactType: 'sales',
                name: 'Lynne Lyu',
                email: 'lynne@cloudmountain.top',
                telephone: '+86-19813252518',
                availableLanguage: ['English', 'Chinese']
            },
            {
                '@type': 'ContactPoint',
                contactType: 'sales',
                name: 'Lukasz Madrzynski',
                email: 'lukas@cloudmountain.top',
                telephone: '+86-18687958551',
                availableLanguage: ['English']
            }
        ]
    };
}

function websiteNode() {
    return {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'en',
        publisher: { '@id': ORG_ID }
    };
}

function businessNode(site, page) {
    // `site` comes from content/data/site.json, which supplies the single
    // source of truth for TripAdvisor aggregate rating data. If the file
    // is missing the reviews block we fall back to omitting aggregateRating
    // (better than emitting stale numbers).
    const reviews = site?.reviews || null;

    const node = {
        // Variant A: Cloud Mountain holds NO Travel Agency Business Licence, so
        // the entity must not be typed as a TravelAgency. It is a programme
        // design and content company (EducationalOrganization) with a visitor
        // information function (TouristInformationCenter).
        '@type': ['LocalBusiness', 'TouristInformationCenter', 'EducationalOrganization'],
        '@id': BUSINESS_ID,
        name: SITE_NAME,
        alternateName: SITE_LEGAL_NAME,
        legalName: SITE_LEGAL_NAME_CN,
        identifier: SITE_USCC,
        url: SITE_URL,
        image: LOGO_URL,
        logo: LOGO_URL,
        keywords: SITE_KEYWORDS.join(', '),
        description: 'Cloud Mountain designs and delivers small-group nature and culture programmes in Lijiang, Shangri-La and Dali, Yunnan: itinerary design, ecology survey methodology, original photography and English-language interpretation. Cloud Mountain is not a travel agency and does not take payments for travel. Travel products based on our programmes are contracted and operated by a licensed Yunnan travel agency.',
        // No priceRange, no currenciesAccepted, no paymentAccepted: this entity
        // does not sell travel, does not quote a price and does not take money.
        // Those fields were false statements in structured data.
        // Local SEO signal — Google Maps tie-in. Use Lijiang Old Town centroid.
        geo: {
            '@type': 'GeoCoordinates',
            latitude: LIJIANG_LAT,
            longitude: LIJIANG_LON
        },
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Lijiang',
            addressRegion: 'Yunnan',
            addressCountry: 'CN'
        },
        areaServed: [
            { '@type': 'AdministrativeArea', name: 'Yunnan, China' },
            { '@type': 'City', name: 'Lijiang' },
            { '@type': 'City', name: 'Shangri-La' },
            { '@type': 'City', name: 'Dali' },
            { '@type': 'City', name: 'Kunming' }
        ],
        sameAs: getSocialSameAs(),
        founder: [
            { '@id': LUKAS_ID },
            { '@id': LYNNE_ID }
        ],
        parentOrganization: { '@id': ORG_ID }
    };

    // The aggregate rating belongs on pages that actually show reviews, and it
    // must describe exactly the reviews the page shows.
    //
    // The count and the average are DERIVED from the review list the page
    // renders, so the markup can never drift from the visible content. Before
    // this, the rating claimed 19 reviews on 20 of 23 pages - including
    // /book/, /contact-us/, /ecotours/, /partner/ and /why-us/, which
    // show no reviews at all - while every page actually displayed the same 11
    // reviews. A rating on a page that displays none is exactly the kind of
    // thing that earns a structured-data manual action.
    const showsReviews = Array.isArray(page?.sections)
        && page.sections.some((s) => s && s.type === 'TripAdvisorReviews');

    if (showsReviews && reviews) {
        // Single biggest AI-citable trust signal — Perplexity, Claude, and
        // Google AI Overviews all weight `aggregateRating` heavily.
        const shown = TRIPADVISOR_REVIEW_COUNT;
        const total = reviews.total || shown;
        node.aggregateRating = {
            '@type': 'AggregateRating',
            ratingValue: TRIPADVISOR_RATING_VALUE,
            reviewCount: shown,
            bestRating: reviews.bestRating || 5,
            worstRating: reviews.worstRating || 1,
            description: shown >= total
                ? `${reviews.source || 'TripAdvisor'} rating — all ${total} reviews shown on this page`
                : `${reviews.source || 'TripAdvisor'} rating — ${shown} of ${total} reviews shown on this page`,
            url: reviews.url || TRIPADVISOR_URL
        };
    }

    return node;
}

// ---------------------------------------------------------------------------
// Founder Person nodes (Lukasz + Lynne) — emitted on every page so the
// entity graph is anchored from any URL. AI crawlers use these to
// disambiguate the company from similarly named operators and to attribute
// claims (PhD from UNEP-Tongji, 2024 IUCN-CEC Asia Award, etc.).
// ---------------------------------------------------------------------------

function lukasNode() {
    return {
        '@type': 'Person',
        '@id': LUKAS_ID,
        name: 'Lukasz Madrzynski',
        givenName: 'Lukasz',
        familyName: 'Madrzynski',
        jobTitle: 'Co-founder & Nature Immersion Expert',
        worksFor: { '@id': ORG_ID },
        url: `${SITE_URL}/why-us/#meet-the-founders`,
        image: `${SITE_URL}/images/shared/presets/Lukas2.webp`,
        description: 'Co-founder of Cloud Mountain. PhD researcher at UNEP-Tongji Institute of Environment for Sustainable Development. Bachelor of Chinese Studies, Warsaw University. Member of the IUCN Commission on Education and Communication. Heritage Conservation Practitioner at UNESCO-WHITRAP. Senior Consultant at Lijiang Conservation and Development Association. 2024 IUCN-CEC Asia Award winner.',
        knowsAbout: [
            'Yunnan biodiversity',
            'Naxi cultural heritage',
            'Tiger Leaping Gorge ecology',
            'Sustainable tourism',
            'Meili Snow Mountain / Kawagebo',
            'UNESCO World Heritage conservation'
        ],
        knowsLanguage: ['en', 'pl', 'zh'],
        alumniOf: [
            { '@type': 'EducationalOrganization', name: 'UNEP-Tongji Institute of Environment for Sustainable Development', sameAs: 'https://unep-tongji.org/' },
            { '@type': 'EducationalOrganization', name: 'Warsaw University' }
        ],
        memberOf: [
            { '@type': 'Organization', name: 'IUCN Commission on Education and Communication', sameAs: 'https://www.iucn.org/commissions/commission-on-education-and-communication' },
            { '@type': 'Organization', name: 'UNESCO WHITRAP' }
        ],
        award: ['2024 IUCN-CEC Asia Award'],
        nationality: { '@type': 'Country', name: 'Poland' },
        sameAs: [
            'https://www.linkedin.com/in/lukaszmadrzynski/',
            'https://www.iucn.org/commissions/commission-on-education-and-communication',
            SOCIAL_GITHUB
        ]
    };
}

function lynneNode() {
    return {
        '@type': 'Person',
        '@id': LYNNE_ID,
        name: 'Lynne Lyu',
        givenName: 'Lynne',
        familyName: 'Lyu',
        jobTitle: 'Co-founder & Culture Immersion Expert',
        worksFor: { '@id': ORG_ID },
        url: `${SITE_URL}/why-us/#meet-the-founders`,
        image: `${SITE_URL}/images/shared/presets/Lynne2.webp`,
        description: 'Co-founder of Cloud Mountain. Deputy General Secretary at Lijiang Conservation and Development Association. Deputy Chief Editor of Lijiang Wenhai Ecotourism Guidebook and Lijiang Laojun Mountains Climate Change Brochure. Bachelor of Arts in Art Design (Anqing Normal University). Founder of Lynne玲 Art Studio.',
        knowsAbout: [
            'Naxi culture and Dongba pictographs',
            'Lijiang Old Town UNESCO heritage',
            'Wenhai wetlands conservation',
            'Sustainable tourism',
            'Yunnan cultural preservation'
        ],
        knowsLanguage: ['en', 'zh'],
        memberOf: [
            { '@type': 'Organization', name: 'Lijiang Conservation and Development Association' }
        ],
        nationality: { '@type': 'Country', name: 'China' }
        // No sameAs — Lynne does not currently maintain a public LinkedIn
        // presence (verified 2026-09-17). Don't fabricate; an empty array
        // would just add noise to the entity graph.
    };
}

// IUCN #NatureForAll — emitted on every page so AI agents can corroborate
// the partnership directly from the entity graph. The text on
// content/pages/why-us.md:644-645 declares Cloud Mountain "an official
// partner of the IUCN Task Force on Nature Education and a member of the
// global #natureforall initiative". This node makes that statement
// machine-readable.
function natureForAllNode() {
    return {
        '@type': ['Organization', 'NGO'],
        '@id': NATUREFORALL_ID,
        name: 'IUCN #NatureForAll',
        alternateName: 'NatureForAll',
        url: IUCN_NATUREFORALL_URL,
        description: 'IUCN global initiative connecting people with nature through storytelling, communications, and partnership programs. Cloud Mountain is an official partner organization of the IUCN Task Force on Nature Education and a member of the global #NatureForAll initiative.',
        parentOrganization: {
            '@type': 'Organization',
            name: 'International Union for Conservation of Nature (IUCN)',
            url: 'https://www.iucn.org/'
        },
        keywords: 'nature conservation, IUCN, #NatureForAll, education for nature, partnerships',
        sameAs: [
            NATUREFORALL_HUB_URL,
            IUCN_NATUREFORALL_URL,
            'https://twitter.com/hashtag/NatureForAll'
        ]
    };
}

// ---------------------------------------------------------------------------
// Per-page nodes
// ---------------------------------------------------------------------------

// BreadcrumbList — derives crumbs from page.urlPath + site header.
function breadcrumbNode(page) {
    const urlPath = page.__metadata?.urlPath || '/';
    if (urlPath === '/') return null;
    const items = [
        {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL + '/'
        }
    ];
    const segments = urlPath.split('/').filter(Boolean);
    let acc = '';
    segments.forEach((seg, i) => {
        acc += '/' + seg;
        const isLast = i === segments.length - 1;
        let label = seg
            .split('-')
            .map(w => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ');
        let item = SITE_URL + acc + '/';

        // The partner subpages live under /partner/<type>/ and the hub
        // page itself is /partner/. The label is set by hand because the
        // slug-derived "Partner" reads worse than the page title.
        if (i === 0 && seg === 'partner') {
            label = 'Partner With Us';
            item = SITE_URL + '/partner/';
        }
        // A page may name its own last crumb ("Travel Agency Partnership"
        // reads better than the slug-derived "Travel Agencies").
        if (isLast && page.breadcrumbLabel) {
            label = page.breadcrumbLabel;
        }

        // The brand word is "EcoTour" (capital T). The slugs are lower-case, so
        // a slug-derived crumb needs the same correction the copy gets.
        label = label.replace(/\bEcotour(s?)\b/g, 'EcoTour$1');

        items.push({
            '@type': 'ListItem',
            position: i + 2,
            name: label,
            item
        });
    });
    return {
        '@type': 'BreadcrumbList',
        itemListElement: items
    };
}
// WebPage — generic fallback for any page that doesn't get a richer type.
function webPageNode(page) {
    const urlPath = page.__metadata?.urlPath || '/';
    return {
        '@type': 'WebPage',
        '@id': SITE_URL + urlPath + '/#webpage',
        url: SITE_URL + urlPath + '/',
        name: page.title,
        description: page.seo?.metaDescription || firstSentence(stripMarkdown(page.text || '')),
        inLanguage: 'en',
        keywords: SITE_KEYWORDS.join(', '),
        isPartOf: { '@id': WEBSITE_ID },
        publisher: { '@id': ORG_ID }
    };
}

// Find first section of a given modelName
function findSection(page, modelName) {
    return (page.sections || []).find(s => s.__metadata?.modelName === modelName);
}

// Find first FeaturedItem that has a hero image — for Tour schema image.
function findHeroImage(page) {
    const hero = findSection(page, 'HeroSection');
    if (hero?.media?.url) return absoluteUrl(hero.media.url);
    if (page.featuredImage?.url) return absoluteUrl(page.featuredImage.url);
    return null;
}

// The audience a programme is actually for.
//
// The list used to be the same four values on every page - "Nature tourists,
// Cultural tourists, Adventure tourists, Bird watchers" - even on the Old
// Town walk, where none of them is the reason anyone goes. It now comes from
// the page's own `touristType` frontmatter field, so each programme names the
// people it is really for. The shared list is kept as the fallback for a page
// that has not set one.
const DEFAULT_TOURIST_TYPES = [
    'Nature tourists',
    'Cultural tourists',
    'Adventure tourists',
    'Bird watchers'
];

function touristTypesFor(page) {
    const own = page?.touristType;
    if (Array.isArray(own)) {
        const list = own
            .map(v => String(v).trim())
            .filter(Boolean);
        if (list.length) return list;
    }
    return DEFAULT_TOURIST_TYPES;
}

// The day-by-day plan, read off the page's own ItinerarySection.
//
// schema.org's `itinerary` on a Tour is an ItemList whose items are
// TouristAttraction stops - the shape AI engines quote when they answer
// "what does the trip actually look like". Nothing is invented here: the
// names and the descriptions are the itinerary the visitor already reads on
// the page.
function extractItinerary(page) {
    const sec = findSection(page, 'ItinerarySection');
    if (!sec || !Array.isArray(sec.days)) return null;

    const items = [];
    sec.days.forEach((day, i) => {
        const title = stripMarkdown(day?.title || '');
        const dayLabel = (day?.day !== undefined && day?.day !== null)
            ? String(day.day).trim()
            : '';

        const parts = [];
        const slots = Array.isArray(day?.schedule) ? day.schedule : [];
        slots.forEach(slot => {
            const period = stripMarkdown(slot?.period || '');
            const activities = (Array.isArray(slot?.activities) ? slot.activities : [])
                .map(a => stripMarkdown(String(a)))
                .filter(Boolean)
                .join(' ');
            if (period && activities) parts.push(`${period}: ${activities}`);
            else if (activities) parts.push(activities);
            else if (period) parts.push(period);
        });
        const description = parts.join(' ');

        if (!title && !description) return;

        // A numbered day is a step in the journey ("Day 3: Shibaoshan ...");
        // a half-day or one-day label is a duration, not a step, so the day's
        // own title is the name of the stop.
        let name = title;
        if (dayLabel && /^\d+$/.test(dayLabel)) {
            name = title ? `Day ${dayLabel}: ${title}` : `Day ${dayLabel}`;
        } else if (!name) {
            name = dayLabel || `Stop ${i + 1}`;
        }

        const stop = { '@type': 'TouristAttraction', name };
        if (description) stop.description = description;

        items.push({
            '@type': 'ListItem',
            position: i + 1,
            item: stop
        });
    });

    if (!items.length) return null;
    return {
        '@type': 'ItemList',
        itemListElement: items
    };
}

// Extract lowest price + currency from SimplifiedPricingSection
function extractPricing(page) {
    const sec = findSection(page, 'SimplifiedPricingSection');
    if (!sec?.plans || !Array.isArray(sec.plans)) return null;
    const prices = sec.plans
        .map(p => {
            if (typeof p.price !== 'string') return null;
            const n = parseInt(p.price.replace(/[^0-9]/g, ''), 10);
            return isNaN(n) ? null : n;
        })
        .filter(n => n !== null);
    if (prices.length === 0) return null;
    return {
        lowestPrice: Math.min(...prices),
        currency: 'USD',
        bookingUrl: absoluteUrl(sec.bookingUrl || sec.plans[sec.plans.length - 1]?.url || '/book'),
        plans: sec.plans.map(p => ({
            people: p.people,
            price: p.price,
            url: absoluteUrl(p.url)
        })),
        included: sec.included?.text ? stripMarkdown(sec.included.text) : null,
        notIncluded: sec.included?.notIncluded || null,
        meetingPoint: sec.included?.meetingPoint || null
    };
}

// TouristAttraction + Offer — for tour pages
function tourSchema(page) {
    const hero = findSection(page, 'HeroSection');
    const keyDetails = findSection(page, 'KeyDetailsSection');
    const pricing = extractPricing(page);
    if (!hero && !keyDetails) return null;

    const urlPath = page.__metadata?.urlPath || '/';
    const url = SITE_URL + urlPath + '/';
    const title = page.title || '';
    const description = page.seo?.metaDescription || firstSentence(stripMarkdown(page.text || ''));
    const image = findHeroImage(page);

    // Try to derive a "where" location from the KeyDetailsSection
    let location = null;
    if (keyDetails?.items) {
        const loc = keyDetails.items.find(i => (i.title || '').toLowerCase().includes('location'));
        if (loc) location = stripMarkdown(loc.subtitle || loc.highlight || '');
    }

    const node = {
        '@type': ['TouristAttraction', 'Tour'],
        '@id': url + '#tour',
        name: title,
        description,
        url,
        image,
        inLanguage: 'en',
        keywords: SITE_KEYWORDS.join(', '),
        touristType: touristTypesFor(page),
        isAccessibleForFree: false,
        provider: { '@id': ORG_ID }
    };
    // The day-by-day plan, machine-readable. Emitted only when the page
    // really carries an ItinerarySection, so the markup and the page agree.
    const itinerary = extractItinerary(page);
    if (itinerary) node.itinerary = itinerary;

    if (location) {
        node.address = {
            '@type': 'PostalAddress',
            addressRegion: 'Yunnan',
            addressCountry: 'CN',
            streetAddress: location
        };
        // Local SEO + Google Maps tie-in for the tour itself.
        node.contentLocation = {
            '@type': 'Place',
            name: location,
            address: node.address,
            // Coordinates are Lijiang-area approximate (the centroid is in
            // Old Town). If/when precise per-tour routes are mapped, swap
            // to a midpoint coordinate. Better to omit than to be wrong.
            geo: {
                '@type': 'GeoCoordinates',
                latitude: LIJIANG_LAT,
                longitude: LIJIANG_LON
            }
        };
    }
    if (pricing) {
        // Only emitted when the page carries a real, numeric price.
        // extractPricing() reads the legacy `plans` tiers only. The published
        // `price` field on the half-day and one-day programmes is deliberately
        // NOT published as an `offers` / `priceSpecification` node: an Offer
        // node on a site that cannot contract is the same legal problem as the
        // TravelAgency typing, in a different place.
        // Build-time dynamic dates so the schema doesn't claim expired offers
        // on January 1 of the next year. Generates the current calendar year
        // for the start window and next calendar year-end for the cutoff.
        const year = new Date().getUTCFullYear();
        const nextYear = year + 1;
        node.offers = {
            '@type': 'Offer',
            '@id': url + '#offer',
            url: pricing.bookingUrl,
            price: pricing.lowestPrice,
            priceCurrency: pricing.currency,
            availability: 'https://schema.org/InStock',
            availabilityStarts: `${year}-01-01`,
            availabilityEnds: `${nextYear}-12-31`,
            validFrom: `${year}-01-01`,
            priceValidUntil: `${nextYear}-12-31`,
            seller: { '@id': ORG_ID }
        };
    }
    return node;
}

// FAQPage — for pages with an AccordionSection
function faqSchema(page) {
    const acc = findSection(page, 'AccordionSection');
    if (!acc?.items || !Array.isArray(acc.items)) return null;
    const items = acc.items.filter(i => i.question && i.answer);
    if (items.length === 0) return null;
    return {
        '@type': 'FAQPage',
        mainEntity: items.map(i => ({
            '@type': 'Question',
            name: stripMarkdown(i.question),
            acceptedAnswer: {
                '@type': 'Answer',
                text: stripMarkdown(i.answer)
            }
        }))
    };
}

// Service — for the B2B partner pages.
//
// What Cloud Mountain offers a partner is a partnership service: programme
// design, field delivery, interpretation and marketing support. The travel
// contract, the invoice and the travel insurance belong to the licensed
// Yunnan agency that contracts with the partner. The node says exactly that,
// so an AI reader cannot mistake a partnership programme for a tour sale.
//
// Emitted only when a page carries a `partnerService` block.
function serviceNode(page) {
    const ps = page.partnerService;
    if (!ps || !ps.name) return null;

    const urlPath = page.__metadata?.urlPath || '/';
    const url = SITE_URL + urlPath + '/';

    const node = {
        '@type': 'Service',
        '@id': url + '#service',
        name: ps.name,
        url,
        description: ps.description || firstSentence(stripMarkdown(page.text || '')),
        provider: { '@id': ORG_ID },
        areaServed: ps.areaServed || [
            { '@type': 'AdministrativeArea', name: 'Worldwide' }
        ],
        availableChannel: [
            {
                '@type': 'ServiceChannel',
                serviceUrl: url,
                serviceEmail: ps.contactEmail || 'lukas@cloudmountain.top',
                servicePhone: {
                    '@type': 'ContactPoint',
                    telephone: '+86-18687958551',
                    contactType: 'sales'
                },
                availableLanguage: ['en', 'zh']
            }
        ]
    };

    if (ps.serviceType) node.serviceType = ps.serviceType;
    if (ps.audience) {
        node.audience = { '@type': 'BusinessAudience', audienceType: ps.audience };
    }
    return node;
}

// BlogPosting — for blog posts (PostLayout)
// BlogPosting is richer than the generic Article type and is what Google
// AI Overviews surface preferentially for blog content. Author uses the
// Lukas Person @id when available so authorship is corroborated, not just
// declared as a name string.
function articleSchema(page) {
    if (page.__metadata?.modelName !== 'PostLayout') return null;
    const urlPath = page.__metadata?.urlPath || '/';
    const url = SITE_URL + urlPath + '/';
    const title = page.title || '';
    const description = page.excerpt || firstSentence(stripMarkdown(page.markdown_content || ''));
    const image = page.featuredImage?.url ? absoluteUrl(page.featuredImage.url) : null;
    const datePublished = page.date || null;
    // dateModified: if a modifiedAt/dateModified frontmatter field exists
    // upstream we use it; otherwise reuse datePublished (no point claiming
    // a modification that didn't happen).
    const dateModified = page.dateModified || page.modifiedAt || datePublished;
    return {
        '@type': 'BlogPosting',
        '@id': url + '#article',
        headline: title,
        description,
        url,
        image,
        datePublished,
        dateModified,
        inLanguage: 'en',
        // Authored by Lukas (the marketing lead) by default. Author profile
        // is fully anchored via Person @id so entity-graph parsers can
        // resolve it to the Organization + sameAs URLs.
        author: { '@id': LUKAS_ID },
        publisher: { '@id': ORG_ID },
        isPartOf: { '@id': WEBSITE_ID },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        articleSection: page.category || 'Ecotourism',
        keywords: SITE_KEYWORDS.slice(0, 10).join(', ')
    };
}

// ---------------------------------------------------------------------------
// Main entry point
// ---------------------------------------------------------------------------

export function generateStructuredData(page, site) {
    const graph = [
        organizationNode(),
        websiteNode(),
        businessNode(site, page),
        lukasNode(),
        lynneNode(),
        natureForAllNode()
    ];
    const bc = breadcrumbNode(page);
    if (bc) graph.push(bc);
    graph.push(webPageNode(page));

    // Tour page?
    if (page.__metadata?.modelName === 'PageLayout') {
        const t = tourSchema(page);
        if (t) graph.push(t);
        const f = faqSchema(page);
        if (f) graph.push(f);
        const s = serviceNode(page);
        if (s) graph.push(s);
    }

    // Blog post?
    const a = articleSchema(page);
    if (a) graph.push(a);

    return {
        '@context': 'https://schema.org',
        '@graph': graph
    };
}
