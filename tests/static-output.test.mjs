import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import test from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const distPath = fileURLToPath(dist);
const basePath = (process.env.SITE_BASE ?? '/').replace(/\/+$/, '');
const stripBasePath = (pathname) =>
  basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))
    ? pathname.slice(basePath.length) || '/'
    : pathname;
const routeFile = (pathname) => {
  pathname = stripBasePath(pathname);
  if (pathname === '/404.html') return '404.html';
  if (pathname.endsWith('/')) return `${pathname.slice(1)}index.html`;
  return pathname.slice(1);
};

test('all intended public pages exist in the static output', async () => {
  const routes = [
    '/',
    '/projects/',
    '/projects/k18/',
    '/projects/relay/',
    '/projects/seal/',
    '/docs/',
    '/docs/k18/',
    '/docs/relay/',
    '/docs/seal/',
    '/security/',
    '/security/advisories/',
    '/security/disclosure/',
    '/security/credits/',
    '/about/',
    '/research/',
    '/contribute/',
    '/privacy/',
    '/license/',
    '/404.html',
  ];
  for (const route of routes) {
    await stat(new URL(routeFile(route), dist));
  }
});

test('every same-origin navigation link resolves to a built route or asset', async () => {
  async function walk(folder) {
    const entries = await readdir(folder, { withFileTypes: true });
    const files = await Promise.all(
      entries.map(async (entry) => {
        const path = join(folder, entry.name);
        return entry.isDirectory() ? walk(path) : path.endsWith('.html') ? [path] : [];
      }),
    );
    return files.flat();
  }

  const htmlFiles = await walk(distPath);
  const missing = [];
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    for (const [, targetUrl] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      if (targetUrl.startsWith('#')) continue;
      const link = new URL(targetUrl, 'https://k18labs.test');
      if (link.origin !== 'https://k18labs.test') continue;
      if (basePath && link.pathname !== basePath && !link.pathname.startsWith(`${basePath}/`)) {
        missing.push(`${file}: path is outside ${basePath}/: ${targetUrl}`);
      }
      const target = routeFile(link.pathname);
      try {
        await stat(new URL(target, dist));
      } catch {
        missing.push(`${file}: ${targetUrl}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test('every page uses the shared theme-aware favicon and browser chrome colors', async () => {
  async function walk(folder) {
    const entries = await readdir(folder, { withFileTypes: true });
    const files = await Promise.all(
      entries.map(async (entry) => {
        const path = join(folder, entry.name);
        return entry.isDirectory() ? walk(path) : path.endsWith('.html') ? [path] : [];
      }),
    );
    return files.flat();
  }

  const htmlFiles = await walk(distPath);
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    assert.match(html, new RegExp(`<link rel="icon" href="${basePath}/brand/logo-mark\\.svg"`));
    assert.match(html, /theme-color" content="#0a0a0a" media="\(prefers-color-scheme: dark\)"/);
    assert.match(html, /theme-color" content="#fafafa" media="\(prefers-color-scheme: light\)"/);
  }
});

test('homepage remains within compressed HTML, CSS, and transfer targets', async () => {
  const html = await readFile(new URL('index.html', dist));
  const htmlText = html.toString();
  const cssPaths = [...htmlText.matchAll(/href="([^\"]+\.css)"/g)].map(([, path]) => path);
  const jsPaths = [...htmlText.matchAll(/src="([^\"]+\.js)"/g)].map(([, path]) => path);
  const imagePaths = [...htmlText.matchAll(/(?:src|href)="([^\"]+\.svg)"/g)].map(
    ([, path]) => path,
  );
  const assets = await Promise.all(
    [...cssPaths, ...jsPaths, ...imagePaths].map(async (path) => {
      const filePath = stripBasePath(path).replace(/^\//, '');
      return readFile(new URL(filePath, dist));
    }),
  );
  const htmlGzip = gzipSync(html).byteLength;
  const cssGzip = assets
    .slice(0, cssPaths.length)
    .reduce((sum, item) => sum + gzipSync(item).byteLength, 0);
  const transferGzip = htmlGzip + assets.reduce((sum, item) => sum + gzipSync(item).byteLength, 0);
  assert.ok(htmlGzip < 30 * 1024, `homepage HTML: ${htmlGzip} compressed bytes`);
  assert.ok(cssGzip < 20 * 1024, `initial CSS: ${cssGzip} compressed bytes`);
  assert.ok(
    transferGzip < 100 * 1024,
    `homepage HTML/CSS/JS/SVG: ${transferGzip} compressed bytes`,
  );
});

test('static host header example sets core security headers without claiming HSTS', async () => {
  const headers = await readFile(new URL('../public/_headers', import.meta.url), 'utf8');
  for (const header of [
    'Content-Security-Policy:',
    'X-Content-Type-Options: nosniff',
    'Referrer-Policy:',
    'Permissions-Policy:',
    'X-Frame-Options: DENY',
  ]) {
    assert.ok(headers.includes(header), `missing ${header}`);
  }
  assert.doesNotMatch(headers, /Strict-Transport-Security/i);
});

test('ordinary pages ship no client-side scripts', async () => {
  const html = await readFile(new URL('index.html', dist), 'utf8');
  assert.doesNotMatch(html, /<script\b/i);
});
