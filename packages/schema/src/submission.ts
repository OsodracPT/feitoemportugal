/**
 * Turns a "Sugerir uma marca" issue (.github/ISSUE_TEMPLATE/nova-marca.yml)
 * into a draft brand. Shared by scripts/issue-to-pr.ts and, later, the web
 * form, so both produce the same file.
 *
 * The issue body is untrusted text. Nothing from it is ever run or used as a
 * path: the slug is rebuilt from the name, every field goes through the brand
 * schema, and the result is a plain object for a YAML serialiser.
 */
import { Document, isScalar, parse } from 'yaml';
import { brandSchema, type BrandInput } from './brand.ts';
import { checkBrandReferences } from './dataset.ts';
import type { Taxonomy } from './taxonomy.ts';

/** The web form's "Outra / não sei" category: the maintainer picks the real one. */
export const OTHER_CATEGORY = 'outra';

/** GitHub renders an empty optional field as this. */
const NO_RESPONSE = '_No response_';

export interface Submission {
  /** Validated, and without the schema's defaults, so the file stays short. */
  brand: BrandInput;
  /** Optional: most submitters know the brand rather than quote its site, and a maintainer checks production anyway. */
  evidence: { url?: string; quote?: string };
  /** The submitter said they work for or own the brand. */
  fromBrand: boolean;
  /** Things a maintainer should look at before merging. */
  notes: string[];
}

export type SubmissionResult = { ok: true; submission: Submission } | { ok: false; errors: string[] };

/**
 * Splits an issue-form body into answers keyed by field id. GitHub writes each
 * field as `### <label>` followed by the answer; `labels` maps label to id.
 */
