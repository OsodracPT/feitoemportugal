# Delicious Diamonds — pesquisa completa (PR #8, 2026-12-07)

Pedido do formulário "Sugerir uma marca" (2026-12-07): slug `delicious-diamonds`, site
https://deliciousdiamonds.pt, evidência https://deliciousdiamonds.pt/, frase copiada
"© MMXXVI · Feito à mão em Portugal" (o rodapé do site).

## Veredicto

**Forte.** A marca diz onde fabrica, nomeia a responsável, e a imprensa regional e em
língua inglesa descrevem o atelier de Leiria em funcionamento e a data de fundação. É o
candidato mais pronto dos cinco pedidos desta vaga: nível 2 com três fontes.

## Quem está por trás

- Titular: **Chef Joana Marinho**, pessoa singular, com o NIF publicado nos termos do
  site (não copiamos o número para o repositório). Site: "A Delicious Diamonds é uma
  casa de chocolataria sediada em Leiria, Portugal, fundada em 2018."
- Formação: engenharia civil, segundo a página A Chef; chocolatiere autodidata.
- Entidade no **Wikidata (Q140073877)**, "Portuguese artisanal chocolate brand", país
  Portugal, sítio administrativo Leiria, sítio oficial, Instagram `dd_chocolates` — o
  que confirma o identificador do formulário.
- Não encontrámos sociedade comercial em seu nome: é negócio de pessoa singular, por isso
  não há NIPC nem CAE a citar.

## Prova de produção (o que diz a marca)

Citações verificadas no site a 2026-12-07:

- https://deliciousdiamonds.pt/boutique (FAQ da loja) — "Os bombons são feitos à mão?
  **Sim. Cada peça é feita à mão no nosso atelier em Leiria, em pequenos lotes.**"
- https://deliciousdiamonds.pt/termos — "casa de chocolataria sediada em Leiria,
  Portugal, fundada em 2018"; titular identificada com NIF, contacto `hello@`.
- Rodapé do site: "Feito à mão em Portugal".
- Fichas de produto: "Tablete lapidada de chocolate de leite, **pintada à mão** na cor da
  estação."

## Prova independente

1. **Portugal Resident** (portugalresident.com, 2026-09-14, "Leiria chocolatier wins in
   Spain"): "A smoked chestnut bonbon created at the **Delicious Diamonds atelier in
   Leiria** has won the dessert category of the 16th Cociña con Castaña de Galicia
   competition… by chocolatier Joana Marinho, **who founded the Leiria house in 2018**."
2. **Diário de Leiria** (diarioleiria.pt, 2026-08-31): "Bombom de Leiria conquista prémio
   em concurso na Galiza — a fundadora da Delicious Diamonds, de Leiria, venceu na Galiza
   uma competição com um bombom de castanha fumada."
3. **The Intelligent** (theintelligent.pt, 2026-09-14): "**Num atelier discreto em
   Leiria, Joana Marinho dedica-se, desde 2018, à produção de bombons em pequenas
   séries.**"
4. Aparição em televisão nacional (Bom dia Alegria, TVI, 2026-09-09), contada pelo
   caderno da própria marca — fraca como fonte, mas coerente com o resto.

## Loja e preços (2026-12-07, JSON estruturado da boutique)

- Milk Diamond Bar (tablete pintada à mão) **€ 18,90**; Amber Noir € 26,90; Raspberry
  Diamond € 27,90; Ritual de Dezembro (3 bombons) € 30,00; versões "Grand" € 43,90–56,00;
  Gemstone Trilogy (3 tabletes) € 50,90.
- **Mediana dos quatro artigos correntes: € 27,40** → `price_range: 4`.
- Nota honesta sobre o nível: as bandas de `chocolate` comparam com "uma tablete de
  chocolate de 100 g" a 2/4/7 €, que é o supermercado. Qualquer chocolataria de autor
  cai no nível 4 com isto. Se o maintainer achar que €€€€ numa tablete é ler mal, mexe-se
  nas bandas, não neste campo.
- Encomendas: loja online com carta mensal e "À Medida"; o site diz que envia para
  Portugal continental — não confirmámos pontos de venda físicos, por isso
  `where_to_buy` só tem a loja online (§3.6).

## O que mudei no ramo

- `data/brands/delicious-diamonds.yaml`: descrição reescrita (o rodapé do formulário não
  entra), `alt_names`, subcategoria `doces-e-chocolate`, `tags`, `products`,
  `founded: 2018`, `price_range`, `typical_price`, `where_to_buy`. Mantido
  `status: draft` e `verified: false`.
- `docs/leads/prices.csv`: 6 preços observados.
- `docs/leads/evidence-community.md`: linha do formulário movida para dentro da tabela e
  mais duas citações do site.
- Sem alterações de taxonomia: `chocolate` e `doces-e-chocolate` já existiam.

## Riscos e notas honestas

- **Matéria-prima**: o chocolate vem de fora (a marca não declara origem do cacau nem do
  fornecedor). `scope: total` porque o produto acabado é fabricado no atelier — é o que o
  §3.4 diz que importa.
- **Nível de preço**: ver acima; o nível 4 é verdadeiro mas depende das bandas.
- **Pessoa singular**: não há registo comercial de sociedade para citar; as fontes são o
  site (que publica a identificação legal) e a imprensa. É suficiente para nível 2; se se
  quiser nível 3, é falar com a marca.
- **Morada do atelier**: o site não publica morada de loja; nada vai para
  `physical_stores`.

## Fontes candidatas para `verification.sources` (nível 2)

- https://deliciousdiamonds.pt/termos — identificação da titular, Leiria, fundada em 2018.
- https://www.portugalresident.com/leiria-chocolatier-wins-in-spain/ — imprensa
  independente: atelier em Leiria, fundação em 2018.
- https://www.diarioleiria.pt/2026-08-31/bombom-de-leiria-conquista-premio-em-concurso-na-galiza/
  — imprensa regional: a marca é de Leiria.

## Falta decidir (maintainer)

1. Publicar (`status: published`) e por as fontes acima — está a nível 2.
2. Confirmar `price_range: 4` (ou mexer nas bandas de `chocolate`).
3. Logótipo/fotografias (`media/`) — não coloquei nada.
4. Se houver pontos de venda físicos (a marca fala em "À Medida"), acrescentar depois.
