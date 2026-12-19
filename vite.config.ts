import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { PRODUCTS } from './src/data/products.ts';

/** Static pages, with the weight we give them in the sitemap. */
const PAGES = [
  { path: '/', priority: '1.0' },
  { path: '/boutique', priority: '0.9' },
  { path: '/contact', priority: '0.8' },
  { path: '/simulateur', priority: '0.7' },
  { path: '/maintenance', priority: '0.7' },
  { path: '/formations', priority: '0.7' },
  { path: '/detection-fm200', priority: '0.7' },
  { path: '/certifications', priority: '0.6' },
  { path: '/faq', priority: '0.6' },
  { path: '/conseils', priority: '0.6' },
  { path: '/cgv', priority: '0.3' },
  { path: '/mentions-legales', priority: '0.3' },
  { path: '/confidentialite', priority: '0.3' },
];

/**
 * Writes robots.txt and sitemap.xml from the site URL in the env file,
 * so a new domain means one edit, not a search through the project.
 */
function seoFiles(siteUrl: string): Plugin {
  const urls = [
    ...PAGES,
    ...PRODUCTS.map((product) => ({ path: `/produit/${product.slug}`, priority: '0.8' })),
  ];

  const robots = [
    'User-agent: *',
    'Allow: /',
    '',
    'Disallow: /panier',
    'Disallow: /api/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((page) => `  <url><loc>${siteUrl}${page.path}</loc><priority>${page.priority}</priority></url>`),
    '</urlset>',
    '',
  ].join('\n');

  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || 'https://alfa-mek-ohgzks.freebuff.site').replace(/\/+$/, '');

  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
    resolve: {
      alias: {
        // jsPDF importe canvg uniquement pour les SVG ; la facture n'en utilise pas.
        canvg: fileURLToPath(new URL('./src/shims/canvg.ts', import.meta.url)),
      },
    },
  };
});