export function parseIssueForm(body: string, labels: Map<string, string>): Map<string, string> {
  const answers = new Map<string, string>();
  const sections = body.replace(/\r\n/g, '\n').split(/^### /m).slice(1);
  for (const section of sections) {
    const newline = section.indexOf('\n');
    const label = (newline === -1 ? section : section.slice(0, newline)).trim();
    const id = labels.get(label);
    if (!id) continue;
    const value = newline === -1 ? '' : section.slice(newline + 1).trim();
    if (value && value !== NO_RESPONSE) answers.set(id, value);
  }
  return answers;
}

/**
 * The id of a chosen option. Issue forms send the whole label and the id is in
 * parentheses ("Calçado / Footwear (calcado)" → "calcado"); the web form sends
 * the bare id ("calcado"), so a plain kebab-case value is taken as the id.
 */
const optionId = (value: string | undefined): string | undefined => {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return trimmed.match(/\(([a-z0-9-]+)\)\s*$/)?.[1] ?? (/^[a-z0-9-]+$/.test(trimmed) ? trimmed : undefined);
};

export const foldText = (value: string): string =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const slugify = (name: string): string =>
  foldText(name)
    .replace(/&/g, ' e ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/, '');

/** Host without `www.`, for spotting a brand that is already listed. */
export function siteHost(url: string): string | undefined {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return undefined;
  }
}

/** "@marca", "instagram.com/marca/" or "marca" → "marca". */
export function instagramHandle(value: string): string | undefined {
  const handle = value
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/^@/, '')
    .split(/[/?#]/)[0];
  return /^[A-Za-z0-9._]{1,30}$/.test(handle ?? '') ? handle : undefined;
}

/**
 * The first run of `length` words that two texts share, or null. A description
 * that repeats the brand's own sentence is copied text, which the CC BY
 * licence of the dataset cannot cover.
 */
export function sharedRun(a: string, b: string, length = 6): string | null {
  const words = (text: string) => foldText(text).split(/[^a-z0-9]+/).filter(Boolean);
  const runs = new Set<string>();
  const first = words(a);
  for (let i = 0; i + length <= first.length; i++) runs.add(first.slice(i, i + length).join(' '));
  const second = words(b);
  for (let i = 0; i + length <= second.length; i++) {
    const run = second.slice(i, i + length).join(' ');
    if (runs.has(run)) return run;
  }
  return null;
}

/** Collapses the paragraphs of a textarea answer into one line of prose. */
const prose = (value: string | undefined): string | undefined =>
  value?.replace(/\s+/g, ' ').trim() || undefined;

export interface ExistingBrand {
  slug: string;
  website: string;
}

export function submissionFromIssue(
  body: string,
  labels: Map<string, string>,
  taxonomy: Taxonomy,
  existing: ExistingBrand[],
  today: string,
): SubmissionResult {
  return submissionFromFields(parseIssueForm(body, labels), taxonomy, existing, today, 'github');
}

/** The same conversion from a web form's field-id → value map (no issue body). */
export function submissionFromForm(
  fields: Map<string, string>,
  taxonomy: Taxonomy,
  existing: ExistingBrand[],
  today: string,
): SubmissionResult {
  return submissionFromFields(fields, taxonomy, existing, today, 'web-form');
}

/**
 * The shared core. The GitHub issue adapter and the web form each build a
 * field-id → value map and feed it here, so both produce the same brand file;
 * `source` records which path it came from in `meta.source`.
 */
export function submissionFromFields(
  answers: Map<string, string>,
  taxonomy: Taxonomy,
  existing: ExistingBrand[],
  today: string,
  source: BrandInput['meta']['source'],
): SubmissionResult {
  const errors: string[] = [];
  const notes: string[] = [];

  const name = prose(answers.get('name'));
  const website = answers.get('website')?.trim();
  const evidenceUrl = answers.get('evidence_url')?.trim();
  const quote = prose(answers.get('evidence_quote'));
  if (!name) errors.push('Falta o nome da marca. / The brand name is missing.');

  const slug = name ? slugify(name) : '';
  if (name && !slug) errors.push('O nome não dá um identificador válido. / The name does not give a valid id.');

  const taken = existing.find((brand) => brand.slug === slug);
  if (taken) errors.push(`Já existe uma marca com o identificador \`${slug}\`. / A brand with the id \`${slug}\` already exists.`);
  const host = website ? siteHost(website) : undefined;
  const sameSite = host ? existing.find((brand) => siteHost(brand.website) === host) : undefined;
  if (sameSite && sameSite !== taken) {
    errors.push(`O site já está na lista, como \`${sameSite.slug}\`. / The website is already listed, as \`${sameSite.slug}\`.`);
  }

  const scope = optionId(answers.get('scope'));
  const scopeNotes = prose(answers.get('scope_notes'));
  if (scope === 'parcial' && !scopeNotes) {
    errors.push(
      'Produção parcial: diz o que é feito em Portugal. / Partial production: say what is made in Portugal.',
    );
  }

  const district = optionId(answers.get('district'));
  let region = district && district !== 'none' ? taxonomy.regions.find((r) => r.id === district) : undefined;
  const municipalityName = prose(answers.get('municipality'));
  let municipality: string | undefined;
  if (municipalityName) {
    const sameName = (m: { name: string }) => foldText(m.name) === foldText(municipalityName);
    // Submitters often know the town but skip the district. Most names are
    // unique in the country (Lagoa and Calheta are not), so the district follows.
    const candidates = region ? [region] : taxonomy.regions.filter((r) => r.municipalities.some(sameName));
    if (candidates.length === 1) {
      region = candidates[0]!;
      municipality = region.municipalities.find(sameName)?.id;
    }
    if (!municipality) {
      notes.push(
        region
          ? `The municipality "${municipalityName}" did not match a municipality of the chosen district, so it was left out.`
          : `The municipality "${municipalityName}" did not match a single municipality, so the location was left out.`,
      );
    } else if (!district || district === 'none') {
      notes.push(`No district was chosen; it was taken from the municipality (${region!.id}).`);
    }
  }

  const category = optionId(answers.get('category')) ?? '';
  // "outra" passes the id schema but no category has it, so CI keeps the PR red until a maintainer picks one.
  const otherCategory = category === OTHER_CATEGORY;
  if (otherCategory) notes.push('The submitter did not know the category: pick one before merging.');

  const instagramAnswer = answers.get('instagram');
  const instagram = instagramAnswer ? instagramHandle(instagramAnswer) : undefined;
  if (instagramAnswer && !instagram) notes.push(`The Instagram answer "${instagramAnswer}" is not a handle, so it was left out.`);

  const descriptionPt = prose(answers.get('description_pt'));
  const descriptionEn = prose(answers.get('description_en'));
  if (!descriptionEn) notes.push('No English description yet.');
  for (const text of [descriptionPt, descriptionEn]) {
    const run = text && quote ? sharedRun(text, quote) : null;
    if (run) notes.push(`The description repeats the brand's own words ("${run}"). Rewrite it before merging.`);
  }

  const fromBrand = answers.get('relationship')?.startsWith('Trabalho') ?? false;
  const images = answers.get('images');
  if (images) {
    notes.push(
      fromBrand
        ? `The brand offers images: ${images.replace(/\s+/g, ' ')}. Add them with scripts/apply-media.ts (--kind brand-supplied, --source this issue).`
        : 'Images were offered by someone outside the brand; do not use them without the brand\'s permission.',
    );
  }
  if (errors.length > 0) return { ok: false, errors };

  const input: BrandInput = {
    slug,
    status: 'draft',
    name: name!,
    description: { pt: descriptionPt ?? '', ...(descriptionEn ? { en: descriptionEn } : {}) },
    website: website ?? '',
    category,
    production: {
      scope: scope === 'parcial' ? 'parcial' : 'total',
      ...(scope === 'parcial' ? { notes: { pt: scopeNotes } } : {}),
    },
    ...(region ? { location: { district: region.id, ...(municipality ? { municipality } : {}) } } : {}),
    ...(instagram ? { social: { instagram } } : {}),
    verification: { verified: false },
    meta: { added: today, updated: today, source },
  };

  const parsed = brandSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((issue) => `\`${issue.path.join('.')}\`: ${issue.message}`),
    };
  }
  const referenceErrors = checkBrandReferences(parsed.data, taxonomy, `data/brands/${slug}.yaml`)
    .filter((issue) => issue.level === 'error' && !(otherCategory && issue.path === 'category'))
    .map((issue) => `\`${issue.path}\`: ${issue.message}`);
  if (referenceErrors.length > 0) return { ok: false, errors: referenceErrors };

  return {
    ok: true,
    submission: {
      brand: input,
      evidence: { ...(evidenceUrl ? { url: evidenceUrl } : {}), ...(quote ? { quote } : {}) },
      fromBrand,
      notes,
    },
  };
}

