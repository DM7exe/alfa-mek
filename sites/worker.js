// Serves the built Vite app (dist/), receives orders, tracks them, and serves the blog.
// Orders are stored in D1 (env.DB) and emailed with RESEND_API_KEY / BREVO / FormSubmit.
// The admin page needs the secret ADMIN_PASSWORD.
// Blog articles come from Contentful when CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN are set.

import { PRODUCTS_META } from './products-meta.js';

const ORDERS_EMAIL = 'medaminechhilif15@gmail.com';
const FROM = 'ALFA MEK <onboarding@resend.dev>';
const SITE_ORIGIN = 'https://alfa-mek-ohgzks.freebuff.site';
const IMGEN_URL = 'https://imgen.jitbit.com/';

const STATUSES = ['recue', 'confirmee', 'preparation', 'expediee', 'livree'];

// Réglages modifiables depuis /admin (onglet Livraison).
const DEFAULT_SETTINGS = { deliveryFee: 40, freeCity: 'Meknès' };

const STATUS_LABELS = {
  recue: 'Commande reçue',
  confirmee: 'Confirmée',
  preparation: 'En préparation',
  expediee: 'Expédiée',
  livree: 'Livrée',
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });

const clean = (value, max = 400) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

const money = (value) =>
  typeof value === 'number' && Number.isFinite(value) ? `${value.toLocaleString('fr-MA')} MAD` : '';

const digits = (value) => (typeof value === 'string' ? value.replace(/\D/g, '') : '');

const sameSecret = (a, b) => {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

let schemaReady = false;
const ensureSchema = async (env) => {
  if (schemaReady) return;
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS orders (
      ref TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      company TEXT,
      phone TEXT NOT NULL,
      email TEXT,
      city TEXT,
      ice TEXT,
      address TEXT,
      items TEXT,
      total_ht REAL,
      total_ttc REAL,
      delivery_fee REAL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'recue',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`
  ).run();
  // Bases créées avant l’ajout des frais de livraison.
  try {
    await env.DB.prepare('ALTER TABLE orders ADD COLUMN delivery_fee REAL DEFAULT 0').run();
  } catch {
    // colonne déjà présente
  }
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS product_overrides (
      slug TEXT PRIMARY KEY,
      price_ht REAL,
      stock INTEGER,
      updated_at TEXT NOT NULL
    )`
  ).run();
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`
  ).run();
  schemaReady = true;
};

const readSettings = async (env) => {
  await ensureSchema(env);
  const result = await env.DB.prepare('SELECT key, value FROM settings').all();
  const rows = Array.isArray(result.results) ? result.results : [];
  const stored = new Map(rows.map((row) => [row.key, row.value]));
  const fee = Number(stored.get('delivery_fee'));
  const freeCity = stored.get('free_city');
  return {
    deliveryFee: Number.isFinite(fee) && fee >= 0 ? fee : DEFAULT_SETTINGS.deliveryFee,
    freeCity:
      typeof freeCity === 'string' ? freeCity : DEFAULT_SETTINGS.freeCity,
  };
};

const buildText = (data) => {
  const lines = [
    data.kind === 'commande' ? 'Nouvelle commande' : 'Nouvelle demande de devis',
    `Référence : ${data.ref}`,
    `Nom : ${data.name}`,
    data.company ? `Entreprise : ${data.company}` : '',
    `Téléphone : ${data.phone}`,
    data.email ? `Email : ${data.email}` : '',
    data.city ? `Ville : ${data.city}` : '',
    data.ice ? `ICE : ${data.ice}` : '',
    data.subject ? `Objet : ${data.subject}` : '',
    data.details ? `Détails : ${data.details}` : '',
    '',
    ...(Array.isArray(data.items) ? data.items.map((item) => `- ${clean(item)}`) : []),
    data.totalHT ? `Total HT : ${money(data.totalHT)}` : '',
    data.totalTTC ? `Total TTC produits (TVA 20%) : ${money(data.totalTTC)}` : '',
    data.kind === 'commande'
      ? `Livraison (${data.city || 'Maroc'}) : ${
          data.deliveryFee ? money(data.deliveryFee) : 'Gratuite'
        }`
      : '',
    data.kind === 'commande' ? `Total à payer : ${money(data.totalToPay)}` : '',
    '',
    'Reçu depuis alfamek (site ALFA MEK).',
  ];
  return lines.filter((line) => line !== '').join('\n');
};

const sendResend = async (env, data, subject, text) => {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${env.RESEND_API_KEY}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [ORDERS_EMAIL],
      ...(data.email ? { reply_to: data.email } : {}),
      subject,
      text,
    }),
  });
  return res.ok;
};

// Brevo (ex-Sendinblue) : 300 emails/jour gratuits. Clé secrète BREVO_API_KEY.
// L’adresse d’expédition doit être vérifiée dans Brevo (Sender & Domain).
const sendBrevo = async (env, data, subject, text) => {
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: 'ALFA MEK', email: clean(env.EMAIL_FROM, 160) || ORDERS_EMAIL },
      to: [{ email: ORDERS_EMAIL, name: 'ALFA MEK' }],
      ...(data.email ? { replyTo: { email: data.email } } : {}),
      subject,
      textContent: text,
    }),
  });
  return res.ok;
};

// FormSubmit : aucune clé API. Il faut activer le formulaire une fois
// (lien « Activate Form » envoyé par email à ORDERS_EMAIL).
const sendFormSubmit = async (env, data, subject, text) => {
  const res = await fetch(`https://formsubmit.co/ajax/${ORDERS_EMAIL}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      accept: 'application/json',
      origin: 'https://alfa-mek-ohgzks.freebuff.site',
      referer: 'https://alfa-mek-ohgzks.freebuff.site/',
    },
    body: JSON.stringify({
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...(data.email ? { _replyto: data.email } : {}),
      Type: data.kind === 'commande' ? 'Commande' : 'Devis',
      Reference: data.ref,
      Nom: data.name,
      Entreprise: data.company || '',
      Telephone: data.phone,
      Email: data.email || '',
      Ville: data.city || '',
      ICE: data.ice || '',
      Adresse: data.details || '',
      Articles: Array.isArray(data.items) ? data.items.join('\n') : '',
      'Total HT': data.totalHT ? money(data.totalHT) : '',
      'Total TTC': data.totalTTC ? money(data.totalTTC) : '',
      Livraison: data.kind === 'commande' ? (data.deliveryFee ? money(data.deliveryFee) : 'Gratuite') : '',
      'Total a payer': data.kind === 'commande' ? money(data.totalToPay) : '',
      Details: text,
    }),
  });
  if (!res.ok) return false;
  const body = await res.json().catch(() => null);
  return String(body?.success) === 'true';
};

