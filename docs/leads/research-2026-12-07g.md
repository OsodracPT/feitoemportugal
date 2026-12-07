# Colorful Standard — pesquisa completa (PR #11, 2026-12-07)

Pedido do formulário "Sugerir uma marca" (2026-12-07), feito por **um membro do público**:
slug `colorful-standard`, site https://colorfulstandard.com, evidência
https://colorfulstandard.com/pages/factory (o URL do formulário trazia parâmetros de
rastreio `_su_rec`, cortados na tabela de evidências), frase "Explica onde é feito e
porque é feito em Portugal".

⚠️ Nota: a frase do formulário **não é uma citação do site** — é o submetedor a descrever a
página. As citações verdadeiras estão abaixo e em `evidence-community.md`.

## Veredicto

**Forte.** Marca dinamarquesa com **fábrica própria em Barcelos**, morada publicada, e a
fábrica é uma entidade registada com projecto financiado pelo NORTE 2020. É o caso limpo
de "marca estrangeira, fábrica portuguesa" do §3.1: entra, e o distrito é o da fábrica.

## Quem está por trás

- **Fábrica**: RTG Textiles Portugal, entidade **TERTG, UNIPESSOAL LDA**, NIPC
  **508390567**, Barcelos. Beneficiária do projecto **NORTE-02-0853-FEDER-044734**
  "INCREASING CAPACITY @ TERTG TEXTILES" (aprovado 2019-08-13, custo elegível
  € 303.380, incentivo € 75.845), PDF público em https://rtgtextiles.com/2020N_TERTG_TEXTILES.pdf
- **Holding do grupo**: **RTGH - SGPS, UNIPESSOAL LDA**, NIPC **508355923**, constituída
  2007-11-12, sede **Rua do Comércio, S/N, 4750-561 Manhente, Barcelos** (firmum.eu) — a
  mesma rua da morada publicada na página da fábrica.
- **Fundador**: Tue Deleuran (Copenhaga), fundador e CEO, que "opened up a manufacturing
  centre in Portugal" (LDNFASHION, 2021-06-16). O grupo tem sede comercial na Dinamarca.

## Prova de produção (o que diz a marca)

Citações verificadas a 2026-12-07:

- https://colorfulstandard.com/pages/factory — "**we decided to grab the bull by the
  horns and set up our very own factory in Portugal**… we control everything **from stitch
  to shipment**"; "We also team up with local suppliers… All our suppliers are within a
  stone's throw (or a 50km radius) of our factory"; morada "Colorful Standard, Rua do
  Comércio no116, Manhente 4750-561, Barcelos, Portugal".
- Fichas de produto, p. ex.
  https://colorfulstandard.com/products/classic-organic-tee-faded-mud-male — "100% GOTS
  certified Organic Cotton… **Coloring: Garment dye**… **Country of Origin / Made in:
  Portugal**".
- https://rtgtextiles.pt/ — "A fábrica está localizada na região Norte de Portugal, mais
  precisamente em **Barcelos**, apenas a 30 minutos do aeroporto"; o grupo diz combinar
  produção própria com subcontratação na região.

## Prova independente

1. **NORTE 2020 / Portugal 2020**: projecto de aumento de capacidade da TERTG, LDA
   (508390567), 2019–2022, com fundos FEDER — registo público de uma unidade têxtil
   industrial em Barcelos, não de um site bonito.
2. **ineurope.eu** (2026-03-18): "Vibrant, enduring basics **made in Portugal by a brand
   that owns its own factory**… Designed in Denmark • **Made at RTG Textiles in Barcelos**,
   Portugal", com visita reportada à fábrica.
3. **LDNFASHION** (2021-06-16), entrevista ao fundador: "Deleuran opened up a
   manufacturing centre in Portugal".
4. Imprensa de moda (Telegraph, 2021-03-07; Liberty London) tratam a marca pelos básicos
   feitos em Portugal.

## Loja e preços (2026-12-07)

- T-shirts **€ 35** — preço único em toda a linha (clássica e oversized, 40+ cores).
- Vistos no mesmo dia, fora da amostra de referência: camisola oversized € 70, calças de
  fato de treino € 80, camisola merino € 120, gorro € 35, boxers pack de 3 € 49.
- **Mediana da linha de referência (t-shirts): € 35** → nível 2 nas bandas de `t-shirts`
  (bandas 20/45/90 €).

## O que mudei no ramo

- `data/brands/colorful-standard.yaml`: descrição reescrita, subcategoria `roupa-casual`,
  tags `algodao`/`unissexo`/`contemporaneo`, produtos `t-shirts, camisolas, calcas,
  cuecas`, `location` **Braga/Barcelos** (a fábrica, não Copenhaga), `price_range`,
  `typical_price`, `where_to_buy`, nota de produção pt/en com a subcontratação. Mantido
  `status: draft` e `verified: false`.
- `docs/leads/prices.csv`: 3 preços observados.
- `docs/leads/evidence-community.md`: linha do formulário limpa do rastreio e movida para
  dentro da tabela, mais três citações do site e uma da fábrica do grupo.
- Sem alterações de taxonomia.

## Riscos e notas honestas

- **O grupo é dinamarquês** e o design é feito em Copenhaga. Isto não chumba a entrada
  (§3.1), mas a ficha não deve dizer que é uma marca portuguesa — diz que a produção é em
  Barcelos. O `founded` fica vazio: as fontes dão fundação em Copenhaga (2017 em fontes
  secundárias que não confirmámos bem), e é uma data dinamarquesa.
- **Subcontratação**: o próprio grupo di-lo. Se parte da produção for passada a oficinas
  fora de Portugal, `scope: total` deixa de ser verdade — nada o sugere, mas o maintainer
  pode preferir `parcial`. Deixei `total` com a nota escrita no YAML.
- **Certificados**: GOTS declarado nas fichas de produto (algodão biológico certificado).
  Não verificámos o número de licença — é o tipo de coisa que o maintainer pode pedir.
- **Lojas físicas**: as sete lojas da marca são Londres, Paris, Copenhaga, Zurique e
  Antuérpia; nenhuma em Portugal, por isso não vai nada para `where_to_buy`.
- **Meias, gorros e acessórios**: existem na loja; deixei-os fora de `products` por não
  termos confirmado que saem da mesma fábrica.

## Fontes candidatas para `verification.sources` (nível 2)

- https://colorfulstandard.com/pages/factory — a marca diz que a fábrica é sua, em
  Barcelos, e publica a morada.
- https://rtgtextiles.com/2020N_TERTG_TEXTILES.pdf — TERTG, LDA (508390567) e o projecto
  industrial NORTE 2020 em Barcelos.
- https://ineurope.eu/casual/colorful-standard/ — visita independente à fábrica do grupo
  ("Made at RTG Textiles in Barcelos").

## Falta decidir (maintainer)

1. Publicar a nível 2 com as fontes acima.
2. `scope` total ou parcial, à luz da subcontratação declarada.
3. Quantos produtos listar (acrescentar `meias`, `bones` se a marca confirmar).
4. Logótipo/fotografias (`media/`) — não coloquei nada.
