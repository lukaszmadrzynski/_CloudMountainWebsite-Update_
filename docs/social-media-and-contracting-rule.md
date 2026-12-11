# Social Media & Contracting Rules — Cloud Mountain

**Owner:** Lukas Madrzynski / Lynne Lyu · **Last updated:** 2026-11-29 · **Status:** active while Cloud Mountain has no Travel Agency Business Licence.

---

## 1. Why this exists

丽江云山教育咨询有限公司 (Lijiang Cloud Mountain Education Consulting Co., Ltd., USCC
91530702MAD534D13B) is a content and programme-design company. **It is not a travel
agency and holds no Travel Agency Business Licence.**

A post that carries a price, a booking link or a "how to book" call to action is
not a marketing detail — it is evidence that we are selling a travel product. The
same sentence that promotes a route can, under 《旅游法》 art. 28 / 111(3), make
Cloud Mountain the operator of a package-tour contract.

From 2026-11-29 the website publishes a per-person price for the nine
half-day and one-day programmes. Multi-day programmes (2–8 days) stay on
request. The published figure is the rate at the group size shown beside it,
and the contracting agency issues the travel contract, invoice and insurance
at that price. Two conditions are load-bearing, and neither is optional:

- the agency's rate card must match the published numbers, and
- no price is published for a programme the agency has not quoted.

If either condition fails, the price comes off the page before the page goes
live.

This document is the posting checklist and the pre-departure contract check. It
matches the copy that now runs on the website.

---

## 2. The rule — paste this into the team brief

> **Rule:** a post may mention a route, a place or a method. A post may **not**
> carry a price, a booking link, or a "how to book / ask for dates / available
> now" call to action unless it names the licensed travel agency and its permit
> number. If there is no agency yet, the post is about **ecology, culture and
> method** — never about a product.

This rule is unchanged for social, even though the website now publishes
per-person prices for the day programmes. The programme page carries the price
together with the agency attribution and the full terms; a social post carries
neither. A price in a post is still the cheapest single piece of evidence that
we are selling a travel product.

---

## 3. Templates

**Template — no agency yet (use this one today):**

> Wetland bird surveys at Lashi Alpine Wetland. This is what a half-day of
> counting actually looks like — 40 minutes of quiet, then the reserve's own
> conservation data. Our programme design is used by licensed Yunnan agencies;
> ask us about working together. #birding #Lashi #conservation

**Template — agency signed (use only after a partner is contracted):**

> Wetland bird surveys at Lashi Alpine Wetland. Available through [持牌社全称]
> (Travel Agency Business Licence No. L-YN-XXXXXX) — your contract, invoice and
> insurance are issued by them. #birding #Lashi #conservation

---

## 4. Scrub checklist for anything already published

Walk every live channel — Instagram, LinkedIn, YouTube, Facebook, X, WeChat
moments, Xiaohongshu, and the group chats — and check:

- [ ] **No price figure** in any caption, image, carousel slide, story, reel
      voice-over, on-screen text, pinned comment, auto-reply or comment reply.
      Any `$` or `¥` amount counts, including "from $48" and "¥480 per person".
      This now includes the day-programme prices published on the website: a
      price on a post is still a price.
- [ ] **No booking CTA**: "Book now", "How to book", "Ask for dates",
      "Available now", "DM me to book", "Limited spots", "Booking open".
- [ ] **No booking link** — not `/plan`, not a mail-to with a price request,
      not a WhatsApp "let me quote you" offer.
- [ ] **No guide-service claim** that implies we dispatch guides. Say "our
      programme", "the local specialists we work with", "in cooperation with
      our local partners".
- [ ] **No rate sheets, price boards or booking forms in the imagery.**
- [ ] **No "no refund within X days"** style statement anywhere. Cancellation
      terms belong to the contracting agency only.
- [ ] Reels count both: the spoken CTA and the on-screen text.
- [ ] Saved/stitched/older posts count. Archived posts still surface in search.

When a post is edited, the edit is what is live — check the edited version.

---

## 5. Before the next group departs — the contract check

This is the single decision that separates a lawful supplier from an unlicensed
operator. Do it every time, not once.

- [ ] **Every traveller on the group holds a travel contract** issued by a
      licensed Yunnan travel agency.
- [ ] The contract names the agency, its Travel Agency Business Licence number,
      the price paid, the payment deadline, and the cancellation terms.
- [ ] The agency issues the invoice, the travel insurance arrangement and a
      24-hour duty-of-care contact.
- [ ] If any traveller does not have a contract, **that traveller does not
      travel on Cloud Mountain's name.** Either the agency issues the contract,
      or the traveller buys the product independently.
- [ ] Keep the contract, the invoice and the traveller list together for
      **24 months** from the last contact (see `/privacy/`).

Do not run a group on Cloud Mountain's name to "keep the booking". That is the
single action most likely to turn a compliant supplier into an unlicensed
operator.

---

## 6. What we always keep — these are assets, do not remove them

