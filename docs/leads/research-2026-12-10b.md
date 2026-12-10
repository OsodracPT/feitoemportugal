# Submissões do formulário — 15 marcas por investigar (2026-12-10)

Fonte: a base de submissões do `submit-api` em produção tem **22 submissões de marcas**
(2026-10-11 a 2026-12-10). **7 já estão publicadas** (`colorful-standard`,
`delicious-diamonds`, `redex`, `copperworks`, `lacatoni` e as duas de `elite`, que são a
mesma loja `eliteshoes.pt` e ficam como `elite`). Ficam **15 por investigar**, todas
tratadas nesta passagem. Nenhuma tinha registo em `docs/leads/` (só `celeris`, de
2026-10-24, ver §13).

Método: URL citado por quem submeteu, páginas institucionais (sobre, FAQ, termos,
contactos), `sitemap.xml`, `products.json`/`pages.json` quando o site é Shopify, e
grep de frases de produção (`feito em Portugal`, `made in Portugal`, `produção
nacional`, `fabricado em`, etc.). Sites só de JavaScript devolvem pouco por `curl`;
onde isso aconteceu está dito no texto. Na primeira passagem só contou o que o
próprio site diz; a revisão de Batil e Moodbags (§9, §12) aceitou avisos de financiamento
da empresa e imprensa.

## Tabela-resumo

| # | Marca | Domínio | Veredicto | Abrangência | Categoria provável |
|---|---|---|---|---|---|
| 1 | Portside | portsideshoes.com | **forte** | total | calçado |
| 2 | Estelita Mendonça | estelitamendonca.com | **forte** | total | moda-e-vestuário |
| 3 | Retrosaria Rosa Pomar | retrosaria.rosapomar.com | **forte** | total | sem categoria (lãs e materiais) |
| 4 | Marshmellow Fabrics | marshmellowfabrics.com | **forte** | total (por amostrar) | têxteis-lar |
| 5 | SMTHNG | smthng.store | **forte** | total | casa-e-decoração / velas-e-aromas |
| 6 | Animalzan | animalzan.com | **forte** | parcial | animais |
| 7 | Seajure | seajure.com | **forte** (fraca qualidade de página) | por amostrar | calçado |
| 8 | A Fábrica dos Chapéus | afabricadoschapeus.com | **fraco** | — | lead |
| 9 | Batil | batiltesouras.com | **forte** | total | casa-e-decoracao / cutelaria-e-mesa |
| 10 | Primal Path | primalpath.pt | **fraco** | — | lead |
| 11 | Quase Quase | quasequase.pt | **fraco** | — | lead |
| 12 | Moodbags | Instagram `@moodbags_pt` | **forte** (imprensa) | total | acessorios (sem site próprio) |
| 13 | Celeris | celerisworld.com | **fraco** (revisita) | parcial | falta a terra |
| 14 | Alfabrent | alfabrent.pt | **fora de âmbito** | — | combustível, não produto |
| 15 | BananaSplit | bananasplit.net | **fora de âmbito** | — | aplicação, não produto |

Nove entram como candidato a rascunho (Batil e Moodbags após revisão, ver §9 e §12); três
ficam em *lead*; duas ficam de fora.

---

## 1. Portside — forte, total

Sapatos de vela e casual, desde 1984, venda só online, telefone fixo 255 (Santa Maria da
Feira). Prova na própria FAQ:

- https://www.portsideshoes.com/content/6-faqs — "Onde são produzidos os nossos produtos?
  **Todas as nossas coleções são produzidas e fabricadas em Portugal.**"
- https://www.portsideshoes.com/ — serviço "Recrafting": reparam e renovam os sapatos da
  própria marca, o que é material de produção nacional e serve para o campo
  *reparação/recondicionamento*.

Falta para publicar: a terra e a empresa (rodapé e termos não moram nada; os termos
`/paginas-termos` não respondem a `curl`). Categoria `calcado`, subcategoria `sapatos-homem`
(com linha de senhora).

## 2. Estelita Mendonça — forte, total

