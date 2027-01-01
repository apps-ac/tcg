/* TCG senza internet. L'app salva da sola file e foto (vedi "senza internet" in index.html); qui si leggono e basta. */
const LETTORE='tcg-lettore-5.1.1',FILE='tcg-file',FOTO='tcg-foto',MINI='https://raw.githubusercontent.com/PokeAPI/';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const prendi=(nome,r)=>caches.open(nome).then(c=>c.match(r,{ignoreVary:true}));
/* pagina: prima la rete; se manca o tarda più di 3 secondi, quella salvata */
async function pagina(r){const mia=await prendi(FILE,'index.html'),rete=fetch(r);if(!mia)return rete;
  if(new URL(r.url).searchParams.has('v'))return rete.catch(()=>mia);
  return Promise.race([rete.then(x=>x.ok?x:mia).catch(()=>mia),new Promise(ok=>setTimeout(ok,3000,mia))])}
async function mini(r){const c=await prendi(FOTO,r.url);if(c)return c;const x=await fetch(r.url,{mode:'cors',credentials:'omit'});if(x.ok){const y=x.clone();caches.open(FOTO).then(k=>k.put(r.url,y)).catch(()=>{})}return x}
/* lettore dei codici: si salva alla prima scansione, poi serve anche senza internet */
async function lettore(r){const c=await caches.open(LETTORE).catch(()=>null),p=r.url.split('?')[0],y=c&&await c.match(p);if(y)return y;const x=await fetch(r);if(x.ok&&c)await c.put(p,x.clone()).catch(()=>{});return x}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
  if(u.origin==location.origin){
    if(r.mode=='navigate')e.respondWith(pagina(r));
    else if(/\/(tesseract[\w.-]*\.js|worker\.min\.js|eng\.traineddata\.gz)$/.test(u.pathname))e.respondWith(lettore(r));
    else if(/\.(js|png)$/.test(u.pathname)&&r.cache!='reload'&&r.cache!='no-store')e.respondWith(prendi(FILE,r).then(x=>x||fetch(r)));
  }else if(r.destination=='image')e.respondWith(r.url.startsWith(MINI)?mini(r):prendi(FOTO,r.url).then(x=>x||fetch(r)))});