- **"No factory-shop commissions"** — a genuine differentiator and a safety
  commitment, not a commercial claim.
- **"We respond within 24 hours"** — a service commitment about *response*.
- All the ecology, heritage and research content. It is the reason a licensed
  agency would want to work with us. Do not touch it.
- The **IUCN #NatureForAll** affiliation and the **IUCN-CEC Asia Award**.
  Do not overstate them.
- **"We respond within one day!"** on the catalogue and home pages.

---

## 7. If a licensed agency is signed

Switch to **Variant B** and update in this order:

1. `/terms/`: the non-agency statement becomes the agency block naming the
   agency and its permit number. **This is now the only place the scope
   statement lives** — see section 8.
2. The pricing block on the nine day programmes: the published per-person
   price becomes the agency's own rate wording, and the agency's name and
   permit number are added to the block. The five published multi-day
   programmes keep *"Price on request"*.
3. The cancellation FAQ answer on every itinerary page: *"set by the licensed
   travel agency that contracts with you"* becomes the agency's own published
   terms, quoted from the contract.
4. `/plan/`: the intro paragraph and the privacy line name the agency.
5. JSON-LD: the business node becomes `["TravelAgency", "LocalBusiness",
   "TouristInformationCenter"]` with `travelAgencyPermit: "L-YN-XXXXXX"`, and
   the permit number is displayed on the homepage (art. 48).
6. `llms.txt` / `llms-full.txt`: booking links may come back, the
   day-programme prices are re-checked against the agency's rate card, and the
   Route 2 header names the agency and its permit number.
7. Prices: feed cards, FAQ, meta and the AI files from **one** field. Since
   2026-11-29 the day programmes carry a published price in the tour page YAML
   (`price` / `priceLabel` / `priceNote`); the catalogue and home cards, the home
   meta description, the cost FAQ answer and the two AI files repeat the same
   from-price. Those copies are hand-written, so `npm run verify:prices` must
   pass before any deploy — a stale copy is a false price on the site.
8. This document: replace section 2's rule with the agency-naming version, and
   replace the template in section 3 with the agency-signed one.

---

## 8. Where the rule lives on the website

Changed on **2026-11-15** — the company-scope statement now lives **only in
`/terms/`**. The per-page "Travel arrangements in Yunnan, China" block was
removed from all 15 itinerary pages and from `/plan/`, and the "Who We Are"
block was removed from `/why-us/`. Do not restore them.

- `/privacy/` — what we collect, who we share it with, retention, rights
- `/terms/` — **the** non-agency statement, the day/multi-day price split,
  booking and cancellation terms
- `/imprint/` — legal name, USCC, registered address, regulatory note
- `llms.txt` and `llms-full.txt` carry **no booking links**, state the non-agency
  position, and carry the day-programme prices so that an assistant quoting
  the site quotes the right number.
- The footer carries the Chinese legal name, the English legal name and links to
  Privacy / Terms / Imprint / Partner With Us on every page. The USCC and the
  registered address moved to `/imprint/` on 2026-11-19. **The footer is what
  makes a Terms-only disclosure reachable** — it must never be removed.
- The places that still name the agency on the pages themselves: the
  cancellation FAQ answer, the `/plan/` intro + privacy line, and — on the
  multi-day pages only — the `included.text` line.
- Changed on **2026-11-19** — the pricing subtitle was reduced to *"Price on
  request"* on all 15 itinerary pages; the agency clause was removed from it.
  Every itinerary page still names the agency, so nothing lost its attribution.
- Changed on **2026-11-29** — the nine half-day and one-day programmes carry a
  published per-person price in the pricing block (`price` / `priceLabel` /
  `priceNote` in `content/pages/ecotours/*.md`): the range as the headline, the
  group ladder in the note, and "quoted on request" for solo travellers and
  groups of more than six. The five published multi-day programmes keep
  *"Price on request"*. The home and catalogue cards carry the same figure as
  *"from $X per person"*. The agency attribution did not move: it is still the
  cancellation FAQ answer and `/terms/`, and on the multi-day pages the
  `included.text` line.
- The `included.text` wording differs by tour length and is fixed:
  - **Short / day tours** — the itemised inclusions, opening *"Programme
    delivered in English by our team, in cooperation with our local partners."*
    and ending *"Outdoor Insurance"*. Changed 2026-11-30: "Lijiang-based" was
    dropped and the insurance item became the plain label *"Outdoor Insurance"*,
    so the day-page inclusions no longer name the agency — the cancellation FAQ
    answer carries it instead.
  - **Multi-day tours (2–8 days)** — the programme blurb, then *"Cloud Mountain
    designs and delivers the programme. For the full tour package, all payments
    and contracting go through our contracting travel agency, which issues your
    travel contract, invoice and travel insurance. **Request a full quotation.**"*
    Do not re-expand this into the older wordy version.

---

*Prepared from the compliance audit of cloudmountain.top dated 2026-11-07 and the
site copy applied on 2026-11-09. This is an internal operating document, not legal
advice.*
