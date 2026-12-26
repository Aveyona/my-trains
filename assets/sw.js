// My Trains: služba prehliadača len na upozornenia (Web Push). Súbory hry neukladá, hra sa vždy načíta z webu.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data.json(); } catch (x) { /* prázdna správa */ }
  e.waitUntil(self.registration.showNotification(d.title || 'My Trains', { body: d.body || '', tag: d.tag || 'mytn', icon: d.icon, badge: d.icon, data: { url: d.url || '/', pozvanka: d.pozvanka || 0 }, vibrate: [120, 60, 120] }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const d = e.notification.data || {};
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((L) => {
    const c = L.find((q) => new URL(q.url).pathname === '/'); if (!c) return self.clients.openWindow(d.url || '/'); // otvorená hra sa nesmie načítať znova, hráč by prišiel o jazdu
    c.postMessage({ mytn: 'upozornenie', pozvanka: d.pozvanka }); return c.focus().catch(() => null);
  }));
});
