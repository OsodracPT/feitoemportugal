/**
 * The new-brand flow. It feeds the form fields through the shared converter
 * (@fep/schema, the same one the GitHub issue path uses), then stores the
 * submission, emails the maintainer the ready-made YAML, and — when a GitHub
 * token is configured and the submitter solved Altcha — opens the draft-brand
 * PR. The PR is best-effort: if it fails the submission is still stored and
 * emailed, so nothing is lost.
 *
 * The PR lands on a public repository, so it needs the proof-of-work: a script
 * that skips JavaScript (and so Altcha) only reaches the maintainer's inbox,
 * where the YAML can be turned into a PR by hand.
 */
import { randomUUID } from 'node:crypto';
import { brandToYaml, draftPrBody, submissionFromForm, tableCell as cell } from '@fep/schema';
import type { Config } from './config.ts';
import type { Store } from './db.ts';
import type { Mailer } from './mailer.ts';
import { fetchExistingBrands, getTaxonomy } from './brand-source.ts';
import { openBrandPr } from './github.ts';
import { checkEmail } from './validate.ts';

export interface BrandDeps {
  config: Config;
  store: Store;
  mailer: Mailer;
  ipHash: string;
  /** The submission carried a valid Altcha solution. */
  solvedAltcha: boolean;
}

export interface BrandOutcome {
  status: number;
  ok: boolean;
  errors?: string[];
}

const FIELD_IDS = [
  'name',
  'website',
  'evidence_url',
  'evidence_quote',
  'scope',
  'scope_notes',
  'category',
  'district',
  'municipality',
  'instagram',
  'description_pt',
  'description_en',
] as const;

function toFieldMap(fields: Record<string, string>): Map<string, string> {
  const map = new Map<string, string>();
  for (const id of FIELD_IDS) {
    const value = fields[id]?.trim();
    if (value) map.set(id, value);
  }
  // The converter reads fromBrand from a relationship answer starting with "Trabalho".
  if (/^(owner|brand|sim|yes|true|1)$/i.test((fields.relationship ?? '').trim())) {
    map.set('relationship', 'Trabalho na marca ou sou dono');
  }
  return map;
}

export async function processBrand(fields: Record<string, string>, deps: BrandDeps): Promise<BrandOutcome> {
  const { config, store, mailer, ipHash, solvedAltcha } = deps;
  const today = new Date().toISOString().slice(0, 10);

  let existing;
  try {
    existing = await fetchExistingBrands(config.siteOrigin);
  } catch (error) {
    console.error('could not load existing brands', error);
    return { status: 503, ok: false, errors: ['Serviço indisponível, tenta mais tarde. / Service unavailable, try again later.'] };
  }

  const result = submissionFromForm(toFieldMap(fields), getTaxonomy(config.dataDir), existing, today);
  const emailErrors: string[] = [];
  const email = checkEmail(fields.email, emailErrors);
  if (!result.ok || emailErrors.length > 0) {
    return { status: 400, ok: false, errors: [...(result.ok ? [] : result.errors), ...emailErrors] };
  }
  // "How do you know": free text that may name people, so it goes to the maintainer only, never the public PR.
  const howKnown = (fields.evidence ?? '').trim();

  const { brand, evidence, fromBrand, notes } = result.submission;
  const yaml = brandToYaml(brand);
  const evidenceRow =
    `| \`${brand.slug}\` | web form | ${cell(evidence.url ?? '—')} | "${cell(evidence.quote ?? '')}" | ` +
    `${fromBrand ? 'the brand' : 'a member of the public'} |\n`;

  store.record({
    id: randomUUID(),
    type: 'brand',
    createdAt: new Date().toISOString(),
    ipHash,
    email,
    payload: JSON.stringify({ slug: brand.slug, website: brand.website, evidence, howKnown }),
  });

  let prLine = 'Nenhum PR aberto (sem token do GitHub). / No PR opened (no GitHub token).';
  if (config.github && !solvedAltcha) {
    prLine =
      'Nenhum PR aberto (submissão sem Altcha); abre-o a partir do YAML abaixo. / ' +
      'No PR opened (no Altcha solution); open it from the YAML below.';
  } else if (config.github) {
    try {
      const pr = await openBrandPr(config.github, {
        slug: brand.slug,
        yaml,
        evidenceRow,
        title: `Nova marca: ${brand.slug}`,
        body: draftPrBody('Draft brand suggested through the site form.', result.submission, brand.slug, [
          'How the submitter knows the brand, and their email if they left one, are in the submission email.',
        ]),
      });
      prLine = `PR aberto: ${pr.url}`;
    } catch (error) {
      console.error('could not open brand PR', error);
      prLine = `Falhou abrir o PR (${String(error)}); a submissão ficou guardada.`;
    }
  }

  try {
    await mailer.send({
      subject: `[FEP] Nova marca: ${brand.slug}`,
      text: [
        prLine,
        '',
        `Como sabe / How they know: ${howKnown || '—'}`,
        ...(evidence.url ? [`Evidence: ${evidence.url}`] : []),
        ...(evidence.quote ? [`Quote: "${cell(evidence.quote)}"`] : []),
        email ? `Email (avisar quando publicada / tell them when live): ${email}` : '',
        notes.length ? `\nNotes:\n${notes.map((note) => `- ${note}`).join('\n')}` : '',
        '',
        '--- data/brands/' + brand.slug + '.yaml ---',
        yaml,
      ].join('\n'),
      ...(email ? { replyTo: email } : {}),
    });
  } catch (error) {
    console.error('mail send failed', error);
  }

  return { status: 200, ok: true };
}
