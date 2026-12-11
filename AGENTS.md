# Cloud Mountain Website - Agent Notes

## Active Repository
**Repo:** `I:\3. Packaging\Website\_CloudMountainWebsite-Update_ LIVE VERSION`
**GitHub repo:** `lukaszmadrzynski/_CloudMountainWebsite-Update_`
**Cloudflare Pages:** `https://cloudmountainwebsite-update.pages.dev`
**Branches:**
  - `main` = live production site
  - `under-construction` = work-in-progress branch

## Hash Scroll Behavior

The `elementId` attributes in Stackbit markdown files (e.g., `elementId: partner-form-section`) render as `id` attributes on the **Section wrapper component** (`src/components/sections/Section/index.tsx`), NOT on the content components themselves.

**Critical insight:** If you need hash scroll behavior, implement it in `_app.js` as a global component. Putting it in individual content components (like `FormBlock`, `ItinerarySection`, etc.) will NOT work because the `id` is on the parent `Section` wrapper.

### Location of hash scroll logic:
`src/css/main.css` - CSS `scroll-margin-top` on `[id].sb-component-section`

**The Problem:** JavaScript scroll logic in `_app.js` (and elsewhere) wasn't working because:
1. JavaScript calculations were competing with the browser's native smooth scrolling
2. The `scroll-behavior: smooth` CSS on `<html>` plus the browser's native anchor handling was overriding JS scroll calls
3. Multiple scroll calls in quick succession cancel each other out

**The Solution:** Use CSS `scroll-margin-top` instead of JavaScript for hash scroll positioning. The browser handles the smooth scrolling natively, and the scroll-margin accounts for the fixed header automatically.

### How it works:
1. CSS selector: `[id].sb-component-section` targets all section elements with IDs
2. `scroll-margin-top: 350px` (200 + 150) pushes the scroll position 350px down from the section top
3. Browser handles smooth scrolling natively - no JavaScript needed
4. Works globally for all pages with hash anchors

### Files:
- `src/css/main.css` - Contains the scroll-margin CSS rule
- `src/pages/_document.js` - Contains `data-scroll-behavior="smooth"` on `<html>`
- `src/pages/_app.js` - HashScrollHandler can be removed (no longer needed but kept for compatibility)

## Listing card YAML indentation convention

The listing cards in `content/pages/ecotours.md` (the `EcotourFilterSection.items[]` array) follow a specific indentation pattern that the strict YAML parser (`front-matter` in Next.js) accepts. Use this exactly when adding or editing entries:

```yaml
- type: FeaturedItem                  # 2 spaces
  title: <Tour Name>                   # 2 spaces (sibling of type)
  tagline: Half-Day | <...>            # 2 spaces
  subtitle: from $X per person             # 2 spaces
  text: >                              # 2 spaces
    <one-paragraph description>        # 4 spaces
  image:                               # 2 spaces
    type: ImageBlock                   # 4 spaces
    url: /images/tours/<slug>/card.webp # 4 spaces (SIBLING of type, not nested deeper)
    altText: <descriptive alt text>    # 4 spaces
    elementId: ''                      # 4 spaces
    styles:                            # 4 spaces
      self:                            # 6 spaces
        borderRadius: x-large          # 8 spaces
        flexDirection: col             # 8 spaces
        justifyContent: center         # 8 spaces
        textAlign: left                # 8 spaces
        margin:                        # 8 spaces
          - ml-1                       # 10 spaces
          - mr-1                       # 10 spaces
  actions:                             # 2 spaces
    - type: Button                     # 4 spaces
      label: Learn More                # 6 spaces
      ...
```