interface FormField {
  type: string;
  id?: string;
  attributes?: { label?: string; options?: unknown[] };
}

const formFields = (form: unknown): FormField[] =>
  ((form as { body?: FormField[] } | null)?.body ?? []).filter((field) => field.id);

/** Reads an issue-form file (the YAML GitHub renders as a form). */
export const parseIssueFormFile = (text: string): unknown => parse(text);

/** Label → field id, from a parsed issue-form YAML. */
export function formLabels(form: unknown): Map<string, string> {
  return new Map(
    formFields(form).flatMap((field) =>
      field.attributes?.label ? [[field.attributes.label, field.id!] as [string, string]] : [],
    ),
  );
}

/** The ids in parentheses at the end of a dropdown's options. */
export function formOptionIds(form: unknown, fieldId: string): string[] {
  const field = formFields(form).find((f) => f.id === fieldId);
  return (field?.attributes?.options ?? []).flatMap((option) => {
    const id = typeof option === 'string' ? optionId(option) : undefined;
    return id ? [id] : [];
  });
}

/** A brand file in the layout the hand-written ones use: prose as `>-` blocks. */
export function brandToYaml(brand: BrandInput): string {
  const doc = new Document(brand);
  for (const path of [
    ['description', 'pt'],
    ['description', 'en'],
    ['production', 'notes', 'pt'],
  ]) {
    const node = doc.getIn(path, true);
    if (isScalar(node)) node.type = 'BLOCK_FOLDED';
  }
  return doc.toString({ lineWidth: 88, minContentWidth: 40 });
}

/** Opening of docs/leads/evidence-community.md, written when the file does not exist yet. */
export const EVIDENCE_HEADER = [
  '# Community submissions: evidence',
  '',
  'One row per brand suggested through the site form or the "Sugerir uma marca" issue',
  "form. The quote is the sentence the submitter copied from the brand's own site; a",
  'maintainer checks it against the page before merging. Quotes live here, never in the',
  'brand file.',
  '',
  "| Slug | Issue | Page | Quote from the brand's own site | Submitted by |",
  '|---|---|---|---|---|',
  '',
].join('\n');

/** Keeps a quote or URL on one line and from breaking the evidence table. */
export const tableCell = (value: string): string => value.replace(/\s+/g, ' ').trim().replace(/\|/g, '\\|');

/**
 * The draft-brand PR body, shared by the issue workflow and the web form so both
 * show the maintainer the same checklist. `footer` lines go after the notes.
 */
export function draftPrBody(intro: string, submission: Submission, slug: string, footer: string[] = []): string {
  const { evidence, fromBrand, notes } = submission;
  return [
    intro,
    '',
    `- File: \`data/brands/${slug}.yaml\` (\`status: draft\`)`,
    `- Evidence: ${evidence.url ?? 'none given'}`,
    ...(evidence.quote ? [`- Quote: "${evidence.quote.replace(/\s+/g, ' ').trim()}"`] : []),
    fromBrand ? '- Submitted by someone who works for or owns the brand.' : '',
    '',
    '### Before merging',
    '',
    "- [ ] The brand's own site says the products are made in Portugal (not only designed), and something independent backs it.",
    '- [ ] The description is original text, in both languages.',
    '- [ ] Subcategory, tags and products added.',
    '- [ ] Logo added, if the brand has a usable one (`scripts/fetch-logos.ts`, then `scripts/apply-media.ts`).',
    '- [ ] `status: published`. A draft merges fine but stays off the site; leave it only to hold the brand back on purpose.',
    ...(notes.length > 0 ? ['', '### Notes from the conversion', '', ...notes.map((note) => `- ${note}`)] : []),
    ...(footer.length > 0 ? ['', ...footer] : []),
  ]
    .filter((text, i, all) => text !== '' || all[i - 1] !== '')
    .join('\n');
}
