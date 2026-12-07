# CopperWorks — pesquisa completa (PR #6, 2026-12-07)

Pedido do formulário "Sugerir uma marca" (2026-12-07): slug `copperworks`, site
https://copperworks.pt, evidência https://copperworks.pt/quemsomos/, frase
"A CopperWorks é um fabricante português especializado em alambiques de cobre,
equipamentos de destilação artesanal e profissional, sistemas para produção de óleos
essenciais e artigos de cozinha em cobre."

## Veredicto

**Forte.** É a melhor evidência dos três pedidos de Dezembro: a marca afirma que
fabrica, o registo comercial diz que a sociedade fabrica metal no mesmo endereço da
loja, e a Junta de Freguesia descreve essa aldeia como um dos poucos sítios do país
onde se fazem alambiques de cobre. Publicável já a nível 2 ("Com fontes") — o
maintainer só tem de por as fontes em `verification.sources` e passar `status`.

## Quem está por trás

- **Asalco - Copper Works, Lda**, NIPC **514998130**, sociedade por quotas, capital
  € 5.000,00, constituída em **2018-09-05**.
- Morada: **Rua Monte Carvalhoso, n.º 420, 4550-840 São Martinho de Sardoura,
  Castelo de Paiva** (Aveiro) — a mesma morada do site/loja e da loja física.
- CAE principal **25992** "Fabricação de outros produtos metálicos diversos, n.e.";
  secundário 47910 (retalho por correspondência/internet).
- O site é uma montra WooCommerce própria, 500 artigos lidos pela API da loja.

## Prova de produção (o que diz a marca)

Citações verificadas no site a 2026-12-07:

- https://copperworks.pt/ — "ALAMBIQUES TRADICIONAIS — Fabricados artesanalmente em
  Portugal"; título: "Alambiques de Cobre Premium | Fabricante em Portugal".
- https://copperworks.pt/en/ — "Made in Portugal — Handcrafted in our own facilities,
  combining tradition, experience and precision in every piece of equipment."
- https://copperworks.pt/en/ — "Certified Artisan Production: We are an officially
  recognised artisanal production workshop…" (certificado não nomeado, ver riscos).
