# Research pass, 2026-12-07 (b)

`smthng`, new, from the site form (PR #5), submitted by someone at the brand. Named
after the `b` suffix so it does not collide with the same-day `research-2026-12-07.md`
on PR #4; both add a line to `research-log.csv`.

Verdict: **weak — hold as a lead, do not publish yet.** The only origin claim is the
brand's own sentence on its own site, and none of the usual supports exist: no company
name or NIPC anywhere, nothing in the commercial registry, no press, no marketplace,
no Portugal Sou Eu, and the one stockist they name does not list them. Against that, the
product photos are real phone photographs from 2025 and the wholesale operation reads
like a real micro-maker, so this is not obviously a shell — it is just unverifiable
today. Everything below was read 2026-12-07.

## The claim, in the brand's own words

- "Velas aromáticas feitas à mão, em pequenos lotes." — https://smthng.store/
- Section headed **FEITO NO PORTO**: "Cada vela é produzida artesanalmente no Porto, com
  cera de soja, pavio de algodão e uma lata metálica reutilizável." — https://smthng.store/
  This is the sentence worth citing, not the one the form used ("ESTÚDIO INDEPENDENTE DE
  AROMAS — PORTO"), which says what the studio is, not where the candles are made.
- "Independent scent studio. Hand-poured in Porto, Portugal." — page meta description,
  same URL. Title tag: "SMTHNG — Velas artesanais do Porto".
- "Velas aromáticas de pequenos lotes, feitas no Porto." — https://smthng.store/stockists/
- No online shop. B2B only, two models: **consignação** and **wholesale**, "condições
  comerciais […] caso a caso", price table sent on request — https://smthng.store/stockists/

## What could not be found (all checked 2026-12-07)

- **No legal identity on the site.** No company name, no NIPC, no address, no
  termos/política de privacidade/legal notice. `sitemap.xml` lists exactly two URLs
  (`/` and `/stockists/`); the only contact is `general@smthng.store`. Counts in the
  home page HTML: `nipc` 0, `morada` 0, `rua` 0, `IVA` 0, `€` 0.
- **Nothing in the registry.** firmas.pt search for "smthng" returns "Nenhum resultado
  para «smthng»". The three "SMTHNG" companies that do come up are unrelated: SMTHNG BV
  (IT, Brugge, BE 0721.427.206), smthng. (apparel, Amsterdam), smthng (design objects,
  India). No `smthng.pt` (NXDOMAIN).
- **No third-party footprint.** Press, blogs and marketplace searches for the brand
  return only other Porto candle makers (Sneferu, Amavela, ORPHIC, DeCandle, Candle
  Porto, Vê Lá). No Portugal Sou Eu aderente hit. The only indexed page for the name is
  smthng.store itself.
- **The stockist claim does not check out online.** The site says "Já presentes na
  SCAR-ID, no Porto" — https://smthng.store/stockists/. SCAR-ID is a real Porto
  design gallery-store (founded 2013, https://scar-id.com/about/), but their shop search
  for "smthng" (https://scar-id.com/?s=smthng) returns the WooCommerce "no results"
  page, and their brands category has no SMTHNG page. A consignment shelf that was never
  published online would look exactly like this, so it is unproven either way — it needs
  asking.
- **Instagram unverified.** The site links instagram.com/smthng.store. Not readable from
  this box: Instagram returns the same login/error shell to a real profile
  (control: @amavela) and to a handle that cannot exist, so neither answer is evidence.
  Needs a logged-in browser. The box's browser tool is blocked on
  `agent-browser 0.43.0`, so this check is still open.

## Age and history

- Domain `smthng.store`: RDAP registration **2026-08-04**, expiry 2027-08-04 (one year),
  registrar Spaceship, registry Radix. So the domain, as currently held, is four months
  old.
- Wayback has three captures: 2025-03-06 (and its https twin) and a 2025-07-18 redirect
  back to it. The March 2025 page is an **unfinished template** in the brand's name:
  "Shop Now", "Sustainability", "Customer Love", footer `email@email.com`, `+123456789`,
  "SMTHNG © 2024". So the name had a placeholder site in early 2025, the domain lapsed
  and was re-registered in August 2026, and the current hand-built site has no archive
  coverage at all.
- The search index still carries an older version of the same URL under the title
  "Glow & Gather. Handcrafted Candles for Mindful Living by SMTHNG" with English
  boilerplate ("ignite serenity", "mindful living"). "Glow & Gather" is also the name of
  a US candle business (glowgathercandles.com, and glowandgather.biz in Seattle). Reads
  as unedited AI copy that was since replaced by the Portuguese site — sloppy, not
  dishonest, but it means the copy churned recently.
- Hosting is Cloudflare; the site is hand-coded static HTML/CSS (no Shopify/Wix/Framer/
  Squarespace marker in the HTML or headers).

## The photos are real, and dated

EXIF read from the originals served by the site:

- `assets/img/nordic-woods-v3.jpg` — Apple **iPhone 12**, iOS 18.6.2, taken
  **2025-07-27 15:21:02 +01:00**, 3024×4032.
- `assets/img/editorial-vinyl.jpg` — Apple **iPhone 12**, iOS 18.6.2, taken
  **2025-09-29 19:27:03 +01:00**.
- `assets/img/hero-0951.jpg` and `assets/img/stockist-hero-v2.jpg` — EXIF stripped
  (processed for the web), no date.

No GPS in the two dated files, so they place the photographer in a +01:00 zone, not in
Porto specifically. Real product photography on a phone, of one physical candle line in
a black tin, is what a two-person workshop looks like; it is not stock or generated.

## Where the atelier is: the open contradiction

The form said district **aveiro**, municipality **Esmoriz** — and Esmoriz is in
**Ovar**, Aveiro district, which is why the conversion left it out ("municipality did not
match a municipality of the chosen district"). Every line of site copy says the candles
are made **no Porto**. Ovar and Porto are ~45 km apart. Either the workshop is in
Esmoriz/Ovar and "Porto" is the city the brand wants to be identified with, or the
submitter picked the wrong district. This has to be settled before publishing, because
the district is what the site's map and filters use.

## Prices

None published. No online store; the stockists page says prices, quantities and
commissions are confirmed "por proposta comercial", and no shop elsewhere lists them.
`price_range`, `typical_price` and `docs/leads/prices.csv` therefore stay empty — there
was nothing to sample, so no number was guessed. For scale, the closest published peer
in the same subcategory is Amavela at ~€57 per candle (data/brands/amavela.yaml,
checked 2026-10-18).

## Four things to ask before this can go live

Someone at the brand filled the form, so the owner can answer directly
(`general@smthng.store`):

1. Legal entity name + NIPC, and the municipality where the candles are actually poured
   — Porto or Ovar/Esmoriz?
2. Which shops carry them today (SCAR-ID was claimed but is not listed) — a named shop
   is the cheapest corroboration available.
3. Whether the Instagram handle is `@smthng.store` and roughly when it started.
4. Whether the soy wax and fragrance oils are sourced in Portugal (that decides
   `production.scope`).

## Files touched this pass

- `data/brands/smthng.yaml` — subcategory `velas-e-aromas`, products `velas`, tags, and a
  description rewritten in our own words (the submitted one was the brand's marketing
  copy, and copied text cannot be published). `district` set to `porto` on the written
  evidence, with the form's Aveiro/Esmoriz answer recorded here and as a comment.
  `status: draft`, `verified: false`, `scope: total` kept as the submitter's claim.
- `docs/leads/evidence-community.md` — second evidence row with the "produzida
  artesanalmente no Porto" quote.
- `docs/leads/research-log.csv` — `smthng,2026-12-07,full,weak`.
- Nothing in `docs/leads/prices.csv` (no published prices).
