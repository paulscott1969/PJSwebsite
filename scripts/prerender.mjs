// Runs after `vite build`. Writes one HTML file per app page, with its own words, title,
// description and canonical, so Google reads them without running scripts.
// dist/app.html stays the empty shell, served with a 404 for addresses that don't exist.
import {copyFile, mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';

const EMPTY = '<div id="root"></div>';
const {render, APP_ROUTES} = await import('../dist-ssr/entry-server.js');

const shell = await readFile('dist/index.html', 'utf8');
if (!shell.includes(EMPTY)) throw new Error('prerender: empty #root not found in dist/index.html');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const put = (html, re, value, what) => {
  if (!re.test(html)) throw new Error(`prerender: ${what} not found in index.html`);
  return html.replace(re, (_, before, after) => before + value + after);
};
const meta = (html, attr, name, value) =>
  put(html, new RegExp(`(<meta ${attr}="${name}"\\s+content=")[^"]*(")`), esc(value), name);

function head(html, seo) {
  html = put(html, /(<title>)[^<]*(<\/title>)/, esc(seo.title), 'title');
  html = put(html, /(<link rel="canonical" href=")[^"]*(")/, seo.canonical, 'canonical');
  html = meta(html, 'name', 'description', seo.description);
  html = meta(html, 'name', 'twitter:title', seo.title);
  html = meta(html, 'name', 'twitter:description', seo.description);
  html = meta(html, 'property', 'og:title', seo.title);
  html = meta(html, 'property', 'og:description', seo.description);
  html = meta(html, 'property', 'og:url', seo.canonical);
  html = meta(html, 'property', 'og:type', seo.ogType);
  // These two belong to the homepage only.
  html = html.replace(/\s*<!-- FAQPage Schema -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  html = html.replace(/\s*<!-- Preload Hero Image -->\s*<link rel="preload"[^>]*>/, '');
  if (html.includes('"FAQPage"')) throw new Error('prerender: homepage FAQ schema left on another page');
  return html;
}

const posts = JSON.parse(await readFile('public/blogs/index.json', 'utf8'));
const files = (await readdir('public/blogs')).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
const missing = files.filter((f) => !posts.some((p) => p.slug === f));
if (missing.length) throw new Error(`prerender: not in blogs/index.json: ${missing.join(', ')}`);

const article = async (slug) => ({
  slug,
  raw: (await readFile(`public/blogs/${slug}.md`, 'utf8')).replace(/\r\n/g, '\n'),
});

const routes = [...APP_ROUTES, ...posts.map((p) => `/blog/${p.slug}`)];
const rules = (await readFile('public/_redirects', 'utf8')).split(/\r?\n/).map((l) => l.trim().split(/\s+/).join(' '));
for (const route of routes) {
  if (route !== '/' && !rules.includes(`${route} ${route}.html 200`)) throw new Error(`prerender: add ${route} to public/_redirects`);
}
await mkdir('dist/blog', {recursive: true});
await copyFile('dist/index.html', 'dist/app.html');
for (const route of routes) {
  let data;
  if (route === '/blog') data = {posts};
  else if (route.startsWith('/blog/')) data = {article: await article(route.slice(6))};
  globalThis.__PJS_DATA__ = data;

  const {html, seo} = await render(route);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) throw new Error(`prerender: ${route} needs exactly one H1`);
  if (!seo?.title || seo.canonical !== `https://liverpoolsplumber.co.uk${route}`) {
    throw new Error(`prerender: ${route} has the wrong title or canonical`);
  }
  const script = data ? `<script>window.__PJS_DATA__=${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : '';
  const page = (route === '/' ? shell : head(shell, seo)).replace(EMPTY, () => `<div id="root">${html}</div>${script}`);
  await writeFile(route === '/' ? 'dist/index.html' : `dist${route}.html`, page);
}
await rm('dist-ssr', {recursive: true, force: true});
console.log(`prerender: ${routes.length} pages written`);
