/**
 * The submission service. It sits behind nginx at `/api/submit/*` on the site's
 * own origin, so the static site's forms post to it within the existing CSP
 * (`form-action 'self'`, `connect-src 'self'`). Every form works without
 * JavaScript (a plain POST redirects to the thank-you page); when JS is on, the
 * Altcha widget and a fetch add proof-of-work and inline feedback.
 *
 * Spam defence is layered so the noscript path is still protected: a honeypot
 * field, per-IP rate limiting in SQLite, and (when solved) Altcha verification.
 * Only a new-brand submission that solved Altcha opens a public GitHub PR on
 * its own; without it the maintainer gets the same YAML by email.
 */
import { createServer as createHttpServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadConfig, type Config } from './config.ts';
import { createChallenge, verifySolution } from './altcha.ts';
import { openStore, type Store } from './db.ts';
import { makeMailer, type Mailer } from './mailer.ts';
import { clientIpHash, parseBody, readBody, sendJson, sendRedirect, wantsJson } from './http.ts';
import { validateContact, validateCorrection, validateVerification, type Validation } from './validate.ts';
import { processBrand } from './brand-handler.ts';

interface App {
  handler: (req: IncomingMessage, res: ServerResponse) => void;
  store: Store;
  purgeExpired: () => number;
  close: () => void;
}

interface Overrides {
  store?: Store;
  mailer?: Mailer;
}