const sendEmail = async (env, data) => {
  const subject = `${data.kind === 'commande' ? 'Commande' : 'Devis'} ${data.ref} — ${data.name}`;
  const text = buildText(data);
  if (env.RESEND_API_KEY) {
    const ok = await sendResend(env, data, subject, text).catch(() => false);
    if (ok) return true;
  }
  if (env.BREVO_API_KEY) {
    const ok = await sendBrevo(env, data, subject, text).catch(() => false);
    if (ok) return true;
  }
  return sendFormSubmit(env, data, subject, text).catch(() => false);
};

const readOrder = async (env, ref) => {
  await ensureSchema(env);
  return env.DB.prepare('SELECT * FROM orders WHERE ref = ?').bind(ref).first();
};

// Suivi public : seulement la ville, le statut et la date (pas de nom ni d’articles).
const publicOrder = (row) => ({
  city: row.city || '',
  status: row.status,
  statusLabel: STATUS_LABELS[row.status] || row.status,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const escHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Aperçu de partage propre à chaque produit (/produit/:slug) : titre, prix et image OG.
const serveProductPage = async (request, env, url) => {
  const slug = decodeURIComponent(url.pathname.slice('/produit/'.length)).replace(/\/+$/, '');
  const meta = PRODUCTS_META[slug];
  if (!meta) return env.ASSETS.fetch(request);

  const indexReq = new Request(new URL('/', url).toString(), request);
  const assetRes = await env.ASSETS.fetch(indexReq);
  if (!assetRes.ok) return assetRes;
  const html = await assetRes.text();

  let price = meta.priceTTC;
  if (env.DB) {
    try {
      await ensureSchema(env);
      const row = await env.DB.prepare(
        'SELECT price_ht FROM product_overrides WHERE slug = ?'
      )
        .bind(slug)
        .first();
      if (row && typeof row.price_ht === 'number') {
        price = Math.round(row.price_ht * 1.2 * 100) / 100;
      }
    } catch {
      // prix de base du catalogue
    }
  }
  const priceText = `${price.toLocaleString('fr-MA')} MAD TTC`;
  const pageUrl = `${SITE_ORIGIN}/produit/${slug}`;
  const title = `${meta.name} — ${priceText} | ALFA MEK`;
  const desc = `${meta.name} : ${meta.desc} Livraison partout au Maroc. Devis gratuit sur WhatsApp.`;
  const ogImage = `${IMGEN_URL}?bg=${encodeURIComponent(
    `${SITE_ORIGIN}/og-bg.png`
  )}&logo=${encodeURIComponent(
    `${SITE_ORIGIN}/alfa-mek-logo-og.png`
  )}&txt=${encodeURIComponent(`${meta.name} — ${priceText}`)}`;

  const replaceMeta = (pattern, replacement) => {
    patched = patched.replace(pattern, replacement);
  };
  let patched = html;
  replaceMeta(/<title>[\s\S]*?<\/title>/, `<title>${escHtml(title)}</title>`);
  replaceMeta(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escHtml(desc)}" />`
  );
  replaceMeta(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${pageUrl}" />`
  );
  replaceMeta(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escHtml(title)}" />`
  );
  replaceMeta(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${escHtml(desc)}" />`
  );
  replaceMeta(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${pageUrl}" />`
  );
  replaceMeta(
    /<meta property="og:image" content="[^"]*" \/>/,
    `<meta property="og:image" content="${escHtml(ogImage)}" />`
  );
  replaceMeta(
    /<meta property="og:image:alt" content="[^"]*" \/>/,
    `<meta property="og:image:alt" content="${escHtml(`${meta.name} — ALFA MEK`)}" />`
  );
  replaceMeta(
    /<meta property="og:image:width" content="[^"]*" \/>/,
    `<meta property="og:image:width" content="1000" />`
  );
  replaceMeta(
    /<meta property="og:image:height" content="[^"]*" \/>/,
    `<meta property="og:image:height" content="500" />`
  );
  replaceMeta(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${escHtml(title)}" />`
  );
  replaceMeta(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${escHtml(desc)}" />`
  );
  replaceMeta(
    /<meta name="twitter:image" content="[^"]*" \/>/,
    `<meta name="twitter:image" content="${escHtml(ogImage)}" />`
  );

  return new Response(patched, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
};