**Critical:** The `url:`, `altText:`, `elementId:`, and `styles:` keys are **siblings of `type:` at the same 4-space indent level**. They are NOT children of `type: ImageBlock` (which has a scalar value, so it can't have children anyway).

**Two existing entries (`Hidden Jade Dragon` and `Lijiang Heavenly Valley`) had a non-standard deep indent of 6 spaces for `url`/`altText` that worked in Stackbit's visual editor but breaks strict YAML parsers with `Runtime YAMLException: bad indentation of a mapping entry`. When editing these, normalize to 4 spaces to match the rest.**

### Files:
- `content/pages/ecotours.md` - The listing page
- `src/components/sections/EcotourFilterSection/index.tsx` - Renders the listing cards in a 3-column grid

## Card image path convention: `card.webp` (NOT legacy `XX-Banner Icon N.webp`)

Every ecotour must have a `card.webp` in `/images/tours/<slug>/` (16:9, ~30-50KB WebP, ~38-40KB target). When **refactoring image paths or replacing the card image** for any tour, these locations may all reference it and need to be updated together — they are NOT auto-synced from the listing page:

1. `content/pages/ecotours.md` — main listing (`EcotourFilterSection.items[]`)
2. `content/pages/index.md` — homepage "Our Popular Ecotours" carousel (`EcotourCard` components)
3. `content/pages/partner/travel-agencies.md` — partner/agency page cards

**Bug pattern:** Refactor scripts that update only `ecotours.md` miss the homepage + partner page references. After any card image replacement, grep for the old filename in `content/**/*.md` to verify all three locations.

## Pricing split (2026-11-29): day programmes priced, multi-day on request

Half-day and one-day programmes (9 of 15) publish a per-person price. Multi-day
programmes (2+ days, 6) keep `subtitle: Price on request` and publish no price.

The price lives in the `SimplifiedPricingSection` of each programme page as three
optional fields:

```yaml
- type: SimplifiedPricingSection          # 2 spaces
  price: "$48 to $68"                    # the range, rendered as the headline
  priceLabel: "per person"               # label under the headline
  priceNote: "Per person: $68 for 2 people, $58 for 3–4, $48 for 5–6. Solo travellers and groups of more than 6 are quoted on request."
```

**A published booking is always the traveller's own party** — it never shares with
strangers. That is what makes "private" honest on the page: the hero may promise
it and the price note may say "Per person: $68 for 2 people". Do not "fix" the hero
word by changing it to "small-group", and do not reintroduce "Group rates:".

**The note must open with "Per person:" (2026-12-03).** It used to open with
"Rates for your party:" and list the tiers as *"2 people $68, 3–4 people $58,
5–6 people $48"* — which reads as a **total** for the party, not a rate per
person. The `priceLabel` "per person" sits one line above the note, in small grey
type, so it did not carry the scope far enough. The per-person scope now attaches
to the figures themselves, and the tiers read as conditions: **$68 for 2 people,
$58 for 3–4, $48 for 5–6**. The three figures and the on-request clause are
unchanged. Do not put the party size before the price again, and do not add
"USD" — the `$` sign is the currency signal on this site.

**The published range is spelled "$X to $Y" (2026-12-03).** The headline price
rendered with an en dash (`$66–$91`) read as a minus sign — as if the first figure
were being subtracted. It is now written out: **`$66 to $91`**. This applies to the
`price` field only. The party-size ranges inside the note ("3–4", "5–6") are
counts, not prices, and keep their en dashes.

**How it works:**
- `SimplifiedPricingSection` has **no model** in `sources/local/models/`, so
  `price` / `priceLabel` / `priceNote` pass straight through to the component.
- The sticky booking bar derives its from-price by taking the **lowest number** in
  `price` (`$48 to $68` → "From $48 /person"). See `PageLayout`.
- Card subtitles on `content/pages/ecotours.md` and `content/pages/index.md` carry
  the **from-price only**: `from $48 per person`.
- The numbers are Cloud Mountain's own pre-audit published rates (recoverable from
  git HEAD `content/pages/ecotours/*.md`). **Before deploy, the contracting
  agency's rate card must match them.** A published price the agency does not
  honour is 《旅游法》 art. 35 exposure (false product information), not a copy problem.
- The price is repeated by hand in the catalogue cards, the home cards, the home
  meta description, the cost FAQ answer and the two AI files. **Run
  `npm run verify:prices` before any deploy** — it fails if any copy drifts from
  the tour page YAML, if a card does not resolve to its programme page, or if a
  quote-on-request programme carries a price.
