# BananaSplit — pesquisa completa (PR #9, 2026-12-07)

Pedido do formulário "Sugerir uma marca" (2026-12-07): slug `bananasplit`, site
https://bananasplit.net/, evidência https://bananasplit.net/, frase copiada "BananaSplit
is made in Portugal", submetido pela própria marca.

## Veredicto

**Fora de âmbito — rejeitar.** O BananaSplit é uma **app** de dividir despesas
(iPhone, Android, web). Não há artigo fabricado, portanto não há "feito em Portugal" para
verificar: o critério de entrada deste repositório são marcas que **fabricam** cá, e a
taxonomia não tem tipo de produto para software. Neste ramo **retirámos o
`data/brands/bananasplit.yaml`** que o formulário criou — ficaria em `data/brands/` com
`category: tecnologia` e `production.scope: total`, que são dados falsos para um serviço
digital.

Dois motivos a mais, menores mas reais:

1. **A frase citada não existe no site.** Percorridos a homepage, `/about/`, `/story/`,
   `/why/`, `/team/`, `/terms/`, `/contact/` e as primeiras 25 entradas do `sitemap.xml`
   (são 310), mais o `bundle` JavaScript: as únicas ocorrências de "Portugal" são a lista
   de idiomas ("English, Portuguese (Portugal and Brazil) and Spanish"). O que o site
   declara é só `"address": {"addressCountry": "PT"}` no JSON-LD da organização — país,
   não origem de fabrico.
2. **O `district: braga` do formulário não tem suporte.** Nada no site dá localização
   além de PT; a primeira campanha descrita no blog foi em **Paredes de Coura**, que é
   distrito de **Viana do Castelo**.

## O que é, para o registo

- App de despesas partilhadas; fundador e CEO **Diogo Ferreira**, com **Leonardo
  Berteotti** (página `/team/`, com URLs pessoais; a fotografia da equipa é tirada em
  Buenos Aires). Contacto `hello@bananasplit.net`.
- Preços: grátis; "Banana Gold" € 1,99/mês, € 19,99/ano, € 59,99 vitalício (JSON-LD da
  própria página). Não entram em `prices.csv`: não é um artigo.
- LinkedIn descreve a empresa como fundada em **2025**, uma pessoa. Entidade legal: os
  termos de serviço (2026-12-04) **não identificam empresa nem jurisdição** — não
  encontrámos NIPC.
- Existe no **Wikidata (Q141933953)** como aplicação de software.
- Loja de aplicações: App Store (Apple) e Google Play — distribuição por terceiros, como
  é óbvio num produto digital.

## O que mudei no ramo

- Removido `data/brands/bananasplit.yaml`.
- `docs/leads/evidence-community.md`: linha do formulário movida para dentro da tabela,
  com nota de rejeição na secção da maintainer.
- `docs/leads/research-log.csv`: `bananasplit,2026-12-07,full,out-of-scope`.
- Nada de taxonomia, nada de preços.

## A decisão de produto por trás disto

Se algum dia se quiser listar software feito em Portugal, isso é uma **decisão de
produto** e não uma pesquisa: exige (a) decidir o que conta como "feito" para código
(onde se escreve, quem emprega, onde correm os servidores), (b) categoria e tipos de
produto novos, e (c) critérios de prova diferentes — não há fábrica, caixas, nem selo.
Enquanto essa decisão não existir, pedidos assim fecham-se com "fora de âmbito". Não
criámos um tipo `software` à pressa por causa de um pedido.

## Falta decidir (maintainer)

1. Fechar o PR sem merger (ou merge dele só para ficar o registo em `docs/leads/` e a
   remoção do YAML — é o que este ramo faz).
2. Responder ao submitter: agradecimento curto + motivo ("só artigos fabricados em
   Portugal").
3. Se houver interesse em software, abrir issue de produto em vez de reabrir este caso.