// Blog : articles lus depuis Contentful (si CONTENTFUL_SPACE_ID et
// CONTENTFUL_ACCESS_TOKEN sont définis dans les secrets).
const CONTENTFUL_CDN = 'https://cdn.contentful.com';

const contentfulConfig = (env) => {
  const spaceId = clean(env.CONTENTFUL_SPACE_ID, 80);
  const token = clean(env.CONTENTFUL_ACCESS_TOKEN, 400);
  if (!spaceId || !token) return null;
  return {
    spaceId,
    token,
    environment: clean(env.CONTENTFUL_ENVIRONMENT, 40) || 'master',
    contentType: clean(env.CONTENTFUL_CONTENT_TYPE, 60) || 'article',
  };
};

const contentfulIncludes = (data) => {
  const map = new Map();
  for (const item of [...(data?.includes?.Entry || []), ...(data?.includes?.Asset || [])]) {
    if (item?.sys?.id) map.set(item.sys.id, item);
  }
  return map;
};

const contentfulAssetUrl = (assetId, includes) => {
  if (!assetId) return '';
  const asset = includes.get(assetId);
  const fileUrl = asset?.fields?.file?.url;
  if (typeof fileUrl !== 'string' || !fileUrl) return '';
  return fileUrl.startsWith('//') ? `https:${fileUrl}` : fileUrl;
};

const mapContentfulPost = (entry, includes, withBody) => {
  const fields = entry?.fields || {};
  const coverId = fields.cover && typeof fields.cover === 'object' ? fields.cover.sys?.id : null;
  const post = {
    slug: clean(fields.slug, 160) || entry?.sys?.id || '',
    title: clean(fields.title, 200),
    excerpt: clean(fields.excerpt, 400),
    tag: clean(fields.tag, 80),
    readTime: clean(fields.readTime, 40),
    date: typeof fields.date === 'string' ? fields.date : entry?.sys?.createdAt || '',
    cover: contentfulAssetUrl(coverId, includes),
  };
  if (withBody) post.body = fields.body || null;
  return post;
};

