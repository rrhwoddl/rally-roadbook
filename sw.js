// 게임을 기기에 저장해 두고 인터넷 없이 연다. 4b52a20108는 tools/offline.js가 내용에 맞춰 바꾼다
const C = 'rally-4b52a20108', F = 'rally-fonts', L = ['./', './manifest.webmanifest', './icon-180.png', './icon-512.png'];
addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(L.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('rally-') && x !== C && x !== F).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) { e.respondWith(caches.open(F).then(async c => await c.match(q) || fetch(q).then(r => { if (r.ok || r.type === 'opaque') c.put(q, r.clone()); return r; }))); return; }
  if (u.origin !== location.origin || !u.href.startsWith(registration.scope)) return;
  e.respondWith(caches.open(C).then(async c => await c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true }) || fetch(q)));
});
