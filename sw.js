// 설치 조건 충족을 위한 최소 서비스워커.
// 캐시는 하지 않고 네트워크로 그대로 넘긴다 — 수정한 내용이 바로 반영되게.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