const fetchContentful = async (env, params) => {
  const config = contentfulConfig(env);
  if (!config) return null;
  const query = new URLSearchParams({
    access_token: config.token,
    content_type: config.contentType,
    ...params,
  });
  const res = await fetch(
    `${CONTENTFUL_CDN}/spaces/${config.spaceId}/environments/${config.environment}/entries?${query.toString()}`
  );
  if (!res.ok) throw new Error(`contentful-${res.status}`);
  return res.json();
};

// Aperçu de partage propre à chaque article (/conseils/:slug).
const serveArticlePage = async (request, env, url) => {
  const slug = decodeURIComponent(url.pathname.slice('/conseils/'.length)).replace(/\/+$/, '');
  if (!slug || slug.includes('/')) return env.ASSETS.fetch(request);

  let post = null;
  if (contentfulConfig(env)) {
    try {
      const data = await fetchContentful(env, { 'fields.slug': slug, limit: '1' });
      const entry = Array.isArray(data.items) ? data.items[0] : null;
      if (entry) post = mapContentfulPost(entry, contentfulIncludes(data), false);
    } catch {
      post = null;
    }
  }
  if (!post || !post.title) return env.ASSETS.fetch(request);

  const indexReq = new Request(new URL('/', url).toString(), request);
  const assetRes = await env.ASSETS.fetch(indexReq);
  if (!assetRes.ok) return assetRes;
  let html = await assetRes.text();

  const pageUrl = `${SITE_ORIGIN}/conseils/${encodeURIComponent(slug)}`;
  const title = `${post.title} | ALFA MEK`;
  const desc = post.excerpt || `${post.title} — Conseils sécurité incendie ALFA MEK.`;
  const ogImage = post.cover
    ? `${post.cover}${post.cover.includes('?') ? '&' : '?'}w=1200&h=630&fit=fill`
    : `${SITE_ORIGIN}/og-image.png`;
  const replaceMeta = (pattern, replacement) => {
    html = html.replace(pattern, replacement);
  };
  replaceMeta(/<title>[\s\S]*?<\/title>/, `<title>${escHtml(title)}</title>`);
  replaceMeta(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escHtml(desc)}" />`
  );
  replaceMeta(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${pageUrl}" />`
  );
  replaceMeta(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escHtml(title)}" />`
  );
  replaceMeta(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${escHtml(desc)}" />`
  );
  replaceMeta(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${pageUrl}" />`
  );
  replaceMeta(
    /<meta property="og:image" content="[^"]*" \/>/,
    `<meta property="og:image" content="${escHtml(ogImage)}" />`
  );
  replaceMeta(
    /<meta property="og:image:alt" content="[^"]*" \/>/,
    `<meta property="og:image:alt" content="${escHtml(`${post.title} — ALFA MEK`)}" />`
  );
  replaceMeta(
    /<meta property="og:image:width" content="[^"]*" \/>/,
    `<meta property="og:image:width" content="1200" />`
  );
  replaceMeta(
    /<meta property="og:image:height" content="[^"]*" \/>/,
    `<meta property="og:image:height" content="630" />`
  );
  replaceMeta(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${escHtml(title)}" />`
  );
  replaceMeta(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${escHtml(desc)}" />`
  );
  replaceMeta(
    /<meta name="twitter:image" content="[^"]*" \/>/,
    `<meta name="twitter:image" content="${escHtml(ogImage)}" />`
  );

  return new Response(html, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
};

// --- Sentry error reporting (worker side) ---
const SENTRY_KEY = 'd2d6d43ebdb323ce75402dcef59871f5';
const SENTRY_HOST = 'o451263076734721.ingest.de.sentry.io';
const SENTRY_PROJECT = '4512630767353936';

