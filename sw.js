importScripts('./water-installation.js?v=71');
const CACHE='alpe-prototype-v71';
const FILES=['./workout-presets.js?v=71','./water-installation.js?v=71','./water-reminder.js?v=71','./student-reports.js?v=71','./intake-pdf.js?v=71','./Assets/pdfmake/pdfmake.min.js','./Assets/pdfmake/vfs_fonts.js','./intake-template.js?v=71','./workout-carousel.js?v=71','./student-plans.js?v=71','./finance-receipts.js?v=71','./student-care.js?v=71','./camila.webmanifest','./Assets/Alpe-180.png','./Assets/Alpe-192.png','./Assets/Alpe-512.png','./Assets/lucide/lucide.min.js','./','./index.html','./app.css?v=71','./refined.css?v=71','./editorial.css?v=71','./student-theme.css?v=71','./contrast-fix.css?v=71','./coach-mobile.css?v=71','./corrections.css?v=71','./alpe-brand.css?v=71','./demo-data.js?v=71','./app.js?v=71','./manifest.webmanifest','./icon.svg?v=71','./favicon.svg?v=71','./Assets/Icon%20Dark.png','./Assets/Icon%20White.png','./Assets/Logo%20Horizontal%20Dark.png','./Assets/Logo%20horizontal%20White.png','./Assets/Jeffeter-Rodrigues-Claro.svg','./Assets/Jeffeter-Rodrigues.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('alpe-prototype-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==location.origin || url.pathname.startsWith(new URL('api/',self.registration.scope).pathname))return;
 const refreshable=request.mode==='navigate'||/\.(?:html|css|js)$/.test(url.pathname);
 if(refreshable){
  event.respondWith(fetch(request).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}
   return response;
  }).catch(()=>caches.match(request).then(cached=>cached||(request.mode==='navigate'?caches.match('./index.html'):null))));
  return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}
  return response;
 })));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const water=event.notification.tag==='alpe-water';
 const type=water?'open-water-reminder':event.notification.tag==='alpe-student-expiry'?'open-student-expiry':'open-expiry';
 if(!water && !['alpe-expiry','alpe-student-expiry'].includes(event.notification.tag))return;
 event.waitUntil((async()=>{
   const windows=await self.clients.matchAll({type:'window'});
   const app=windows.find(client=>client.url.startsWith(self.registration.scope));
   if(app){await app.focus();app.postMessage({type});}
   else await self.clients.openWindow(water?new URL('?water-reminder=1',self.registration.scope).href:self.registration.scope);
 })());
});

self.addEventListener('push',event=>{
  event.waitUntil(self.registration.showNotification('Já bebeu água hoje?',{
    body:'Seu lembrete de hidratação.',tag:'alpe-water',
    icon:new URL('Assets/Alpe-192.png',self.registration.scope).href
  }));
});
self.addEventListener('pushsubscriptionchange',event=>{
  event.waitUntil((async()=>{
    const key=await waterInstallationKey(),old=event.oldSubscription;
    if(!key || !old)return;
    const settings=await waterRequest(self.registration.scope,{key});
    if(!settings.enabled || self.Notification?.permission==='denied')return;
    const fresh=event.newSubscription || await self.registration.pushManager.subscribe(old.options);
    await waterRequest(self.registration.scope,{method:'PATCH',key,body:{oldEndpoint:old.endpoint,endpoint:fresh.endpoint}});
  })());
});