- The agency attribution did not move. On **day** pages it is the cancellation
  FAQ answer ("set by the licensed travel agency that contracts with you … the
  contracting agency's name, licence number and full terms") and `/terms/` §3;
  on **multi-day** pages it is also the `included.text` line. Changed 2026-11-30:
  the day-page `included.text` is a plain inclusion list and no longer names
  the agency — it opens *"Programme delivered in English by our team, in
  cooperation with our local partners."* and ends *"Outdoor Insurance"*.

### Files:
- `content/pages/ecotours/*.md` — the 15 programme pages (9 priced, 5 on request, 1 draft)
- `scripts/verify-prices.js` — price consistency check (`npm run verify:prices`)
- `src/components/sections/SimplifiedPricingSection/index.tsx` — renders the price block
- `src/components/layouts/PageLayout/index.tsx` — sticky-bar from-price
- `content/pages/terms.md` — §3 states the split
- `public/llms.txt`, `public/llms-full.txt` — day prices, no booking links

## Meta descriptions (2026-11-30): one source, two verifiers

Every page's `<meta name="description">` comes from `metaDescription` inside the
YAML `seo:` block of `content/pages/**.md`. The block sits **before**
`sections:` on `index.md` and `yunnan-classic-grand-loop-ecotour.md`, and
**after** it everywhere else.

**The verifiers assert on the text, not on the length — read them before rewriting:**

- `scripts/verify-prices.js` — the home meta must carry the from-price of every
  priced home card (`$48`, `$192`) and must not say "Prices on request".
- `verify_home_cards.py` — the home meta must contain "half-day", "one-day",
  "eight-day", "Naxi Heritage Walk", "Hidden Jade Dragon",
  "Yunnan Himalaya Foothills" and "on request"; it must **not** contain
  "seven to eight days" or "Three flagship tours".
- `verify_final.py` — the Himalaya Foothills meta must say **8-day** and must
  not say 7-day; the home meta must again match "half-day / one-day / eight-day".

**Length:** every built page is now 125–160 characters. Google truncates around
160 on desktop; `audit_build.py` flags over 170 and under 70.

**When rewriting, preserve each file's shape:** a `>-` / `>` block scalar stays
a block scalar; an inline scalar stays inline and **double-quoted** (a plain
scalar breaks on `: ` inside the text); the BOM stays (`content/pages/ecotours.md`
and the birding page carry one); and every file keeps its own line endings —
most are LF, but the blog posts and `partner/*.md` are CRLF.

**Pricing in meta:** the 9 priced programmes carry their from-price
("From $48 per person"). The 6 on-request programmes must carry **no** `$`
amount — they say "Quoted on request".

**Gotcha:** a frontmatter's closing `---` once got glued onto the end of a
`metaDescription` value, so the published meta description literally ended with
"---". If a page's description ends in odd punctuation in the build, check the
raw frontmatter before rewriting it.

## Decisions taken in the 2026-11-30 pre-publish sweep

- The 4 multi-day programmes that still published a price on the **live** site
  (Wild Heart $313, Shangri-La $358, Four Kingdoms $1,378, Himalaya Foothills
  $1,576) now read "Price on request". The live site published a price for 13
  of 15 programmes; the published site publishes one for 9 of 15. That removes
  the price anchor from the two highest-value programmes — a deliberate
  commercial choice, not an oversight.
- The 7 blog URLs (`/blog/` plus 6 posts) are allowed to 404. No inbound links
  exist from any public page and none from the web, so no redirect was added.
- The reviews carousel (`PostFeedCarouselImpl.tsx`) got a keyboard-reachable
  pause button (WCAG 2.2.2), and `activeIndex` became the single source of
  truth for the dot highlight. It renders only on the hidden blog index, so
  both fixes are latent until the blog is un-hidden.
- `SITE_KEYWORDS` carries no "<place> tour guide" phrasing — Cloud Mountain is
  not a travel agency. The "<place> guide" / "<place> local guide" forms
  describe the people who interpret the programmes and are kept.
- The **endemic birding programme is not ready** and is published nowhere. Its
  page stays in the repo as a draft (`isDraft: true`), it is out of the sitemap
  and out of both AI crawl files, and the catalogue keeps a "Coming Soon -
  Contact us for details" card pointing at `/contact-us`. The published split is
  therefore 9 priced / 5 on request, not 9 / 6.

**Still open before deploy:** the contracting agency's rate card must match the
9 published day prices, and Cloudflare AI Search must be re-indexed after the
deploy — it serves the old prices and the old refund wording until then.

## Draft programmes

`isDraft: true` in a page's frontmatter is the single switch that keeps a page
out of the build: it is excluded from `resolveStaticPaths`, from
`scripts/generate-sitemap.js`, and from the Cloudflare AI Search crawl. One
flag removes a page from all three.

A draft programme still needs its catalogue card. Keep it as a placeholder card
(`subtitle: Coming Soon - Contact us for details`, `url: /contact-us`) instead
of a price card, and list it in `PLACEHOLDER_CARDS` in
`scripts/verify-prices.js`. `scripts/verify-prices.js` skips draft pages when
it counts the priced / on-request split.

When a programme goes live: clear `isDraft`, relink its card to the programme
page, give it a real subtitle, remove it from `PLACEHOLDER_CARDS`, and raise
the expected counts in `scripts/verify-prices.js`.

## Typefaces: heading slots vs body slots

`tailwind.config.js` sets the headline typeface on `h1,h2,h3,h4,h5,h6,blockquote`
(Roboto Slab) and the body typeface on `body` (the sans stack), driven by
`content/data/style.json` (`fontHeadlines: serif`, `fontBody: sans`).

**The slot a copy sits in decides its typeface.** Moving a line of text
between a heading slot and a paragraph slot changes the font it renders in,
and nothing else about it changes.

- `HomepageHeroSection` — `title.text` renders as an `<h1>`, `subtitle` as an
  `<h2>`, `text` as a `<p>` inside a `<div>`. The hero tagline is body copy and
  lives in `text`. When the h1 work (2026-12-01) moved it into `subtitle`, it
  silently rendered in Roboto Slab and was reported as a wrong font type.
- `HeroSection` (tour pages) — the title renders twice, once as an `<h1>`
  (mobile block) and once as an `<h2>` (desktop overlay); the sr-only title in
  `PageLayout` is the page's single h1.
- The title slot of `HomepageHeroSection` needs `dangerouslySetInnerHTML` for a
  `<br/>`; the text slot renders plain text only.

Rule: check which element a slot renders into before moving copy between them.
A `<p>` is body copy; a heading always takes the headline typeface. If a line
should read as body copy, it has to land in a paragraph slot.

## Cancellation FAQ — two contracts (2026-12-01)

Lukas decided that the **half-day and one-day** tour pages keep the FAQ
content of the **live site, verbatim** — each page from its own live page.
The five published **multi-day** pages keep the agency-terms answer. So:

| Page type | Cancellation FAQ |
|---|---|
| 9 half-day and one-day pages | "What's the cancellation policy?" with that page's own refund ladder |
| 5 published multi-day pages | "What are the booking and cancellation terms?" deferring to the agency |

The day-page ladders are the live ones and they differ per page: most read
"Full refund if cancelled 7+ days before the tour. 50% refund for 3-6 days.
No refund within 48 hours." (with or without a weather sentence), while
`lijiang-forgotten-forest` and `lijiang-old-town` use "48+ hours / 24-48
hours / no refund within 24 hours". `/terms/` §3 states the rule and keeps
the agency attribution, because the day-page FAQs no longer name the agency.

**One permitted difference from the live FAQ:** the old-town cost answer
drops the live "$35 per person ... up to $55" figures and points at the price
block instead, so the page cannot quote two different prices. Every other FAQ
answer on the nine day pages is byte-identical to the live site.

The verifier suites were moved to the new contract: `verify_build.py` and
`verify_final.py` check the two FAQ contracts per page type, and no longer
require one identical cancellation answer across all 14 pages.

## The FAQ source of truth (2026-12-03): Lukas's edited Word files

**The day-page FAQs are no longer the live site's FAQ.** On 2026-12-03 Lukas
edited the FAQ copy himself and handed back **14 edited `.docx` files**. Those
files are now the source of truth for every tour page's FAQ, and the build
deliberately differs from the live site: **13 of the 14** published programme
pages differ from their live counterpart on purpose. Only
`living-waters-of-lashi` is still identical.

What changed: **36 answers rewritten, 6 questions removed, 2 renamed, 1 added.**

- **Removed:** *"Is this suitable for children?"* (e-biking), *"Are there any
  physical requirements?"* (heavenly valley), *"What's included in local
  snacks?"* and *"How much does a Lijiang Old Town tour cost?"* (old town),
  *"How do we visit the Snub-nosed Monkey park?"* and *"What is the typical
  group size?"* (Himalaya Foothills).
- **Renamed:** *"What about altitude in Shangri-La?"* → *"What about altitude
  sickness?"* (Four Kingdoms) and *"What about altitude in Deqin and Meili?"* →
  *"What about altitude sickness?"* (Himalaya Foothills). Both now carry real
  altitude content instead of a founder credential.
- **Added:** the conservation question on `lijiang-forgotten-forest`, which
  Lukas's file did not carry. **That answer is drafted copy, not his** — it is
  the one FAQ answer on the site that is not traceable to his files.

Three rules follow from this, and they replace the old "match the live site"
contract:

1. **The old-town cost question is gone, not reworded.** The published price
   lives in the price block only, so the page cannot quote two sets of
   numbers. `verify_pricing_split.py` now asserts the question is **absent**
   and that no old-town FAQ answer quotes a price.
2. **The multi-day agency-terms answer is no longer one identical string.**
   His five files phrase it four ways (*"Each agency applies…"* on NatGeo,
   Wild Heart and Himalaya Foothills; *"Agency applies…"* on Shangri-La;
   *"The agency applies…"* on Himalaya Foothills; and *"set by our partner
   licensed travel agency … The agency applies…"* on Four Kingdoms). The
   contract is now only that **every multi-day page defers to the agency and
   promises no refund** — `verify_build.py` checks that, not string equality.
3. **The licence-number promise lives in `/terms/`, not in the FAQ.** His
   files drop *"your confirmation includes the contracting agency's name,
   licence number and full terms"* from all five multi-day answers. `/terms/`
   §3 still carries the promise, which is where it is checked.

`verify_faq_verbatim.py` was rewritten to match the new contract: it compares
each **built** page's FAQ against **his source file**, question for question
(plus the drafted Forgotten Forest answer), and reports the live-site
divergence as information only. Do not "restore" a day page's FAQ from the
live site — that is no longer the source.

### Files
- `content/pages/ecotours/*.md` — the FAQ lives in `AccordionSection` →
  `items:` → `- type: AccordionItem` → `question:` / `answer:`
- The page files do **not** share one indentation: the day pages use
  `- type: AccordionSection` at 2 spaces and `- type: AccordionItem` at 6, the
  multi-day pages 1 and 2. Parse the indentation, never a fixed one.
- `_audit/faqlib.py` — the indent-aware reader/writer, with a byte-identical
  round-trip check (`_audit/test_faq_roundtrip.py`) over all 15 pages
- `_audit/faqdocx.py` — reads the FAQ out of a `.docx`. **Style-tolerant on
  purpose:** in some of his edited files the answer paragraph carries the
  Heading 3 or Heading 2 style, so a Heading 3 that arrives while the current
  question has no answer is that question's *answer*, not a new question.

## CMS models and reference resolution

`sources/local/models/` holds the Stackbit models and
`sources/local/models/index.ts` exports `allModels`. **That export is what
decides which fields are references.** `src/utils/local-content.ts` builds its
`allReferenceFields` map from it: a field counts as a reference when its type is
`reference`, or a `list` whose `items.type` is `reference`. `isRefField(model,
field)` then gates the resolution. **A component with no model therefore never
resolves a reference field** — the file-path strings in the MD stay strings.

`BlogFilterSection` is the only component in `components-registry.ts` that takes
a reference list (`posts`) and has no model, so `props.posts` would be dropped if
the blog were un-hidden and edited through the CMS.
`src/utils/static-props-resolvers.js` compensates with a manual resolver.

**Adding the model alone would break the blog, not fix it.** `globSync`
(glob v10) returns **backslash** paths on Windows (`content\pages\blog\x.md`)
while the MD stores **forward-slash** paths (`content/pages/blog/x.md`).
`local-content.ts` looks a reference up in `fileToContent`, which is keyed by
the raw glob path, so the lookup misses and every post becomes `undefined`.
`normalizedToContent` is already built there, but only the header/footer helper
uses it. Any fix has to make the reference lookup fall back to the normalised
path, not just add a model file.

**There are two different `resolveReferences` functions — do not swap them:**

| Function | Behaviour on a field |
|---|---|
| `local-content.ts` (model-driven) | resolves only fields the model marks as references. `PostLayout` has **no** `category` field, so the category slug passes through untouched — which is what `post.category === cat.slug` needs |
| `data-utils.js` (explicit field list) | resolves whatever field list it is handed, and treats every string as an ID lookup — so handing it `category` turns the slug into `undefined` |

That is why the manual `BlogFilterSection` resolver resolves `author` only.

### Files:
- `sources/local/models/index.ts` — the `allModels` export
- `sources/local/models/PostLayout.ts` — `author` is a reference; there is no `category` field
- `src/utils/local-content.ts` — `allReferenceFields`, `isRefField`, the two lookup maps
- `src/utils/static-props-resolvers.js` — the manual `BlogFilterSection` resolver
- `src/components/sections/BlogFilterSection/index.tsx` — consumes `posts` and `categories`

## What's Included — two tiers (2026-12-03)

The tour pages carry **two different inclusion lists**, one per programme type:

| Page type | `included.text` |
|---|---|
| 9 half-day and one-day pages | a plain list of what the day includes: *"Programme delivered in English by our team, in cooperation with our local partners."* + the day's items, ending with **"Outdoor Insurance"** |
| 5 published multi-day pages (2 days and more) | the full package list — coordinator and local guides, **accommodation**, **meals**, **transport**, entrance fees, insurance — followed by the contracting paragraph |
| the draft birding page | same as the multi-day pages |

The multi-day block reads: description → inclusion list → *"Cloud Mountain
designs and delivers the programme. For the full tour package, all payments and
contracting go through our contracting travel agency, which issues your travel
contract, invoice and travel insurance. **Request a full quotation.**"*

Two constraints the verifiers enforce on **every** tour page:

- **No founder names inside the inclusions block.** `verify_build.py` and
  `verify_final.py` both fail on `Lynne Lyu` / `Lukasz Madrzynski` there. The
  restored lists keep the coordinator item but drop the personal parenthetical.
- **No "Outdoor Travel Insurance."** That phrase was retired site-wide; the day
  pages and the multi-day pages all end with **"Outdoor Insurance"**.

The inclusion text is rendered as **one markdown paragraph** by
`SimplifiedPricingSection` (markdown-to-jsx), not as bullets — so it is written
as a comma-separated run inside one quoted YAML scalar.

The **pricing-section badge** follows the same split. The 9 priced day pages
keep **"Transparent Quotation"** — a price is published, so the quotation is
transparent. The multi-day pages publish no price, so their badge reads
**"Full Tour Package"** (Lukas's choice, 2026-12-03; the alternatives were
"Individually Quoted" and "Quoted for Your Party"). It echoes the phrase the
contracting paragraph on the same page already uses.

The **hero badge** is a different thing — the duration chip ("Two-day EcoTour",
"8-DAY REMOTE EXPEDITION", "Seven-day Grand Loop") — and none of this touches
it. Its casing is currently inconsistent across the programme pages.

### Files:
- `content/pages/ecotours/*.md` — the programme pages
- `src/components/sections/SimplifiedPricingSection/index.tsx` — renders `included.text`
