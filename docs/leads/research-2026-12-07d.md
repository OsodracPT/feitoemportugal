# Redex (Plurifil) — pesquisa completa (PR #7, 2026-12-07)

Pedido do formulário "Sugerir uma marca" (2026-12-07): slug `redex`, site
https://plurifil.pt, evidência https://plurifil.pt/, frase copiada "Car care products".
A frase do formulário é fraca, mas o site é muito mais explícito do que isso.

## Veredicto

**Forte** quanto ao fabrico, com o âmbito **parcial** declarado pela própria marca. É
dos poucos casos em que a empresa escreve numa página o que faz e o que **não** faz.
Publicável a nível 2 ("Com fontes"): o maintainer só tem de escolher as fontes e o
`status`.

## Quem está por trás

- **Plurifil - Produtos Químicos, Lda**, NIPC **500691320**, sociedade por quotas,
  capital € 50.000 (rigorbiz.pt).
- Sede/fábrica: **Parque Industrial de Cabra Figa, Urb. Sintra-Cascais Lt. 8, Rio de
  Mouro, Sintra** (o aviso legal do site usa a morada postal Rua São Sebastião 8,
  2635-448 Rio de Mouro — é a mesma empresa).
- CAE principal **20595** "Fabricação de outros produtos químicos diversos, n.e." —
  isto é, uma sociedade de *fabrico*, não uma comercializadora com marca registada.
- Instalações declaradas: 10.000 m² cobertos em 22.000 m², laboratório próprio, oito
  linhas de enchimento, duas máquinas de sopro PET.

## Prova de produção (o que diz a marca)

Citações verificadas no site a 2026-12-07:

- https://plurifil.pt/pages/quem-somos — "Em Portugal, a Redex é nossa: por parceria
  com o grupo Holt Lloyd, todo o desenvolvimento, o fabrico e a distribuição da marca
  são feitos pela Plurifil, em Sintra. **Tudo o que leva o nome Redex cá é formulado e
  enchido na nossa fábrica.**"
- https://plurifil.pt/pages/produtos-detailing-feitos-em-portugal — secção "**O que
  fabricamos. E o que não fabricamos.**": fabricados em Rio de Mouro "shampoos, limpa
  jantes, brilho de pneus, detailers, limpa vidros, limpa estofos"; "Não fabricado por
  nós: aerossóis, acessórios Max, ambientadores Little Joe, produtos Holts". A mesma
  página responde à pergunta "A Redex é uma marca portuguesa?" com "Sim. A Redex é
  desenvolvida e produzida pela Plurifil…".
- https://plurifil.pt/pages/private-label — "A Plurifil formula, enche e rotula
  produtos químicos automóveis em Rio de Mouro desde 1976… Sopro PET próprio:
  fabricamos as nossas embalagens", ISO 9001 e ISO 14001 declaradas.
- https://plurifil.pt/en/products/kit-redex-completo — "Os líquidos Redex do kit… são
  feitos na fábrica da Plurifil em Rio de Mouro (Sintra), desde 1976. O Cockpit Spray
  (aerossol) e os acessórios não são de fabrico próprio."

## Prova independente

1. **Registo comercial** (iberinform.pt, firmum.eu, infotrustgo.pt, rigorbiz.pt,
   ciberforma.pt, todos concordantes): NIPC 500691320, sociedade por quotas activa,
   sede no Parque Industrial de Cabra Figa, CAE 20595 de fabricação de produtos
   químicos. Capital € 50.000.
2. O histórico que a marca conta bate-se com o registo: a sociedade é antiga (NIF de
   7 dígitos históricos, activa pelo menos desde 2002) e um agregador dá a constituição
   em **1977-07-21**, perto do "1976" do site.

## Loja e preços (2026-12-07, loja online)

- Gama líquida corrente: Limpa Jantes 500 ml **€ 3,99**; Cera Activa 500 ml € 3,99;
  Limpa Estofos € 3,49; Car Shampoo 5 L € 5,99; Brilho Pneu € 7,99; Limpa Jantes Detail
  500 ml € 7,99; Detailer Interiores 500 ml € 7,99; Cockpit Cera de Abelha 500 ml
  € 9,99.
