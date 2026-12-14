// Генератор статичного сайту СТО Автопан. Запуск: node build.mjs
// Результат — тека dist/, яку можна розмістити на будь-якому хостингу.
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SERVICES } from './src/data.mjs';
import { setRoot } from './src/layout.mjs';
import { sprite } from './src/icons.mjs';
import { homePage } from './src/pages/home.mjs';
import * as P from './src/pages/inner.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'dist');
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });

const pages = [
  ['', homePage],
  ['posluhy/', P.servicesPage],
  ...SERVICES.map((s) => [`posluhy/${s.slug}/`, () => P.servicePage(s)]),
  ['tsiny/', P.pricesPage],
  ['busy/', P.busesPage],
  ['vantazhivky/', P.trucksPage],
  ['kredyt/', P.creditPage],
  ['bonusy/', P.loyaltyPage],
  ['pro-nas/', P.aboutPage],
  ['faq/', P.faqPage],
  ['kontakty/', P.contactsPage],
];

for (const [path, render] of pages) {
  const depth = path.split('/').filter(Boolean).length;
  setRoot(depth ? '../'.repeat(depth) : './');
  const html = render();
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

// 404 — абсолютні шляхи від кореня сайту (SITE.base)
setRoot(process.env.BASE_PATH || '/');
writeFileSync(join(OUT, '404.html'), P.notFoundPage());

// Статика
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });
writeFileSync(join(OUT, 'assets/icons.svg'), sprite());

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p]) => `  <url><loc>${SITE.url}/${p}</loc><lastmod>${today}</lastmod><priority>${p === '' ? '1.0' : p.startsWith('posluhy/') && p !== 'posluhy/' ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Built ${pages.length + 1} pages → dist/`);