Marca de autor do Porto, upcycling e peças de design. Prova na página About:

- https://estelitamendonca.com/about — "**Every Estelita Mendonça piece is designed and
  entirely manufactured in Portugal**, bringing together local craftsmanship…" e
  "Designed in Porto. Made in Portugal."

Categoria `moda-e-vestuario`, região Porto. Rascunho direto.

## 3. Retrosaria Rosa Pomar — forte, total

Loja física em Lisboa e loja online de fios, lãs e retrosaria; empresa Rosa Pomar, Lda
(NIPC 515342203). Prova na própria página "About us":

- https://retrosaria.rosapomar.com — "In 2025, we purchased and transformed over 20
  tonnes of native wool, from which we create yarns and other high-quality wool products,
  **produced entirely in Portugal** and appreciated worldwide."

Trabalha lã de raças autóctones — forte candidato a destaque. **Bloqueio de taxonomia**:
não há categoria nem subcategoria para lãs, fios e materiais de tricô; a decisão é do
maintainer (categoria nova, por exemplo `materiais-para-artesanato`, ou subir para
`acessorios`).

**Atualização (2026-12-10):** o maintainer aprovou a categoria `las-e-fios` ("Lãs e fios",
sem subcategorias) e o rascunho `retrosaria-rosa-pomar.yaml` foi criado nela. A citação
acima foi reconfirmada na página "About us" (https://retrosaria.rosapomar.com/pages/about-us-1).
Campos deixados de fora:

- `location`: o site não diz onde a lã é lavada e fiada. Só a página do Cardigan 01 fala
  em lã "scoured and spun in Beira Alta", o que é uma região e não um concelho. A loja em
  Lisboa (Rua Maria Andrade, 50A) entra em `physical_stores`, não em `location`.
- `founded`: o site dá duas datas, "desde 2010" no cabeçalho e uma loja online aberta em
  janeiro de 2008 na página "About us". Fica por pôr até uma fonte independente decidir.
- `products`: não há tipo de produto para fios ou meadas em `products.yaml`; um tipo novo
  pede um PR próprio.
- `media`: as páginas de produto devolveram HTTP 429 e não foi possível obter logótipo nem
  fotografias.

Ressalva para o maintainer: a loja revende também fios de outras marcas; os fios e artigos
Rosa Pomar são os que o site diz produzidos em Portugal. Fica `total` porque a marca é a
linha própria, não a revenda.

## 4. Marshmellow Fabrics — forte, total por amostrar

Toalhas e roupa de cama, site em inglês, morada Praça Dona Maria II 2A, 2720-012 Reboleira
(Amadora), telefone 214 046 068. Prova em três sítios:

- rodapé de todas as páginas — "Discover Authentic high quality Bedding and Bath products
  **Made in Portugal since 1967**";
- fichas de produto (via `products.json`) — "100% cotton **Made in Portugal**",
  "700 GSM organic cotton terry, Oeko-Tex® Standard 100, **woven in our Portuguese mill
  since 1967**";
- artigo editorial — "Marshmellow's percale is **woven at the Lintexport mill in
  Portugal**, which has run continuously since 1967".

A alegação "our Portuguese mill" pede uma verificação de relação entre a marca e a
Lintexport (moagem/fábrica) antes de escrever `location`; o site é claramente para o
estrangeiro, por isso confirmar se a marca é de empresa portuguesa. Categoria
`texteis-lar` (`roupa-de-cama` + `toalhas`). Colaborações nomeadas (Concha, Studio
Astolfi) são desenho, não produção — não contam como prova.

## 5. SMTHNG — forte, total

Estúdio de aromas e velas do Porto, produção em pequenos lotes, vende também por
`/stockists/`. Prova no site:

- https://smthng.store/ — "Velas aromáticas **feitas à mão, em pequenos lotes**",
  "**MADE IN PORTO**", "SMTHNG. — PORTO, PORTUGAL", "UM PEQUENO ESTÚDIO DE GRANDES
  ATMOSFERAS".

Site mínimo (2 URLs no sitemap, muito renderizado por JS): as frases acima estão no HTML
estático da home. Categoria `casa-e-decoracao` / `velas-e-aromas`. Rascunho direto;
Preços e sortido por ler no navegador antes de publicar.

## 6. Animalzan — forte, parcial

Boutique e marca de artigos para animais, com linhas personalizadas e produtos
licenciados de clubes. Prova na página About:

- https://www.animalzan.com/about — "Os nossos produtos são **fabricados em Portugal,
  sobretudo, na zona Norte**."

"**Sobretudo**" = abrangência `parcial`, e a loja tem produtos oficiais de clubes
(FC Porto, Sporting, Braga, Vitória) e de personagens (Garfield, Snoopy) sem origem
declarada — esses não podem entrar como produção nacional. Categoria `animais`
(`trelas-e-coleiras`, `camas-e-casas`, `brinquedos-animais`). Escrever o âmbito no `notes`.

## 7. Seajure — forte, mas a prova é uma faixa de rodapé

Sapatos de vela e acessórios náuticos. A frase de produção aparece no bloco de garantias:

- https://www.seajure.com/pt/pages/conceito — "**Fabricado em Portugal** — De Portugal,
  com amor e carinho, para si. Produtos artesanais de alta qualidade."

É o site próprio a dizê-lo, por isso passa o critério, mas é uma faixa de benefícios de
loja, não uma frase sobre produção; a página de FAQ não devolve texto por `curl`. Antes de
publicar: confirmar numa ficha de produto e decidir a abrangência. Categoria `calcado`.

## 8. A Fábrica dos Chapéus — fraco, fica em lead

Submetida em 2026-12-10 (a mais recente). Chapéus, boinas, bonés e panamas, com
`/registo-de-revendedor` (o que sugere fabricação própria). Mas **todas as 11 ocorrências
de "Portugal" no site são palavras-chave de SEO** ("fabricante de chapeus, comprar chapeus
Portugal, chapéus portugueses…"), repetidas no `meta keywords` de todas as páginas; nem a
FAQ nem a home têm uma frase de produção. Falta prova.

Passo seguinte: ler o site no navegador (é estático mas com páginas fora do sitemap) ou
perguntar por mensagem onde produzem, com a categoria `acessorios` / `chapeus` reservada.

## 9. Batil — forte, total (revisto)

Tesouras, marca da **Serafim Fertuzinhos, S.A.** (irmã da marca Carpa), Rua de Pinheiro
437, S. Clemente de Sande, Guimarães (https://batiltesouras.com/contactos). Rascunho em
`data/brands/batil.yaml`.

O veredicto anterior, **fraco**, assentava num 404 em `/a-marca` e não tinha lido a página
certa, `/amarca/`, nem os avisos de financiamento europeu publicadas pela empresa. Com elas
a produção fica estabelecida:

- https://www.batiltesouras.com/amarca/ — "Desde 1964 que a Batil é garantia de qualidade
  na **produção de tesouras**. […] O método tradicional de manufatura é uma preocupação
  constante […] permitiu a aplicação de **novos métodos de fabrico**, maximizando tanto o
  processo, como a capacidade de produção."
- https://serafimfertuzinhos.com/projeto-si-inovacao/ (avisos Portugal 2020/FEDER da
  empresa) — "A Serafim Fertuzinhos, S.A. é a **única empresa portuguesa produtora de
  tesouras**"; "Localização: Sande, S. Clemente – Guimarães". Projeto
  POCI-02-0752-FEDER-021216 «Internacionalização das Tesouras Batil»: produtos
  "comercializados sob duas marcas registadas: «Carpa» e «Batil»" e "nova linha de
  produção de tesouras de costura, cozinha e beleza". Projeto POCI-02-0853-FEDER-070571:
  "internalizar os **tratamentos térmicos** das peças em aço inoxidável".
- Catálogo https://batiltesouras.com/wp-content/uploads/2025/05/catalogo_batil_24.pdf —
  repete "Desde 1964 que a batil é garantia de qualidade na produção de tesouras".

"Produto de referência português" e `#atesouraportuguesa` continuam a não contar como
prova; a prova é a das frases acima.

Campos: `location` = Braga / `guimaraes` (local de produção nos avisos FEDER), `founded`
1964 (dito pela marca em `/amarca/` e no catálogo; a página inicial diz "anos 60"; falta
uma fonte independente), redes `batiltesouras` (Instagram e Facebook, ligadas no rodapé).
Ficam de fora: `products` (não há tipo `tesouras` em `products.yaml`; propor em PR
próprio), `where_to_buy` (a loja é `lojadatesoura.com`, só em http) e `media` (logótipo
candidato em `https://www.batiltesouras.com/fonthost/batil-logo.svg`, por aprovar por um
maintainer). Os avisos FEDER e o catálogo são da própria empresa, não fontes
independentes para `verification`.

## 10. Primal Path — fraco, fica em lead

Comida e sabonetes "primal" (pemican, sebo bovino), com origem de matéria-prima
portuguesa declarada — "Carne desidratada e gordura bovina purificada de pastagem
**alentejana DOP**" e "Fabricado e curado em pequenos lotes" (sem país). A página "sobre"
é narrativa e não afirma produção em Portugal. Origem de ingredientes ≠ local de fabrico, e
é o critério que falha.

## 11. Quase Quase — fraco, fica em lead

Cozinha/produção alimentar com entregas. O site não tem nenhuma frase de produção em
Portugal; as ocorrências de "Portugal" são de envios e de histórias da equipa. Sem prova
no site, não entra.

## 12. Moodbags — forte pela imprensa, total, sem site próprio

Bolsas de ombro de algodão. Rascunho em `data/brands/moodbags.yaml`.

- https://www.moodbags.pt/ está ativo, mas é a página de palavra-passe da Shopify: "Loja
  em manutenção. Prometemos ser breves. Encomendas e mensagens pela página do Instagram
  @moodbags_pt". Não tem frase de produção; fica registado como `website`.
- Instagram `@moodbags_pt`, bio: "Bolsas feitas à mão na Ilha da Madeira. Peças criadas
  devagar, em pequenas quantidades."
- NiT, Daniel Bento, 2023-06-12,
  https://www.nit.pt/compras/lojas-e-marcas/os-sacos-nacionais-muito-praticos-onde-cabe-tudo-o-que-precisa-levar-para-a-praia
  — "A nova marca portuguesa, chamada Moodbags", "Lançada no dia 15 de maio", "Todas as
  peças da Moodbags são feitas à mão"; nomeia a fundadora (Carla, 51 anos, "A
  madeirense"), algodão como matéria-prima, personalização por encomenda, preços entre
  25 € e 59 € e venda só pelo Instagram à data.

A imprensa independente confirma a marca, o fabrico à mão pela fundadora e a ligação à
Madeira, o que satisfaz a regra de prova por imprensa (§3.4). Ressalva para o maintainer:
a NiT diz que a fundadora é madeirense mas não escreve onde as peças são feitas; "Ilha da
Madeira" como local de produção vem da bio do Instagram.

Campos: `location` = `madeira` sem concelho (a marca só diz "Ilha da Madeira"); primeira
marca da região. `founded` 2023 a partir da data de lançamento na NiT. Sem `media`: as
imagens do Instagram e da imprensa não são permitidas e o site não tem produtos.
`price_range` fica por pôr até haver loja com preços. Atenção à homonímia: `moodbags.pl`
(pele, Polónia) e a Moodbags do Brasil são outras marcas e não servem de fonte.

## 13. Celeris — revisita, continua fraco por causa da terra

Já investigado em `research-2026-10-24.md`: catálogo com itens Celeris e Matties, carteiras
oficiais de Benfica/Sporting/Porto sem origem e chinelos de Serra da Estrela
"fabricado por unidades produtivas em Portugal" → abrangência `parcial`, local deixado
vazio porque só diz "Norte de Portugal".

A pesquisa de hoje acrescenta o morada da empresa no rodapé de
https://celerisworld.com/ — "Celeris International Sales Department, Rua de Roriz, 71,
Fareja — **Fafe** — Portugal". Fafe é uma terra de calçado e couro; se a empresa
confirmar que a produção é lá, entra com `location` = Fafe. A morada comercial sozinha não
prova produção.

## 14. Alfabrent — fora de âmbito

Postos de combustível e distribuição de combustíveis a granel (Guimarães, Moreira de
Cónegos, Silvares, Santo Tirso, Mondim de Basto, Amareleja, Safara), inscrita no INPI. Não
há linha de produtos fabricados em Portugal — é distribuição de combustível. Resposta
tipo a quem submeteu: o catálogo lista produtos, não serviços.

## 15. BananaSplit — fora de âmbito

`bananasplit.net` é uma aplicação (páginas `/agents/`, `/ai/`, `/pt-br/`, widgets iOS,
Apple Pay). O "BananaSplit is made in Portugal" citado por quem submeteu refere-se ao
software. Fora do âmbito de marcas de produto.

---

## 16. Rust & May — forte, total (pedido do maintainer, fora das submissões)

Peças bordadas com expressões portuguesas (t-shirts, sweatshirts, meias, bonés, linha de
criança), personalização no site. Loja Shopify em rustandmay.com, também grossista no Faire.
Empresa (página de termos): Joana Dias Oliveira – Design, Unipessoal, Lda, NIF PT513821333,
sede no Porto. A fábrica não é indicada. Fundadora Joana Dias. Fontes consultadas a
2026-12-10:

- https://rustandmay.com/products/allergic-to-people-socks — "Made in Portugal". O
  catálogo `/products.json` tem 28 ocorrências de "Made in Portugal"; a ficha da t-shirt
  Many Years não indica origem.
- Time Out Lisboa, 2021-01-11,
  https://www.timeout.pt/lisboa/pt/compras/do-sofa-para-a-rua-marcas-portuguesas-com-loungewear
  — "As colecções são desenhadas por Joana e 100% fabricadas em Portugal, a partir de
  materiais naturais como o algodão e o linho"
- E-konomista, 2020-03-30, https://www.e-konomista.pt/moda-lojas-online-portuguesas/ —
  "Igualmente portuguesa e com fabrico nacional, a Rust & May ficou conhecida pelas
  t-shirts em algodão com frases bordadas"
- Sapo / The Glitter Dream, 2026-11-07,
  https://sapo.pt/artigo/glitter-brands-7-marcas-portuguesas-que-estao-no-nosso-radar-6aef1726ecae781d7384bf81
  — "A marca portuguesa nasceu no Porto, em 2016, pelas mãos de Joana Dias"
- Portugal Têxtil, 2016-06-28 — "A Rust and May nasceu no final de 2015" (`founded: 2015`).
- Time Out Porto, 2024-02-23, lista-a entre as lojas online; a NiT referia um showroom no
  Porto em 2017, que não entra como loja.

Rascunho criado: `rust-and-may.yaml`. Falta confirmar a produção por email com a marca
(e a terra da fábrica).

---

## Próximos passos sugeridos

1. Rascunhos a criar já: **Estelita Mendonça**, **SMTHNG**, **Portside**,
   **Marshmellow Fabrics** (com o âmbito por amostrar), **Animalzan** (parcial) e
   **Seajure** (depois de confirmar numa ficha de produto). Já criados como rascunho:
   **Batil** (`batil.yaml`) e **Moodbags** (`moodbags.yaml`).
2. ~~Decisão do maintainer: **categoria para lãs e materiais de tricô**~~ Feito: categoria
   `las-e-fios` criada e rascunho `retrosaria-rosa-pomar.yaml` criado nela.
3. Contactos a fazer (uma mensagem cada): A Fábrica dos Chapéus, Celeris (terra de
   produção) e Primal Path.
4. Respostas automáticas possíveis: Alfabrent e BananaSplit — fora de âmbito.
