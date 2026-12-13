# Siggly Off-Site Authority Plan

> **Why this exists:** A 90-day Search Console audit (Dec 2026) showed Siggly ranks
> broadly on page 1–3 but earns almost no clicks: **97 clicks / 5,208 impressions /
> 90 days, 1.86% CTR, avg position 20.3.** On-page SEO is already good across money
> pages, tool pages, and integration pages — verified. The bottleneck is **domain
> authority**, not content. This plan is the only lever left that moves the whole
> position curve. None of it is code; all of it is off-site.

## The goal, in numbers
- Push the money-page queries already floating at **pos 6–8** (e.g. `/alternatives/signaturesatori`, `/compare/*`) into **top 3**, where CTR is ~5× higher.
- Lift the Google Workspace queries buried at **pos 22–61** onto page 1.
- Reduce brand dependence: today **~24% of all organic clicks are just the term "siggly."** More referring domains + brand searches lift everything.

**Leading indicators to watch in GSC (no re-audit needed):** referring-domain count (Links report), avg position on the money queries, and impressions/clicks for non-brand queries. Check monthly.

---

## Tier 1 — Listings & marketplaces (do first: highest ROI, lowest effort)
These pass authority **and** intercept buyers in comparison mode. Most are free. Each also tends to rank *itself* for your competitor terms, so a listing is a second surface you occupy.

| Priority | Platform | Why it matters for Siggly | Entry point |
|---|---|---|---|
| 🔴 1 | **Google Workspace Marketplace** | You're a Workspace app — this is both a trust signal to Google and a direct install channel. You likely already have a listing; the action is to **fully optimize it** (keyword-rich description, screenshots, categories, review prompts). | Google Cloud Console → Marketplace SDK → your existing app listing |
| 🔴 2 | **G2** | The #1 place B2B software buyers compare tools; G2 pages rank for "X alternatives" and "best email signature software." | sellers.g2.com → claim/create profile |
| 🔴 3 | **Capterra / GetApp / Software Advice** (all Gartner Digital Markets, one submission) | High-authority, ranks for category + comparison queries. | Gartner Digital Markets vendor sign-up |
| 🟠 4 | **Product Hunt** | A launch drives a spike of referring links, brand searches, and often a lasting backlink from the PH profile. | producthunt.com → submit a launch |
| 🟠 5 | **AlternativeTo** | Ranks hard for "alternative to [competitor]" — directly reinforces your `/alternatives/*` pages. | alternativeto.net → submit app |
| 🟡 6 | **SaaSHub, Slant, Crozdesk, SourceForge/Slashdot** | Long-tail directory links; low effort, modest each, compounding. | Each site's "submit/add product" |

**Action:** claim/optimize 1–3 this week, then one per week. Use the same tight positioning everywhere: *cross-platform (Google + Microsoft) email signature management with banner campaigns, click analytics, and a free 5-user plan.*

> ⚠️ Positioning caveat: Microsoft 365 **signature deploy does not currently work**
> (code-verified). Keep listing copy honest — lead with Google Workspace deployment;
> describe Microsoft as "connect & sync" rather than "deploy," or omit it, so reviews
> don't call out a broken feature.

---

## Tier 2 — A link-worthy data asset (the compounding play)
Product pages don't earn links. **Data does.** You sit on real signature-deployment data across real customers.

**Build:** a "**State of the Email Signature**" report / stat page — e.g. adoption of banners, click-through rates on signature links, how often employees go off-brand, Google vs Microsoft split. Anonymized and aggregated.

**Why it works:** journalists, bloggers, and other SaaS sites cite *statistics*. A page like "the average email signature banner CTR is X%" becomes the thing people link to when writing about email marketing — natural editorial links to a high-authority-passing page on your own domain.

**Make it linkable:**
- Give it a clean URL (`/resources/email-signature-statistics`) and keep it updated annually.
- Put each stat in a copy-pasteable, citable line.
- Add `Dataset`/`Article` schema.
- Seed it: email 20–30 marketing/IT bloggers and the journalists who cover workplace tooling.

This is the single highest-ceiling item here, but it's a few days of work. Worth it.

---

## Tier 3 — Brand & digital PR (slow burn, lifts the whole curve)
1. **Brand-search seeding.** Every "siggly" search teaches Google to trust the domain. Drivers: Product Hunt launch, LinkedIn founder posts, a free-tool share loop (your free tools already exist — add a subtle "made with Siggly" link option on generated banners/signatures).
2. **Reactive PR** via Qwoted / Featured / Help a B2B Writer — answer journalist queries on email marketing, remote work, branding. Each landed quote = a high-authority backlink.
3. **Guest posts / comparison bait** on marketing-ops and IT-admin blogs, pointing at your `/compare/*` and `/alternatives/*` pages (the ones already at pos 6–8).
4. **Customer stories.** Good Butter / Haven / Warrior — a short case study each, and ask them for a G2/Capterra review (this directly feeds Tier 1).

---

## Suggested sequence
- **Week 1:** Optimize the Google Workspace Marketplace listing; claim G2 + Capterra.
- **Week 2:** Product Hunt launch prep + AlternativeTo + SaaSHub/Slant submissions.
- **Weeks 3–4:** Build and seed the "State of the Email Signature" data page.
- **Ongoing:** 1 reactive-PR answer/week; request reviews from the 3 paying customers; monthly GSC check on referring domains + money-query positions.

## What NOT to spend time on
- More programmatic pages or on-page rewrites — the pages already rank; authority is the cap.
- SEO for HubSpot/Calendly/BambooHR/Gusto/Rippling integration pages — **zero search demand** (0–2 impr/90d each).
- Chasing head terms ("email signature generator") — too competitive for current authority; revisit after Tier 1–2 land.
