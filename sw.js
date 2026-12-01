const CACHE='alpe-prototype-v66';
const FILES=['./intake-pdf.js?v=66','./Assets/pdfmake/pdfmake.min.js','./Assets/pdfmake/vfs_fonts.js','./intake-template.js?v=66','./workout-carousel.js?v=66','./student-plans.js?v=66','./finance-receipts.js?v=66','./student-care.js?v=66','./camila.webmanifest','./Assets/Alpe-180.png','./Assets/Alpe-192.png','./Assets/Alpe-512.png','./Assets/lucide/lucide.min.js','./','./index.html','./app.css?v=66','./refined.css?v=66','./editorial.css?v=66','./student-theme.css?v=66','./contrast-fix.css?v=66','./coach-mobile.css?v=66','./corrections.css?v=66','./alpe-brand.css?v=66','./demo-data.js?v=66','./app.js?v=66','./manifest.webmanifest','./icon.svg?v=66','./favicon.svg?v=66','./Assets/Icon%20Dark.png','./Assets/Icon%20White.png','./Assets/Logo%20Horizontal%20Dark.png','./Assets/Logo%20horizontal%20White.png','./Assets/Camila-Rocha-Personal-Dark.svg','./Assets/Camila-Rocha-Personal-White.svg','./Assets/Camila-Rocha-Personal-Icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('alpe-prototype-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==location.origin)return;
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
 const type=event.notification.tag==='alpe-student-expiry'?'open-student-expiry':'open-expiry';
 if(!['alpe-expiry','alpe-student-expiry'].includes(event.notification.tag))return;
 event.waitUntil((async()=>{
   const windows=await self.clients.matchAll({type:'window'});
   const app=windows.find(client=>client.url.startsWith(self.registration.scope));
   if(app){await app.focus();app.postMessage({type});}
   else await self.clients.openWindow(self.registration.scope);
 })());
});
