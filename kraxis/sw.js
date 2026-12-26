// keeps the program itself on the phone; client data never passes through here
const V='kx-202612262044',F=['./','index.html','app.css','app.js','wasm_exec.js','match.wasm','word.png','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^kx-\d/.test(x)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});

// a push only wakes the phone; the text itself is fetched from Kraxis's own server
const ID='https://id.kraxis.local/act';
self.addEventListener('push',e=>e.waitUntil((async()=>{
 const c=await caches.open('kx-id'),h=await c.match(ID),a=h&&await h.json();let l=[];
 try{if(a){const r=await(await fetch(a.u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'notes',rep:a.r,secret:a.s,since:a.t||0}),signal:AbortSignal.timeout(20000)})).json();
  if(r.revoked)await caches.delete('kx-id');l=r.notes||[];if(l.length){a.t=l[l.length-1].t;await c.put(ID,new Response(JSON.stringify(a)))}}}catch{}
 (await self.clients.matchAll({type:'window'})).forEach(w=>w.postMessage('sync'));
 if(!l.length)l=[{t:0,title:'Kraxis',body:'فيه جديد، افتح التطبيق',url:'#/today'}];
 for(const n of l.slice(-5))await self.registration.showNotification(n.title,{body:n.body,tag:'kx'+n.t,icon:'icon-192.png',badge:'icon-192.png',lang:'ar',dir:'rtl',data:n.url});
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const u=self.registration.scope+(String(e.notification.data||'').startsWith('#/')?e.notification.data:'#/today');
 e.waitUntil(self.clients.matchAll({type:'window'}).then(async l=>{for(const w of l)if(w.url.startsWith(self.registration.scope)){w.postMessage('open:'+u.split('#')[1]);return w.focus()}return self.clients.openWindow(u)}))});
