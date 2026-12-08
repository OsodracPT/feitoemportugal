# Contribuir / Contributing

[Português](#português) · [English](#english)

## Português

O Feito em Portugal é uma base de dados aberta de marcas que fabricam em Portugal.
Qualquer pessoa pode sugerir uma marca, corrigir uma ficha ou melhorar o código.

### O critério

Uma marca entra quando o **próprio site** diz que os produtos são feitos em Portugal.
"Marca portuguesa" ou "desenhado em Portugal" não chega. Uma marca estrangeira entra
quando a maior parte do que vende é feita cá. Se só uma parte for feita em Portugal, a
ficha diz qual.

### Sugerir uma marca

Usa o formulário em [feitoemportugal.org/submeter](https://feitoemportugal.org/submeter).
Pedimos:

- o nome e o site da marca, e a categoria (ou «Outra / não sei»);
- duas ou três frases **tuas** sobre o que a marca faz. Não copies o texto da marca:
  os dados são publicados sob CC BY 4.0 e têm de ser nossos para os licenciar;
- se souberes, como sabes que é feito em Portugal: conheces a oficina, ou o site diz
  onde fabricam. Só quem mantém o projeto lê esta resposta;
- o distrito e o concelho onde fabrica, se souberes. A morada do escritório ou da
  loja não conta;
- um email, se quiseres que te avisemos quando a marca for publicada. Nunca é
  publicado.

Antes de publicar, um responsável pelo projeto confirma que a produção é mesmo em
Portugal. A ficha começa como rascunho e a marca aparece no site quando for revista.

Também podes usar a issue
[Sugerir uma marca](../../issues/new?template=nova-marca.yml) no GitHub. Aí pedimos
a página onde a marca diz que fabrica em Portugal, com a frase; um responsável
confirma-a e põe a etiqueta `aprovado`, e um robô cria a ficha como rascunho num
pull request.

Se trabalhas na marca ou és dono, diz-o no formulário. Podes sugerir a tua própria
marca; só pedimos que o digas.

### Corrigir uma ficha

Cada ficha tem um link "Sugerir correção" no fim, que abre o formulário
[Corrigir uma marca](../../issues/new?template=correcao.yml) já preenchido. Junta uma
fonte sempre que puderes, de preferência do site da marca.

### Pedir o selo de verificação

O selo quer dizer que alguém do projeto confirmou a produção por um meio
independente do site da marca: uma visita, um certificado, o contacto com o
fabricante. Não se paga. As marcas podem pedi-lo com o formulário
[Pedir verificação](../../issues/new?template=pedido-verificacao.yml). Um
responsável pelo projeto analisa cada pedido e, se confirmar a produção, preenche
o bloco `verification` da marca. A página
[/selo](https://feitoemportugal.org/selo) explica o processo.

### Editar os ficheiros diretamente

Se preferires um pull request, cada marca é um ficheiro YAML em `data/brands/`. O
[README](README.md#adding-or-editing-a-brand) explica o formato e
[`docs/collecting-brand-data.md`](docs/collecting-brand-data.md) explica como
investigar uma marca. Põe a frase que prova a produção na descrição do pull request
ou em `docs/leads/`, nunca no YAML, e deixa `status: draft` e o bloco
`verification` como estão.

Antes de abrir o pull request, corre:

```bash
pnpm validate && pnpm typecheck && pnpm test && pnpm build
```

### Código e textos do site

Os textos da interface estão em `site/src/i18n/pt.json` e `en.json`, sempre nas duas
línguas. Português de Portugal. Commits no formato
[Conventional Commits](https://www.conventionalcommits.org/).

### Licenças

Ao contribuir, aceitas que o teu trabalho fica sob as licenças do projeto: o código
sob [MIT](LICENSE) e os dados e descrições das marcas sob
[CC BY 4.0](DATA_LICENSE).

## English

Feito em Portugal is an open database of brands that make their products in
Portugal. Anyone can suggest a brand, fix a brand page or improve the code.

### The rule

A brand is listed when **its own website** says its products are made in Portugal.
"Portuguese brand" or "designed in Portugal" is not enough. A foreign brand
qualifies when most of what it sells is made here. When only part is made in
Portugal, the brand page says which part.

### Suggest a brand

Use the form at [feitoemportugal.org/en/submit](https://feitoemportugal.org/en/submit).
It asks for:

- the brand's name, website and category (or "Other / not sure");
- two or three sentences **of your own** about what the brand makes. Do not copy
  the brand's text: the data is published under CC BY 4.0 and has to be ours to
  license;
- if you can, how you know it is made in Portugal: you know the workshop, or the
  site says where they make it. Only the maintainers read this answer;
- the district and municipality where it makes things, if you know. An office or
  shop address does not count;
- an email, if you want us to tell you when the brand goes live. It is never
  published.

Before publishing, a maintainer confirms that production really is in Portugal.
The brand starts as a draft and goes live once it has been reviewed.

You can also open a
[Suggest a brand](../../issues/new?template=nova-marca.yml) issue on GitHub. That
form asks for the page where the brand says it makes its products in Portugal,
with the sentence; a maintainer checks it and adds the `aprovado` label, and a bot
writes the brand file as a draft in a pull request.

If you work for or own the brand, say so in the form. You can suggest your own
brand; we only ask that you say it is yours.

### Fix a brand page

Every brand page ends with a "Suggest a correction" link that opens the
[Correct a brand](../../issues/new?template=correcao.yml) form, filled in. Add a
source when you can, ideally on the brand's own site.

### Ask for the verified badge

The badge means someone on the project confirmed production independently of the
brand's website: a visit, a certificate, contact with the manufacturer. It is
free. Brands can ask for it with the
[Request verification](../../issues/new?template=pedido-verificacao.yml) form. A
project maintainer reviews each request and, once production is confirmed, fills
in the brand's `verification` block. The
[/en/badge](https://feitoemportugal.org/en/badge) page explains the process.

### Edit the files directly

If you prefer a pull request, each brand is one YAML file in `data/brands/`. The
[README](README.md#adding-or-editing-a-brand) covers the format and
[`docs/collecting-brand-data.md`](docs/collecting-brand-data.md) covers how to
research a brand. Put the sentence that proves production in the pull request
description or in `docs/leads/`, never in the YAML, and leave `status: draft` and
the `verification` block as they are.

Before opening the pull request, run:

```bash
pnpm validate && pnpm typecheck && pnpm test && pnpm build
```

### Code and site copy

Interface text lives in `site/src/i18n/pt.json` and `en.json`, always in both
languages. Portuguese means European Portuguese. Commits follow
[Conventional Commits](https://www.conventionalcommits.org/).

### Licences

By contributing, you agree that your work is published under the project's
licences: code under [MIT](LICENSE), data and brand descriptions under
[CC BY 4.0](DATA_LICENSE).

## For maintainers

The issue forms use four labels. Create them once:

```bash
gh label create nova-marca  --color 11624A --description "Sugestão de marca"
gh label create correcao    --color FBCA04 --description "Correção a uma ficha"
gh label create verificacao --color 0E8A16 --description "Pedido de verificação"
gh label create aprovado    --color 5319E7 --description "Converte a sugestão num pull request"
```

`aprovado` on a `nova-marca` issue runs `.github/workflows/issue-to-pr.yml`, which
calls `scripts/issue-to-pr.ts`. The conversion itself is
`submissionFromIssue()` in `packages/schema/src/submission.ts`, which refuses a
brand already listed (same slug or same website), checks every field against the
schema and the taxonomy, and notes anything a maintainer should look at, such as a
description that repeats the brand's own words. The workflow header lists the
repository settings it needs.

The web form goes through the same conversion (`submissionFromForm()`), via
`submit-api/`. Its evidence is optional: what the submitter wrote under "how do you
know", and their email if they left one, reach the maintainer by email only, never
the public pull request. A category of `outra` means the submitter did not know
it; `pnpm validate` fails until a maintainer picks one.

Before merging such a pull request: confirm production on the brand's own site and
corroborate it (see `.claude/agents/brand-researcher.md`), add subcategory, tags, products and a logo, and set `status: published`. A draft
merges without error but never reaches the site, so the validate workflow puts a
warning on every brand the pull request adds that is still a draft.
