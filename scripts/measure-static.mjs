import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const dist = new URL('../dist/', import.meta.url);
const html = await readFile(new URL('index.html', dist));
const htmlText = html.toString();
const cssPaths = [...htmlText.matchAll(/href="([^\"]+\.css)"/g)].map(([, path]) => path);
const jsPaths = [...htmlText.matchAll(/src="([^\"]+\.js)"/g)].map(([, path]) => path);
const svgPaths = [...htmlText.matchAll(/(?:src|href)="([^\"]+\.svg)"/g)].map(([, path]) => path);
const assetPaths = [...new Set([...cssPaths, ...jsPaths, ...svgPaths])];
const assets = await Promise.all(
  assetPaths.map((path) => readFile(new URL(path.replace(/^\//, ''), dist))),
);
const bytes = (buffer) => ({ raw: buffer.byteLength, gzip: gzipSync(buffer).byteLength });
const htmlSize = bytes(html);
const cssSize = assets
  .filter((_, index) => assetPaths[index].endsWith('.css'))
  .reduce((sum, item) => sum + gzipSync(item).byteLength, 0);
const jsSize = assets
  .filter((_, index) => assetPaths[index].endsWith('.js'))
  .reduce((sum, item) => sum + gzipSync(item).byteLength, 0);
const svgSize = assets
  .filter((_, index) => assetPaths[index].endsWith('.svg'))
  .reduce((sum, item) => sum + gzipSync(item).byteLength, 0);
const transfer = htmlSize.gzip + cssSize + jsSize + svgSize;

console.log(`Homepage HTML: ${htmlSize.gzip} B gzip (${htmlSize.raw} B raw)`);
console.log(`Initial CSS: ${cssSize} B gzip`);
console.log(`Initial JavaScript: ${jsSize} B gzip`);
console.log(`Initial SVG (logo and illustration): ${svgSize} B gzip`);
console.log(`Initial transfer estimate: ${transfer} B gzip`);

assert.ok(htmlSize.gzip < 30 * 1024, 'Homepage HTML exceeds 30 KB compressed');
assert.ok(cssSize < 20 * 1024, 'Initial CSS exceeds 20 KB compressed');
assert.ok(transfer < 100 * 1024, 'Initial transfer exceeds 100 KB compressed');
