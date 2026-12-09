# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: shoppers who want goods genuinely made in Portugal. That means residents of
Portugal and, weighted equally, the diaspora and foreigners looking for Portuguese-made
products, which is why the site is fully bilingual (PT at `/`, EN at `/en`). Their job:
find a brand that makes a given kind of thing in Portugal, and trust that the claim is real.

Secondary: contributors who suggest brands or corrections (web forms, no account),
brands asking for the verified badge, and developers or journalists using the open
dataset and JSON API.

## Product Purpose

An open, community-run database that answers one question: *which brands make their
products in Portugal?* It exists because "made in Portugal" is widely faked, by
dropshippers selling imported goods and by brands that are only designed or owned here.
Success means a reader can find a real Portuguese-made product quickly and believe the listing.

## Positioning

Evidence comes first. A brand gets in only when there is proof it makes its products in
Portugal. "Designed in Portugal" or "Portuguese brand" does not count, and a foreign brand
qualifies only when most of its range is made here. The quote is kept on file, a claim on
a site is treated as a starting point rather than proof, and each brand shows a trust level
(1 by default, 2 "Com fontes" with two independent sources, 3 "Verificada" after a
maintainer check). The open data (CC BY 4.0), public API and community model keep it honest
and are not a commercial directory: nobody pays to be listed.

## Operating Context

- Browsing on mobile first. Search tolerates accents and typos. There are eleven
  combinable filters, the whole state lives in the URL, and a district map is one of them.
- Brand pages explain "Como sabemos": the trust ladder, the evidence, and where the
  product is made, down to the municipality.
- Contributing happens through `/submeter` forms (new brand, correction, verification,
  contact), with GitHub issue forms as a second path.
- `/sobre` explains the entry rule and the checks. `/selo` explains the verified badge.

## Capabilities and Constraints

- Static Astro site, with YAML data validated by a shared Zod schema. No accounts, no
  cookies and no tracking beyond self-hosted, cookieless Umami.
- Strict CSP (`script-src 'self'`), so no third-party embeds, maps or widgets. Everything
  is self-hosted. JS only enhances: search and filters work as plain GET forms.
- Every UI string exists in PT and EN (`site/src/i18n/{pt,en}.json`).
- Location stops at the municipality, with no personal data. A street address appears
  only for a public shop the brand itself lists.
- `parcial` means only part of the range is made in Portugal. An unconfirmed claim stays
  a lead, never a listing.
- Open decisions: see `docs/design-notes.md` (link-only `production.source_url`,
  translated tag slugs). Still to come: `/imprensa` and a bilingual blog.

## Brand Commitments

- The name is "Feito em Portugal" (feitoemportugal.org), with the hand-stitched shield
  logo (`design/assets/logo/`).
- Voice: plain, factual and warm. Short sentences, no hype, no patriotic flag-waving,
  and honest about what is not known.
- Descriptions are original text, never copied from a brand or the press.
- Brand images belong to the brands. They are self-hosted, logged in
  `docs/leads/media-sources.csv`, and not covered by CC BY.

## Evidence on Hand

- More than 200 published brands, each with its evidence in `docs/leads/`.
- One verified brand so far: `citadin` (in-person shop visit, 2026-10-11).
- Open data at `/api/v1/` under CC BY 4.0. The code is MIT.
- No testimonials, user numbers or press coverage exist yet. Do not invent them.

## Product Principles

1. Evidence before inclusion: when in doubt, it stays a lead.
2. Show how we know. Trust is explained, not asserted.
3. Equal in both languages: EN is never an afterthought.
4. Private by default: no accounts, no cookies, no third parties.
5. Open and community-owned: anyone can use the data or add to it.

## Accessibility & Inclusion

WCAG AA everywhere. Works at 360px with touch targets of at least 44px, and focus is
always visible. Colour is never the only signal for state. Text never sits directly on
the calçada or tile patterns. Respect `prefers-reduced-motion`.
