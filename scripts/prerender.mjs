// Runs after `vite build`. Puts the homepage's words in dist/index.html so Google
// reads them without running scripts. dist/app.html stays the empty shell that
// _redirects serves for every other in-app page.
import {copyFile, readFile, rm, writeFile} from 'node:fs/promises';

const EMPTY = '<div id="root"></div>';
const {render} = await import('../dist-ssr/entry-server.js');

const shell = await readFile('dist/index.html', 'utf8');
if (!shell.includes(EMPTY)) throw new Error('prerender: empty #root not found in dist/index.html');

const html = await render('/');
if (!/<h1[\s>]/.test(html)) throw new Error('prerender: homepage came out without an H1');

await copyFile('dist/index.html', 'dist/app.html');
await writeFile('dist/index.html', shell.replace(EMPTY, () => `<div id="root">${html}</div>`));
await rm('dist-ssr', {recursive: true, force: true});
console.log(`prerender: homepage HTML written (${Math.round(html.length / 1024)} KB)`);