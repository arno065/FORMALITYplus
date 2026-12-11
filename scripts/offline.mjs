import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readdir, readFile, writeFile } from 'node:fs/promises';

const directory = new URL('../dist/', import.meta.url);
const htmlPath = new URL('index.html', directory);
const original = await readFile(htmlPath, 'utf8');
const html = original.includes('/register-offline.js') ? original : original
  .replace('<html lang="en">', '<html lang="fr">')
  .replace('<title>FORMALITY+</title>', '<title>FORMALITY+ · Mariage international</title>')
  .replace('</head>', '<meta name="theme-color" content="#090c10"><meta name="description" content="Préparez vos démarches de mariage international."><style>body{background:#090c10}</style><script defer src="/register-offline.js"></script></head>');
await writeFile(htmlPath, html);
const assets = (await readdir(directory, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name !== 'sw.js')
  .map(entry => relative(fileURLToPath(directory), join(entry.parentPath, entry.name)))
  .sort();
const digest = createHash('sha256');
for (const asset of assets) digest.update(await readFile(new URL(asset, directory)));
const version = 'formality-' + digest.digest('hex').slice(0, 20);
await writeFile(new URL('sw.js', directory), `
const CACHE = ${JSON.stringify(version)};
const ASSETS = ${JSON.stringify(assets.map(asset => '/' + asset))};
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('formality-') && key !== CACHE)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const key = event.request.mode === 'navigate' ? '/index.html' : event.request;
    return (await cache.match(key)) ?? fetch(event.request);
  }));
});`);
