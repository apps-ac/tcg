'use strict';
/* ---------- generi: scelta, filtro, proposte ---------- */
let gd=null; // {x scelti, f risposta, filtro}
function apriGen(x,f,{filtro=false}={}){gd={x:[...x],f,filtro,tutti:gtutti};$('get').textContent=filtro?'Filtra per genere':'Generi';$('gex').textContent=filtro?'Togli filtro':'Annulla';disGen();$('dge').showModal();$('dge').scrollTop=0}
const chip=(x,on,k)=>`<button type="button" data-${k}="${esc(x)}" aria-pressed="${on}">${esc(x)}</button>`;
function disGen(){const{x,filtro}=gd,us=filtro&&new Set(all().flatMap(i=>gen(B(i)))),vec=(filtro?[...us]:x).filter(g=>VEC[g]),extra=filtro&&us.has(Q)?[Q]:[];
 const nl=all().filter(i=>{const g=gen(B(i));return gd.tutti?x.every(y=>g.includes(y)):x.some(y=>g.includes(y))}).length;$('gep').textContent=filtro?(x.length?(nl===1?'1 libro':nl+' libri'):'Tocca uno o più generi.'):x.length?'Il primo decide il ripiano nel riordino.':'Tocca uno o più generi.';
 $('gel').innerHTML=(filtro?(x.length>1?`<div class="chip"><button type="button" data-gt="0" aria-pressed="${!gd.tutti}">Almeno uno</button><button type="button" data-gt="1" aria-pressed="${gd.tutti}">Tutti insieme</button></div>`:''):x.length>1?`<p>Principale</p><div class="chip">${x.map((g,i)=>chip(g,i===0,'gp')).join('')}</div>`:'')+
 [['Da dividere',vec],['Altro',extra]].map(([n,y])=>y.length?`<p>${n}</p><div class="chip">${y.map(g=>chip(g,x.includes(g),'gg')).join('')}</div>`:'').join('')+
 gruppi(x,filtro?us:null)}
let altreL=false;const BASE=['italiana','giapponese','coreana','americana','inglese','francese'].map(x=>'Letteratura '+x);
function gruppi(x,us){const mie=us||new Set(all().flatMap(i=>gen(B(i))));return Object.entries(GRUPPI).map(([n,y])=>{const L=n==='Letterature',z=us?y.filter(g=>us.has(g)):L&&!altreL?y.filter(g=>mie.has(g)||x.includes(g)||BASE.includes(g)):y;return z.length?`<p>${n}</p><div class="chip">${z.map(g=>chip(g,x.includes(g),'gg').replace('>Letteratura ','>')).join('')}${L&&!us&&!altreL?'<button type="button" data-ga="1">Altre…</button>':''}</div>`:''}).join('')}
const tocca=(d,x,filtro)=>d.gg?x.includes(d.gg)?x.filter(g=>g!==d.gg):(y=>{const k=y.length>1&&isL(y.at(-1))&&!isL(d.gg)?y.length-1:y.length;return[...y.slice(0,k),d.gg,...y.slice(k)]})(x.filter(g=>filtro||!VEC[g])):[d.gp,...x.filter(g=>g!==d.gp)];
$('gel').onclick=e=>{const d=e.target.dataset;if(d.gg||d.gp)gd.x=tocca(d,gd.x,gd.filtro);else if(d.ga)altreL=true;else if(d.gt)gd.tutti=d.gt==='1';else return;const y=$('dge').scrollTop;disGen();$('dge').scrollTop=y};
$('geo').onclick=()=>{const g=gd;$('dge').close();if(g.filtro)gtutti=g.tutti;g.f(g.x)};
$('gex').onclick=()=>{const g=gd;$('dge').close();if(g.filtro)g.f([])};
function filtroGen(){apriGen(gf,x=>{gf=x;elenco()},{filtro:true})}

const daGen=()=>all().filter(i=>{const b=B(i);return b.g!==Q&&(!b.gk||narr(b)&&!b.gl&&!haL(b))});
let gn=null,gnT=0;
const chiediG=x=>`Assegna i generi a questi libri. Usa solo i numeri di questo elenco: ${GEN.map((g,i)=>(i+1)+' '+g).join(', ')}.
Da 1 a 4 generi per libro, il primo è il principale. Solo generi di cui sei sicuro.
Per romanzi, racconti, poesia e teatro aggiungi in fondo la letteratura, secondo il paese dell’autore e non la lingua dell’edizione; se non sei sicuro del paese, lasciala fuori. Mai la letteratura per manga, fumetti e saggi. Se non conosci il libro scrivi 0.
Rispondi SOLO con una riga per libro, nello stesso ordine: numero del libro|numeri dei generi separati da virgola. Es. 1|8,4

${x.map((o,j)=>`${j+1}|${B(o.i).t} (autore: ${B(o.i).a||'?'})`).join('\n')}`;
async function apriPropGen(){if(!chiave())return vaiChiave();const id=++gnT;gn={x:daGen().map(i=>({i,p:gen(B(i)),d:null,s:false})),n:0};disPG();$('dgn').showModal();$('dgn').scrollTop=0;
 try{for(let k=0;k<gn.x.length;k+=50){const b=gn.x.slice(k,k+50),{txt}=await visione(null,chiediG(b));if(id!==gnT)return;
   for(const l of txt.split('\n')){const m=l.match(/^\s*(\d+)\s*\|\s*([\d,\s]+)/),o=m&&b[m[1]-1];if(!o)continue;const v=m[2].split(',').map(n=>GEN[n.trim()-1]).filter(Boolean);if(!v.length)continue;const b0=B(o.i);if(!b0)continue;const pr=VEC[o.p[0]]?[]:o.p.filter(g=>!VEC[g]),f=b0.gk?[...o.p,...(haL(b0)?[]:v.filter(isL))]:[...pr,...v];o.r=true;let d=conL(uniq(f));if(NOL.has(d[0]))d=d.filter(g=>!isL(g));if(b0.gk&&d.length<o.p.length)d=o.p;if(d.join()===o.p.join()&&b0.gk)continue;o.d=d;o.s=true}
   gn.n=Math.min(k+50,gn.x.length);disPG()}}catch(e){if(id!==gnT)return;gn.err=e.message}
 if(id!==gnT)return;gn.pronto=true;disPG()}
function disPG(){const{x,pronto,fatto}=gn,n=x.filter(o=>o.s).length,se=x.filter(o=>!o.d).length;$('gna').hidden=!pronto||fatto||!x.some(o=>o.d);$('gna').disabled=!n;$('gnu').hidden=!fatto;
 if(!pronto){$('gnn').textContent=`Chiedo a Gemini: ${gn.n} libri su ${x.length}…`;$('gnl').innerHTML='';return}
 $('gnn').textContent=(fatto?`${n} libri aggiornati.`:`${n} libri con una proposta. Il genere di adesso resta principale, tranne quelli da dividere.`)+(se?` Senza proposta: ${se}.`:'')+(gn.err?' '+gn.err:'');
 $('gnl').innerHTML=x.map((o,j)=>fatto&&!o.s?'':`<div class="ri">${fatto?'':`<input type="checkbox" data-pc="${j}" ${o.s?'checked':''} ${o.d?'':'disabled'} aria-label="Applica a ${esc(B(o.i)?.t)}">`}<span><b>${esc(B(o.i)?.t)}</b><span class="small">${esc((o.d||o.p).join(', '))}</span></span>${fatto?'':`<button data-pg="${j}">Cambia</button>`}</div>`).join('')}
