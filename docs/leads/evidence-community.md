# Community submissions: evidence

One row per brand suggested through the "Sugerir uma marca" issue form. The quote is
the sentence the submitter copied from the brand's own site; a maintainer checks it
against the page before merging. Quotes live here, never in the brand file.

| Slug | Issue | Page | Quote from the brand's own site | Submitted by |
|---|---|---|---|---|
| `vibae` | [#1](https://github.com/OsodracPT/feitoemportugal/issues/1) | https://vibae.com/en-be | "VIBAe shoes are designed in Finland and hand crafted with love in Portugal." | a member of the public |
| `copperworks` | web form | https://copperworks.pt/quemsomos/ | "A CopperWorks é um fabricante português especializado em alambiques de cobre, equipamentos de destilação artesanal e profissional, sistemas para produção de óleos essenciais e artigos de cozinha em cobre." | the brand |
| `copperworks` | own site, read 2026-12-07 | https://copperworks.pt/ | "ALAMBIQUES TRADICIONAIS — Fabricados artesanalmente em Portugal"; title of the page: "Alambiques de Cobre Premium \| Fabricante em Portugal" | the brand |
| `copperworks` | own site (EN), read 2026-12-07 | https://copperworks.pt/en/ | "Made in Portugal — Handcrafted in our own facilities, combining tradition, experience and precision in every piece of equipment." | the brand |
| `elite` | web form | https://eliteshoes.pt/pages/a-marca | "A marca Elite foi criada em França em 1990. Em 1991 começou a ser fabricada em Portugal e, no ano 2000, houve uma reestruturação na administração e a empresa que ficou com a marca foi aquela que inicialmente a começou a produzir, quando foi criada." | a member of the public |
| `colorful-standard` | web form | https://colorfulstandard.com/pages/factory | "Explica onde é feito e porque é feito em Portugal" (descrição do submetedor, não citação do site) | a member of the public |
| `colorful-standard` | own site, read 2026-12-07 | https://colorfulstandard.com/pages/factory | "we decided to grab the bull by the horns and set up our very own factory in Portugal … we control everything from stitch to shipment … All our suppliers are within a stone's throw (or a 50km radius) of our factory." | the brand |
| `colorful-standard` | own site, read 2026-12-07 | https://colorfulstandard.com/products/classic-organic-tee-faded-mud-male | "100% GOTS certified Organic Cotton · Coloring: Garment dye · Country of Origin / Made in: Portugal" | the brand |
| `colorful-standard` | group site, read 2026-12-07 | https://rtgtextiles.pt/ | "A fábrica está localizada na região Norte de Portugal, mais precisamente em Barcelos, apenas a 30 minutos do aeroporto." | the brand |
| `redex` | web form | https://plurifil.pt/ | "Car care products" | the brand |
| `redex` | own site, read 2026-12-07 | https://plurifil.pt/pages/quem-somos | "Em Portugal, a Redex é nossa: por parceria com o grupo Holt Lloyd, todo o desenvolvimento, o fabrico e a distribuição da marca são feitos pela Plurifil, em Sintra. Tudo o que leva o nome Redex cá é formulado e enchido na nossa fábrica." | the brand |
| `redex` | own site, read 2026-12-07 | https://plurifil.pt/pages/produtos-detailing-feitos-em-portugal | "O que fabricamos. E o que não fabricamos. Fabricado por nós — Em Rio de Mouro, Sintra: Shampoos, Limpa jantes, Brilho de pneus, Detailers, Limpa vidros, Limpa estofos. Não fabricado por nós: Aerossóis, Acessórios Max, Ambientadores Little Joe, Produtos Holts." | the brand |
| `delicious-diamonds` | web form | https://deliciousdiamonds.pt/ | "© MMXXVI · Feito à mão em Portugal" | the brand |
| `delicious-diamonds` | own site, read 2026-12-07 | https://deliciousdiamonds.pt/boutique | "Os bombons são feitos à mão? Sim. Cada peça é feita à mão no nosso atelier em Leiria, em pequenos lotes." | the brand |
| `delicious-diamonds` | own site, read 2026-12-07 | https://deliciousdiamonds.pt/termos | "A Delicious Diamonds é uma casa de chocolataria sediada em Leiria, Portugal, fundada em 2018." | the brand |
| `lacatoni` | web form | https://www.about.lacatoni.com | "A Lacatoni™ é uma marca portuguesa de vestuário desportivo que cresceu lado a lado com clubes, academias e federações." | the brand |

### Notes from the maintainer review

- `vibae`: the same sentence is in the footer of every page, so it covers the
  whole range. Our Story (https://vibae.com/en-be/pages/our-story): founders from
  Finland and the US, first shoes in summer 2020, "We partnered with a family-run
  factory" in Portugal. We care (https://vibae.com/en-be/pages/we-care): "VIBAe
  shoes are made just outside Porto". Finnish brand, whole range made in Portugal,
  so it qualifies under the foreign-brand rule. District `porto` from that page;
  the submitter named Felgueiras, but the brand's site does not, so the
  municipality is left out. Orders ship from Finland.

- `elite`: submitted as "Benedita, Portugal." with Benedita as the municipality;
  the brand on the site is Elite, made by Trofal - Fábrica de Calçado in Benedita
  (Alcobaça). The quote gives the history; production today is in Tecnologia
  (https://eliteshoes.pt/pages/tecnologia): models developed in the in-house
  technical office and Goodyear-welted by "os nossos artesãos", and in Cuidados e
  reparação: "produzimos de forma manual" and repair the pairs they made. The site
  lists an open day in Benedita. Corroboration: APICCAPS, "Elite: three decades of
  quality" (portugueseshoes.pt, 2024-07-24) names Trofal as maker and production in
  Portugal since 1991; the Trofal registry entry (NIPC 500834890, Ribafria, 2475-011
  Benedita, Alcobaça; racius.com) has the same phone as Elite's contact page,
  262 925 300. Both set as `verification.sources` by the maintainer (level 2).
  `founded` left out: the 1990 French launch appears only in
  brand-sourced text. Earlier held in `sources-2026-10.csv` for lack of a place.

- `elite`, 2026-11-27: raised to level 3 (`verification.verified: true`) by the
  maintainer after speaking directly with the owners of the brand in November
  2026. No new documentary source came out of the conversation; the two existing
  sources above stay as the written record.

- `sanvt`, `organique-studio`, `edmmond`, `colorful-standard`, 2026-12-10: the
  maintainer rejected the SANVT description as machine-written ("This is pure ai
  slop") and the rule was written into `docs/collecting-brand-data.md` §3.2: one flat
  comma-only sentence, facts a card still shows after truncating, no em-dash
  appositions, no commentary on how a brand communicates, no research-process
  sentences in brand files. Four descriptions rewritten to that shape; the dropped
  Colorful Standard quotes ("from stitch to shipment", 50 km radius) are already in
  the `colorful-standard` row above and in its `production.notes`.

- `sanvt`, `organique-studio`, `edmmond`, 2026-12-10: published (`status:
  published`) on the maintainer's word after the 2026-12-10 batch report. All
  three stay at level 2 (`verification.verified: false`): the record is the
  brand's own product pages and, for SANVT, its factory-by-factory page. None
  has a `location` — none publishes a municipality, and SANVT and Edmmond are
  foreign labels listed on production, not origin.
| `tuas-studio` | web form | — | "" | a member of the public |
