/* Service Worker：缓存应用外壳，实现除云端识别与外网菜谱链接外的离线可用。
   更新方式：改下面的 CACHE 版本号 → 重新打开网址刷新即可。
   非同源请求（识别接口、外链）一律不拦截、不缓存。 */
const CACHE='hexu-weekly-menu-v2';
const SHELL=[
  './',
  './index.html',
  './styles.css',
  './app.js',
  './recipes.js',
  './nutrition-table.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;                       // 识别请求是 POST，不拦截
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;        // 外链 / 识别接口不缓存
  if(req.mode==='navigate'){
    e.respondWith(
      fetch(req).then(r=>{
        const copy=r.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));
        return r;
      }).catch(()=>caches.match('./index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit=>hit||fetch(req).then(r=>{
      if(r&&r.status===200&&r.type==='basic'){
        const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy));
      }
      return r;
    }))
  );
});