$('gnl').onchange=e=>{const j=e.target.dataset.pc;if(j!=null){gn.x[j].s=e.target.checked;const y=$('dgn').scrollTop;disPG();$('dgn').scrollTop=y}};
$('gnl').onclick=e=>{const j=e.target.dataset.pg;if(j==null)return;const o=gn.x[j];apriGen((o.d||o.p).filter(g=>g!==Q),v=>{if(v.length){o.d=v;o.s=true}const y=$('dgn').scrollTop;disPG();$('dgn').scrollTop=y})};
$('gna').onclick=()=>{for(const o of gn.x){const b=B(o.i);if(!b)continue;o.k=b.gk;o.l=b.gl;if(o.s){setG(b,o.d);b.gk=b.gl=1}else if(o.r&&!o.d)b.gl=1}save();gn.fatto=true;disPG();$('dgn').scrollTop=0;ridE()};
$('gnu').onclick=()=>{for(const o of gn.x){const b=B(o.i);if(!b)continue;if(o.s)setG(b,o.p);if(o.k)b.gk=o.k;else delete b.gk;if(o.l)b.gl=o.l;else delete b.gl}save();gn.fatto=false;disPG();ridE()};
$('gnx').onclick=()=>$('dgn').close();$('dgn').addEventListener('close',()=>gnT++);$('btg').onclick=apriPropGen;

