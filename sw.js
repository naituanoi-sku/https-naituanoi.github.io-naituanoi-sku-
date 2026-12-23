// N Sell · sw.js v1 (22/12/2026) — รับแจ้งเตือนบนมือถือเท่านั้น · ไม่เก็บแคช ไม่ยุ่งกับการโหลดหน้า
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function(e){
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'N Sell', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'N Sell', {
    body: d.body || '', icon: 'icon-180.png', tag: d.tag || 'nsell', data: { url: './' }
  }));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(ws){
    for (var i = 0; i < ws.length; i++) { if ('focus' in ws[i]) return ws[i].focus(); }
    return self.clients.openWindow('./');
  }));
});
