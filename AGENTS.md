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
  price: "$48–$68"                       # the range, rendered as the headline
  priceLabel: "per person"               # label under the headline
  priceNote: "Group rates: 2 people $68, 3–4 people $58, 5–6 people $48. Solo travellers and groups of more than 6 are quoted on request."
```

**How it works:**
- `SimplifiedPricingSection` has **no model** in `sources/local/models/`, so
  `price` / `priceLabel` / `priceNote` pass straight through to the component.
- The sticky booking bar derives its from-price by taking the **lowest number** in
  `price` (`$48–$68` → "From $48 /person"). See `PageLayout`.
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
- The agency attribution did not move: the `included.text` line ("Travel insurance
  is arranged by the contracting travel agency." on day pages, the full contracting
  sentence on multi-day pages), the cancellation FAQ answer, and `/terms/` §3.

### Files:
- `content/pages/ecotours/*.md` — the 15 programme pages (9 priced, 6 on request)
- `scripts/verify-prices.js` — price consistency check (`npm run verify:prices`)
- `src/components/sections/SimplifiedPricingSection/index.tsx` — renders the price block
- `src/components/layouts/PageLayout/index.tsx` — sticky-bar from-price
- `content/pages/terms.md` — §3 states the split
- `public/llms.txt`, `public/llms-full.txt` — day prices, no booking links