/* ---------- copertine: ricerca e scelta ---------- */
const LG2={it:'Italiano',en:'Inglese',ja:'Giapponese',fr:'Francese',es:'Spagnolo',de:'Tedesco',pt:'Portoghese',nl:'Olandese',ru:'Russo',pl:'Polacco'},LG3={ita:'Italiano',eng:'Inglese',jpn:'Giapponese',fre:'Francese',fra:'Francese',spa:'Spagnolo',ger:'Tedesco',deu:'Tedesco',por:'Portoghese',dut:'Olandese',rus:'Russo',pol:'Polacco'};
const parole=t=>{const p=norm(t).split(' ').filter(Boolean),k=p.filter(w=>!STOP.has(w)&&(w.length>1||/\d/.test(w)));return(k.length?k:p).slice(0,6)};
const qTit=t=>parole(t).map(w=>'intitle:'+w).join(' '),qAut=b=>norm(b.s||cog(b.a)).split(' ').filter(w=>w.length>1).map(w=>'inauthor:'+w).join(' ');
function voci(j){return(j?.feed?.entry||[]).map(e=>{const v=k=>(e[k]||[]).map(x=>String(x.$t||'').trim()),c=copG(e);return{c,t:v('dc$title').join(': ')||e.title?.$t||'',a:v('dc$creator').join(', '),l:LG2[v('dc$language')[0]]||v('dc$language')[0]||'',ed:v('dc$publisher')[0]||'',y:(v('dc$date')[0]||'').slice(0,4),isbn:v('dc$identifier').map(x=>x.replace('ISBN:','')).find(okEan)||''}})}
async function olCop(b){const q=new URLSearchParams({title:parole(b.t.split(/[:(]/).at(-1)||b.t).join(' '),fields:'key,title',limit:'1'});if(b.s||b.a)q.set('author',b.s||cog(b.a));const r=await get('https://openlibrary.org/search.json?'+q),w=r.docs?.[0]?.key;if(!/^\/works\/OL\w+$/.test(w||''))return[];
 const j=await get(`https://openlibrary.org${w}/editions.json?limit=200`);return(j.entries||[]).filter(e=>e.covers?.[0]>0).map(e=>{const k=e.languages?.[0]?.key?.split('/').pop();return{c:'o:'+e.covers[0],t:e.title||'',a:b.a,l:LG3[k]||k||'',ed:e.publishers?.[0]||'',y:String(e.publish_date||'').match(/\d{4}/)?.[0]||'',isbn:(e.isbn_13||[]).map(x=>x.replace(/\D/g,'')).find(okEan)||''}})}
let co=null,coT=0; // {b libro, id chiave immagine, x risultati, n mostrati, fine}
function apriCop(b,id,{fine=null,seq=null}={}){co={b,id,x:[],n:12,fine,seq,da:1};$('coe').value=b.ed||'';$('cot').textContent=seq?`Quale hai? ${seq}`:'Quale hai?';$('cop2').textContent=b.t+(b.a?', '+b.a:'');$('cono').hidden=!b.cop;$('cox').textContent=seq?'Salta':'Chiudi';$('cofi').hidden=!seq;if(!$('dco').open)$('dco').showModal();$('dco').scrollTop=0;cercaCop()}
async function cercaCop(altre=false){const id=++coT,o=co,b=o.b,ed=$('coe').value.trim();if(!altre){o.x=[];o.da=1;o.n=12}$('cos').textContent='Cerco le copertine…';$('coa').hidden=true;disCop();
 if(!navigator.onLine){$('cos').textContent='Sei senza internet. Puoi usare una foto tua, o saltare.';return}
 const au=qAut(b),base=qTit(b.t),due=b.t.split(/:|\s[-–]\s/),seg=due.length>1?qTit(due.at(-1)):'';let ok=0,ko=0;
 const aggiungi=v=>{if(id!==coT)return;for(const y of v)if(y.c&&!o.x.some(z=>z.c===y.c||y.isbn&&z.isbn===y.isbn))o.x.push(y);
  const p=y=>(b.isbn&&y.isbn===b.isbn?0:8)+(b.l!=='?'&&y.l===b.l||b.l==='Altra'&&!['Italiano','Inglese','Giapponese'].includes(y.l)?0:4)+(ed&&norm(y.ed).includes(norm(ed))?0:2);o.x.forEach((y,i)=>y.i??=i);o.x.sort((p1,p2)=>p(p1)-p(p2)||p1.i-p2.i);disCop()};
 const g=(q,max=20,da=1)=>gscript(q,max,da).then(j=>{ok++;const v=voci(j);aggiungi(v);return v},()=>{ko++;return[]}),L=[];
 if(altre){o.da+=20;L.push(g(`${base} ${au}`.trim(),20,o.da))}
 else{if(b.isbn)L.push(g('isbn:'+b.isbn,3));if(ed)L.push(g(`${seg||base} ${au} ${norm(ed).split(' ').slice(0,2).map(w=>'inpublisher:'+w).join(' ')}`.trim()));
  L.push(g(`${base} ${au}`.trim()).then(v=>v.length<3&&seg?g(`${seg} ${au}`.trim()):v).then(v=>v.length||o.x.length||id!==coT?v:g(parole(b.t).join(' ')+' '+norm(b.s||b.a))),olCop(b).then(v=>{ok++;aggiungi(v)},()=>ko++))}
 await Promise.all(L);if(id!==coT)return;const n=o.x.length;o.pronto=true;
 $('cos').textContent=n?`${n===1?'1 copertina':n+' copertine'}, in tutte le lingue.${ed?'':' Con l’editore la ricerca è più precisa.'}`:ok?'Nessuna copertina trovata. Prova con l’editore, o fai una foto.':'Archivi non raggiungibili. Riprova, o fai una foto.';disCop()}
function disCop(){const{b,x,n,id}=co,v=x.slice(0,n),mia=b.cop&&!v.some(y=>y.c===b.cop);$('col').innerHTML=(mia?`<button data-co="" aria-pressed="true">${vCop(b,id)}${b.cop==='f'?'Foto mia':'Scelta adesso'}</button>`:'')+v.map(y=>`<button data-co="${esc(y.c)}" aria-pressed="${b.cop===y.c}" aria-label="${esc([y.t,y.l,y.ed,y.y].filter(Boolean).join(', '))}">${vCop({...b,cop:y.c},id)}<b>${esc(y.l||'Lingua non indicata')}</b><br>${esc([y.ed,y.y].filter(Boolean).join(', '))}</button>`).join('');$('coa').hidden=!co.pronto||x.length<=n&&(x.length<12||co.finite)}
$('coa').onclick=()=>{if(co.x.length>co.n){co.n+=12;return disCop()}const c=co,p=co.x.length;co.n+=12;cercaCop(true).then(()=>{if(c===co&&co.x.length===p){co.finite=true;$('coa').hidden=true}})};
$('cof').onsubmit=e=>{e.preventDefault();$('coe').blur();cercaCop()};
function fattoCop(){const c=co;c.mod=true;if(B(c.id)){save();if($('dv').open)dettagli(c.id);ridE()}if(c.fine)return c.fine(true);$('dco').close()}
$('col').onclick=e=>{const k=e.target.closest('[data-co]');if(!k)return;if(!k.dataset.co)return fattoCop();const y=co.x.find(y=>y.c===k.dataset.co),b=co.b;b.cop=y.c;
 // l'ISBN dell'edizione solo se la lingua è quella del libro; uno letto dal codice non si tocca
 const conc=!b.ed||!y.ed||norm(y.ed).includes(norm(b.ed))||norm(b.ed).includes(norm(y.ed));if(b.ie){delete b.isbn;delete b.ie}
 if(!b.isbn&&y.isbn&&y.l===b.l&&conc){b.isbn=y.isbn;b.ie=1}if(!b.ed&&y.ed&&y.l===b.l)b.ed=y.ed;fattoCop()};
$('cox').onclick=()=>{if(co.fine)return co.fine(false);$('dco').close()};$('cofi').onclick=()=>$('dco').close();$('dco').addEventListener('close',()=>{coT++;const f=co?.chiudi;f?.();if(view==='R'&&boz&&co?.mod)rivedi()});
$('cono').onclick=()=>{delete co.b.cop;imgPut('c:'+co.id,null);if(co.b.ie){delete co.b.isbn;delete co.b.ie}fattoCop()};
$('cofo').onclick=()=>$('f5').click();
$('f5').onchange=async e=>{const f=e.target.files[0],c=co;e.target.value='';if(!f)return;try{const d=await riduci(f,480);await imgPut('c:'+c.id,d);c.b.cop='f';if(c===co)fattoCop()}catch{$('cos').textContent='Foto non apribile. Prova con un’altra.'}};
const senzaCop=()=>all().filter(i=>!B(i).cop&&B(i).g!==Q);
// una copertina dopo l'altra; x: [libro, chiave]
function seguito(x){let n=0;const va=()=>{if(n>=x.length||!x[n][0]){$('dco').close();return toast('Copertine finite')}const[b,id]=x[n++];const mod=n>1&&co?.mod;apriCop(b,id,{seq:`${n} di ${x.length}`,fine:va});co.mod=mod};if(x.length)va()}
$('btc').onclick=()=>seguito(senzaCop().map(i=>[B(i),i]));

/* ---------- dorsi ritagliati dalla foto ---------- */
const apriImg=async d=>{const i=new Image();i.src=d;await i.decode();return i},altoSu=async d=>{const i=await apriImg(d);return i.naturalHeight/i.naturalWidth};
// riquadro [alto sinistra basso destra] in millesimi; un libro coricato viene messo in piedi
async function ritaglia(d,q){const i=typeof d==='string'?await apriImg(d):d,W0=i.naturalWidth,H0=i.naturalHeight,x=q[1]/1000*W0,y=q[0]/1000*H0,w=(q[3]-q[1])/1000*W0,h=(q[2]-q[0])/1000*H0;if(!(w>=4&&h>=4))return null;const gira=w>h*1.5,lu=gira?w:h,st_=gira?h:w,H=Math.min(380,Math.round(lu)),L=Math.max(4,Math.round(H*st_/lu)),c=document.createElement('canvas');c.width=L;c.height=H;const k=c.getContext('2d');
 if(gira){k.translate(L,0);k.rotate(Math.PI/2);k.drawImage(i,x,y,w,h,0,0,H,L)}else k.drawImage(i,x,y,w,h,0,0,L,H);return c.toDataURL('image/jpeg',.8).replace('data:image/jpeg;',`data:image/jpeg;a=${(L/H).toFixed(4)};`)}
async function ritagliaTutti(d,x){let i;try{i=await apriImg(d)}catch{return}const r=i.naturalHeight/i.naturalWidth,t=Date.now().toString(36);for(const[n,b]of x.entries()){b.k='z'+t+n.toString(36);if(!b.box)continue;const w=b.box[3]-b.box[1],h=(b.box[2]-b.box[0])*r;if(Math.max(w,h)/Math.min(w,h)<1.5)continue;try{const u=await ritaglia(i,b.box);if(u)await imgPut('d:'+b.k,u)}catch{}}}
let ri=null; // ritaglio aperto {n, q riquadro, z zona}
async function apriRit(n){const b=boz.x[n],gia=!!IMG['d:'+b.k];ri={n,q:null};$('rid').hidden=!gia;$('ris').hidden=!foto;$('rit').innerHTML='';$('dri').showModal();
 if(!foto){$('rip').textContent=gia?'Per ritagliare di nuovo serve rifare la foto.':'La foto non c’è più: rifalla per avere il dorso.';if(gia){$('rit').style.cssText='width:80px;height:300px';$('rit').innerHTML=`<img alt="Dorso" src="${IMG['d:'+b.k]}" style="width:100%;height:100%;object-fit:contain">`}return}
 $('rip').textContent=`«${b.t}». Trascina i quattro punti sui bordi del dorso.`;const i=await apriImg(foto);if(ri?.n!==n)return;ri.i=i;const W0=i.naturalWidth,H0=i.naturalHeight;
 // senza riquadro parte dal vicino, o dal centro
 const v=boz.x[n-1]?.box||boz.x[n+1]?.box;ri.q=b.box?[...b.box]:v?[...v]:[150,460,850,520];const[t,l,g,r]=ri.q,pw=r-l,ph=g-t,or=pw*W0>ph*H0*1.5;
 const mx=or?pw*.15:b.box?pw*2.5:pw*6,my=or?ph*2.5:ph*.14,z=ri.z=[Math.max(0,t-my),Math.max(0,l-mx),Math.min(1000,g+my),Math.min(1000,r+mx)],zw=(z[3]-z[1])/1000*W0,zh=(z[2]-z[0])/1000*H0,k=Math.min(Math.min(404,innerWidth-60)/zw,innerHeight*.5/zh),c=document.createElement('canvas');
 const R=$('rit');R.style.cssText=`width:${zw*k}px;height:${zh*k}px`;c.width=Math.round(zw*k*2);c.height=Math.round(zh*k*2);c.getContext('2d').drawImage(i,z[1]/1000*W0,z[0]/1000*H0,zw,zh,0,0,c.width,c.height);R.append(c);R.insertAdjacentHTML('beforeend','<div id="rir"><i data-l="l"></i><i data-l="r"></i><i data-l="t"></i><i data-l="b"></i></div>');disRit()}
function disRit(){const{q,z}=ri,w=z[3]-z[1],h=z[2]-z[0];$('rir').style.cssText=`left:${(q[1]-z[1])/w*100}%;top:${(q[0]-z[0])/h*100}%;width:${(q[3]-q[1])/w*100}%;height:${(q[2]-q[0])/h*100}%`}
{const R=$('rit');let g=null;R.addEventListener('pointerdown',e=>{if(!ri?.q)return;const r=R.getBoundingClientRect(),{q,z}=ri,X=(e.clientX-r.left)/r.width*(z[3]-z[1])+z[1],Y=(e.clientY-r.top)/r.height*(z[2]-z[0])+z[0];
  // prende il bordo più vicino al dito, in pixel
  const kx=r.width/(z[3]-z[1]),ky=r.height/(z[2]-z[0]),d=[[Math.abs(Y-q[0])*ky,0],[Math.abs(X-q[1])*kx,1],[Math.abs(Y-q[2])*ky,2],[Math.abs(X-q[3])*kx,3]].sort((a,b)=>a[0]-b[0]);g={b:d[0][1],o:(d[0][1]%2?X:Y)-q[d[0][1]]};e.preventDefault();R.setPointerCapture(e.pointerId)});
 R.addEventListener('pointermove',e=>{if(!g)return;const r=R.getBoundingClientRect(),{q,z}=ri,v=(g.b%2?(e.clientX-r.left)/r.width*(z[3]-z[1])+z[1]:(e.clientY-r.top)/r.height*(z[2]-z[0])+z[0])-g.o,lo=g.b%2?z[1]:z[0],hi=g.b%2?z[3]:z[2];q[g.b]=g.b<2?Math.max(lo,Math.min(v,q[g.b+2]-4)):Math.min(hi,Math.max(v,q[g.b-2]+4));disRit()});
 R.addEventListener('pointerup',()=>g=null);R.addEventListener('pointercancel',()=>g=null)}
$('ris').onclick=async()=>{const b=boz.x[ri.n];if(!ri.q)return;const u=await ritaglia(ri.i,ri.q);if(u){b.box=ri.q.map(v=>Math.round(v*10)/10);await imgPut('d:'+b.k,u)}$('dri').close();rivedi()};
$('rid').onclick=()=>{imgPut('d:'+boz.x[ri.n].k,null);$('dri').close();rivedi()};$('rix').onclick=()=>$('dri').close();$('dri').addEventListener('close',()=>ri=null);

/* ---------- conferma della foto: correggi, aggiungi, ordina ---------- */
const salvaBoz=()=>scriviLS(KB,JSON.stringify(boz));
function rivedi(){pallino();const R=$('riv');if(!boz){if(bz)chiudiBz();R.innerHTML='';return}for(const[n,b]of boz.x.entries())b.k??='z'+Date.now().toString(36)+n.toString(36);if(!salvaBoz())toast('Elenco non salvato: non chiudere l’app prima di aver finito');const mo=st.mobili.find(m=>m.id===boz.m),x=boz.x,nu=x.filter(b=>!b.id).length,du=x.filter(b=>!b.ok||incerto(b)).length,ri=x.filter(b=>b.rip).length,sc=x.filter(b=>b.si&&b.ok&&!b.cop&&!B(b.id)?.cop).length,y=SC.scrollTop;
 const rr=uniq([...x.map(b=>b.r),...Array.from({length:boz.n||1},(_,i)=>i+1)]).sort((a,b)=>a-b);
 R.innerHTML=`<h2>Controlla la lettura</h2><p>${x.length} libri: ${x.length-nu} già in libreria, ${nu} nuovi, ${du} da controllare. Letti in ${boz.sec} secondi.</p>${boz.tronca?'<div class="note"><b>Elenco forse incompleto</b>La risposta si è interrotta: aggiungi i mancanti, o salva e rifai la foto.</div>':''}${boz.tronca&&boz.volevaSost?'<div class="note"><b>Aggiungo senza sostituire</b>La lettura è incompleta: non tolgo nessun libro.</div>':''}${boz.fuori?`<p class="small">${boz.fuori===1?'1 libro ignorato':boz.fuori+' libri ignorati'}: di altri ripiani.</p>`:''}${ri?`<div class="note"><b>${ri===1?'1 dorso illeggibile non spuntato':ri+' dorsi illeggibili non spuntati'}</b>Su questo ripiano ce ne sono già: potrebbero essere gli stessi. Se sono nuovi, metti la spunta.</div>`:''}${foto?'<img id="fim" alt="La foto appena letta">':''}<p class="small" style="margin-top:10px">Tocca il titolo per correggerlo, il dorso per il ritaglio, la copertina per sceglierla. Trascina dalla maniglia per ordinare.</p>${sc?`<button id="bco" style="width:100%">Scegli ${sc===1?'la copertina che manca':`le ${sc} copertine, una dopo l’altra`}</button>`:''}<div id="rvl">`+
 rr.map(r=>{const t=bersaglio(mo,boz.k,r);return`<h2 data-rr="${r}">${esc(mo.nome)}, ${mo.col.length>1?'colonna '+(t.c+1)+', ':''}ripiano ${t.r+1}${t.nuovo?' (nuovo)':''}</h2>`+x.map((b,i)=>{if(b.r!==r)return'';const e=b.id&&B(b.id),c=b.cop?b:e?.cop?e:null,d=IMG['d:'+b.k];return`<div class="rr${b.ok&&!incerto(b)?'':' du'}" data-i2="${i}"><div class="rs"><input type="checkbox" data-i="${i}" ${b.si?'checked':''} aria-label="Salva ${esc(b.t)}"><button class="dz" data-dz="${i}" aria-label="Dorso di ${esc(b.t)}" style="background-color:${esc(b.bg)}${d?`;background-image:url('${d}')`:''}"></button><button class="cz" data-cz="${i}" aria-label="Copertina di ${esc(b.t)}">${c?vCop({...b,cop:c.cop},c===b?b.k:b.id):'Scegli'}</button><button class="tz2" data-e="${i}"><b>${esc(b.t)}</b><span class="small">${esc(b.a||'Autore mancante')}${b.ok?'':'. Da controllare'}${b.rip?', forse già inserito':''}${incerto(b)?'. Forse doppione: manca l’autore in una delle due letture':e?'. Già in libreria'+(serrato(e.t)===serrato(b.t)?'':rovinato(e,b)?': sistemo titolo e autore':' come «'+esc(e.t)+'»'):''}</span></button><button class="ma" aria-label="Sposta ${esc(b.t)}. Usa le frecce su e giù"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14M5 12h14M5 16h14"/></svg></button></div></div>`}).join('')}).join('')+
 `</div><button id="bag" style="width:100%;margin-top:10px">+ Aggiungi libro mancante</button><p class="small" style="margin-top:12px">I libri già in libreria non si duplicano: prendono la posizione e il dorso della foto. ${boz.sost?'I libri di queste caselle che qui non hanno la spunta vengono tolti.':'Togli la spunta a quelli da ignorare.'}</p><div class="two"><button id="bno">Scarta</button><button id="bsi" class="main">${boz.sost?'Sostituisci':'Salva'}</button></div>`;if(foto)$('fim').src=foto;SC.scrollTo(0,y);gesti($('rvl'),{swipe:false,ord:ordBoz});
 if(sc)$('bco').onclick=()=>seguito(boz.x.filter(b=>b.si&&b.ok&&!b.cop&&!B(b.id)?.cop).map(b=>[b,b.k]));$('bag').onclick=()=>{$('rva').innerHTML='';apriBz(null,{},null)};
 $('bno').onclick=()=>{const b=$('bno');if(!b.dataset.si){b.dataset.si=1;b.textContent='Sicuro? Scarta';return}for(const o of boz.x){imgPut('d:'+o.k,null);if(IMG['c:'+o.k])imgPut('c:'+o.k,null)}boz=foto=null;scriviLS(KB,null);rivedi()};
 $('bsi').onclick=()=>{const b=$('bsi');if(boz.sost){const v=daTogliere().length;if(v&&b.dataset.si!==String(v)){b.dataset.si=v;b.textContent=`Toglie ${v===1?'1 libro':v+' libri'}: tocca ancora`;return}}salvaFoto()}}
function daTogliere(){const mo=st.mobili.find(m=>m.id===boz.m),t=new Set(boz.x.filter(b=>b.si&&b.id).map(b=>b.id));return mo.rip.slice(boz.k,boz.k+(boz.n||1)).flat().filter(i=>!t.has(i))}
function ordBoz(){let r=1;const o=[];for(const e of $('rvl').children){if(e.dataset.rr)r=+e.dataset.rr;else if(e.dataset.i2!=null){const b=boz.x[e.dataset.i2];b.r=r;o.push(b)}}boz.x=o;rivedi()}
$('riv').addEventListener('change',e=>{const i=e.target.dataset.i;if(i!=null){boz.x[i].si=e.target.checked;salvaBoz()}});
$('riv').addEventListener('click',e=>{const d=e.target.closest('[data-e],[data-dz],[data-cz]')?.dataset;if(!d||!boz)return;if(d.dz!=null)return apriRit(+d.dz);if(d.e!=null)return apriBz(+d.e);const b=boz.x[d.cz];if(b.id&&B(b.id)&&!b.cop)b.cop=B(b.id).cop==='f'?undefined:B(b.id).cop;apriCop(b,b.k)});
$('riv').addEventListener('keydown',e=>{const h=e.target.closest('.ma'),d={ArrowUp:-1,ArrowDown:1}[e.key];if(!h||!d)return;e.preventDefault();const r=h.closest('.rr'),b=boz.x[r.dataset.i2],o=d<0?r.previousElementSibling:r.nextElementSibling;if(!o||d<0&&o===$('rvl').firstElementChild)return;d<0?o.before(r):o.after(r);ordBoz();$('rvl').querySelector(`[data-i2="${boz.x.indexOf(b)}"] .ma`).focus()});
/* un libro dell'elenco: correzione (n) o aggiunta (n nullo) */
let bz=null;
function apriBz(n,o={},p=null,av=''){const b=n==null?o:boz.x[n],mo=st.mobili.find(m=>m.id===boz.m);const nuovo=n==null,e=!nuovo&&b.id&&B(b.id),f=e&&!b.cor&&!rovinato(e,b)?e:b;bz={n,b,e:!!e,g:gen({g:f.g||Q,gg:f.gg}).filter(g=>g!==Q)};
 $('bzh').textContent=nuovo?'Libro mancante':'Correggi';$('bzp').textContent=av||(nuovo?'Con foto, codice o a mano.':e?'Già in libreria: cambi il libro salvato.':'');$('bzm').hidden=$('bzsl').hidden=!nuovo;$('bzel').hidden=!e;$('bze').checked=false;bzMetti(f);$('bzo').textContent=nuovo?'Aggiungi e finisci':'Fatto';$('bzd').textContent=nuovo?'Aggiungi e scrivi un altro':'Togli dall’elenco';bzGen();
 if(nuovo){const rr=uniq([...boz.x.map(b=>b.r),...Array.from({length:boz.n||1},(_,i)=>i+1)]).sort((a,b)=>a-b),nome=r=>rr.length>1?`Ripiano ${bersaglio(mo,boz.k,r).r+1}, `:'';let h='',u='';for(const r of rr){h+=`<option value="${r}|-1">${nome(r)}all’inizio</option>`;u=r+'|-1';boz.x.forEach((b,i)=>{if(b.r===r){h+=`<option value="${r}|${i}">${nome(r)}dopo «${esc(b.t)}»</option>`;u=r+'|'+i}})}$('bzs').innerHTML=h;$('bzs').value=p?.v||u}
 mostraBz()}
function bzMetti(f){$('bzt').value=f.t||'';$('bza').value=f.a||'';$('bzl').value=['Italiano','Inglese','Giapponese','Altra','?'].includes(f.l)?f.l:'Italiano';bz.i=[$('bzt').value,$('bza').value,$('bzl').value,bz.g.join()].join('|')}
$('bze').onchange=()=>{const f=$('bze').checked?bz.b:B(bz.b.id)||bz.b;bz.g=gen({g:f.g||Q,gg:f.gg}).filter(g=>g!==Q);bzMetti(f);bzGen()};
function bzGen(){$('bzg').textContent=(bz.g.join(', ')||'Scegli i generi')+(bz.ag?' ▴':' ▾');$('bzg').setAttribute('aria-expanded',!!bz.ag);$('bzgl').innerHTML=bz.ag?(bz.g.length>1?`<p>Principale</p><div class="chip">${bz.g.map((g,i)=>chip(g,i===0,'gp')).join('')}</div>`:'')+gruppi(bz.g)+'<button type="button" data-gf="1" style="width:100%;margin-top:8px">Chiudi generi</button>':''}
$('bzg').onclick=()=>{bz.ag=!bz.ag;bzGen()};
$('bzgl').onclick=e=>{const d=e.target.dataset;if(d.gf)bz.ag=false;else if(d.ga)altreL=true;else if(d.gg||d.gp)bz.g=tocca(d,bz.g,false);else return;bzGen();tieniBz();if(d.gf)$('bzg').scrollIntoView({block:'center'})};
// pagina a sé, con il titolo in alto: la tastiera non deve spostare lo schermo
const KT='la-mia-libreria-testo';let bzY=0;
function mostraBz(){if($('vB').hidden){bzY=SC.scrollTop;$('vR').hidden=true;$('vB').hidden=false}SC.scrollTo(0,0)}
function nascondiBz(){if(!$('vB').hidden){$('vB').hidden=true;$('vR').hidden=view!=='R';if(view==='R')SC.scrollTo(0,bzY)}bz=null}
function chiudiBz(){scriviLS(KT,null);nascondiBz();if(!pb)dorN=null}
function tieniBz(){if(bz)scriviLS(KT,JSON.stringify({k:bz.n==null?null:bz.b.k,t:$('bzt').value,a:$('bza').value,l:$('bzl').value,g:bz.g,v:$('bzs').value}))}
$('bzf').addEventListener('input',tieniBz);$('bzf').addEventListener('change',tieniBz);
function riprendiBz(){let o;try{o=JSON.parse(leggiLS(KT))}catch{}if(!o||!boz)return;const n=o.k==null?null:boz.x.findIndex(b=>b.k===o.k);if(n===-1)return scriviLS(KT,null);apriBz(n,{},{v:o.v});$('bzt').value=o.t;$('bza').value=o.a;$('bzl').value=o.l;bz.g=o.g||[];bzGen();$('bzp').textContent='Ecco il testo che stavi scrivendo.'}
function bzSalva(){const{n,b,g}=bz,t=$('bzt').value.trim(),a=$('bza').value.trim(),nuovo=n==null;if(!t){$('bzp').textContent='Scrivi il titolo.';$('bzt').focus();return null}
 const nu=t=>(norm(t).match(/\d+/g)||[]).join(),idP=b.id&&nu(t)===nu(B(b.id)?.t||b.t)?b.id:null,ug=[t,a,$('bzl').value,g.join()].join('|')===bz.i,s=a===b.a&&b.s?b.s:cog(a),cam=t!==b.t||a!==b.a,l=$('bzl').value,nonE=$('bze').checked;
 if(nuovo){const bg=b.bg||COL[Math.floor(Math.random()*COL.length)],[r,dopo]=$('bzs').value.split('|').map(Number),c={w:60,h:80+t.length%13,...b,t,a,s,l,bg,fg:chiaro(bg)?'#17181a':'#ffffff',r,ok:true,si:true,k:'z'+Date.now().toString(36)+'n'};setG(c,g);const k=dopo<0?boz.x.findIndex(x=>x.r===r):dopo+1;if(k<0){const z=boz.x.findIndex(x=>x.r>r);boz.x.splice(z<0?boz.x.length:z,0,c)}else boz.x.splice(k,0,c);
  const altri=new Set(boz.x.map(o=>o.id));c.id=trova(c,j=>!altri.has(j));if(dorN){imgPut('d:'+c.k,dorN);dorN=null}return c}
 if(bz.e&&ug&&!nonE)return b;if(!ug)b.cor=true;Object.assign(b,{t,a,s,l});setG(b,g);b.ok=b.ok||cam||g.length>0;if(b.rip&&b.ok){b.rip=false;b.si=true}if(nonE)b.altro=true;const altri=new Set(boz.x.filter(o=>o!==b).map(o=>o.id));b.id=b.altro?null:trova(b,j=>!altri.has(j))||idP;return b}
$('bzf').onsubmit=e=>{e.preventDefault();const nuovo=bz.n==null,c=bzSalva();if(!c)return;chiudiBz();rivedi();if(nuovo){$('rvl').querySelector(`[data-i2="${boz.x.indexOf(c)}"]`)?.scrollIntoView({block:'center'});if(navigator.onLine&&!B(c.id)?.cop)apriCop(c,c.k)}};
$('bzd').onclick=()=>{if(bz.n!=null){const b=boz.x[bz.n],n=bz.n;boz.x.splice(n,1);chiudiBz();rivedi();return toast(`Tolto «${b.t}»`,null,[['Annulla',()=>{if(boz){boz.x.splice(n,0,b);rivedi()}}]])}const c=bzSalva();if(!c)return;rivedi();const i=boz.x.indexOf(c);apriBz(null,{l:c.l},{v:c.r+'|'+i},`Aggiunto «${c.t}». Scrivi il prossimo.`);$('bzt').focus()};
$('bzx').onclick=()=>chiudiBz();
$('bzfo').onclick=()=>{if(!chiave()){chiudiBz();return vaiChiave()}pb={v:$('bzs').value};chiudiBz();$('f4').click()};
$('bzco').onclick=()=>{pb={v:$('bzs').value};chiudiBz();go('A');$('scan').click()};
$('f4').addEventListener('cancel',()=>{if(view==='R')pb=null});

function salvaFoto(){prima=JSON.stringify(st);const im=[],metti=(k,v)=>{im.push([k,IMG[k]]);imgPut(k,v)},via=boz.sost?daTogliere():[],mo=st.mobili.find(m=>m.id===boz.m),sel=boz.x.filter(b=>b.si);for(const b of sel){const t=bersaglio(mo,boz.k,b.r);while(mo.col[t.c]<=t.r){const z=ki(mo,t.c,mo.col[t.c]);mo.rip.splice(z,0,[]);mo.vuoti.splice(z,0,false);mo.col[t.c]++}}
 const orig=mo.rip.map(r=>[...r]);let nuovi=0,mossi=0,n=0;const usati=new Set(),seq={};
 for(const b of sel){let id=b.id&&st.libri[b.id]&&!usati.has(b.id)?b.id:null;
  if(!id){id='f'+Date.now().toString(36)+(n++).toString(36);const o={};for(const c of['t','a','s','g','gg','l','bg','fg','w','h','cop','isbn','ie','ed'])if(b[c]!=null)o[c]=b[c];if(b.ok&&b.g!==Q)o.gk=1;if(b.cor)o.gl=1;letAut(o);st.libri[id]=o;nuovi++}
  else{mossi++;const o=B(id);if(!b.cor&&b.ok&&rovinato(o,b)){for(const c of['t','a','s','l','bg','fg','w'])o[c]=b[c];if(b.g!==Q&&!o.gl){setG(o,gen(b));o.gk=1}letAut(o)}if(b.cor){Object.assign(o,{t:b.t,a:b.a,s:b.s,l:b.l});if(b.g!==Q){setG(o,gen(b));o.gk=o.gl=1}}if(!o.a&&b.a){o.a=b.a;o.s=b.s;if(o.g===Q)setG(o,gen(b))}if(b.cop)o.cop=b.cop;if(b.ed&&!o.ed)o.ed=b.ed;if(b.isbn&&!o.isbn){o.isbn=b.isbn;if(b.ie)o.ie=1}}
  for(const p of['d:','c:']){const v=IMG[p+b.k];if(v)metti(p+id,v)}usati.add(id);(seq[b.r]??=[]).push(id)}
 for(const m of st.mobili)m.rip=m.rip.map(r=>r.filter(i=>!usati.has(i)));let resto=0;
 for(const r in seq){const k=boz.k+ +r-1;const o=orig[k]||[],p=o.findIndex(i=>usati.has(i)),q=p<0?mo.rip[k].length:o.slice(0,p).filter(i=>!usati.has(i)).length;resto+=mo.rip[k].length;mo.rip[k].splice(q,0,...seq[r])}
 if(via.length){const t=new Set(via);mo.rip=mo.rip.map(r=>r.filter(i=>!t.has(i)));via.forEach(i=>delete st.libri[i]);resto=0}
 st.old=null;cur=mo.id;save();for(const b of boz.x)for(const p of['d:','c:'])if(IMG[p+b.k])imgPut(p+b.k,null);
 const fineK=boz.k+(boz.n||1)-1,senza=[...usati].filter(i=>!B(i).cop&&B(i).g!==Q);$('fr').value=mo.id+'|'+boz.k;$('fg').value='a';boz=foto=null;scriviLS(KB,null);rivedi();clear();
 const lib=st.mobili.flatMap(m=>m.rip.map((x,k)=>({m,k,v:!x.length&&!m.vuoti[k]}))),qui=lib.findIndex(c=>c.m===mo&&c.k===fineK),pros=[...lib.slice(qui+1),...lib.slice(0,qui)].find(c=>c.v);
 $('fes').innerHTML=`<div class="note"><b>Salvato: ${nuovi} nuovi, ${mossi} già presenti${via.length?`, ${via.length} tolti`:''}</b>${resto?`${resto} libri di questi ripiani non erano tra quelli salvati: sono rimasti al loro posto.`:'Ripiani aggiornati.'}<div class="two" style="margin-top:8px"><button id="fan">Annulla</button><button id="fve">Vedi scaffale</button></div>${senza.length?`<button id="fco" style="width:100%;margin-top:8px">Scegli le copertine mancanti (${senza.length})</button>`:''}${pros?`<button id="fpr" class="main" style="width:100%;margin-top:8px">Prossima: ${esc(posto(pros).toLowerCase())}</button>`:''}</div>`;if(senza.length)$('fco').onclick=()=>seguito(senza.filter(i=>B(i)&&!B(i).cop).map(i=>[B(i),i]));if(pros)$('fpr').onclick=()=>{$('fr').value=pros.m.id+'|'+pros.k;nsel=1;$('fes').innerHTML='';ripFoto();SC.scrollTo(0,0)};
 $('fan').onclick=()=>{st=JSON.parse(prima);prima=null;save();for(const[k,v]of im.reverse())imgPut(k,v??null);ripFoto();$('fes').innerHTML='<div class="note">Inserimento annullato.</div>'};$('fve').onclick=()=>{$('fes').innerHTML='';mode='now';go('S')};ripFoto();$('fes').scrollIntoView({block:'center'})}

/* ---------- consigli ---------- */
// st.con ultimi consigli, st.des mi interessano, st.no scartati
let gm_='s',gcf=[],gcT=0,gcA=false;
const togliPosseduti=x=>(x||[]).filter(c=>!trova(c,()=>true));
function consigli(){st.con??=[];st.des??=[];st.no??=[];const d=togliPosseduti(st.des),s=togliPosseduti(st.con);document.querySelectorAll('[data-gm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.gm===gm_));document.querySelector('[data-gm=d]').textContent=`Mi interessano${d.length?` (${d.length})`:''}`;$('gsu').hidden=gm_!=='s';$('ges').hidden=gm_!=='s';$('gge').textContent=gcf.join(', ')||'Qualsiasi';
 const x=gm_==='s'?s:d;$('gli2').innerHTML=x.map((c,i)=>`<div class="cns">${vCop(c,'')}<div><h3>${esc(c.t)}</h3><p class="small">${esc(c.a)}${c.g!==Q?'. '+esc(gen(c).join(', ')):''}</p>${c.m?`<p>${esc(c.m)}</p>`:''}${c.p?`<p class="small">Parte da: ${esc(c.p)}</p>`:''}<p class="small">${c.ok==null?'Controllo che esista…':c.ok?'Trovato in '+esc(c.ok):'<b>Non verificato:</b> controlla che esista prima di cercarlo'}</p><div class="${gm_==='s'?'tre':'two'}">${gm_==='s'?`<button data-cs="si" data-ci="${i}" aria-pressed="${st.des.some(o=>uguale(o,c))}">Mi interessa</button><button data-cs="no" data-ci="${i}">Non fa per me</button>`:`<button data-cs="via" data-ci="${i}">Togli</button>`}<button data-cs="ho" data-ci="${i}">Ce l’ho già</button></div></div></div>`).join('')||(gm_==='d'?'<p>Ancora nessuno. Tocca «Mi interessa» su un consiglio.</p>':'')}
$('gmo').onclick=e=>{const v=e.target.dataset.gm;if(v){gm_=v;consigli()}};$('gge').onclick=()=>apriGen(gcf,x=>{gcf=x.filter(g=>GEN.includes(g));consigli()});
$('gli2').onclick=e=>{const d=e.target.dataset;if(!d.cs)return;const c=togliPosseduti(gm_==='s'?st.con:st.des)[d.ci],y=SC.scrollTop;if(!c)return;
 if(d.cs==='si'){const i=st.des.findIndex(o=>uguale(o,c));i<0?st.des.unshift(c):st.des.splice(i,1)}
 else if(d.cs==='no'){st.con=st.con.filter(o=>o!==c);st.des=st.des.filter(o=>!uguale(o,c));st.no.push({t:c.t,a:c.a,s:c.s});st.no=st.no.slice(-200);toast('Non lo propongo più',null,[['Annulla',()=>{st.no=st.no.filter(o=>!uguale(o,c));st.con.push(c);save();consigli()}]])}
 else if(d.cs==='via')st.des=st.des.filter(o=>o!==c);
 else{const{t,a,s,g,gg,cop,l}=c;qui=pb=null;return apri({t,a,s,g,...(gg?{gg}:{}),...(cop?{cop}:{}),l:['Italiano','Inglese','Giapponese','Altra'].includes(l)?l:'Italiano'})}
 save();consigli();SC.scrollTo(0,y)};
function chiediC(){const da=$('gda').value,vis=new Set(),x=[];for(const i of all()){const b=B(i);if(b.g===Q)continue;const k=b.s+'|'+(b.t.match(/^(.+?) \d+$/)?.[1]||b.t);if(vis.has(k)&&!haV(b))continue;vis.add(k);x.push(b)}
 const mi=da==='t'?0:+da,am=x.filter(b=>haV(b)&&b.v>=mi&&mi),poco=da!=='t'&&!am.length,br=x.filter(b=>haV(b)&&b.v<=2.5),r=b=>`${b.t} | ${b.a||'?'} | ${gen(b).join(', ')}${haV(b)?' | voto '+b.v:''}`;
 const nota=poco?'Non hai ancora voti '+(mi===5?'da 5 stelle':'da 4 stelle in su')+': parto da autori e generi di tutta la libreria.':am.length&&am.length<5&&mi?`Solo ${am.length===1?'1 libro':am.length+' libri'} con questo voto: i consigli migliorano votandone altri.`:'';
 return{nota,testo:`Consiglia 12 libri realmente pubblicati che questa persona NON possiede. Proponi solo libri che conosci con certezza: titolo e autore devono essere esatti. Non inventare.
${am.length?`Parti dai gusti mostrati da questi libri che ha amato:\n${am.slice(0,60).map(r).join('\n')}`:'Parti dagli autori e dai generi della libreria qui sotto.'}
${br.length?`Evita libri simili a questi, che non le sono piaciuti:\n${br.slice(0,40).map(r).join('\n')}`:''}
Autori: ${{n:'solo autori che NON compaiono nella libreria',g:'solo autori che compaiono già nella libreria, con altri titoli','':'sia nuovi sia già presenti'}[$('gau').value]}.
${gcf.length?`Generi: almeno uno tra ${gcf.join(', ')}.`:''}
${$('gar').value.trim()?`Temi e argomenti richiesti: ${$('gar').value.trim().slice(0,200)}.`:''}
${$('gli').value?`Lingua: solo libri pubblicati in ${$('gli').value.toLowerCase()}, con il titolo di quell’edizione.`:'Titolo: dell’edizione italiana se esiste, altrimenti originale.'}
Libri che possiede già o che non vuole, da NON proporre:
${[...x.slice(0,400).map(b=>`${b.t} | ${b.a}`),...st.no,...st.des,...st.con].map(b=>typeof b==='string'?b:`${b.t} | ${b.a}`).join('\n')}

Rispondi SOLO con una riga per libro, senza intestazione, con 7 campi separati da |
titolo|autore|cognome|generi|lingua|motivo|da
generi: numeri separati da virgola, il primo è il principale, tra ${GEN.map((g,i)=>(i+1)+' '+g).join(', ')}
lingua: I italiano, E inglese, G giapponese, A altra
motivo: una frase breve in italiano, massimo 15 parole, dando del tu
da: il titolo del libro posseduto da cui nasce il consiglio, copiato dall’elenco, oppure vuoto`}}
function leggiC(txt){const out=[];for(const l of txt.split('\n')){const c=l.split('|').map(x=>x.trim());if(c.length<6||!c[0]||!c[1]||/^titolo$/i.test(c[0]))continue;const g=c[3].split(',').map(n=>GEN[n.trim()-1]).filter(Boolean),bg=COL[(c[0].length+out.length)%COL.length],o=setG({t:stile(c[0].slice(0,160),c[4]==='E'),a:c[1].slice(0,100),s:c[2]||cog(c[1]),l:{I:'Italiano',E:'Inglese',G:'Giapponese',A:'Altra'}[c[4]]||'?',m:c[5].slice(0,200),bg,fg:chiaro(bg)?'#17181a':'#ffffff',ok:null},g),p=c[6]&&all().find(i=>serrato(B(i).t)===serrato(c[6]));if(p)o.p=B(p).t;
  if(trova(o,()=>true)||[...st.no,...st.des,...out].some(z=>uguale(z,o)||stesso(z,o)))continue;const au=$('gau').value,ce=all().some(i=>B(i).s&&norm(B(i).s)===norm(o.s));if(au==='n'&&ce||au==='g'&&!ce||gcf.length&&!gcf.some(x=>gen(o).includes(x)))continue;out.push(o)}return out.slice(0,8)}
async function verifica(c){const cg=norm(c.s),va=(t,a)=>{const x=serrato(t),y=serrato(c.t);return x&&(x.startsWith(y)||y.startsWith(x)&&x.length>=y.length*.6)&&norm(a).split(' ').includes(cg.split(' ').at(-1))};let ko=0;
 try{const v=voci(await gscript(`${qTit(c.t)} ${qAut(c)}`.trim(),10)).filter(y=>va(y.t,y.a)),y=v.find(y=>y.c&&y.l===c.l)||v.find(y=>y.c)||v[0];if(y){if(y.c)c.cop=y.c;c.ok='Google Libri';return}}catch{ko++}
 try{const q=new URLSearchParams({title:c.t,author:c.s,fields:'title,author_name,cover_i',limit:'5'}),r=await get('https://openlibrary.org/search.json?'+q),y=(r.docs||[]).find(y=>va(y.title||'',(y.author_name||[]).join(' ')));if(y){if(y.cover_i>0)c.cop='o:'+y.cover_i;c.ok='Open Library';return}}catch{ko++}
 c.ok=false}
$('gva').onclick=async()=>{if(!chiave())return vaiChiave();if(gcA)return;gcA=true;const E=$('ges');$('gva').disabled=true;const{testo,nota}=chiediC();E.innerHTML=`<div class="note"><b>Cerco consigli…</b>${esc(nota)||'Ci vuole un momento.'}</div>`;
 try{const{txt}=await visione(null,testo),x=leggiC(txt);if(!x.length)throw Error('Nessun consiglio con questi filtri. Allargali e riprova.');st.con=x;save();E.innerHTML=(nota?`<div class="note">${esc(nota)}</div>`:'');if(view==='G')consigli();else toast('Consigli pronti. Tocca per vederli',()=>{gm_='s';go('G')});
  const rid=()=>{if(view==='G'&&st.con===x){const y=SC.scrollTop;consigli();SC.scrollTo(0,y)}};await Promise.all([0,1,2].map(async k=>{for(let i=k;i<x.length;i+=3){await verifica(x[i]);rid()}}));save()
 }catch(e){E.innerHTML=`<div class="note"><b>Nessun consiglio</b>${esc(e.message)}</div>`}finally{gcA=false;$('gva').disabled=false}};