const formatMail = (type: string, data: Record<string, string>): { subject: string; text: string } => {
  const lines = Object.entries(data)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`);
  const label =
    type === 'correction' ? `Correção: ${data.brand}` : type === 'verification' ? `Verificação: ${data.brand}` : 'Contacto';
  return { subject: `[FEP] ${label}`, text: `Nova submissão (${type}).\n\n${lines.join('\n')}\n` };
};

const thankYou = (origin: string, lang: string): string => `${origin}${lang === 'en' ? '/en/thanks' : '/obrigado'}`;
const backWithError = (origin: string, lang: string): string =>
  `${origin}${lang === 'en' ? '/en/submit' : '/submeter'}?sent=error`;

export async function createApp(config: Config, overrides: Overrides = {}): Promise<App> {
  const store = overrides.store ?? openStore(config.dbPath);
  const mailer = overrides.mailer ?? (await makeMailer(config.mail));

  const purgeExpired = (): number => {
    const cutoff = new Date(Date.now() - config.retentionDays * 86_400_000).toISOString();
    return store.purgeOlderThan(cutoff);
  };

  /** Shared pre-checks: parse, honeypot, Altcha, rate limit. Null means a response was already sent. */
  async function intake(
    req: IncomingMessage,
    res: ServerResponse,
  ): Promise<{ fields: Record<string, string>; lang: string; json: boolean; ipHash: string; solvedAltcha: boolean } | null> {
    const contentType = req.headers['content-type'] ?? '';
    const json = wantsJson(contentType);
    let fields: Record<string, string>;
    try {
      fields = parseBody(contentType, await readBody(req));
    } catch {
      finish(res, json, 400, config, 'pt', { ok: false, errors: ['Pedido inválido. / Invalid request.'] });
      return null;
    }
    const lang = fields.lang === 'en' ? 'en' : 'pt';

    // Honeypot: a hidden field real people leave empty. If filled, accept silently.
    if (fields.company) {
      finish(res, json, 200, config, lang, { ok: true });
      return null;
    }
    const solvedAltcha = verifySolution(fields.altcha, config.secretKey);
    if (config.altchaRequired && !solvedAltcha) {
      finish(res, json, 400, config, lang, { ok: false, errors: ['A verificação anti-robôs falhou. / The anti-bot check failed.'] });
      return null;
    }

    const ipHash = clientIpHash(req, config.trustProxy, config.secretKey);
    const since = new Date(Date.now() - config.rateLimit.windowSeconds * 1000).toISOString();
    if (store.recentCount(ipHash, since) >= config.rateLimit.max) {
      finish(res, json, 429, config, lang, { ok: false, errors: ['Demasiadas submissões. Tenta mais tarde. / Too many submissions. Try again later.'] });
      return null;
    }
    return { fields, lang, json, ipHash, solvedAltcha };
  }

  /** The contact / correction / verification flows: validate, store, email. */
  async function handleSimple(
    type: string,
    validate: (fields: Record<string, string>) => Validation,
    req: IncomingMessage,
    res: ServerResponse,
  ): Promise<void> {
    const got = await intake(req, res);
    if (!got) return;
    const result = validate(got.fields);
    if (!result.ok) return finish(res, got.json, 400, config, got.lang, { ok: false, errors: result.errors });

    store.record({
      id: randomUUID(),
      type,
      createdAt: new Date().toISOString(),
      ipHash: got.ipHash,
      email: result.email,
      payload: JSON.stringify(result.data),
    });
    try {
      await mailer.send({ ...formatMail(type, result.data), ...(result.email ? { replyTo: result.email } : {}) });
    } catch (error) {
      console.error('mail send failed', error);
    }
    return finish(res, got.json, 200, config, got.lang, { ok: true });
  }

  /** The new-brand flow: validate through the shared converter, store, email, open the PR. */
  async function handleBrand(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const got = await intake(req, res);
    if (!got) return;
    const outcome = await processBrand(got.fields, {
      config,
      store,
      mailer,
      ipHash: got.ipHash,
      solvedAltcha: got.solvedAltcha,
    });
    return finish(res, got.json, outcome.status, config, got.lang, { ok: outcome.ok, ...(outcome.errors ? { errors: outcome.errors } : {}) });
  }

  const handler = (req: IncomingMessage, res: ServerResponse): void => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const path = url.pathname.replace(/\/+$/, '') || '/';

    if (req.method === 'GET' && path === '/api/submit/health') {
      return sendJson(res, 200, { ok: true, ...(config.commit ? { commit: config.commit } : {}) });
    }
    if (req.method === 'GET' && path === '/api/submit/challenge') {
      return sendJson(res, 200, createChallenge(config.secretKey));
    }

    if (req.method === 'POST') {
      // An uncaught rejection would stop the whole process, so every handler answers 500 instead.
      const guard = (work: Promise<void>): void =>
        void work.catch((error) => {
          console.error('submission failed', error);
          if (!res.headersSent) sendJson(res, 500, { ok: false, errors: ['Erro interno. / Internal error.'] });
        });
      if (path === '/api/submit/contact') return guard(handleSimple('contact', validateContact, req, res));
      if (path === '/api/submit/correction') return guard(handleSimple('correction', validateCorrection, req, res));
      if (path === '/api/submit/verification') return guard(handleSimple('verification', validateVerification, req, res));
      if (path === '/api/submit/brand') return guard(handleBrand(req, res));
    }
    sendJson(res, 404, { ok: false, errors: ['Não encontrado. / Not found.'] });
  };

  return { handler, store, purgeExpired, close: () => store.close() };
}

// Messages are written once as "PT / EN" (validate.ts, submission.ts); a form shows its own half.
export function inLanguage(message: string, lang: string): string {
  const halves = message.split(' / ');
  if (halves.length !== 2) return message;
  return (lang === 'en' ? halves[1] : halves[0])!;
}

function finish(
  res: ServerResponse,
  json: boolean,
  status: number,
  config: Config,
  lang: string,
  body: { ok: boolean; errors?: string[] },
): void {
  if (json) {
    const errors = body.errors?.map((message) => inLanguage(message, lang));
    return sendJson(res, status, errors ? { ...body, errors } : body);
  }
  return sendRedirect(res, body.ok ? thankYou(config.siteOrigin, lang) : backWithError(config.siteOrigin, lang));
}

export function startServer(config: Config, app: App): Server {
  const server = createHttpServer(app.handler);
  server.listen(config.port, () => console.log(`submit-api listening on :${config.port}`));
  // Sweep expired rows on boot and once a day.
  app.purgeExpired();
  const timer = setInterval(() => app.purgeExpired(), 86_400_000);
  timer.unref();
  return server;
}

// Run the server only when this file is the entry point (not when imported by a test).
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const config = loadConfig();
  createApp(config).then((app) => startServer(config, app));
}
