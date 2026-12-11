/* ALTOMOOH service worker — offline shell + notification support */
const VERSION='altomooh-app-16';
const SHELL=['./','app.css','house3d.js','i18n.js','config.js','js/core.js','js/state.js','js/plans.js','js/logic.js','js/ui-kit.js','js/sound.js','js/timer.js','js/views.js','js/analytics.js','js/home.js','js/focus.js','js/projects.js','js/house.js','js/insights.js','js/settings.js','js/shell.js','js/sync.js','js/data-io.js','js/events.js','js/onboarding.js','js/app.js','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/favicon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('altomooh-app-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const own=r=>caches.open(VERSION).then(c=>c.match(r));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method==='GET'&&/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.url)){e.respondWith(own(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp))}return res}).catch(()=>hit)));return}const u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return; // never cache API/account data
  if(r.mode==='navigate'){ // network-first so updates land, cache fallback when offline
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));return res;}).catch(()=>own(r).then(m=>m||own('./'))));
    return;
  }
  e.respondWith(own(r).then(hit=>{ // stale-while-revalidate for assets
    const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));}return res;}).catch(()=>hit);
    return hit||net;
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list){if('focus'in c)return c.focus();}
    return self.clients.openWindow('./');
  }));
});