const reportToSentry = (error, request) => {
  try {
    const url = request ? new URL(request.url) : null;
    const event = {
      event_id: (crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '') : Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2)).slice(0, 32),
      timestamp: new Date().toISOString(),
      platform: 'javascript',
      level: 'error',
      logger: 'worker',
      exception: {
        values: [
          {
            type: error && error.name ? error.name : 'Error',
            value: error && error.message ? String(error.message) : String(error),
          },
        ],
      },
      request: url ? { url: url.href, method: request.method } : undefined,
      tags: { runtime: 'cloudflare-worker' },
    };
    const endpoint = 'https://' + SENTRY_HOST + '/api/' + SENTRY_PROJECT + '/store/?sentry_key=' + SENTRY_KEY + '&sentry_version=7';
    fetch(endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(event),
    }).catch(() => {});
  } catch {
  }
};
export default {
  async fetch(request, env) {
    try {
    const url = new URL(request.url);

    if (url.pathname === '/api/order') {
      if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: 'bad-json' }, 400);
      }

      const data = {
        kind: body?.kind === 'commande' ? 'commande' : 'devis',
        ref: clean(body?.ref, 40),
        name: clean(body?.name, 120),
        company: clean(body?.company, 160),
        phone: clean(body?.phone, 40),
        email: clean(body?.email, 160),
        city: clean(body?.city, 80),
        ice: clean(body?.ice, 20),
        subject: clean(body?.subject, 200),
        details: clean(body?.details, 2000),
        items: Array.isArray(body?.items) ? body.items.slice(0, 60) : [],
        totalHT: Number(body?.totalHT) || 0,
        totalTTC: Number(body?.totalTTC) || 0,
        deliveryFee: Number(body?.deliveryFee) || 0,
      };
      data.totalToPay = data.totalTTC + data.deliveryFee;

      if (!data.name || !data.phone) return json({ ok: false, error: 'missing-fields' }, 400);
      if (!data.ref) return json({ ok: false, error: 'missing-ref' }, 400);

      let saved = false;
      if (env.DB) {
        try {
          await ensureSchema(env);
          const now = new Date().toISOString();
          await env.DB.prepare(
            `INSERT INTO orders (ref, name, company, phone, email, city, ice, address, items, total_ht, total_ttc, delivery_fee, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'recue', ?, ?)
             ON CONFLICT(ref) DO NOTHING`
          )
            .bind(
              data.ref,
              data.name,
              data.company,
              data.phone,
              data.email,
              data.city,
              data.ice,
              data.details,
              JSON.stringify(data.items),
              data.totalHT,
              data.totalTTC,
              data.deliveryFee,
              now,
              now
            )
            .run();
          saved = true;
        } catch {
          saved = false;
        }
      }

      const emailSent = await sendEmail(env, data).catch(() => false);
      if (!saved && !emailSent) return json({ ok: false, error: 'send-failed' }, 502);
      return json({ ok: true, ref: data.ref, saved, emailSent });
    }

    if (url.pathname === '/api/track') {
      if (request.method !== 'GET') return json({ ok: false, error: 'method' }, 405);
      if (!env.DB) return json({ ok: false, error: 'no-db' }, 503);

      const ref = clean(url.searchParams.get('ref'), 40).toUpperCase();
      const phone = digits(url.searchParams.get('phone'));
      if (phone.length < 6) return json({ ok: false, error: 'missing-fields' }, 400);

      const tail = (value) => value.slice(-9);
      let row = null;
      if (ref) {
        row = await readOrder(env, ref);
        if (row && tail(digits(row.phone)) !== tail(phone)) row = null;
      } else {
        await ensureSchema(env);
        const result = await env.DB.prepare(
          'SELECT * FROM orders ORDER BY created_at DESC LIMIT 500'
        ).all();
        const rows = Array.isArray(result.results) ? result.results : [];
        row = rows.find((candidate) => tail(digits(candidate.phone)) === tail(phone)) || null;
      }
      if (!row) return json({ ok: false, error: 'not-found' }, 404);

      return json({ ok: true, order: publicOrder(row) });
    }

    if (url.pathname === '/api/admin/orders') {
      if (request.method !== 'GET') return json({ ok: false, error: 'method' }, 405);
      if (!env.ADMIN_PASSWORD) return json({ ok: false, error: 'no-admin-password' }, 503);
      const password = request.headers.get('x-admin-password') || '';
      if (!sameSecret(password, env.ADMIN_PASSWORD)) {
        return json({ ok: false, error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ ok: false, error: 'no-db' }, 503);

      await ensureSchema(env);
      const result = await env.DB.prepare(
        'SELECT ref, name, company, phone, email, city, ice, address, items, total_ht, total_ttc, delivery_fee, status, created_at, updated_at FROM orders ORDER BY created_at DESC LIMIT 200'
      ).all();
      const rows = Array.isArray(result.results) ? result.results : [];
      return json({
        ok: true,
        orders: rows.map((row) => {
          let items = [];
          try {
            const parsed = JSON.parse(row.items || '[]');
            items = Array.isArray(parsed) ? parsed : [];
          } catch {
            items = [];
          }
          const productsTTC = typeof row.total_ttc === 'number' ? row.total_ttc : 0;
          const deliveryFee = typeof row.delivery_fee === 'number' ? row.delivery_fee : 0;
          return {
            ref: row.ref,
            name: row.name,
            company: row.company || '',
            phone: row.phone,
            email: row.email || '',
            city: row.city || '',
            ice: row.ice || '',
            address: row.address || '',
            items,
            itemCount: items.length,
            totalHT: typeof row.total_ht === 'number' ? row.total_ht : 0,
            productsTTC,
            deliveryFee,
            totalTTC: productsTTC + deliveryFee,
            status: row.status,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
          };
        }),
      });
    }

    if (url.pathname === '/api/admin/status') {
      if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);
      if (!env.ADMIN_PASSWORD) return json({ ok: false, error: 'no-admin-password' }, 503);
      const password = request.headers.get('x-admin-password') || '';
      if (!sameSecret(password, env.ADMIN_PASSWORD)) {
        return json({ ok: false, error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ ok: false, error: 'no-db' }, 503);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: 'bad-json' }, 400);
      }
      const ref = clean(body?.ref, 40).toUpperCase();
      const status = clean(body?.status, 20);
      if (!ref || !STATUSES.includes(status)) {
        return json({ ok: false, error: 'bad-fields' }, 400);
      }

      await ensureSchema(env);
      const now = new Date().toISOString();
      const res = await env.DB.prepare(
        'UPDATE orders SET status = ?, updated_at = ? WHERE ref = ?'
      )
        .bind(status, now, ref)
        .run();
      if (!res.meta || !res.meta.changes) return json({ ok: false, error: 'not-found' }, 404);
      return json({ ok: true, ref, status, updatedAt: now });
    }

    if (url.pathname === '/api/admin/login') {
      if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);
      if (!env.ADMIN_PASSWORD) return json({ ok: false, error: 'no-admin-password' }, 503);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: 'bad-json' }, 400);
      }
      const user = clean(body?.user, 80);
      const password = typeof body?.password === 'string' ? body.password : '';
      const expectedUser = clean(env.ADMIN_USER, 80) || 'admin';

      if (user === expectedUser && sameSecret(password, env.ADMIN_PASSWORD)) {
        return json({ ok: true });
      }
      return json({ ok: false, error: 'unauthorized' }, 401);
    }

    if (url.pathname === '/api/settings') {
      if (request.method !== 'GET') return json({ ok: false, error: 'method' }, 405);
      if (!env.DB) return json({ ok: true, settings: DEFAULT_SETTINGS });
      try {
        return json({ ok: true, settings: await readSettings(env) });
      } catch {
        return json({ ok: true, settings: DEFAULT_SETTINGS });
      }
    }

    if (url.pathname === '/api/admin/settings') {
      if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);
      if (!env.ADMIN_PASSWORD) return json({ ok: false, error: 'no-admin-password' }, 503);
      const password = request.headers.get('x-admin-password') || '';
      if (!sameSecret(password, env.ADMIN_PASSWORD)) {
        return json({ ok: false, error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ ok: false, error: 'no-db' }, 503);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: 'bad-json' }, 400);
      }

      const deliveryFee = Number(body?.deliveryFee);
      const freeCity = clean(body?.freeCity, 80);
      if (!Number.isFinite(deliveryFee) || deliveryFee < 0 || deliveryFee > 5000) {
        return json({ ok: false, error: 'bad-fee' }, 400);
      }

      await ensureSchema(env);
      const now = new Date().toISOString();
      const upsert = env.DB.prepare(
        `INSERT INTO settings (key, value, updated_at)
         VALUES (?, ?, ?)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
      );
      await env.DB.batch([
        upsert.bind('delivery_fee', String(deliveryFee), now),
        upsert.bind('free_city', freeCity, now),
      ]);
      return json({ ok: true, settings: { deliveryFee, freeCity }, updatedAt: now });
    }

    if (url.pathname === '/api/products') {
      if (request.method !== 'GET') return json({ ok: false, error: 'method' }, 405);
      if (!env.DB) return json({ ok: true, products: [] });
      await ensureSchema(env);
      const result = await env.DB.prepare(
        'SELECT slug, price_ht, stock FROM product_overrides'
      ).all();
      const rows = Array.isArray(result.results) ? result.results : [];
      return json({
        ok: true,
        products: rows.map((row) => ({
          slug: row.slug,
          priceHT: typeof row.price_ht === 'number' ? row.price_ht : null,
          stock: typeof row.stock === 'number' ? row.stock : null,
        })),
      });
    }

    if (url.pathname === '/api/admin/product') {
      if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);
      if (!env.ADMIN_PASSWORD) return json({ ok: false, error: 'no-admin-password' }, 503);
      const password = request.headers.get('x-admin-password') || '';
      if (!sameSecret(password, env.ADMIN_PASSWORD)) {
        return json({ ok: false, error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ ok: false, error: 'no-db' }, 503);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: 'bad-json' }, 400);
      }
      const slug = clean(body?.slug, 120);
      const priceHT = Number(body?.priceHT);
      const stockValue = Number(body?.stock);
      if (!slug) return json({ ok: false, error: 'bad-fields' }, 400);
      if (!Number.isFinite(priceHT) || priceHT < 0) {
        return json({ ok: false, error: 'bad-price' }, 400);
      }
      if (!Number.isInteger(stockValue) || stockValue < 0) {
        return json({ ok: false, error: 'bad-stock' }, 400);
      }

      await ensureSchema(env);
      const now = new Date().toISOString();
      await env.DB.prepare(
        `INSERT INTO product_overrides (slug, price_ht, stock, updated_at)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET price_ht = excluded.price_ht, stock = excluded.stock, updated_at = excluded.updated_at`
      )
        .bind(slug, priceHT, stockValue, now)
        .run();
      return json({ ok: true, slug, priceHT, stock: stockValue, updatedAt: now });
    }

    if (url.pathname === '/api/admin/delete') {
      if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);
      if (!env.ADMIN_PASSWORD) return json({ ok: false, error: 'no-admin-password' }, 503);
      const password = request.headers.get('x-admin-password') || '';
      if (!sameSecret(password, env.ADMIN_PASSWORD)) {
        return json({ ok: false, error: 'unauthorized' }, 401);
      }
      if (!env.DB) return json({ ok: false, error: 'no-db' }, 503);

      let body;
      try {
        body = await request.json();
      } catch {
        return json({ ok: false, error: 'bad-json' }, 400);
      }
      const ref = clean(body?.ref, 40).toUpperCase();
      if (!ref) return json({ ok: false, error: 'bad-fields' }, 400);

      await ensureSchema(env);
      await env.DB.prepare('DELETE FROM orders WHERE ref = ?').bind(ref).run();
      return json({ ok: true, ref });
    }

    if (request.method === 'GET' && url.pathname === '/api/blog') {
      if (!contentfulConfig(env)) {
        return json({ ok: true, configured: false, posts: [] });
      }
      try {
        const slug = clean(url.searchParams.get('slug'), 160);
        if (slug) {
          const data = await fetchContentful(env, { 'fields.slug': slug, limit: '1' });
          const includes = contentfulIncludes(data);
          const entry = Array.isArray(data.items) ? data.items[0] : null;
          return json({
            ok: true,
            configured: true,
            post: entry ? mapContentfulPost(entry, includes, true) : null,
          });
        }
        const data = await fetchContentful(env, { order: '-fields.date', limit: '50' });
        const includes = contentfulIncludes(data);
        const items = Array.isArray(data.items) ? data.items : [];
        return json({
          ok: true,
          configured: true,
          posts: items.map((entry) => mapContentfulPost(entry, includes, false)),
        });
      } catch {
        return json({ ok: false, configured: true, posts: [], post: null }, 502);
      }
    }

    if (request.method === 'GET' && url.pathname.startsWith('/produit/')) {
      return serveProductPage(request, env, url);
    }

    if (request.method === 'GET' && url.pathname.startsWith('/conseils/')) {
      return serveArticlePage(request, env, url);
    }

    return env.ASSETS.fetch(request);
    } catch (err) {
      reportToSentry(err, request);
      return json({ ok: false, error: 'internal' }, 500);
    }
  },
};
