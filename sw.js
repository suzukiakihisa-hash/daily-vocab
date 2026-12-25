// Daily Vocab 5. Keep the original Pages scope and the legacy app's data.
const scope = self.registration.scope;
const prefix = 'daily-vocab5-' + scope + '#';
const hash = '3af897b14a2895210650b9c467115ab368b51d9262e35927d9748d7b751dae8f';
const name = prefix + hash + '-1';
const url = file => new URL(file, scope).href;
const main = url('index.html');
const files = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png',
               'v4.html','words.js','questions.js'].map(url);

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(name);
  await cache.addAll(files.map(path => new Request(path, {cache:'no-cache'})));
  const html = await cache.match(main);
  const digest = await crypto.subtle.digest('SHA-256', await html.arrayBuffer());
  const actual = Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2,'0')).join('');
  if (actual !== hash) {
    await caches.delete(name);
    throw Error('Waiting for the matching HTML release');
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== name) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const request = new URL(event.request.url);
  if (['?v=5','?v=5.1','?v=5.1w'].includes(request.search)) request.search = '';
  const path = request.href === scope ? main : request.href;
  if (!files.includes(path)) return;
  event.respondWith(caches.open(name).then(cache => cache.match(path))
    .then(hit => hit || fetch(event.request)));
});
