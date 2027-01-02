// Draait na `vite build`: schrijft per pagina een HTML-bestand met de echte tekst,
// zodat zoekmachines en AI-assistenten (die geen JavaScript uitvoeren) alles kunnen lezen.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { render, siteConfig } from '../dist-ssr/entry-server.js';

const pages = [
  '/', '/diensten', '/reparatie-landbouwmachines', '/tuin-park-grondverzet', '/auto-apk',
  '/tractoren-te-koop', '/webshop', '/merken', '/over-ons', '/contact', '/garage', '/garage/autos', '/privacybeleid',
];

const shell = readFileSync('dist/index.html', 'utf8');
// Standaardtitel en -omschrijving uit index.html weghalen, de pagina levert zijn eigen
const clean = shell
  .replace(/<title>[\s\S]*?<\/title>/, '')
  .replace(/\s*<meta\s+(name="(description|twitter:title|twitter:description)"|property="og:(title|description|type|url)")[\s\S]*?\/>/g, '');

// De twee meest zichtbare lettertypes direct ophalen, dan verspringt de tekst niet
const preload = readdirSync('dist/assets')
  .filter((f) => /^(barlow-latin-400|barlow-semi-condensed-latin-700)-normal.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('');

const write = (file, content) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

// Lege versie voor adressen die pas in de browser bekend zijn (machines, beheer)
write('dist/app.html', shell);

for (const url of [...pages, '/404']) {
  const { html, head } = await render(url);
  if (!html.includes('<h1')) throw new Error(`Geen kop op ${url}`);
  const out = clean.replace('</head>', () => `${preload}${head}</head>`).replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  write(url === '/' ? 'dist/index.html' : `dist${url}.html`, out);
}

const xml = pages.map((p) => `  <url><loc>${siteConfig.url}${p}</loc></url>`).join('\n');
write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xml}\n</urlset>\n`);
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`${pages.length + 1} pagina's vooraf gebouwd`);