- Fichas da loja: **137 dos 500 artigos** trazem uma fórmula de origem/artesanato,
  quase sempre "Feito à mão" / "Produzido à mão" / "martelada à mão" (ex.: "Cataplana
  Muse — Feita à mão"; "Alambique Italiano 5L — Produzido à mão").

## Prova independente

1. **Registo comercial** (firmas.pt, empresite.jornaldenegocios.pt, racius.com,
   iberinform.pt, todos concordantes): CAE 25992 de *fabricação* de produtos metálicos,
   com sede no Monte Carvalhoso. Não é uma empresa comercial com marca registada; é
   uma sociedade de fabrico.
2. **Junta de Freguesia de São Martinho de Sardoura**
   (jf-smartinhodesardoura.pt/pontos_de_interesse-explore-a-arte-do-cobre/): "Na
   década de 50 do século XX… nasceu a arte de trabalhar o cobre em S. Martinho de
   Sardoura. Atualmente são 3 as empresas, localizadas no lugar de Monte Carvalhoso,
   que dão vida a este ofício… emprega quase uma centena de pessoas. Em cobre são
   feitos elementos decorativos e utensílios, mas o artigo mais produzido aqui é o
   alambique." A morada da Asalco fica exatamente nesse lugar.

## Loja e preços (2026-12-07, API da loja, 500 artigos)

- 450 artigos com preço, 50 a € 0,00 = orçamento (destilarias de 500–1000 L).
- Mediana de todos os artigos: € 109,28 (inclui acessórios de € 1–12).
- Alambiques domésticos com preço (1,75–10 L): € 245,39 / € 264,40 / € 275,72 /
  € 478,42 → **mediana € 270,06**, usada em `typical_price`.
- gama profissional até € 3.460,06 (coluna de válvulas com gin box); € 3.073,60
  (coluna 100 L).
- Cozinha em cobre: tachos pasteleiro desde € 15,95; cataplana Ø 21 € 56,48; caneca
  0,4 L € 28,54. Candeeiros em cobre desde € 156,21.
- `price_range: 2`. O validador calcula o nível pelas bandas do *tipo de produto*, não
  pelas da categoria: com 150/400/1200 €, a mediana de € 270,06 cai no nível 2. Se o
  maintainer achar que um alambique doméstico é €€€, são as bandas que se mexem, não o
  nível desta marca.

## O que mudei no ramo

- `data/brands/copperworks.yaml`: descrição reescrita (texto da marca não entra),
  subcategoria nova, tipos de produto, `tags`, `price_range`, `typical_price`,
  `where_to_buy.online_store`. Mantido `status: draft` e `verified: false`.
- `data/taxonomy/products.yaml`: tipo novo **`alambiques-e-destilacao`** (nada na
  tabela cobria alambiques; as bandas 150/400/1200 € são o mercado, não este catálogo).
- `data/taxonomy/categories.yaml`: subcategoria nova **`destilacao-e-alambiques`** em
  Casa e decoração. Alternativa: `cutelaria-e-mesa`; a subcategoria é opcional, o
  maintainer pode tirar as duas entradas se preferir não alargar a taxonomia agora.
- `docs/leads/prices.csv`: 7 preços observados.
- `docs/leads/evidence-community.md`: linha do formulário movida para dentro da tabela
  e mais duas citações do site.

## Riscos e notas honestas

- **"50+ anos de experiência"**: a sociedade é de 2018. Os 50 anos são do ofício na
  freguesia (década de 1950, segundo a Junta) e/ou do percurso anterior dos gente da
  casa. Deixei `founded` vazio. Se o maintainer quiser um ano, 2018 é o único datado.
- **"Certified Artisan Production / officially recognised artisanal production
  workshop"**: não diz qual o certificado. Pedir número do registo de empresa artesã
  se se quiser usar essa frase no site.
- **Confusão de nomes**: no mesmo lugar do Monte Carvalhoso há mais duas empresas de
  cobre, entre elas **Coppercrafts** (M. Silva, Seabra & Cª., Lda, coppercrafts.eu,
  também "mais de 50 anos"). São sociedades **diferentes** da Asalco; guardar isto para
  alguém não juntar as duas marcas no catálogo ou não acusar esta de copiar aquela.
- **Origem do cobre**: "Cobre 99,9% puro", origem da matéria-prima não declarada.
  `scope: total` pelo que se lê (o fabrico é próprio, nada aponta para montagem fora);
  se o maintainer quiser prudência, `parcial` + nota "chapa de cobre e acessórios em
  inox/latão sem origem declarada" também se defende.
- **Instagram**: o formulário deu `copperworks.pt`; não verificado (o site não leva
  link direto no rodapé que consegui ler, e o Instagram não responde sem sessão).
- Site atual é recente: primeiro recorte no Wayback de **2023-02-16**, imagens de
  upload de 2023 e 2026; a empresa já existia antes do site.

## Fontes candidatas para `verification.sources` (nível 2)

- https://firmas.pt/detalhes/asalco-copper-works-lda — registo comercial, NIPC
  514998130, CAE 25992 (fabricação), morada Monte Carvalhoso.
- https://www.racius.com/asalco-copper-works-lda/ — constituição 2018-09-05, capital
  € 5.000, "fabricação e comércio de artigos de artesanato em cobre e estanho".
- https://jf-smartinhodesardoura.pt/pontos_de_interesse-explore-a-arte-do-cobre/ —
  Junta de Freguesia: o ofício do cobre no Monte Carvalhoso, o alambique como artigo
  principal.

## Falta decidir (maintainer)

1. Publicar (`status: published`) e por as fontes acima — está a nível 2.
2. Aceitar ou cortar as duas entradas novas de taxonomia.
3. Logótipo/fotografias (`media/`), se quiser; não coloquei nada.
4. Loja física na morada: a morada é de fabrico; não confirmei se há venda ao público
   (AGENTS §3.6), por isso `where_to_buy` só tem a loja online.
5. `scope` total ou parcial (ver riscos).
