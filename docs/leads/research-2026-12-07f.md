# Seajure — pesquisa completa (PR #10, 2026-12-07)

Pedido do formulário "Sugerir uma marca" (2026-12-07): slug `seajure`, site
https://www.seajure.com/, evidência https://www.seajure.com/pt/pages/conceito, frase
copiada "Inspirada pelo mar e movida pela paixão pelo saber-fazer artesanal, a Seajure é
uma marca portuguesa que cria sapatos de vela premium e acessórios náuticos, produzidos
artesanalmente em Portugal."

## Veredicto

**Fraco — segurar como pista, não publicar.** A marca afirma a origem com força e em
todas as páginas, e os sapatos são claramente um produto de oficina (costuras, pele,
cortiça). Mas **nada independentemente confirma onde são feitos**: o site não nomeia
oficina, morada de produção nem região; a única entidade pública por trás do site é uma
**sociedade comercial**, cujo objecto social é vender calçado, não fabricá-lo; e a loja da
marca no Etsy declara "item location: Germany" com envio da Polónia. Não é sinal de
fabrico fora de Portugal — é ausência de prova, e é exactamente o tipo de caso em que o
§1 manda não preencher lacunas com inferências ("Guimarães é terra de calçado, logo…").

## O que a marca diz

Citações verificadas no site a 2026-12-07:

- https://www.seajure.com/pages/concept — "All Seajure products are **handmade in
  Portugal by skilled artisans**, using premium leather, nubuck, natural hemp, and
  thoughtful vegan alternatives."
- https://www.seajure.com/collections/boat-shoes — "**Premium Boat Shoes Handcrafted in
  Portugal**"; nos textos de cada produto: "**Lovingly handmade in Portugal**", "Crafted
  from premium natural hemp… for durability and breathability".
- Página de contacto: e-mail `info@seajure.com`, morada **Rua Do Alto Nº 88, 4815-178,
  Lordelo, GUIMARANS, Portugal**.

## O que encontrámos por fora

1. **Registo comercial**: **STYLISH ARGUMENT, UNIPESSOAL LDA**, NIPC **516513265**,
   sociedade unipessoal por quotas, constituída **2021-07-05**, sede em Rua do Alto 88,
   Lordelo (Guimarães) (registos em racius.com e eikr.pt). **Objecto**: "comércio a
   retalho, por grosso, por correspondência ou via internet de calçado, vestuário,
   marroquinaria e viagem; formação profissional" — **não** declaração de fabricação.
   Nota: a sede é a mesma morada publicada no site.
2. **Loja Etsy** (`etsy.com/uk/shop/Seajure`): 5 anos de loja, 151 vendas, 4,6/5, e
   artigos com "Item location: **Germany**", "Ships from: **Poland**", preços
   106,06–151,08 €. Coerente com um armazém/logística europeus; não prova fabrico nem o
   desmente.
3. **Sem imprensa, sem selo, sem prémios**: não encontrámos reportagem, entrevista à
   fundadora, participação em feiras do calçado, selo Portugal Sou Eu nem fotografias de
   oficina. O site não tem página "about" com equipa.

## Loja e preços (2026-12-07, colecção de sapatos de vela)

- Corrente: **€ 109** (Neum, Tempest, Mossy, Balos, Paramali, Tabarka, Laurito, Carova,
  Landfall), **€ 119** (Worbarrow, Exuma, Sugiton, Untamed, Solitude, Sunlit, Wavecrest,
  Norte), **€ 129** (Kuta, Oran, Achmelvich), **€ 149** (Vik, Pampelonne).
- **Mediana: € 119** → nível 2 nas bandas de `sapatos` (60/130/250 €). Oito preços em
  `prices.csv`.

## O que mudei no ramo

- `data/brands/seajure.yaml`: descrição reescrita (a do formulário é texto de marketing e
  tinha de sair), `tags` vegano/unissexo, produto `sapatos`, `price_range`,
  `typical_price`, `where_to_buy`, e nota de produção pt/en que diz o que é claim e o que
  não está provado. **Retirado `location`** (era Braga/Guimarães, a morada registral da
  sede; §3.5 pede o local de produção). Mantido `status: draft` e `verified: false`.
- `docs/leads/prices.csv`: 8 preços observados.
- `docs/leads/evidence-community.md`: linha do formulário movida para dentro da tabela e
  mais duas citações do site.
- Sem alterações de taxonomia: `sapatos` já existia.

## O que falta para isto subir de nível

Perguntas concretas à marca (uma linha cada):

1. Onde são feitos os sapatos — oficina, morada e se é a própria empresa ou uma fábrica
   de terceiros (e, sendo terceiros, nome).
2. Qual a entidade que produz e o seu CAE de fabrico (a dona do site tem CAE de comércio).
3. Porque é que a loja Etsy declara origem Alemanha/Polónia.
4. Se têm selo Portugal Sou Eu ou certificação de origem.
5. Se os "acessórios náuticos" (cintos, carteiras) são feitos no mesmo sítio — para
   entrar no `products`.

Com (1) e (2) isto sobe facilmente para nível 2; sem elas fica como pista.

## Riscos e notas honestas

- O domínio é `.com` e a empresa está registada em Guimarães; nada disto prova nada em
  qualquer sentido.
- O Etsy com origem Alemanha pode significar apenas um centro logístico — não escrevi em
  lado nenhum que o produto não é português, apenas que não está provado.
- `scope: total` é o claim da marca, não uma verificação: está acompanhado da nota. Se o
  maintainer preferir não registrar um claim forte no campo estruturado, passar para
  `parcial` ou `nao-disponivel` até haver resposta.

## Falta decidir (maintainer)

1. Escrever à marca (`info@seajure.com`) com as cinco perguntas.
2. Decidir se `scope: total` se mantém enquanto não houver resposta.
3. Logótipo/fotografias (`media/`) — não coloquei nada.