- **Mediana de cinco artigos correntes: € 3,99** → nível 1 nas bandas do tipo de
  produto (8/20/45 €). Kits: € 54,28 e € 59,99 (fora da amostra, são conjuntos).
- `price_range: 1`. O nível calcula-se pelas bandas do *tipo de produto*, não pelas da
  categoria; se o maintainer achar que o artigo de referência deve ser um 5 L, são as
  bandas que se mexem.

## O que mudei no ramo

- `data/brands/redex.yaml`: descrição reescrita (o texto do formulário não entra),
  `alt_names`, `tags`, produtos, `price_range`, `typical_price`, `where_to_buy`,
  âmbito `parcial` com nota pt/en. Mantido `status: draft` e `verified: false`.
- `data/taxonomy/products.yaml`: tipo novo **`cuidado-automovel`** (categoria
  Cosmética e higiene) — nada na tabela cobria química automóvel.
- `docs/leads/prices.csv`: 6 preços observados.
- `docs/leads/evidence-community.md`: linha do formulário movida para dentro da tabela
  e mais duas citações do site.

## Riscos e notas honestas

- **Nome herdado**: o site diz "A Redex nasceu em 1922… do grupo Holt Lloyd" e a Plurifil
  é representante em Portugal. Ou seja, o *nome* é europeu e antigo; o que é português é
  a produção, o desenvolvimento das fórmulas e a titularidade da marca no mercado
  nacional. Isto não chumba a entrada (o critério é onde se fabrica), mas a ficha não
  deve escrever que a Redex é uma marca portuguesa de 1922. A página da Holt Lloyd &
  Raposo no próprio site menciona 35% de capital inglês.
- **Âmbito parcial**: a loja vende aerossóis, panos, luvas, esponjas, escovas,
  ambientadores Little Joe e produtos Holts. A marca diz que nada disso é fabricado por
  ela, e não diz de onde vem. `scope: parcial` + nota, e a lista `products` fica só com
  `cuidado-automovel` (o que fabrica), sem acessórios.
- **1976 vs 1977**: o site é unânime em 1976 (e "há 50 anos", "três gerações"); o único
  agregador que mostra data diz 1977-07-21. Deixei `founded` vazio. Se o maintainer
  quiser um ano, 1976 é o que a marca usa em três línguas.
- **Selo Portugal Sou Eu**: não encontrámos a Plurifil/Redex em nada que conseguíssemos
  consultar. Se tiverem o selo, é a melhor fonte para `verification.sources` — perguntar.
- **Morada da fábrica**: o site publica "A nossa fábrica — R. São Sebastião 8" com
  mapa. É fábrica, não loja aberta ao público, por isso não vai em
  `where_to_buy.physical_stores` (AGENTS §3.6).
- **Instagram**: `Plurifil` vem do formulário; não verificado (o Instagram não responde
  sem sessão iniciada neste ambiente).

## Fontes candidatas para `verification.sources` (nível 2)

- https://plurifil.pt/pages/quem-somos — a marca diz que desenvolve, formula e enche a
  Redex na sua fábrica em Sintra desde 1976.
- https://plurifil.pt/pages/produtos-detailing-feitos-em-portugal — lista explícita do
  que fabrica e do que não fabrica.
- https://firmum.eu/empresa/500691320 — registo comercial: NIPC 500691320, CAE 20595
  (fabricação), sede em Rio de Mouro, Sintra.

## Falta decidir (maintainer)

1. Publicar (`status: published`) e por as fontes acima — está a nível 2.
2. Aceitar ou cortar o tipo de produto novo `cuidado-automovel`. Alternativa que não
   usei: criar categoria própria (p. ex. "Automóvel") — parece cedo para uma categoria
   com uma marca; se entrarem mais duas, faz sentido.
3. `founded`: deixar vazio ou escrever 1976.
4. Logótipo/fotografias (`media/`) — não coloquei nada.
5. Se a marca tiver selo Portugal Sou Eu, passar essa fonte para cima das outras.
