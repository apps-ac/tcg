'use strict';
const VERSIONE='2.4.1',KEY='la-mia-libreria-v1';
const $=i=>document.getElementById(i),SC=document.querySelector('main'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const M='Manga',Q='Da controllare',GRUPPI={'Narrativa':['Narrativa','Classici','Romanzo storico','Romance','Avventura','Umorismo','Racconti'],'Fantastico e tensione':['Fantasy','Fantascienza','Distopia','Horror','Gialli','Thriller'],'Fumetti':[M,'Fumetti','Graphic novel'],'Per età':['Bambini','Ragazzi','Young adult'],'Saggi':['Saggistica','Storia','Biografie','Filosofia','Psicologia','Scienza','Società e politica','Economia'],'Arte e tempo libero':['Viaggi','Sport','Arte','Musica','Cinema','Cucina','Poesia','Teatro'],'Letterature':'italiana giapponese coreana cinese americana inglese irlandese francese tedesca spagnola portoghese russa nordica est-europea latinoamericana canadese australiana indiana araba africana greca+e+latina'.split(' ').map(x=>'Letteratura '+x.replace(/\+/g,' '))},GEN=Object.values(GRUPPI).flat();
// generi uniti delle versioni vecchie: restano finché non si sceglie quello nuovo
const VEC={'Saggi, viaggi e sport':'Saggistica','Gialli e thriller':'Gialli','Poesia e teatro':'Poesia','Arte e cucina':'Arte'};
const gen=b=>[b.g,...(b.gg||[])],gpos=g=>g===Q?98:GEN.includes(g)?GEN.indexOf(g):GEN.indexOf(VEC[g])+.5;
const isL=g=>g.startsWith('Letteratura '),haL=b=>gen(b).some(isL);
// la letteratura vale per romanzi, racconti, poesia e teatro: non per manga, fumetti e saggi
const NOL=new Set([...GRUPPI.Fumetti,...GRUPPI.Saggi,'Viaggi','Sport','Arte','Musica','Cinema','Cucina','Saggi, viaggi e sport','Arte e cucina',Q]),narr=b=>!NOL.has(b.g);
const conL=x=>[...x.filter(g=>!isL(g)).slice(0,4),...x.filter(isL).slice(0,1)];
const AUT={americana:'Erin Morgenstern;V. E. Schwab;Tara M. Stringfellow;Gabrielle Zevin;John Grisham;Matt Dinniman;Mary Ann Shaffer, Annie Barrows;Lily King;Christopher Buehlman;Ursula K. Le Guin;Celeste Ng;B. K. Borison;Stephen King',inglese:'Arthur Ransome;Arnold Bennett;David Nicholls;Zadie Smith;Holly Bourne',francese:'Jules Verne',tedesca:'Patrick Süskind',irlandese:'John Patrick McHugh',giapponese:'Sayaka Murata;Kazuki Sakuraba','greca e latina':'Cicerone'};
// letteratura da un autore noto, o da un altro suo libro già in libreria
let autL=null;function letAut(b){if(!narr(b)||haL(b)||!b.a)return b;autL??=new Map(Object.entries(AUT).flatMap(([l,v])=>v.split(';').map(n=>[norm(n),'Letteratura '+l])));const k=norm(b.a),l=autL.get(k)||Object.values(st.libri).filter(o=>o!==b&&norm(o.a)===k).flatMap(gen).find(isL);return l?setG(b,[...gen(b),l]):b}
function setG(b,x){x=[...new Set(x)];b.g=x[0]||Q;if(x.length>1)b.gg=x.slice(1);else delete b.gg;return b}
/* immagini: dorsi ritagliati (d:id) e copertine fotografate (c:id), in un archivio a parte sul telefono */
const IMG={};let dbp=null;
const apriDB=()=>dbp??=new Promise(ok=>{try{const r=indexedDB.open('la-mia-libreria-img',1);r.onupgradeneeded=()=>r.result.createObjectStore('i');r.onsuccess=()=>{r.result.onclose=()=>dbp=null;ok(r.result)};r.onerror=r.onblocked=()=>ok(null)}catch{ok(null)}});
async function imgTx(f,riprova=true){const d=await apriDB();if(!d)return false;try{return await new Promise(ok=>{const t=d.transaction('i','readwrite');f(t.objectStore('i'));t.oncomplete=()=>ok(true);t.onerror=t.onabort=()=>ok(false)})}catch{dbp=null;return riprova?imgTx(f,false):false}}
async function imgPut(k,v){if(v==null)delete IMG[k];else IMG[k]=v;const ok=await imgTx(o=>v==null?o.delete(k):o.put(v,k));if(!ok&&v!=null)toast('Immagine non salvata: memoria piena o bloccata');return ok}
async function imgCarica(){const d=await apriDB();if(!d)return;const ok=await new Promise(ok=>{const t=d.transaction('i').objectStore('i').openCursor();t.onsuccess=()=>{const c=t.result;if(!c)return ok(true);IMG[c.key]??=c.value;c.continue()};t.onerror=()=>ok(false)});if(!ok)return;
 const vivi=new Set(Object.keys(st.libri));for(const b of boz?.x||[])if(b.k)vivi.add(b.k);try{Object.keys(JSON.parse(JSON.parse(leggiLS(KU)||'null')?.prima||'{}').libri||{}).forEach(i=>vivi.add(i))}catch{}
 const via=Object.keys(IMG).filter(k=>!vivi.has(k.slice(2)));if(via.length){via.forEach(k=>delete IMG[k]);imgTx(o=>via.forEach(k=>o.delete(k)))}
 if(Object.keys(IMG).length&&'SE'.includes(view))ridE()}
/* copertine: cop = g:id di Google Libri, o:numero di Open Library, f = foto mia */
const urlCop=(c,id)=>!c?'':c==='f'?IMG['c:'+id]||'':c[0]==='g'?`https://books.google.com/books/content?id=${encodeURIComponent(c.slice(2))}&printsec=frontcover&img=1&zoom=1`:`https://covers.openlibrary.org/b/id/${encodeURIComponent(c.slice(2))}-M.jpg`;
const vCop=(b,id)=>{const u=urlCop(b.cop,id);return`<span class="cv" style="background:${esc(b.bg)};color:${esc(b.fg)}"><i>${esc(b.t)}</i>${u?`<img src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}</span>`};
document.addEventListener('error',e=>{if(e.target.matches?.('.cv img'))e.target.remove()},true);
const mini=i=>{const b=B(i);return b.cop?vCop(b,i):`<u style="background:${esc(b.bg)}"></u>`};
const COL=['#b3262d','#1f6c6c','#dba63c','#3a3a8c','#2f9160','#dc6a2c','#2680c2','#6f2a24','#a82a78','#3e5a54'];

/* ---------- dati ---------- */
let st={libri:{},mobili:[],lotti:[],old:null};
try{const o=JSON.parse(localStorage.getItem(KEY));if(valido(o))st=o}catch{}
function valido(o){return o&&o.libri&&Array.isArray(o.mobili)&&o.mobili.every(m=>m.id&&Array.isArray(m.rip)&&m.rip.flat().every(i=>o.libri[i]))}
for(const L of LOTTI){if(st.lotti.includes(L.id))continue;
 let m=st.mobili.find(x=>x.nome===L.mobile);if(!m){m={id:'m-'+L.id,nome:L.mobile,rip:[]};st.mobili.push(m)}
 L.ripiani.forEach((r,k)=>{const n=k+(L.da||0);while(m.rip.length<=n)m.rip.push([]);r.forEach(b=>{if(st.libri[b.id])return;const{id,...o}=b;st.libri[id]=o;m.rip[n].push(id)})});st.lotti.push(L.id)}
const B=i=>st.libri[i];
function save(){sistema();try{localStorage.setItem(KEY,JSON.stringify(st))}catch{toast('Salvataggio non riuscito: memoria piena o bloccata')}}
navigator.storage?.persist?.().catch(()=>{});
let tt;function toast(s,va,tasti){const T=$('toast');T.textContent=s;T.hidden=false;const sopra=[...document.querySelectorAll('dialog[open]')].at(-1)||document.body;if(T.parentNode!==sopra)sopra.append(T);
 if(tasti){const d=document.createElement('div');d.className='two';d.style.marginTop='8px';for(const[n,f]of tasti){const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=e=>{e.stopPropagation();T.hidden=true;f()};d.append(b)}T.append(d)}
 T.onclick=()=>{T.hidden=true;va?.()};clearTimeout(tt);tt=setTimeout(()=>T.hidden=true,va||tasti?9000:3500)}

let cur=st.mobili[0].id,mode='now',crit='genere',on=[],view='S';
const mob=()=>st.mobili.find(m=>m.id===cur)||st.mobili[0],all=()=>st.mobili.flatMap(m=>m.rip.flat()),W=x=>x.reduce((n,i)=>n+B(i).w,0);
const uniq=x=>[...new Set(x)],nat=(a,b)=>a.localeCompare(b,'it',{numeric:true});
const cog=a=>(a||'').split(',')[0].trim().split(' ').at(-1)||'';
const cmp=(a,b)=>{a=B(a);b=B(b);return nat(a.s,b.s)||nat(a.a,b.a)||(a.o??99)-(b.o??99)||nat(a.t,b.t)};
function where(i){for(const m of st.mobili)for(let k=0;k<m.rip.length;k++){const n=m.rip[k].indexOf(i);if(n>=0)return{m,k,n}}}
/* ---------- forma dei mobili ---------- */
// m.rip è una lista piatta: colonna 1 dall'alto in basso, poi colonna 2... m.col = ripiani per colonna, m.lar = larghezze, m.vuoti = caselle segnate vuote
function sistema(){if(!st.lt){for(const b of Object.values(st.libri))letAut(b);st.lt=1}if(!st.tb){for(const b of Object.values(st.libri))if(b.t.includes('_'))b.t=b.t.replace(/\s*_+\s*/g,': ').replace(/^: |: $/g,'').trim()||b.t;st.tb=1}
 for(const m of st.mobili){m.stanza??='';if(!Array.isArray(m.col)||!m.col.length)m.col=[m.rip.length||1];let s=m.col.reduce((a,b)=>a+b,0);while(m.rip.length<s)m.rip.push([]);if(m.rip.length>s)m.col[m.col.length-1]+=m.rip.length-s;
 m.lar=m.col.map((_,c)=>+m.lar?.[c]||1);m.vuoti=m.rip.map((r,k)=>!r.length&&!!m.vuoti?.[k])}
 if(st.old&&!Array.isArray(st.old))st.old=st.old.rip?[{id:st.old.id,rip:st.old.rip}]:null}
function cr(m,k){let c=0;while(c<m.col.length-1&&k>=m.col[c])k-=m.col[c++];return{c,r:k}}
const ki=(m,c,r)=>m.col.slice(0,c).reduce((a,b)=>a+b,0)+r;
const ORD=['primo','secondo','terzo','quarto','quinto','sesto','settimo','ottavo','nono','decimo','undicesimo','dodicesimo'];
const nomeCol=(m,c)=>m.col.length===2?['colonna di sinistra','colonna di destra'][c]:m.col.length===3?['colonna di sinistra','colonna centrale','colonna di destra'][c]:'colonna '+(c+1)+' da sinistra';
const cella=(m,k)=>{const{c,r}=cr(m,k);return m.col.length>1?`Colonna ${c+1}, ripiano ${r+1}`:`Ripiano ${r+1}`};
const PREP={sala:'in',salotto:'in',soggiorno:'in',camera:'in',cameretta:'in',cucina:'in',corridoio:'in',bagno:'in',taverna:'in',mansarda:'in',soffitta:'in',cantina:'in',garage:'in',ufficio:'in',studio:'nello ',ingresso:'nell’',disimpegno:'nel '};
function inStanza(s){const p=PREP[norm(s).split(' ')[0]];return p?(p==='in'?'in ':p)+s[0].toLowerCase()+s.slice(1):s}
const mag=s=>s?s[0].toUpperCase()+s.slice(1):s;
function posto(w){const m=w.m,{c,r}=cr(m,w.k),p=[];if(m.stanza)p.push(inStanza(m.stanza));
 if(st.mobili.length>1&&(!m.stanza||st.mobili.some(o=>o!==m&&norm(o.stanza)===norm(m.stanza))))p.push(m.nome);
 if(m.col.length>1)p.push(nomeCol(m,c));p.push((ORD[r]||(r+1)+'°')+' ripiano');return mag(p.join(', '))}
function lato(w){const x=w.m.rip[w.k];if(x.length<3)return'';const p=(W(x.slice(0,w.n))+B(x[w.n]).w/2)/W(x);return p<.34?', a sinistra':p>.66?', a destra':', al centro'}
// disegno del mobile; on = caselle accese, sel = attributo per il tocco
function disegno(m,{on=[],tap='',h=150,num=false,solo=null,qui=-1}={}){return`<div class="mob" style="height:${h}px" role="group" aria-label="${esc(m.nome)}">${m.col.map((n,c)=>`<div class="co" style="flex:${m.lar[c]} 1 0">${Array.from({length:n},(_,r)=>{const k=ki(m,c,r),x=m.rip[k]||[],T=Math.max(W(x),1100),t=tap?'button':'div';return`<${t} ${tap?`type="button" data-${tap}="${esc(m.id)}|${k}" aria-label="${esc(cella(m,k))}, ${x.length?x.length+' libri':m.vuoti[k]?'vuoto':'da riempire'}"`:''} class="ce${on.includes(k)?' acc':''}${x.length?'':m.vuoti[k]?' vu':' df'}">${x.map(i=>`<i style="width:${(B(i).w/T*100).toFixed(2)}%;height:${Math.round(B(i).h*.8)}%;background:${solo&&!solo.includes(i)?'#d3d5d9':esc(B(i).bg)}"></i>`).join('')}${k===qui?'<s>Qui</s>':num?`<s>${x.length||(m.vuoti[k]?'vuoto':'?')}</s>`:''}</${t}>`}).join('')}</div>`).join('')}</div>`}

document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{if(d.contains($('toast')))document.body.append($('toast'))}));
/* ---------- consiglio ---------- */
let scopo='m';
const mobScopo=()=>scopo==='c'?st.mobili:scopo==='s'&&mob().stanza?st.mobili.filter(m=>norm(m.stanza)===norm(mob().stanza)):[mob()];
function suggest(){ // caselle coinvolte: con libri o segnate vuote; le altre non sono ancora state fotografate
 const cel=mobScopo().flatMap(m=>m.rip.map((x,k)=>({m,k,x}))).filter(c=>c.x.length||c.m.vuoti[c.k]),ids=cel.flatMap(c=>c.x).filter(i=>B(i).g!==Q),N=cel.length;if(!N)return[];
 const LG=['Inglese','Italiano','Giapponese','Altra','?'],gr=i=>{const b=B(i);return b.g===M?99:crit==='genere'?gpos(b.g):crit==='lingua'?LG.indexOf(b.l):0};
 const seq=ids.sort((a,b)=>gr(a)-gr(b)||cmp(a,b)),T=W(seq),pieni=cel.filter(c=>c.x.length),med=W(pieni.flatMap(c=>c.x))/(pieni.length||1);
 const q=cel.map(c=>c.x.length?Math.max(W(c.x.filter(i=>B(i).g!==Q)),med*.15):med*c.m.lar[cr(c.m,c.k).c]),S=q.reduce((a,b)=>a+b,0),cum=[0];seq.forEach(i=>cum.push(cum.at(-1)+B(i).w));
 let from=0,ac=0;cel.forEach((c,k)=>{ac+=q[k];let to=seq.length;if(k<N-1){const goal=T*ac/S;let best=from,bd=1e9;
   for(let j=from;j<=seq.length;j++){const edge=j>0&&j<seq.length&&gr(seq[j-1])!==gr(seq[j]),d=Math.abs(cum[j]-goal)-(edge?T/N*.16:0);if(d<bd){bd=d;best=j}}to=best}
  c.p=[...seq.slice(from,to),...c.x.filter(i=>B(i).g===Q)];from=to});return cel}
function label(x){if(mode==='now')return'';const y=x.filter(i=>B(i).g!==Q);if(!y.length)return'';if(crit==='genere'||y.every(i=>B(i).g===M))return uniq(y.map(i=>B(i).g)).join(', ');if(crit==='lingua')return uniq(y.map(i=>B(i).l)).join(', poi ');return'da '+B(y[0]).s+' a '+B(y.at(-1)).s}

/* ---------- scaffale ---------- */
const STATI={L:'Letto',I:'In lettura',D:'Da leggere'},iniz=b=>b.st==='L'||b.st==='I',GIUD=['Non mi è piaciuto per niente','Pessimo','Brutto','Deludente','Così così','Discreto','Buono','Più che buono','Molto bello','Bellissimo','Tra i miei preferiti'];
const haV=b=>typeof b.v==='number',nst=v=>v===1?'1 stella':String(v).replace('.',',')+' stelle';
const STP='M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z';let uid=0;
const stelle=v=>[0,1,2,3,4].map(i=>{const f=Math.max(0,Math.min(1,(v||0)-i)),c='sc'+(uid++);return`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STP}" fill="none" stroke="#a9abb0" stroke-width="1.3"/>${f?`<clipPath id="${c}"><rect width="${f*24}" height="24"/></clipPath><path d="${STP}" fill="#f0a020" stroke="#b87310" stroke-width="1.3" clip-path="url(#${c})"/>`:''}</svg>`}).join('');
const largo=new Map();function asp(i){const u=IMG['d:'+i];if(!u)return 0;const k=largo.get(u);if(k)return k;const m=u.match(/;a=([\d.]+);/);const a=m?+m[1]:.2;largo.set(u,a);return a}
function spina(i){const b=B(i),f=asp(i);if(f)return`<button class="sp vero${on.includes(i)?' on':''}" data-b="${esc(i)}" style="width:${Math.min(95,Math.max(22,b.h*2*f)).toFixed(1)}px;height:${b.h*2}px;background-image:url('${IMG['d:'+i]}')" aria-label="${esc(b.t+', '+b.a+', '+(STATI[b.st]||'Non letto')+(haV(b)?', '+nst(b.v):''))}">${b.st?`<u class="st-${b.st}"></u>`:''}</button>`;const n=b.t.match(/^(.+?) (\d+)$/);return`<button class="sp${on.includes(i)?' on':''}" data-b="${esc(i)}" style="width:${Math.max(26,b.w*.52)}px;height:${b.h*2}px;background:${esc(b.bg)};color:${esc(b.fg)}" aria-label="${esc(b.t+', '+b.a+', '+(STATI[b.st]||'Non letto')+(haV(b)?', '+nst(b.v):''))}">${b.st?`<u class="st-${b.st}"></u>`:''}<b>${esc(n?n[1]:b.t)}</b>${n?`<em>${n[2]}</em>`:b.w>48&&b.a?`<i>${esc(b.a)}</i>`:''}</button>`}
function draw(){const m=mob(),sug=mode==='sug',cel=sug?suggest():m.rip.map((x,k)=>({m,k,x,p:x})),old=[...document.querySelectorAll('.books')].map(e=>e.scrollLeft),a=all(),un=a.filter(i=>B(i).g===Q).length,ac=on.length>0;
 $('tot').textContent=`${a.length} libri${un?`, ${un} da controllare`:''}`;
 $('mob').hidden=st.mobili.length<2||ac;$('mob').innerHTML=st.mobili.map(x=>`<button data-k="${esc(x.id)}" aria-pressed="${x===m}">${esc(x.nome)}${x.stanza?', '+esc(x.stanza):''}</button>`).join('');
 document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));document.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===crit));
 $('mode').hidden=$('why').hidden=ac;$('tutti').hidden=!ac;$('inv').hidden=ac||sug||!!m.stanza;$('crit').hidden=$('scw').hidden=$('ok').hidden=$('mosse').hidden=!sug;$('scw').hidden||=st.mobili.length<2;$('undo').hidden=sug||ac||!st.old;
 $('dis').innerHTML=sug?'':disegno(m,{tap:'vr',solo:ac?on:null,h:Math.max(ac?110:120,Math.max(...m.col)*(ac?34:40)),on:ac?uniq(on.map(where).filter(w=>w.m===m).map(w=>w.k)):[]});
 const nm=c=>(mobScopo().length>1?c.m.nome+', ':'')+cella(c.m,c.k).toLowerCase();
 if(sug){const da={};cel.forEach(c=>c.x.forEach(i=>da[i]=c));const mv=cel.flatMap(c=>c.p.filter(i=>da[i]!==c).map(i=>[i,da[i],c])),df=mobScopo().flatMap(o=>o.rip.filter((x,k)=>!x.length&&!o.vuoti[k])).length;
  $('mt').textContent=mv.length===1?'1 libro cambia ripiano':mv.length+' libri cambiano ripiano';$('ml').innerHTML=mv.map(([i,f,k])=>`<li>${esc(B(i).t)}: da ${esc(nm(f))} a ${esc(nm(k))}</li>`).join('')||'<li>Nessuno spostamento tra ripiani</li>';
  $('ok').disabled=!cel.length;$('why').textContent='Dentro ogni gruppo: autore A–Z, serie in ordine. Spazio stimato dalle foto.'+(df?` ${df===1?'Una casella non ancora riempita è esclusa':df+' caselle non ancora riempite sono escluse'}.`:'')}
 else $('why').textContent='Tocca un libro per dettagli, letto e voto.';
 let pm=m;$('lib').innerHTML=cel.map(({m:o,k,x,p})=>{const l=label(p),no=ac&&!p.some(i=>on.includes(i))?' hidden':'',tit=o!==pm||sug&&k===0&&mobScopo().length>1?`<h2 class="in">${esc(o.nome)}</h2>`:'';pm=o;return`${tit}<div class="books${ac?' dim':''}" data-rip="${k}"${no}>${p.map(spina).join('')||`<span class="empty">${o.vuoti[k]?'Vuoto':'Da riempire'}</span>`}</div><div class="board"${no}><div class="in"><span>${cella(o,k)}${l?': '+esc(l):''}</span><span>${sug&&W(x)>600?'spazio '+Math.round(W(p)/W(x)*100)+'%':p.length===1?'1 libro':p.length+' libri'}</span></div></div>`}).join('');
 document.querySelectorAll('.books').forEach((e,k)=>e.scrollLeft=old[k]||0)}
$('dis').onclick=e=>{const b=e.target.closest('[data-vr]');if(b){const k=b.dataset.vr.split('|')[1];if(on.length){clear();draw()}vaiRip(k)}};
$('scw').onchange=()=>{scopo=$('scw').value;draw()};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const STOP=new Set('dov dove e sono sta stanno il lo la i gli le l un una di del dello della dei degli delle d a da in che ho ce c mi sai dire trova cerca trovo libro libri volume volumi numero n messo mio miei the of and'.split(' '));
function find(q){const t=norm(q).split(' ').filter(Boolean);let k=t.filter(x=>!STOP.has(x));if(!k.length)k=t;if(!k.length)return[];
 const sc=all().map(i=>{const b=B(i),h=norm(b.t+' '+b.a+' '+gen(b).join(' ')).split(' ');return[i,k.filter(x=>h.some(y=>x.length<3||/^\d+$/.test(x)?y===x:y.startsWith(x))).length]}),best=Math.max(0,...sc.map(x=>x[1]));
 return best&&best>=k.length/2?sc.filter(x=>x[1]===best).map(x=>x[0]):[]}
function near(i){const{m,k,n}=where(i),x=m.rip[k],l=x[n-1],r=x[n+1],q=j=>'«'+B(j).t+'»';return l&&r?`tra ${q(l)} e ${q(r)}`:l?`ultimo, dopo ${q(l)}`:r?`primo, prima di ${q(r)}`:'da solo'}
function show(x){on=[].concat(x);cur=where(on[0]).m.id;mode='now';draw();const e=document.querySelector('.sp.on');if(!e)return;const c=e.parentElement;c.scrollLeft=e.offsetLeft-c.offsetLeft-c.clientWidth/2+e.offsetWidth/2;SC.scrollTo(0,0)}
function clear(){on=[];$('ans').innerHTML='';$('q').value=''}
function ask(q){$('q').value=q;on=[];if(!norm(q)){$('ans').innerHTML='';return draw()}const h=find(q);
 if(!h.length){$('ans').innerHTML='<div class="note"><b>Non c’è tra i tuoi libri</b>Prova un’altra parola del titolo, o guarda tra quelli da controllare.</div>';return draw()}
 const w=h.map(where),same=w.every(x=>x.m===w[0].m&&x.k===w[0].k);
 if(h.length>3&&same&&new Set(h.map(i=>B(i).a)).size===1){const n=w.map(x=>x.n+1),a=Math.min(...n),z=Math.max(...n),un=z-a+1===h.length;$('ans').innerHTML=`<button class="hit" data-h="*"><b>${esc(posto(w[0]))}${un?`, dal ${a}° al ${z}°`:''}</b><span>${h.length} libri di ${esc(B(h[0]).a)}${un?'':', non tutti vicini: li vedi evidenziati'}</span></button>`;$('ans').ids=h;return show(h)}
 $('ans').innerHTML=h.slice(0,6).map((i,j)=>`<button class="hit${j?' alt':''}" data-h="${esc(i)}"><b>${esc(posto(w[j])+lato(w[j]))}</b><span>${w[j].n+1}° da sinistra: «${esc(B(i).t)}»${B(i).a?' di '+esc(B(i).a):''}, ${esc(near(i))}</span></button>`).join('')+(h.length>6?`<p class="small">E altri ${h.length-6}: aggiungi una parola.</p>`:'');show(h.length>1?h.filter(i=>where(i).m===w[0].m):h)}
$('ask').onsubmit=e=>{e.preventDefault();$('q').blur();ask($('q').value)};$('q').oninput=()=>{if(!$('q').value)ask('')};
$('ans').onclick=e=>{const b=e.target.closest('[data-h]');if(b)b.dataset.h==='*'?show($('ans').ids):trovaLibro(b.dataset.h)};
$('tutti').onclick=()=>{clear();draw()};
$('mob').onclick=e=>{if(e.target.dataset.k){cur=e.target.dataset.k;clear();draw()}};
$('mode').onclick=e=>{if(e.target.dataset.m){mode=e.target.dataset.m;clear();draw()}};$('crit').onclick=e=>{if(e.target.dataset.c){crit=e.target.dataset.c;draw()}};
$('ok').onclick=()=>{const cel=suggest(),ms=uniq(cel.map(c=>c.m));st.old=ms.map(m=>({id:m.id,rip:m.rip,vuoti:m.vuoti}));ms.forEach(m=>m.rip=[...m.rip]);cel.forEach(c=>c.m.rip[c.k]=c.p);save();mode='now';draw();SC.scrollTo(0,0);toast('Fatto: ora le risposte usano questa disposizione')};
$('undo').onclick=()=>{st.old.forEach(o=>{const m=st.mobili.find(x=>x.id===o.id);if(m){m.rip=o.rip;if(o.vuoti)m.vuoti=o.vuoti}});st.old=null;save();clear();draw();toast('Riordino annullato')};

/* ---------- elenco ---------- */
const okVoto=(b,f)=>!f||(f==='S'?b.st==='L'&&!haV(b):haV(b)&&(f==='5'?b.v===5:f==='4'?b.v>=4:f==='3'?b.v>=3&&b.v<4:b.v<3));
function list(){const sf=$('sf').value,by=$('by').value,q=norm($('f').value).split(' ').filter(Boolean),grp={};
 const x=all().filter(i=>okGen(B(i))&&(!sf||(sf==='N'?!iniz(B(i)):B(i).st===sf))&&okVoto(B(i),$('sv').value)&&q.every(t=>norm(B(i).t+' '+B(i).a).includes(t)));
 (by==='r'?x:x.sort(cmp)).forEach(i=>(grp[by==='r'?posto(where(i)):by==='v'?(haV(B(i))?nst(B(i).v):'Senza voto'):by==='l'&&B(i).l==='?'?Q:B(i)[by]||'Autore da scrivere']??=[]).push(i));
 const k=Object.keys(grp);if(by==='g')k.sort((a,b)=>gpos(a)-gpos(b));if(by==='v'){const p=n=>haV(B(grp[n][0]))?B(grp[n][0]).v:-1;k.sort((a,b)=>p(b)-p(a))}
 const tu=all(),le=tu.filter(i=>B(i).st==='L').length,vo=tu.filter(i=>haV(B(i))).length,il=tu.filter(i=>B(i).st==='I').length;$('n').textContent=(x.length===1?'1 libro':x.length+' libri')+`. In tutto: ${le===1?'1 letto':le+' letti'}, ${il} in lettura, ${tu.length-le-il} non letti, ${vo===1?'1 votato':vo+' votati'}.`;$('list').innerHTML=k.map(n=>`<h2><span>${esc(n)}</span><span>${grp[n].length}</span></h2>`+grp[n].map(i=>{const w=where(i);return`<div class="rr" data-r="${esc(i)}"><div class="rs ir"><button class="it" data-b="${esc(i)}">${mini(i)}<span><b>${esc(B(i).t)}</b><span class="small">${esc(B(i).a||'Tocca per completare')}</span></span><em class="small">${w.m.col.length>1?'C'+(cr(w.m,w.k).c+1)+' ':''}R${cr(w.m,w.k).r+1}, ${w.n+1}°</em></button><button class="sb" data-s="${esc(i)}" aria-label="${esc(B(i).t)}: ${haV(B(i))?nst(B(i).v)+'. Tocca per la scheda':(STATI[B(i).st]||'Non letto')+'. Tocca per cambiare'}">${haV(B(i))?`<span class="ms"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STP}" fill="#f0a020" stroke="#b87310" stroke-width="1.3"/></svg>${String(B(i).v).replace('.',',')}</span>${STATI[B(i).st]||'Letto'}`:`<u class="st-${B(i).st||'N'}"></u>${STATI[B(i).st]||'Non letto'}`}</button></div></div>`}).join('')).join('')||'<p>Nessun libro con questi filtri.</p>'}
let gf=[],gtutti=false;const okGen=b=>!gf.length||(gtutti?gf.every(x=>gen(b).includes(x)):gf.some(x=>gen(b).includes(x)));
$('f').oninput=$('by').onchange=$('sf').onchange=$('sv').onchange=list;
$('list').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;const o=B(b.dataset.s);if(haV(o))return dettagli(b.dataset.s);o.st={undefined:'I',I:'L',L:'D'}[o.st];if(!o.st)delete o.st;save();const y=SC.scrollTop;if($('sf').value||$('sv').value)toast(`${o.t}: ${STATI[o.st]||'Non letto'}`);list();SC.scrollTo(0,y)});
$('g').onclick=()=>filtroGen();

/* ---------- scheda ---------- */
let dgs=[],dorN=null;const modG=x=>{dgs=x;$('dgb').textContent=x.join(', ')||'Scegli i generi'};
let ed=null,nuovo=null; // ed: id in modifica; nuovo: libro non ancora salvato
function propose(b){ // punto consigliato per un libro nuovo
 const tmp='§';st.libri[tmp]=b;let r=null;
 const pick=f=>{const gr={};all().forEach(i=>{if(f(B(i))){const w=where(i);(gr[w.m.id+'|'+w.k]??=[]).push([i,w])}});const x=Object.values(gr).sort((a,b)=>b.length-a.length)[0];if(!x)return;const nx=x.find(([i])=>cmp(tmp,i)<0);const w=(nx||x.at(-1))[1];return{m:w.m,k:w.k,n:w.n+(nx?0:1)}};
 if(b.a)r=pick(o=>norm(o.a)===norm(b.a));if(!r&&b.g!==Q)r=pick(o=>o.g===b.g);
 if(!r){const c=st.mobili.flatMap(m=>m.rip.map((x,k)=>({m,k,n:x.length,w:W(x)}))).sort((a,b)=>a.w-b.w)[0];r=c}
 delete st.libri[tmp];return r}
function slots(n){const[mi,k]=$('dr').value.split('|'),m=st.mobili.find(x=>x.id===mi),x=m.rip[+k].filter(i=>i!==ed);$('dx').innerHTML='<option value="0">Primo a sinistra</option>'+x.map((i,j)=>`<option value="${j+1}">${j+2}°, dopo «${esc(B(i).t)}»</option>`).join('');$('dx').value=Math.min(n??x.length,x.length)}
function scheda(b,w){$('dh').textContent=nuovo?'Nuovo libro':b.t;$('dt').value=b.t;$('da').value=b.a;modG(gen(b).filter(g=>g!==Q));$('ddo').hidden=!!nuovo||!IMG['d:'+ed];$('dl').value=b.l;$('dc').value=b.bg.length===4?'#'+[...b.bg.slice(1)].map(c=>c+c).join(''):b.bg;
 $('dr').innerHTML=st.mobili.flatMap(m=>m.rip.map((_,k)=>`<option value="${esc(m.id)}|${k}">${esc(m.nome)}, ${esc(cella(m,k).toLowerCase())}</option>`)).join('');$('dr').value=w.m.id+'|'+w.k;slots(w.n);
 $('dd').hidden=!!nuovo;$('dd').textContent='Togli dalla libreria';$('dd').dataset.si='';
 $('dp').textContent=nuovo?'Posizione consigliata già scelta: puoi cambiarla.':`Ora: ${posto(w)}, ${w.n+1}° da sinistra`;$('d').showModal();$('dh').scrollIntoView?.()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b)dettagli(b.dataset.b)});
let vd=null;const serie=i=>{const m=B(i).t.match(/^(.+?) \d+$/);return m?all().filter(j=>B(j).s===B(i).s&&B(j).t.match(/^(.+?) \d+$/)?.[1]===m[1]):[]};
function dettagli(i){vd=i;const b=B(i);$('vt').textContent=b.t;$('va').textContent=b.a||'Autore da scrivere';$('vc').innerHTML=b.cop?vCop(b,i):'<span class="cv vz">Scegli copertina</span>';
 $('vl').innerHTML=[['Generi',gen(b).join(', ')],['Lingua',b.l==='?'?'Da controllare':b.l],...(b.ed?[['Editore',b.ed]]:[]),['ISBN',b.isbn||'Non inserito']].map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('');stato();if(!$('dv').open)$('dv').showModal();$('dv').scrollTop=0}
function stato(){const b=B(vd),x=serie(vd).filter(i=>b.st==='L'||!haV(B(i)));document.querySelectorAll('[data-st]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.st==='N'?!iniz(b):b.st===e.dataset.st));$('vdl').hidden=iniz(b);const mostra=!!b.st&&b.st!=='I'&&x.length>1&&x.some(i=>B(i).st!==b.st);$('vs').hidden=!mostra;$('vs').textContent=`Segna «${STATI[b.st]||''}» tutta la serie (${x.length} volumi)`;voto()}
function voto(){const b=B(vd),V=$('vv');V.innerHTML=stelle(b.v);V.setAttribute('aria-valuenow',b.v??0);V.setAttribute('aria-valuetext',haV(b)?nst(b.v):'Senza voto');$('vg').textContent=haV(b)?`${nst(b.v)}: ${GIUD[b.v*2].toLowerCase()}`:b.st==='L'?'Letto, senza voto':'Senza voto. Se voti, diventa letto.';$('vno').hidden=!haV(b)}
function ridisegna(){const y=SC.scrollTop;view==='S'?draw():view==='E'&&elenco();SC.scrollTo(0,y)}
function vota(v){const b=B(vd);if(v==null)delete b.v;else{b.v=v;b.st='L'}save();stato();ridisegna()}
{const V=$('vv');let giu=false,val=null;const q=e=>{const r=V.getBoundingClientRect();val=Math.min(5,Math.max(.5,Math.ceil((e.clientX-r.left)/r.width*10)/2));V.innerHTML=stelle(val);$('vg').textContent=`${nst(val)}: ${GIUD[val*2].toLowerCase()}`};
 V.onpointerdown=e=>{giu=true;try{V.setPointerCapture(e.pointerId)}catch{}q(e)};V.onpointermove=e=>giu&&q(e);V.onpointerup=()=>{if(giu){giu=false;vota(val)}};V.onpointercancel=()=>{giu=false;voto()};
 V.onkeydown=e=>{const d={ArrowRight:.5,ArrowUp:.5,ArrowLeft:-.5,ArrowDown:-.5}[e.key];if(d){e.preventDefault();vota(Math.min(5,Math.max(0,(B(vd).v||0)+d)))}}}
$('vze').onclick=()=>vota(0);$('vno').onclick=()=>vota(null);
$('vst').onclick=$('vdl').onclick=e=>{const v=e.target.closest('[data-st]')?.dataset.st;if(!v)return;const id=vd,b=B(id);
 if(v==='L'||v==='I')b.st=v;else if(v==='D'){if(b.st==='D')delete b.st;else b.st='D'}else if(iniz(b)){const pv=b.v,ps=b.st;delete b.st;delete b.v;if(pv!=null)toast('Voto tolto. Tocca qui per rimetterlo',()=>{const o=B(id);if(o){o.v=pv;o.st=ps;save();if($('dv').open)stato();ridisegna()}})}
 save();stato();ridisegna()};
$('vs').onclick=()=>{const v=B(vd).st,x=serie(vd).filter(i=>v==='L'||!haV(B(i)));x.forEach(i=>B(i).st=v);save();stato();ridisegna();toast(`${x.length} volumi segnati: ${STATI[v]}`)};
$('vsp').onclick=()=>apriSposta(vd);$('vc').onclick=()=>apriCop(B(vd),vd);$('vge').onclick=()=>{const b=B(vd);apriGen(gen(b).filter(g=>g!==Q),x=>{setG(b,x);if(x.length)b.gk=b.gl=1;save();dettagli(vd);ridisegna()})};
$('vx').onclick=()=>$('dv').close();$('vm').onclick=()=>{$('dv').close();nuovo=null;ed=vd;scheda(B(ed),where(ed))};
$('dr').onchange=()=>slots();$('dq').onclick=()=>$('d').close();
let toccato=false;$('dx').onchange=()=>toccato=true;$('dr').addEventListener('change',()=>toccato=true);
const ripropone=()=>{if(!nuovo||toccato||qui)return;const a=$('da').value.trim(),w=propose({...nuovo,t:$('dt').value.trim(),a,s:a===nuovo.a?nuovo.s:cog(a),g:dgs[0]||Q});$('dr').value=w.m.id+'|'+w.k;slots(w.n)};
$('dgb').onclick=()=>apriGen(dgs,x=>{modG(x);ripropone()});
$('ddo').onclick=()=>{imgPut('d:'+ed,null);$('ddo').hidden=true;refresh();toast('Ora si vede il dorso disegnato')};
$('da').onchange=$('dt').onchange=ripropone;
const chiaro=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))>150};
$('df').onsubmit=e=>{e.preventDefault();const o=nuovo||B(ed),a=$('da').value.trim(),c={t:$('dt').value.trim()||o.t,a,l:$('dl').value,s:a===o.a?o.s:cog(a)},bg=$('dc').value,[mi,k]=$('dr').value.split('|'),R=()=>st.mobili.find(x=>x.id===mi).rip[+k];
 if(nuovo||bg!==$('dc').dataset.v){c.bg=bg;c.fg=chiaro(bg)?'#17181a':'#ffffff'}
 setG(c,dgs);if(!nuovo){delete o.gg;if(dgs.length)o.gk=o.gl=1}
 if(nuovo){const dn=dorN;dorN=null;setTimeout(()=>{if(dn){imgPut('d:'+ed,dn);refresh()}if(navigator.onLine)apriCop(B(ed),ed)},0);ed='n'+Date.now().toString(36);st.libri[ed]={...o,...c};R().splice(+$('dx').value,0,ed);st.old=null;const w=where(ed);$('esito').innerHTML=`<div class="note"><b>Aggiunto: ${esc(c.t)}</b>${esc(posto(w))}, ${w.n+1}° da sinistra, ${esc(near(ed))}</div>`;$('isbn').value='';toast('Libro aggiunto');if(qui){const w2=where(ed);qui={m:w2.m,k:w2.k};nuovo=null;save();$('d').close();return finito(ed)}}
 else{Object.assign(o,c);const w=where(ed),j=+$('dx').value;if(w.m.id!==mi||w.k!==+k||w.n!==j){w.m.rip[w.k].splice(w.n,1);R().splice(j,0,ed);st.old=null}clear();toast('Salvato')}
 nuovo=null;save();$('d').close();refresh()};
new MutationObserver(()=>{if($('d').open){$('dc').dataset.v=$('dc').value;toccato=false}}).observe($('d'),{attributes:true,attributeFilter:['open']});
$('dd').onclick=()=>{const b=$('dd');if(!b.dataset.si){b.dataset.si='1';b.textContent='Tocca ancora per togliere';return}const w=where(ed);w.m.rip[w.k].splice(w.n,1);delete st.libri[ed];st.old=null;save();clear();$('d').close();refresh();toast('Libro tolto')};

/* ---------- ISBN ---------- */
const okEan=s=>/^97[89]\d{10}$/.test(s)&&[...s].reduce((n,c,i)=>n+c*(i%2?3:1),0)%10===0;
function isbn13(s){s=s.replace(/[^\dXx]/g,'');if(s.length===10){const b='978'+s.slice(0,9);s=b+(10-[...b].reduce((n,c,i)=>n+c*(i%2?3:1),0)%10)%10}return okEan(s)?s:null}
const lingua=s=>/^(97888|97912)/.test(s)?'Italiano':/^978[01]/.test(s)||/^9798/.test(s)?'Inglese':/^9784/.test(s)?'Giapponese':'Altra';
async function get(u){const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error('risposta '+r.status);return await r.json()}finally{clearTimeout(t)}}
// Google Libri: risponde solo come script, quindi gira in un riquadro isolato che non vede i dati dell'app
function gscript(q,max=5,da=1){return new Promise((ok,no)=>{const f=document.createElement('iframe'),id='g'+Math.random().toString(36).slice(2);f.setAttribute('sandbox','allow-scripts');f.hidden=true;
 const fine=(e,v)=>{clearTimeout(t);removeEventListener('message',su);f.remove();e?no(e):ok(v)},t=setTimeout(()=>fine(Error('nessuna risposta')),12000);
 const su=e=>{if(e.source!==f.contentWindow||e.data?.id!==id)return;e.data.err?fine(Error('non raggiungibile')):fine(null,e.data.v)};addEventListener('message',su);
 const url='https://www.google.com/books/feeds/volumes?alt=json-in-script&callback=cb&max-results='+max+(da>1?'&start-index='+da:'')+'&q='+encodeURIComponent(q);
 f.srcdoc=`<script>const m=x=>parent.postMessage({id:'${id}',...x},'*');function cb(j){m({v:JSON.parse(JSON.stringify(j))})}<\/script><script src="${url.replace(/&/g,'&amp;')}" onerror="m({err:1})"><\/script>`;document.body.append(f)})}
const GSOG=[[/comic|manga|graphic novel/i,'Fumetti'],[/young adult/i,'Young adult'],[/juvenile/i,'Ragazzi'],[/poetry/i,'Poesia'],[/drama|theat/i,'Teatro'],[/science fiction/i,'Fantascienza'],[/fantasy/i,'Fantasy'],[/horror/i,'Horror'],[/detective|mystery|crime/i,'Gialli'],[/fiction/i,'Narrativa'],[/cook/i,'Cucina'],[/music/i,'Musica'],[/^art|design|photograph|architect/i,'Arte'],[/performing|film|motion picture/i,'Cinema'],[/biograph/i,'Biografie'],[/history/i,'Storia'],[/philosoph/i,'Filosofia'],[/psycholog/i,'Psicologia'],[/business|econom/i,'Economia'],[/political|social/i,'Società e politica'],[/travel/i,'Viaggi'],[/sport/i,'Sport'],[/science|mathematic|nature/i,'Scienza']];
const copG=e=>(e.link||[]).some(l=>/thumbnail$/.test(l.rel))?'g:'+String(e.id?.$t||'').split('/').pop():'';
async function glibri(n){const j=await gscript('isbn:'+n),b=(j?.feed?.entry||[]).find(e=>(e.dc$identifier||[]).some(x=>x.$t==='ISBN:'+n));if(!b)return null;const v=k=>(b[k]||[]).map(x=>String(x.$t||'').trim()).filter(Boolean);
 const t=(v('dc$title').join('. ')||b.title?.$t||'').replace(/[.\s]*Ediz\. .*$/,'').replace(/\s+/g,' ').trim(),a=v('dc$creator').join(', '),so=v('dc$subject')[0];if(!t)return null;
 return{t,a,s:cog(a),g:so?(GSOG.find(x=>x[0].test(so))||[,'Saggistica'])[1]:Q,fum:/comic|graphic novel/i.test(so||''),...(copG(b)?{cop:copG(b)}:{})}}
async function ol(n){const k='ISBN:'+n,j=await get(`https://openlibrary.org/api/books?bibkeys=${k}&format=json&jscmd=data`),r=j[k];if(!r)return null;const a=(r.authors||[]).map(x=>x.name).join(', ');return{t:r.title,a,s:cog(a)}}
let giro=0;
async function cerca(n){const id=++giro,E=$('esito');$('isbn').value=n;const gia=!pb&&all().find(i=>B(i).isbn===n);
 if(gia)return doppio(gia,{...B(gia),st:undefined,v:undefined},E,true);
 if(!navigator.onLine){E.innerHTML='<div class="note"><b>Sei senza internet</b>Puoi scriverlo a mano: l’ISBN resta salvato.</div>';return apri({isbn:n,l:lingua(n)})}
 E.innerHTML='<div class="note">Cerco nei due archivi…</div>';
 const[a,b]=await Promise.allSettled([glibri(n),ol(n)]);if(id!==giro)return;const S=a.value,O=b.value;
 if(!S&&!O){const ko=[a.status==='rejected'&&'Google Libri',b.status==='rejected'&&'Open Library'].filter(Boolean),msg=(ko.length===2?'Archivi non raggiungibili.':'Libro non trovato negli archivi.'+(ko.length?' Non risponde: '+ko[0]+'.':''))+' Scrivi titolo e autore.';E.innerHTML=`<div class="note">${msg}</div>`;return apri({isbn:n,l:lingua(n),avviso:msg})}
 let r={...(S||O)},avviso='';if(S&&!S.a&&O?.a){r.a=O.a;r.s=O.s}
 // stesso autore già in libreria, anche con nome e cognome invertiti
 const pa=x=>norm(x).split(' ').sort().join(' '),fr=r.a&&all().filter(i=>pa(B(i).a)===pa(r.a));if(fr?.length){const f=B(fr[0]);r.a=f.a;r.s=f.s}
 if((S?.fum||/manga/i.test(fr?.[0]&&B(fr[0]).g||''))&&!/\d+$/.test(r.t)){if(O&&/\d+$/.test(O.t))r.t=O.t;else{const se=(fr||[]).map(i=>B(i).t.match(/^(.+?) \d+$/)?.[1]).find(t=>t&&serrato(r.t).startsWith(serrato(t)));if(se)r.t=se;avviso='Se fa parte di una serie, aggiungi il numero del volume in fondo al titolo.'}}
 if(gridato(r.t)){r.t=stile(r.t,lingua(n)==='Inglese');avviso=(avviso+' Il titolo era in maiuscolo: controlla i nomi propri.').trim()}
 const x={...r,isbn:n,l:lingua(n),avviso},dop=pb||/serie/.test(avviso)?null:trova(x,i=>!B(i).isbn);delete x.fum;
 if(dop)return doppio(dop,x,E,false);
 E.innerHTML='';apri(x)}
const serrato=t=>norm(t).replace(/ /g,''),uguale=(b,x)=>!!b.s&&norm(b.s)===norm(x.s)&&serrato(b.t)===serrato(x.t);
function stesso(b,x){if(uguale(b,x))return true;if(!b.s||norm(b.s)!==norm(x.s))return false;const k=o=>norm(o.t).split(' ').filter(w=>w.length===1||!STOP.has(w)),p=k(b),q=k(x),nu=v=>v.filter(w=>/^\d+$/.test(w)).join();
 if(nu(p)!==nu(q))return false;const[c,l]=p.length<q.length?[p,q]:[q,p],testa=t=>serrato(t.split(/[:.(]/)[0]);if(c.length<2)return testa(b.t)===testa(x.t);return c.filter(w=>l.includes(w)).length/c.length>=.8}
const sporco=o=>[o.a,o.s].some(v=>/^\d{1,2}(\s*,\s*\d{1,2})*$|^[IEGA]$|^#[0-9a-f]{6}$/i.test(v||''));
const rovinato=(o,x)=>{if(!x.a||!x.t||!sporco(o)&&!(o.s&&norm(o.s)===norm(x.s)))return false;const p=serrato(o.t),t=serrato(x.t);return p===t&&sporco(o)||p.startsWith(t+serrato(x.a))};
const trova=(x,ok)=>{const a=all().filter(i=>ok(i));return a.find(i=>uguale(B(i),x))||a.find(i=>stesso(B(i),x))||a.find(i=>rovinato(B(i),x))||a.find(i=>quasi(B(i),x))||null};
// stesso titolo, ma manca l'autore in una delle due letture
const quasi=(b,x)=>(!b.s||!x.s)&&!!serrato(b.t)&&serrato(b.t)===serrato(x.t),incerto=b=>!!b.id&&!!B(b.id)&&!uguale(B(b.id),b)&&!stesso(B(b.id),b)&&!rovinato(B(b.id),b);
let pb=null; // pb: punto dell'elenco letto dalla foto dove va il prossimo libro
function apri(x){const o={t:'',a:'',s:'',g:Q,l:'Italiano',bg:COL[Math.floor(Math.random()*COL.length)],fg:'#ffffff',w:60,h:88,...x};
 const fr=o.a&&all().find(i=>norm(B(i).a)===norm(o.a)&&B(i).g!==Q);if(fr){const f=B(fr);if(o.g===Q||f.g===M){delete o.gg;setG(o,gen(f))}o.s=f.s;o.a=f.a;if(/ \d+$/.test(f.t)){o.w=f.w;o.h=f.h;o.bg=f.bg}}
 letAut(o);const av=o.avviso;delete o.avviso;dorN=o.dor||null;delete o.dor;if(pb){const p=pb;pb=null;if(view!=='R')go('R');return apriBz(null,o,p,av)}nuovo=o;ed=null;scheda(o,qui?{m:qui.m,k:qui.k,n:qui.m.rip[qui.k].length}:propose(o));$('dp').textContent=(av?av+' ':'')+(qui?'Entra in fondo al ripiano scelto, poi lo trascini.':av?'Posizione già proposta.':$('dp').textContent)}
$('fi').onsubmit=e=>{e.preventDefault();const n=isbn13($('isbn').value);$('isbn').blur();n?cerca(n):toast('ISBN non valido: controlla le cifre')};
$('aca').onclick=()=>go('C');
$('mano').onclick=()=>apri({});

/* ---------- lettore di codici ---------- */
let zx;function lettore(){return zx??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='lettore/zxing.js';s.onload=()=>{ZXingWASM.prepareZXingModule({overrides:{locateFile:(p,d)=>p.endsWith('.wasm')?new URL('lettore/zxing_reader.wasm',location.href).href:d+p}});ok()};s.onerror=()=>{zx=null;no(Error('lettore'))};document.head.append(s)})}
async function leggi(img){const r=await ZXingWASM.readBarcodes(img,{formats:['EAN-13'],tryHarder:true,maxNumberOfSymbols:3});return r.map(x=>x.text).find(okEan)}
let flusso=null;function stopCam(){flusso?.getTracks().forEach(t=>t.stop());flusso=null;$('cam').hidden=true;$('scan').textContent='Inquadra il codice'}
$('scan').onclick=async()=>{if(flusso)return stopCam();$('esito').innerHTML='';
 try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}});flusso=s;$('cam').hidden=false;$('scan').textContent='Ferma';const v=$('vid');v.srcObject=s;await v.play();await lettore();
  const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});
  while(flusso===s){if(v.videoWidth){const w=Math.min(1280,v.videoWidth);c.width=w;c.height=w*v.videoHeight/v.videoWidth;x.drawImage(v,0,0,c.width,c.height);const n=await leggi(x.getImageData(0,0,c.width,c.height)).catch(()=>null);if(n&&flusso===s){stopCam();return cerca(n)}}await new Promise(r=>setTimeout(r,160))}
 }catch(e){stopCam();$('esito').innerHTML=`<div class="note"><b>${e.name==='NotAllowedError'?'Fotocamera non autorizzata':'Fotocamera non disponibile'}</b>Usa una foto del codice o scrivi l’ISBN.</div>`}};
$('foto').onclick=()=>$('ff').click();
$('ff').onchange=async()=>{const f=$('ff').files[0];$('ff').value='';if(!f)return;$('esito').innerHTML='<div class="note">Leggo il codice…</div>';try{await lettore();const n=await leggi(f);if(n)return cerca(n)}catch{}$('esito').innerHTML='<div class="note"><b>Codice non letto</b>Riprova più vicino e con più luce, o scrivi l’ISBN.</div>'};
document.addEventListener('visibilitychange',()=>document.hidden&&stopCam());

/* ---------- menu ---------- */
function menu(){$('ver').textContent=VERSIONE}
$('esp').onclick=async()=>{const im=Object.fromEntries(Object.entries(IMG).filter(([k])=>B(k.slice(2)))),d=new Date(),n=`libreria-copia-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`,f=new File([JSON.stringify({...st,img:im})],n,{type:'application/json'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')toast('Copia non salvata')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
$('imp').onclick=()=>$('fimp').click();
$('fimp').onchange=async()=>{const f=$('fimp').files[0];$('fimp').value='';if(!f)return;let o;try{o=JSON.parse(await f.text())}catch{}if(!valido(o)||!o.mobili.length)return toast('File non valido: nessuna modifica');
 $('chk').innerHTML=`<div class="note"><b>Copia con ${Object.keys(o.libri).length} libri</b>Sostituisce i ${all().length} di adesso.<div class="two" style="margin-top:8px"><button id="no">Annulla</button><button id="si" class="main">Sostituisci</button></div></div>`;
 $('no').onclick=()=>$('chk').innerHTML='';$('si').onclick=()=>{const{img,...oo}=o;st={lotti:[],old:null,...oo};save();if(img&&typeof img==='object')for(const k in img)if(/^[dc]:/.test(k)&&/^data:image\/jpeg;[\w=.;]*base64,[\w+/=]+$/.test(img[k]))imgPut(k,img[k]);cur=st.mobili[0].id;$('chk').innerHTML='';menu();toast('Copia ripristinata')}};
$('prova').onclick=async()=>{$('pres').innerHTML='<div class="note">Provo…</div>';const r=await Promise.allSettled([glibri('9788854529380'),ol('9784088847382')]);$('pres').innerHTML=['Google Libri (anche italiani)','Open Library'].map((n,i)=>`<div class="note"><b>${n}: ${r[i].status==='fulfilled'&&r[i].value?'funziona':'non funziona'}</b>${esc(r[i].status==='fulfilled'?r[i].value?'Letto «'+r[i].value.t+'»':'Risponde, ma senza il libro di prova':'Motivo: '+(r[i].reason?.message||'bloccato'))}</div>`).join('')};
$('agg').onclick=async()=>{if(!navigator.onLine)return toast('Serve internet per aggiornare');toast('Aggiorno…');try{for(const k of await caches.keys())if(k.startsWith('libreria-'))await caches.delete(k);const r=await navigator.serviceWorker?.getRegistration();await r?.unregister()}catch{}location.replace(location.pathname+'?v='+Date.now())};

/* ---------- foto dei ripiani (Gemini) ---------- */
const KG='la-mia-libreria-gemini',KB='la-mia-libreria-bozza',GEM='https://generativelanguage.googleapis.com/v1beta/',VELOCI=[['gemini-3.6-flash','minimal'],['gemini-3.5-flash-lite','minimal'],['gemini-3.8-flash','low']],PRECISI=[['gemini-3.8-flash','low'],['gemini-3.6-flash','low'],['gemini-3.5-flash-lite','minimal']];
const leggiLS=k=>{try{return localStorage.getItem(k)}catch{return null}},scriviLS=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v);return true}catch{return false}};
const chiave=()=>leggiLS(KG);
function errG(r,j){const m=j?.error?.message||'';if(/api.?key/i.test(m)||r.status===401||r.status===403)return Error('Chiave non accettata. Controllala nel Menu. Google dice: '+(m||r.status).toString().slice(0,160));
 if(r.status===429)return Error('Limite gratuito raggiunto. Riprova tra un minuto; se continua, domani.');if(r.status>=500)return Error('Gemini è sovraccarico. Riprova tra poco.');return Error('Gemini risponde: '+(m||r.status).toString().slice(0,200))}
async function gem(path,body,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(GEM+path,{method:body?'POST':'GET',headers:{'x-goog-api-key':chiave(),...(body?{'Content-Type':'application/json'}:{})},body:body&&JSON.stringify(body),signal:c.signal}),j=await r.json().catch(()=>null);if(!r.ok){const e=errG(r,j);e.stato=r.status;throw e}return j}
 catch(e){if(e.name==='AbortError')throw Error('Troppo tempo senza risposta. Riprova.');if(e instanceof TypeError)throw Error('Gemini non raggiungibile: controlla internet.');throw e}finally{clearTimeout(t)}}
const consegna=(piu,n)=>`Questa è la foto di una libreria. Elenca TUTTI i libri, i manga e i fumetti visibili, uno per volume, da sinistra a destra${piu?', ripiano per ripiano dall’alto in basso':''}.
${piu?`Considera solo ${n} ripiani, quelli inquadrati per intero.`:'Considera solo il ripiano principale: ignora quelli che si intravedono sopra o sotto.'}
Ignora videogiochi, film, scatole e oggetti. Leggi anche i dorsi verticali o capovolti. Non inventare: scrivi solo ciò che leggi davvero.
Rispondi SOLO con una riga per libro, senza intestazione né commenti, con 11 campi separati da |
ripiano|titolo|autore|cognome|generi|lingua|colore|larghezza|certo|editore|riquadro
ripiano: numero del ripiano nella foto${piu?', 1 è il più in alto':', sempre 1'}
titolo: come sul dorso, senza tradurlo, ma mai tutto in maiuscolo. In italiano maiuscola solo alla prima parola e ai nomi propri (Il nome della rosa), in inglese anche alle parole importanti (Into the Blue), le serie come nell’edizione (One Piece 113); nelle serie aggiungi in fondo il numero del volume in cifre, es. One Piece 113
autore: nome e cognome in alfabeto latino; se sul dorso manca, scrivilo solo se sei certo, altrimenti lascia vuoto
cognome: solo il cognome dell’autore
generi: da 1 a 4 numeri separati da virgola, il primo è il principale; per romanzi, racconti, poesia e teatro aggiungi in fondo la letteratura secondo il paese dell’autore, se lo sai con certezza; mai per manga, fumetti e saggi. Scegli tra ${GEN.map((x,i)=>(i+1)+' '+x).join(', ')}
lingua: I italiano, E inglese, G giapponese, A altra
colore: colore del dorso, es. #b3262d
larghezza: larghezza del dorso in millesimi della larghezza della foto
certo: 1 se titolo e volume si leggono con certezza, altrimenti 0
editore: solo se si legge sul libro o riconosci il marchio, altrimenti vuoto, ma lascia le due barre
riquadro: il rettangolo che contiene tutto e solo quel dorso, come quattro numeri da 0 a 1000 separati da spazi: alto sinistra basso destra
Esempio: 1|Il nome della rosa|Umberto Eco|Eco|3,12|I|#7a1f33|38|1|Bompiani|112 340 871 378
Se un dorso è illeggibile scrivilo lo stesso, con certo 0 e una descrizione breve al posto del titolo, es. Dorso rosso, «Vill…».`;
// legge la risposta a pezzi: su(testo) a ogni pezzo; se si ferma a metà tiene ciò che è arrivato
async function flussoG(mo,liv,body,su){const c=new AbortController();let t,motivo='';const attesa=ms=>{clearTimeout(t);t=setTimeout(()=>{motivo='tempo';c.abort()},ms)};let txt='',fine='',righe=0,tutto='',buf='';
 const pezzo=j=>{const k=j.candidates?.[0];txt+=(k?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');if(k?.finishReason)fine=k.finishReason;if(j.promptFeedback?.blockReason)fine='BLOCCO'};
 const riga=l=>{if(!l.startsWith('data:'))return;righe++;let j;try{j=JSON.parse(l.slice(5))}catch{return}if(j.error){const e=errG({status:j.error.code},j);e.stato=j.error.code;throw e}pezzo(j);su(txt)};
 try{attesa(50000);const r=await fetch(GEM+'models/'+mo+':streamGenerateContent?alt=sse',{method:'POST',headers:{'x-goog-api-key':chiave(),'Content-Type':'application/json'},body:JSON.stringify(liv?{...body,generationConfig:{thinkingConfig:{thinkingLevel:liv}}}:body),signal:c.signal});
  if(!r.ok){const e=errG(r,await r.json().catch(()=>null));e.stato=r.status;throw e}
  const rd=r.body.getReader(),dec=new TextDecoder();for(;;){const{done,value}=await rd.read();if(done)break;attesa(30000);const s=dec.decode(value,{stream:true});tutto+=s;buf+=s;const l=buf.split(/\r?\n/);buf=l.pop();l.forEach(riga)}
  if(buf)riga(buf);if(!righe){try{[].concat(JSON.parse(tutto)).forEach(pezzo)}catch{}}
  return{txt,fine:fine||'INTERROTTA'}
 }catch(e){if(txt.includes('\n')&&!e.stato)return{txt:txt.slice(0,txt.lastIndexOf('\n')+1),fine:'INTERROTTA'};
  if(motivo==='tempo'||e.name==='AbortError'){const x=Error('Google non risponde');x.lento=true;throw x}if(e instanceof TypeError)throw Error('Collegamento caduto: controlla internet e riprova.');throw e}finally{clearTimeout(t)}}
async function visione(d,testo,{prec=false,su=()=>{},cambio=()=>{}}={}){const body={contents:[{role:'user',parts:[{text:testo},...(d?[{inline_data:{mime_type:'image/jpeg',data:d.split(',')[1]}}]:[])]}]},t0=Date.now();let err,blocco;
 try{blocco=await navigator.wakeLock?.request('screen')}catch{}
 try{let n=0;for(const[mo,liv]of prec?PRECISI:VELOCI){if(n++)cambio(n);try{let x;try{x=await flussoG(mo,liv,body,su)}catch(e){if(e.stato!==400||/chiave/i.test(e.message))throw e;x=await flussoG(mo,'',body,su)}
    if(x.txt.trim())return{...x,mo};err=Error(x.fine==='BLOCCO'||x.fine==='SAFETY'?'Google ha bloccato questa foto. Prova con un’altra.':'Risposta vuota da Google. Riprova.')}
   catch(e){err=e;if(!e.lento&&![404,429].includes(e.stato)&&!(e.stato>=500))throw e}}
  if(err.lento)throw Error(`Google non ha risposto in ${Math.round((Date.now()-t0)/1000)} secondi, con ${n} modelli provati. Riprova più tardi.`);throw err}
 finally{blocco?.release?.().catch(()=>{})}}
async function riduci(f,lato=2200){const u=URL.createObjectURL(f);try{const i=new Image();i.src=u;await i.decode();const k=Math.min(1,lato/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.84)}finally{URL.revokeObjectURL(u)}}
// una riga di Gemini: ogni campo si riconosce da com'è fatto, perché a volte ne manca uno o ce n'è uno in più
const LIN=/^(I|E|G|A|italiano|inglese|giapponese|altra)$/i,ESA=/^#[0-9a-f]{6}$/i,NUMG=/^\d{1,2}(\s*[,;]\s*\d{1,2})*$/,UNN=/^\d+([.,]\d+)?$/;
function rigaLibro(l){const c=l.split('|').map(x=>x.trim().replace(/^["'`*]+|["'`*]+$/g,'').trim());if(c.length&&!c[0]&&/^\d+$/.test(c[1]||''))c.shift();if(c.length<6||!/^\d+$/.test(c[0]))return null;
 // generi seguiti da lingua o colore: prima ci sono titolo, autore e cognome
 const gi=c.findIndex((x,i)=>i>1&&(NUMG.test(x)||!x)&&(LIN.test(c[i+1]||'')||ESA.test(c[i+1]||'')||!c[i+1]&&ESA.test(c[i+2]||'')));
 if(gi<0)return{r:c[0],t:c[1],a:/\p{L}{2}/u.test(c[2]||'')&&!LIN.test(c[2])?c[2]:'',s:'',g:[],lg:'?',ok:false,box:riqu(c)};
 const f=c.slice(1,gi),n=f.length,a=n>2?f[n-2]:n===2?f[1]:'',o={r:c[0],t:(n>2?f.slice(0,n-2):f.slice(0,1)).join(' ').trim(),a,s:n>2?f[n-1]:cog(a),g:(c[gi].match(/\d+/g)||[]).map(x=>GEN[x-1]).filter(Boolean),lg:LIN.test(c[gi+1])?{i:'I',e:'E',g:'G',a:'A'}[/^ingl/i.test(c[gi+1])?'e':c[gi+1][0].toLowerCase()]:'?'};
 let x=c.slice(gi+1);if(LIN.test(x[0])||!x[0])x=x.slice(1);o.bg=x.find(y=>ESA.test(y));x=x.filter(y=>!ESA.test(y));o.box=riqu(x);
 if(x.length>=5&&x.slice(-4).every(y=>UNN.test(y)))x=x.slice(0,-4);const nu=x.filter(y=>UNN.test(y)),no=x.find(y=>/^(no|false|falso)$/i.test(y));o.w=nu.find(y=>+y>1);const ce=nu.filter(y=>y==='0'||y==='1').at(-1);o.ok=ce!=='0'&&!no;o.ed=x.find(y=>/\p{L}{2}/u.test(y)&&!/^(no|s[iì]|true|false|vero|falso|vuoto|null|n\/?a)$/i.test(y)&&!/\d+\D+\d+\D+\d+/.test(y))||'';return o}
function riqu(c){const ok=v=>v.length===4&&v.every(x=>x<=1000)&&v[2]-v[0]>8&&v[3]-v[1]>3?v:null;for(const y of[...c].reverse()){const v=(y.match(/\d+(\.\d+)?/g)||[]).map(Number);if(v.length===4&&!ESA.test(y)&&!/\p{L}{4}/u.test(y)){const q=ok(v);if(q)return q}}const z=c.filter(Boolean).slice(-4);return c.length>=5&&z.every(y=>UNN.test(y))?ok(z.map(Number)):null}
function pulisci(txt){const hex=(v,d)=>/^#[0-9a-f]{6}$/i.test(v)?v:d,num=(v,a,b,d)=>Number.isFinite(+v)&&+v>0?Math.min(b,Math.max(a,+v)):d,out=[];
 for(const l of txt.split('\n')){const o=rigaLibro(l);if(!o)continue;const t0=o.t.replace(/\s*_+\s*/g,': ').slice(0,200),t=o.ok?stile(t0,o.lg==='E'):t0;if(!t)continue;const bg=hex(o.bg,COL[out.length%COL.length]),box=o.box;
  out.push({r:Math.round(num(o.r,1,12,1)),t,a:o.a.slice(0,120),s:o.s||cog(o.a),...setG({},o.ok?conL(o.g):[]),...(o.ed?{ed:o.ed.slice(0,60)}:{}),...(box?{box}:{}),l:{I:'Italiano',E:'Inglese',G:'Giapponese',A:'Altra'}[o.lg]||'?',bg,fg:chiaro(bg)?'#17181a':'#ffffff',w:Math.round(num(o.w,14,140,box?Math.min(140,Math.max(14,box[3]-box[1])):35)*1.512),h:80+[...t].reduce((a,x)=>a+x.charCodeAt(0),0)%13,ok:o.ok})}
 if(out.length)return out;
 for(const m of txt.match(/\{[^{}]*\}/g)||[]){let o;try{o=JSON.parse(m)}catch{continue}const t=String(o.t??'').trim().slice(0,200);if(!t)continue;const a=String(o.a??'').trim().slice(0,120),ok=o.ok!==false,bg=hex(o.bg,COL[out.length%COL.length]);
  out.push({r:Math.round(num(o.r,1,12,1)),t,a,s:String(o.s??'').trim()||cog(a),g:ok&&(GEN.includes(o.g)||VEC[o.g])?o.g:Q,l:['Italiano','Inglese','Giapponese','Altra'].includes(o.l)?o.l:'?',bg,fg:hex(o.fg,chiaro(bg)?'#17181a':'#ffffff'),w:Math.round(num(o.w,14,140,35)*1.512),h:Math.round(num(o.h,60,100,86)),ok})}
 return out}
let boz=null,foto=null,prima=null;try{boz=JSON.parse(leggiLS(KB));if(boz&&!st.mobili.some(m=>m.id===boz.m))boz=null}catch{}
function abbina(){const usati=new Set();for(const b of boz.x)b.id=null;for(const f of[uguale,stesso,rovinato,quasi])for(const b of boz.x){if(b.id)continue;const i=all().find(i=>!usati.has(i)&&f(B(i),b));if(i){b.id=i;usati.add(i)}}
 const mo=st.mobili.find(m=>m.id===boz.m);for(const b of boz.x){const t=bersaglio(mo,boz.k,b.r),gia=t.nuovo?[]:mo.rip[ki(mo,t.c,t.r)];b.rip=!boz.sost&&!b.ok&&!b.id&&gia.some(i=>B(i).g===Q);b.si=!b.rip}}
let legge=false,avanza='';function pallino(){const e=document.querySelector('[data-v=C]');e.dataset.dot=legge?'l':boz?'p':'';e.setAttribute('aria-label','Casa'+(legge?', foto in lettura':boz?', elenco da salvare':''));if(view==='C')avvisiCasa()}
let nsel=1; // caselle scelte: #fr è la prima, nsel quante in giù nella stessa colonna
function ripFoto(){const v=$('fr').value||cur+'|0';$('fr').innerHTML=st.mobili.flatMap(m=>m.rip.map((x,k)=>`<option value="${esc(m.id)}|${k}"></option>`)).join('');$('fr').value=v;if(!$('fr').value){$('fr').selectedIndex=0;nsel=1}$('nokey').hidden=!!chiave();const[i,k0]=$('fr').value.split('|'),k=+k0,m=st.mobili.find(x=>x.id===i),o=cr(m,k);nsel=Math.min(nsel,m.col[o.c]-o.r);
 const ks=Array.from({length:nsel},(_,j)=>k+j),gia=ks.reduce((a,j)=>a+m.rip[j].length,0);
 $('fmo').hidden=st.mobili.length<2;$('fmo').innerHTML=st.mobili.map(x=>`<button type="button" data-fm="${esc(x.id)}" aria-pressed="${x===m}">${esc(x.nome)}</button>`).join('');$('fdi').innerHTML=disegno(m,{tap:'fc',on:ks,num:true,h:Math.max(120,Math.max(...m.col)*48)});
 $('fsc').textContent=posto({m,k})+(nsel>1?` e ${nsel===2?'quello sotto':'i '+(nsel-1)+' sotto'}: ${nsel} ripiani in una foto.`:'.');$('fgl').hidden=!gia;$('fgn').textContent=`${nsel>1?'Qui ci':'Ci'} sono già ${gia===1?'1 libro':gia+' libri'}`;if(!gia)$('fg').value='a'}
function scegli(i,k){const[a,b]=$('fr').value.split('|'),m=st.mobili.find(x=>x.id===i),p=+b;
 if(i===a){const x=cr(m,k),y=cr(m,p);if(x.c===y.c&&k===p+nsel)nsel++;else if(x.c===y.c&&k===p-1){nsel++;$('fr').value=i+'|'+k}else{$('fr').value=i+'|'+k;nsel=1}}else{$('fr').value=i+'|'+k;nsel=1}ripFoto()}
$('fdi').onclick=e=>{const b=e.target.closest('[data-fc]');if(b){const[i,k]=b.dataset.fc.split('|');scegli(i,+k)}};$('fmo').onclick=e=>{const i=e.target.dataset.fm;if(i){$('fr').value=i+'|0';nsel=1;ripFoto()}};
$('find').onclick=()=>go('C');
// ripiano r della foto, contato in giù dalla casella scelta dentro la stessa colonna
function bersaglio(m,k,r){const o=cr(m,k),y=o.r+r-1;return{c:o.c,r:y,nuovo:y>=m.col[o.c]}}
$('scatta').onclick=()=>chiave()?$('f1').click():vaiChiave();$('scegli').onclick=()=>chiave()?$('f2').click():vaiChiave();
function vaiChiave(){go('M');$('ksez').scrollIntoView();toast('Prima serve la chiave Gemini')}$('nokey').onclick=vaiChiave;
$('f1').onchange=$('f2').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const E=$('fes'),[m,k]=$('fr').value.split('|'),nr=nsel,piu=nr>1,sost=$('fg').value==='s',t0=Date.now();
 if(boz)return E.innerHTML='<div class="note"><b>Hai già una lettura da salvare</b>Salvala o scartala qui sotto, poi rifai la foto.</div>';
 avanza='';$('scatta').disabled=$('scegli').disabled=true;legge=true;pallino();E.innerHTML='<div class="note"><b>Leggo i dorsi…</b><span id="sec">Può volerci anche un minuto. Puoi girare nell’app, ma non chiuderla.</span></div>';const ti=setInterval(()=>{const s=$('sec');if(s)s.textContent=`${avanza}${Math.round((Date.now()-t0)/1000)} secondi. Puoi girare nell’app, ma non chiuderla.`},1000);
 try{const d=await riduci(f,piu?2800:2200).catch(()=>{throw Error('Foto non apribile. Prova con un’altra.')});foto=d;const{txt,fine}=await visione(d,consegna(piu,nr),{prec:$('fv').value==='p',su:t=>{const n=(t.match(/\n/g)||[]).length,ul=t.split('\n').at(-2)?.split('|')[1];avanza=n?`${n===1?'1 libro letto':n+' libri letti'}${ul?': '+ul:''}. `:''},cambio:n=>avanza=`Il primo tentativo non va, provo il modello ${n}. `}),letti=pulisci(txt);if(!piu)letti.forEach(b=>b.r=1);const x=letti.filter(b=>b.r<=nr);
  if(!x.length)throw Error('Nessun libro riconosciuto. Avvicinati a un solo ripiano, con più luce.');
  if(!st.mobili.some(o=>o.id===m&&o.rip.length>+k))throw Error('Il mobile scelto non c’è più.');
  const tronca=fine!=='STOP';await ritagliaTutti(d,x);x.forEach(letAut);boz={m,k:+k,x,n:nr,fuori:letti.length-x.length,sost:sost&&!tronca,volevaSost:sost,sec:Math.round((Date.now()-t0)/1000),tronca};abbina();prima=null;E.innerHTML='';rivedi();if(view!=='R')toast(`Foto letta: ${x.length===1?'1 libro':x.length+' libri'} da controllare. Tocca per vedere`,()=>go('R'))
 }catch(x){E.innerHTML=`<div class="note"><b>Foto non letta</b>${esc(x.message)}</div>`;if(view!=='R')toast('Foto non letta. Tocca per vedere',()=>go('R'))}finally{legge=false;pallino();clearInterval(ti);$('scatta').disabled=$('scegli').disabled=false}};
/* chiave */
$('kcp').onclick=async()=>{try{await navigator.clipboard.writeText($('kin0').value);toast('Copiato: incollalo nella barra di Safari')}catch{$('kin0').focus();$('kin0').setSelectionRange(0,99);toast('Tieni premuto sull’indirizzo e scegli Copia')}};
function vediChiave(){const k=chiave();$('kst').textContent=k?'Chiave salvata su questo telefono, finisce con '+k.slice(-4)+'.':'Nessuna chiave salvata.';$('kno').hidden=$('kpr').hidden=!k}
$('kf').onsubmit=e=>{e.preventDefault();const k=$('kin').value.trim();if(!/^[\w.\-]{20,}$/.test(k))return toast('Non sembra una chiave: copiala intera');if(!scriviLS(KG,k))return toast('Chiave non salvata: memoria bloccata');$('kin').value='';$('kin').blur();$('kre').innerHTML='';vediChiave();toast('Chiave salvata')};
$('kno').onclick=()=>{scriviLS(KG,null);$('kre').innerHTML='';vediChiave();toast('Chiave tolta')};
$('kpr').onclick=async()=>{$('kre').innerHTML='<div class="note">Provo…</div>';try{const j=await gem('models?pageSize=1000',null,15000),f=(j.models||[]).map(m=>m.name.replace('models/','')),ok=VELOCI.map(x=>x[0]).filter(m=>f.includes(m)).join(', ');$('kre').innerHTML=`<div class="note"><b>Chiave valida</b>${ok?'Modelli disponibili: '+esc(ok):'Nessuno dei modelli previsti è nell’elenco.'}</div>`}catch(e){$('kre').innerHTML=`<div class="note"><b>Non funziona</b>${esc(e.message)}</div>`}};

/* ---------- casa ---------- */
function casa(){avvisiCasa();const ve=st.mobili.filter(m=>!provv(m)),c=ve.flatMap(m=>m.rip.map((x,k)=>x.length||m.vuoti[k])),f=c.filter(Boolean).length,g={};ve.forEach(m=>(g[m.stanza||'Stanza da indicare']??=[]).push(m));
 $('cst').textContent=ve.length?`Prima disegni il mobile, poi riempi le caselle. ${f} fatte su ${c.length}.`:'Nessun mobile. Comincia disegnando il primo.';$('svtutto').hidden=!all().length&&!ve.length;
 $('cl').innerHTML=Object.entries(g).map(([s,x])=>`<h2>${esc(s)}</h2>`+x.map(m=>`<div class="card"><div class="tt"><b>${esc(m.nome)}</b></div>${disegno(m,{tap:'ca',h:Math.max(150,Math.max(...m.col)*56),num:true})}<div class="tre"><button data-rie="${esc(m.id)}" class="main">Riempi</button><button data-mod="${esc(m.id)}">Disegno</button><button data-svu="${esc(m.id)}" ${m.rip.some(r=>r.length)?'':'disabled'}>Svuota</button></div></div>`).join('')).join('')}
function riempi(m,k){ripFoto();$('fr').value=m.id+'|'+k;nsel=1;go('R')}
let ck=null;$('cl').onclick=e=>{const d=e.target.dataset;if(d.rie){const m=st.mobili.find(m=>m.id===d.rie),k=m.rip.findIndex((x,k)=>!x.length&&!m.vuoti[k]);return riempi(m,Math.max(0,k))}if(d.svu)return apriSvuota({m:st.mobili.find(m=>m.id===d.svu)});const a=e.target.closest('[data-mod]'),b=e.target.closest('[data-ca]');if(a)return editor(st.mobili.find(m=>m.id===a.dataset.mod));if(!b)return;const[i,k]=b.dataset.ca.split('|');ck={m:st.mobili.find(m=>m.id===i),k:+k,n:0};
 const x=ck.m.rip[ck.k];$('kh').textContent=posto(ck);$('kp').textContent=x.length?`${ck.m.nome}. ${x.length} libri.`:ck.m.nome+(ck.m.vuoti[ck.k]?'. Segnata come vuota.':'. Da riempire.');
 $('ksv').hidden=!x.length;$('kve').hidden=!x.length;$('kvu').hidden=!!x.length;$('kvu').textContent=ck.m.vuoti[ck.k]?'Non è vuota':'Segna come vuota';$('kmo').hidden=!x.length;
 $('kta').innerHTML='<option value="">Scegli la casella</option>'+st.mobili.flatMap(m=>m.rip.map((r,k)=>m===ck.m&&k===ck.k?'':`<option value="${esc(m.id)}|${k}">${esc(posto({m,k}))} (${r.length||'vuota'})</option>`)).join('');$('dk').showModal()};
$('kch').onclick=()=>$('dk').close();
$('kfo').onclick=()=>{$('dk').close();riempi(ck.m,ck.k)};
$('ksv').onclick=()=>{$('dk').close();apriSvuota(ck)};
$('kve').onclick=()=>{$('dk').close();clear();mode='now';cur=ck.m.id;go('S');vaiRip(ck.k)};
$('kvu').onclick=()=>{ck.m.vuoti[ck.k]=!ck.m.vuoti[ck.k];save();$('dk').close();casa()};
$('kta').onchange=()=>{const v=$('kta').value;if(!v)return;const[i,k]=v.split('|'),m=st.mobili.find(m=>m.id===i),a=ck.m.rip[ck.k];ck.m.rip[ck.k]=m.rip[k];m.rip[k]=a;st.old=null;save();$('dk').close();casa();toast(ck.m.rip[ck.k].length?'Contenuti scambiati':'Libri spostati')};
function vaiRip(k){document.querySelector(`[data-rip="${k}"]`)?.scrollIntoView({block:'center'})}
/* modifica del mobile: bozza a colonne */
let be=null;
function ridisegna_(m,cols){ // tiene i libri nelle stesse caselle; quelli senza casella vanno assegnati
 const orf=[];m.rip.forEach((x,k)=>{const{c,r}=cr(m,k);if(cols[c]&&r<cols[c].rip.length){cols[c].rip[r]=[...x];cols[c].vuoti[r]=m.vuoti[k]}else if(x.length)orf.push({nome:cella(m,k),ids:[...x],dest:''})});return orf}
function editor(m,nuovo){be=nuovo?.orf?{id:m.id,nome:nuovo.nome,stanza:nuovo.stanza,cols:nuovo.cols,orf:nuovo.orf}:nuovo?{id:null,nome:nuovo.nome||'',stanza:nuovo.stanza||'',cols:nuovo.cols}:{id:m.id,nome:m.nome,stanza:m.stanza,cols:m.col.map((n,c)=>({lar:m.lar[c],rip:Array.from({length:n},(_,r)=>m.rip[ki(m,c,r)]),vuoti:Array.from({length:n},(_,r)=>m.vuoti[ki(m,c,r)])}))};
 $('eh').textContent=be.id?'Disegno del mobile':'Nuovo mobile';$('erd').hidden=!be.id;$('es').value=be.stanza;$('en').value=be.nome;$('eimg').hidden=!nuovo?.img;if(nuovo?.img)$('eimg').src=nuovo.img;$('enote').hidden=!nuovo?.img;$('edel').hidden=!be.id||st.mobili.length<2||be.orf?.length||be.cols.some(c=>c.rip.some(r=>r.length));$('edel').dataset.si='';$('edel').textContent='Elimina mobile';disEd();$('dm').showModal();$('dm').scrollTop=0}
const daBozza=()=>({id:be.id||'nuovo',nome:$('en').value.trim(),stanza:$('es').value.trim(),col:be.cols.map(c=>c.rip.length),lar:be.cols.map(c=>c.lar),rip:be.cols.flatMap(c=>c.rip),vuoti:be.cols.flatMap(c=>c.vuoti)});
function disEd(){const m=daBozza();$('edis').innerHTML=disegno(m,{h:Math.max(140,Math.max(...m.col)*38),num:true});disOrf();const N=be.cols.length,ult=be.cols[N-1].rip.some(r=>r.length);
 $('ecol').innerHTML=`<div class="st"><span>Colonne</span><button type="button" data-o="c-" ${N<2||ult?'disabled':''} aria-label="Una colonna in meno">−</button><b>${N}</b><button type="button" data-o="c+" ${N>9?'disabled':''} aria-label="Una colonna in più">+</button></div>`+be.cols.map((c,i)=>`<div class="st"><span>${N>1?'Ripiani colonna '+(i+1):'Ripiani'}</span><button type="button" data-o="r-" data-c="${i}" ${c.rip.length<2||c.rip.at(-1).length?'disabled':''} aria-label="Un ripiano in meno">−</button><b>${c.rip.length}</b><button type="button" data-o="r+" data-c="${i}" ${c.rip.length>11?'disabled':''} aria-label="Un ripiano in più">+</button></div>${N>1?`<div class="st"><span>Larghezza</span><select data-l="${i}" id="la${i}" aria-label="Larghezza colonna ${i+1}"><option value=".6">Stretta</option><option value="1">Normale</option><option value="1.6">Larga</option></select></div>`:''}`).join('');
 be.cols.forEach((c,i)=>{const s=$('la'+i);if(s)s.value=c.lar<.8?'.6':c.lar>1.3?'1.6':'1'})}
function disOrf(){$('eor').innerHTML=(be.orf||[]).map((o,j)=>{if(o.dest){const[c,r]=o.dest.split('|');if(!be.cols[c]?.rip[r])o.dest=''}
  return`<label>${esc(o.nome)} non c’è più: dove metto i suoi ${o.ids.length} libri?<select data-orf="${j}" required><option value="">Scegli la casella</option>${be.cols.map((c,ci)=>c.rip.map((x,ri)=>`<option value="${ci}|${ri}" ${o.dest===ci+'|'+ri?'selected':''}>${be.cols.length>1?'Colonna '+(ci+1)+', r':'R'}ipiano ${ri+1} (${x.length||'vuoto'})</option>`).join('')).join('')}</select></label>`}).join('')}
$('eor').onchange=e=>{const j=e.target.dataset.orf;if(j!=null)be.orf[j].dest=e.target.value};
$('ecol').onclick=e=>{const{o,c}=e.target.dataset;if(!o)return;if(o==='c+'){const u=be.cols.at(-1);be.cols.push({lar:1,rip:u.rip.map(()=>[]),vuoti:u.rip.map(()=>false)})}if(o==='c-')be.cols.pop();if(o==='r+'){be.cols[c].rip.push([]);be.cols[c].vuoti.push(false)}if(o==='r-'){be.cols[c].rip.pop();be.cols[c].vuoti.pop()}disEd()};
$('ecol').onchange=e=>{const i=e.target.dataset.l;if(i!=null){be.cols[i].lar=+e.target.value;disEd()}};
$('ech').onclick=()=>$('dm').close();
$('ef').onsubmit=e=>{e.preventDefault();for(const o of be.orf||[]){const[c,r]=o.dest.split('|');be.cols[c].rip[r]=[...be.cols[c].rip[r],...o.ids]}const x=daBozza();if(be.id)x.provv=false;x.nome||='Mobile '+(st.mobili.filter(m=>!provv(m)).length+(be.id?0:1));if(be.id)Object.assign(st.mobili.find(m=>m.id===be.id),x);else{x.id='m'+Date.now().toString(36);st.mobili=st.mobili.filter(m=>!provv(m));st.mobili.push(x);if(!st.mobili.some(m=>m.id===cur))cur=x.id}st.old=null;save();clear();$('dm').close();refresh();toast('Mobile salvato')};
$('edel').onclick=()=>{const b=$('edel');if(!b.dataset.si){b.dataset.si=1;b.textContent='Tocca ancora per eliminare';return}st.mobili=st.mobili.filter(m=>m.id!==be.id);if(cur===be.id)cur=st.mobili[0].id;st.old=null;save();$('dm').close();refresh()};
const colVuote=(n,r)=>Array.from({length:n},()=>({lar:1,rip:Array.from({length:r},()=>[]),vuoti:Array(r).fill(false)}));
$('cman').onclick=()=>editor(null,{cols:colVuote(1,5)});
$('inv').onclick=()=>editor(mob());
/* forma da una foto */
const FORMA=`Questa è la foto di un mobile o di una parete con libri. Descrivine solo la struttura, non i libri.
Colonna = parte del mobile separata dalle altre da un fianco, da un montante che interrompe i ripiani, o da un mobile accostato. Se i ripiani passano continui dietro montanti sottili, è una colonna sola.
Ripiano = ogni piano su cui si possono appoggiare libri, compresi quelli vuoti, il più basso e la cima del mobile se è usata. Conta solo ciò che vedi, non inventare parti fuori dalla foto.
Rispondi SOLO con JSON: {"colonne":[{"ripiani":numero,"larghezza":millesimi della larghezza della foto}],"tagliato":true se il mobile continua fuori dalla foto, altrimenti false}. Colonne da sinistra a destra.`;
let rid=null;$('cfo').onclick=()=>{rid=null;chiave()?$('f3').click():vaiChiave()};
$('erd').onclick=()=>{rid={id:be.id,nome:$('en').value,stanza:$('es').value};$('dm').close();chiave()?$('f3').click():vaiChiave()};
$('f3').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const E=$('ces'),ri=rid;rid=null;$('cfo').disabled=true;if(view!=='C')go('C');E.innerHTML='<div class="note"><b>Guardo la forma del mobile…</b>Leggo solo il disegno, non i libri. Lascia aperta l’app.</div>';E.scrollIntoView({block:'center'});
 try{const d=await riduci(f,1800).catch(()=>{throw Error('Foto non apribile. Prova con un’altra.')}),{txt}=await visione(d,FORMA);let j;try{j=JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1))}catch{}
  const x=(Array.isArray(j?.colonne)?j.colonne:[]).slice(0,10).map(c=>({r:Math.min(12,Math.max(1,Math.round(+c?.ripiani)||1)),w:+c?.larghezza>0?+c.larghezza:0}));if(!x.length)throw Error('Forma non riconosciuta. Disegnala a mano.');
  const md=x.reduce((a,c)=>a+c.w,0)/x.length;const cols=x.map(c=>({...colVuote(1,c.r)[0],lar:md&&c.w?(c.w/md<.8?.6:c.w/md>1.3?1.6:1):1}));E.innerHTML='';$('enote').textContent='Proposta letta dalla foto: confrontala e correggi con − e +.'+(j.tagliato===true?' Il mobile sembra continuare fuori dalla foto.':'');const gm=ri&&st.mobili.find(m=>m.id===ri.id);if(gm)editor(gm,{cols,img:d,nome:ri.nome,stanza:ri.stanza,orf:ridisegna_(gm,cols)});else editor(null,{cols,img:d})
 }catch(x){E.innerHTML=`<div class="note"><b>Foto non letta</b>${esc(x.message)}</div>`}finally{$('cfo').disabled=false}};

/* ---------- trova: mobile intero, solo il libro cercato a colori ---------- */
let tz=false,tid=null;
function trovaLibro(i){tid=i;tz=false;if($('dv').open)$('dv').close();disTrova();if(!$('dtr').open)$('dtr').showModal()}
function disTrova(){const b=B(tid),w=where(tid),m=w.m,gr=['#d3d5d9','#c3c6cb','#dcdee1','#cbced3'];$('trt').textContent=b.t;$('tra').textContent=b.a||'';$('trp').textContent=posto(w)+lato(w);$('trn').textContent=`${w.n+1}° da sinistra, ${near(tid)}`;
 $('trz').textContent=tz?'Mobile intero':'Ingrandisci il ripiano';const D=$('trd');
 if(tz){D.innerHTML=`<div class="books tz">${m.rip[w.k].map((i,j)=>{const o=B(i),s=i===tid;return`<div class="sp${s?' luce':''}" style="width:${Math.max(26,o.w*.52)}px;height:${o.h*2}px;${s?asp(i)?`background:url('${IMG['d:'+i]}') center/100% 100%`:`background:${esc(o.bg)};color:${esc(o.fg)}`:`background:${gr[j%4]};color:#6d7076`}"><b>${s&&asp(i)?'':esc(o.t)}</b></div>`}).join('')}</div><div class="board"><div class="in"><span>${cella(m,w.k)}</span><span></span></div></div>`;const e=D.querySelector('.luce'),c=e.parentElement;c.scrollLeft=e.offsetLeft-c.offsetLeft-c.clientWidth/2+e.offsetWidth/2;return}
 D.innerHTML=`<div class="mob tg" role="img" aria-label="${esc(m.nome+': '+posto(w)+lato(w))}">${m.col.map((n,c)=>`<div class="co" style="flex:${m.lar[c]} 1 0">${Array.from({length:n},(_,r)=>{const k=ki(m,c,r),x=m.rip[k],T=Math.max(W(x),1100),q=k===w.k;return`<div class="ce${q?' qui':''}"${q?' id="trq"':''}>${x.map((i,j)=>i===tid?`<i class="luce" style="width:${(B(i).w/T*100).toFixed(2)}%;background:${esc(B(i).bg)}"></i>`:`<i style="width:${(B(i).w/T*100).toFixed(2)}%;height:${Math.round(B(i).h*.8)}%;background:${gr[j%4]}"></i>`).join('')}</div>`}).join('')}</div>`).join('')}</div>`;
 $('trq').onclick=()=>{tz=true;disTrova()}}
$('trz').onclick=()=>{tz=!tz;disTrova()};$('trx').onclick=()=>$('dtr').close();$('vtr').onclick=()=>trovaLibro(vd);

/* ---------- elenco di un ripiano: trascina, elimina, aggiungi ---------- */
let lm='t',rs=null,qui=null,nuovoId=null; // qui: ripiano scelto per il prossimo libro
function elenco(){document.querySelectorAll('[data-lm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lm===lm));$('etu').hidden=lm!=='t';$('eri').hidden=lm!=='r';const nt=daFare().length;$('btt').hidden=!nt;$('btt').textContent=`Sistema i titoli in maiuscolo (${nt})`;{const a=daGen().length,c=senzaCop().length;$('btg').hidden=!a;$('btg').textContent=`Proponi i generi (${a})`;$('btc').hidden=!c;$('btc').textContent=`Scegli le copertine (${c})`}$('g').textContent=gf.length?gf.join(gtutti?' + ':', '):'Tutti i generi';lm==='t'?list():ripiano()}
$('lmo').onclick=e=>{const v=e.target.dataset.lm;if(v){lm=v;nuovoId=null;elenco()}};
function ripiano(){let m=rs&&st.mobili.find(m=>m.id===rs.m);if(!m||rs.k>=m.rip.length){m=mob();rs={m:m.id,k:Math.max(0,m.rip.findIndex(r=>r.length))}}const k=rs.k,x=m.rip[k];
 $('rmo').hidden=st.mobili.length<2;$('rmo').innerHTML=st.mobili.map(o=>`<button data-rm="${esc(o.id)}" aria-pressed="${o===m}">${esc(o.nome)}</button>`).join('');
 $('rdi').innerHTML=disegno(m,{tap:'rc',on:[k],num:true,h:Math.max(110,Math.max(...m.col)*44)});$('rti').textContent=posto({m,k});$('rnu').textContent=x.length?`${x.length===1?'1 libro':x.length+' libri'}, da sinistra a destra. Trascina dalla maniglia, scorri a sinistra per spostare o eliminare.`:'Nessun libro qui.';
 $('rl').innerHTML=x.map((i,j)=>`<div class="rr${i===nuovoId?' nu':''}" data-r="${esc(i)}"><div class="rs"><span class="rn">${j+1}</span><button class="it" data-b="${esc(i)}">${mini(i)}<span><b>${esc(B(i).t)}</b><span class="small">${esc(B(i).a||'Autore da scrivere')}</span></span></button><button class="ma" aria-label="Sposta ${esc(B(i).t)}, posizione ${j+1}. Usa le frecce su e giù"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14M5 12h14M5 16h14"/></svg></button></div></div>`).join('')}
const rdove=()=>{const m=st.mobili.find(m=>m.id===rs.m);return{m,k:rs.k,x:m.rip[rs.k]}};
$('rmo').onclick=e=>{const i=e.target.dataset.rm;if(i){const m=st.mobili.find(m=>m.id===i);rs={m:i,k:Math.max(0,m.rip.findIndex(r=>r.length))};nuovoId=null;$('les').innerHTML='';ripiano()}};
$('rdi').onclick=e=>{const b=e.target.closest('[data-rc]');if(b){const[m,k]=b.dataset.rc.split('|');rs={m,k:+k};nuovoId=null;$('les').innerHTML='';ripiano()}};
function ordina(){const{m,k}=rdove(),o=[...$('rl').children].map(r=>r.dataset.r);if(o.join()===m.rip[k].join())return;m.rip[k]=o;st.old=null;save();const y=SC.scrollTop;ripiano();SC.scrollTo(0,y)}
const ridE=()=>{const y=SC.scrollTop;view==='E'?elenco():refresh();SC.scrollTo(0,y)};
function togli(id){const w=where(id),b=B(id);w.m.rip[w.k].splice(w.n,1);delete st.libri[id];st.old=null;save();ridE();
 toast(`Tolto «${b.t}».`,null,[['Annulla',()=>{if(B(id)||!st.mobili.includes(w.m)||!w.m.rip[w.k])return;st.libri[id]=b;w.m.rip[w.k].splice(Math.min(w.n,w.m.rip[w.k].length),0,id);save();ridE()}]])}
/* sposta: tutte le librerie disegnate, si tocca il ripiano */
let sid=null;
function apriSposta(id){sid=id;const w=where(id),g={};st.mobili.filter(m=>!provv(m)||m===w.m).forEach(m=>(g[m.stanza||'Stanza da indicare']??=[]).push(m));$('sdt').textContent=`Sposta «${B(id).t}»`;$('sdp').textContent='Ora: '+posto(w)+'. Tocca il ripiano dove metterlo.';
 $('sdl').innerHTML=Object.entries(g).map(([s,x])=>`<h3>${esc(s)}</h3>`+x.map(m=>`<p style="margin:0;font-weight:500">${esc(m.nome)}</p>${disegno(m,{tap:'sd',num:true,h:Math.max(120,Math.max(...m.col)*50),on:m===w.m?[w.k]:[],qui:m===w.m?w.k:-1})}`).join('')).join('');$('dsd').showModal();$('dsd').scrollTop=0}
$('sdx').onclick=()=>$('dsd').close();
$('sdl').onclick=e=>{const c=e.target.closest('[data-sd]');if(!c)return;const[mi,k]=c.dataset.sd.split('|'),m=st.mobili.find(x=>x.id===mi),i=sid,a=where(i);if(a.m===m&&a.k===+k)return toast('È già su questo ripiano');
 a.m.rip[a.k].splice(a.n,1);m.rip[+k].push(i);st.old=null;save();$('dsd').close();clear();const ag=()=>{if($('dv').open)dettagli(i);ridE()};ag();
 toast('Spostato: '+posto(where(i)).toLowerCase()+', in fondo.',null,[['Annulla',()=>{const q=where(i);if(!q||!st.mobili.includes(a.m)||!a.m.rip[a.k])return;q.m.rip[q.k].splice(q.n,1);a.m.rip[a.k].splice(Math.min(a.n,a.m.rip[a.k].length),0,i);save();ag()}],
  ['Vai al ripiano',()=>{const q=where(i);if(!q)return;if($('dv').open)$('dv').close();lm='r';rs={m:q.m.id,k:q.k};nuovoId=i;go('E');document.querySelector('.rr.nu')?.scrollIntoView({block:'center'})}]])};
/* gesti: trascina dalla maniglia, scorri a sinistra per aprire Sposta ed Elimina */
const AP=176;let aperta=null;
function chiudiRiga(){if(!aperta)return;const r=aperta;aperta=null;r.firstElementChild.style.transform='';clearTimeout(r.tm);r.tm=setTimeout(()=>{if(r!==aperta){r.querySelector('.az')?.remove();r.classList.remove('sw')}},210)}
document.addEventListener('pointerdown',e=>{if(aperta&&!aperta.contains(e.target))chiudiRiga()},true);
function gesti(L,{ord=ordina,swipe=true}={}){let g=null,fermo=false;
 L.addEventListener('pointerdown',e=>{if(g||e.button||e.target.closest('.az'))return;const r=e.target.closest('.rr');if(!r)return;const h=e.target.closest('.ma');g={r,id:e.pointerId,x:e.clientX,y:e.clientY,t:h?'d':'',b:r===aperta?-AP:0,dx:0};if(h){if(aperta)chiudiRiga();e.preventDefault();L.setPointerCapture(e.pointerId);g.off=e.clientY-r.getBoundingClientRect().top;g.cy=e.clientY;r.classList.add('su');gira()}});
 const metti=()=>{const r=g.r;r.style.transform='';const c=g.cy;let p=r.previousElementSibling,n=r.nextElementSibling;
  while(p&&!(p.matches('h2')&&!p.previousElementSibling)&&c<p.getBoundingClientRect().top+p.offsetHeight/2){L.insertBefore(r,p);p=r.previousElementSibling}
  while(n&&c>n.getBoundingClientRect().top+n.offsetHeight/2){L.insertBefore(n,r);n=r.nextElementSibling}
  r.style.transform=`translateY(${c-g.off-r.getBoundingClientRect().top}px)`;[...L.children].forEach((o,i)=>{const n=o.querySelector('.rn');if(n)n.textContent=i+1})};
 const gira=()=>{if(g?.t!=='d')return;const v=g.cy<90?-9:g.cy>innerHeight-150?9:0;if(v)SC.scrollBy(0,v);metti();requestAnimationFrame(gira)};
 L.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;if(g.t==='d'){g.cy=e.clientY;return}const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.t){if(!swipe||Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.3||!g.b&&dx>0)return;g.t='s';try{L.setPointerCapture(e.pointerId)}catch{}clearTimeout(g.r.tm);g.r.classList.add('sw','tira');if(!g.r.querySelector('.az'))g.r.insertAdjacentHTML('beforeend','<div class="az"><button data-az="s">Sposta</button><button data-az="e">Elimina</button></div>')}
  g.dx=Math.max(-AP-24,Math.min(0,g.b+dx));g.r.firstElementChild.style.transform=`translateX(${g.dx}px)`});
 const fine=e=>{if(!g||e.pointerId!==g.id)return;const o=g;g=null;if(o.t==='d'){o.r.style.transform='';o.r.classList.remove('su');ord();fermo=true}
  else if(o.t==='s'){fermo=true;o.r.classList.remove('tira');aperta=o.r;if(e.type==='pointerup'&&(o.b?o.dx<-AP*.75:o.dx<-AP*.3))o.r.firstElementChild.style.transform=`translateX(${-AP}px)`;else chiudiRiga()}
  else if(o.b){fermo=true;chiudiRiga()}setTimeout(()=>fermo=false,60)};
 L.addEventListener('pointerup',fine);L.addEventListener('pointercancel',fine);
 L.addEventListener('click',e=>{const a=e.target.closest('[data-az]');if(a){e.stopPropagation();const i=a.closest('.rr').dataset.r;if(a.dataset.az==='e'){aperta=null;togli(i)}else{chiudiRiga();apriSposta(i)}return}if(fermo){e.stopPropagation();e.preventDefault()}},true)}
gesti($('rl'));gesti($('list'));
$('rl').addEventListener('keydown',e=>{const h=e.target.closest('.ma'),d={ArrowUp:-1,ArrowDown:1}[e.key];if(!h||!d)return;e.preventDefault();const{m,k,x}=rdove(),i=h.closest('.rr').dataset.r,n=x.indexOf(i),t=n+d;if(t<0||t>=x.length)return;x.splice(n,1);x.splice(t,0,i);st.old=null;save();ripiano();$('rl').children[t].querySelector('.ma').focus()});
/* aggiungi qui */
function finito(id){nuovoId=id;rs={m:qui.m.id,k:qui.k};qui=null;lm='r';$('les').innerHTML='';$('esito').innerHTML='';go('E');document.querySelector('.rr.nu')?.scrollIntoView({block:'center'})}
const sceltaQui=()=>{const{m,k}=rdove();qui={m,k};nuovoId=null;$('les').innerHTML=''};
$('rma').onclick=()=>{sceltaQui();apri({})};$('rco').onclick=()=>{sceltaQui();go('A');$('scan').click()};$('rfo').onclick=()=>{sceltaQui();chiave()?$('f4').click():vaiChiave()};
$('fcop').onclick=()=>chiave()?$('f4').click():vaiChiave();
function bannerQui(){$('aqu').hidden=!qui&&!pb;$('aqx').textContent=pb?'Torna alla foto':'Torna al ripiano';if(pb)$('aqt').textContent='Il libro va nell’elenco della foto';if(qui)$('aqt').textContent='Il libro va in: '+posto(qui)}
$('aqx').onclick=()=>{if(pb){pb=null;return go('R')}qui=null;stopCam();lm='r';go('E')};
// x è il libro letto, id quello che somiglia già presente
function doppio(id,x,E,certo){const w=where(id);E.innerHTML=`<div class="note"><b>${certo?'Ce l’hai già':'Forse ce l’hai già'}: ${esc(B(id).t)}</b>${esc(posto(w))}, ${w.n+1}° da sinistra<div class="stack" style="margin-top:8px">${qui?'<button id="dsp" class="main">Spostalo nel ripiano scelto</button>':certo?'':'<button id="ds">È questo</button>'}<button id="dn">${certo?'È un’altra copia':'È un altro'}</button></div></div>`;
 if(qui)$('dsp').onclick=()=>{const q=where(id);q.m.rip[q.k].splice(q.n,1);qui.m.rip[qui.k].push(id);if(x.isbn&&!B(id).isbn)B(id).isbn=x.isbn;st.old=null;save();finito(id);toast('Libro spostato')};
 else if(!certo)$('ds').onclick=()=>{if(x.isbn)B(id).isbn=x.isbn;save();E.innerHTML='';toast(x.isbn?'ISBN collegato al libro':'Nessun doppione aggiunto')};
 $('dn').onclick=()=>{E.innerHTML='';apri(x)}}
const UNO=`Questa foto mostra un libro: il dorso, la copertina o il retro. Se ce n'è più di uno, considera solo quello più grande o al centro.
`+consegna(false,1).slice(consegna(false,1).indexOf('Rispondi SOLO')).replace('Rispondi SOLO con una riga per libro','Non inventare: scrivi solo ciò che leggi davvero.\nRispondi SOLO con una riga, per quell’unico libro');
$('f4').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const E=view==='E'?$('les'):view==='R'?$('rva'):$('esito');E.scrollIntoView({block:'center'});E.innerHTML='<div class="note"><b>Leggo il libro…</b>Lascia aperta l’app.</div>';
 try{const d=await riduci(f,1600).catch(()=>{throw Error('Foto non apribile. Prova con un’altra.')}),{txt}=await visione(d,UNO),b=pulisci(txt)[0];if(!b)throw Error('Non leggo il titolo. Riprova più vicino, o scrivilo a mano.');
  const dor=b.box&&(b.box[2]-b.box[0])*await altoSu(d)/(b.box[3]-b.box[1])>2.6?await ritaglia(d,b.box):null,x={t:b.ok?b.t:/^dorso|illeggibil/i.test(b.t)?'':b.t,a:b.a,s:b.s,g:b.g,...(b.gg?{gg:b.gg}:{}),...(b.ed?{ed:b.ed}:{}),...(dor?{dor}:{}),l:b.l,bg:b.bg,fg:b.fg,avviso:b.ok?'Letto dalla foto: controlla.':'Lettura incerta: controlla titolo e autore.'};const dop=!pb&&x.t&&trova(x,()=>true);E.innerHTML='';dop?doppio(dop,x,E,false):apri(x)
 }catch(x){E.innerHTML=`<div class="note"><b>Foto non letta</b>${esc(x.message)}</div>`}};

/* ---------- titoli in maiuscolo ---------- */
// parola "gridata": almeno 3 lettere tutte maiuscole, esclusi i numeri romani
const ROM=/^(?=[XVI])X{0,3}(IX|IV|V?I{0,3})$/;
const parG=w=>{const l=w.replace(/[^\p{L}]/gu,'');return l.length>2&&l===l.toUpperCase()&&l!==l.toLowerCase()&&!ROM.test(l)},gridato=t=>t.split(/[\s'’-]+/).some(parG);
const PICC=new Set('a an and as at but by for from in into of on or the to with nor over'.split(' '));
function stile(t,ing){if(!gridato(t))return t;const tutto=t===t.toUpperCase();let primo=true;return t.replace(/[\p{L}\p{N}]+/gu,(w,i)=>{const inizio=primo;primo=/^\p{N}+$/u.test(w)&&primo;
 if(w.length>1&&ROM.test(w)||!(tutto||parG(w)))return w;const l=w.toLowerCase(),M=l[0].toUpperCase()+l.slice(1),dopoAp=/['’]/.test(t[i-1]||'');if(inizio)return M;if(ing)return dopoAp&&l.length<3?l:PICC.has(l)?l:M;return l})}
const daFare=()=>all().filter(i=>gridato(B(i).t)&&B(i).tk!==B(i).t&&B(i).g!==Q);
let ti=null,giT=0;
const chiediT=x=>`Correggi solo maiuscole e minuscole di questi titoli di libri. Non cambiare, aggiungere o togliere nessuna lettera, parola, numero o segno.
Italiano e altre lingue: maiuscola solo alla prima parola e ai nomi propri di persone, luoghi, saghe e mondi inventati. Es. Il nome della rosa; Terramare 1: un mago di Terramare.
Inglese: maiuscola anche alle parole importanti, minuscole articoli, congiunzioni e preposizioni brevi. Es. Into the Blue.
Manga, fumetti e serie: il nome della serie come nell’edizione. Es. One Piece 113.
Sigle e numeri romani restano in maiuscolo. Es. NW, III.
Rispondi SOLO con una riga per titolo, nello stesso ordine: numero|titolo corretto

${x.map((o,j)=>`${j+1}|${o.p} (autore: ${o.a||'?'}; lingua: ${o.l})`).join('\n')}

Nella risposta non scrivere autore e lingua.`;
async function apriTitoli(){if(!chiave())return vaiChiave();const id=++giT;ti={x:daFare().map(i=>({i,p:B(i).t,a:B(i).a,l:B(i).l==='?'?'da capire':B(i).l,d:null,s:false})),ed:-1,fatto:false,err:''};const x=ti.x;$('tim').textContent='';disTit(0);$('dti').showModal();
 try{for(let k=0;k<x.length;k+=50){const b=x.slice(k,k+50),{txt}=await visione(null,chiediT(b));if(id!==giT)return;
   for(const l of txt.split('\n')){const m=l.match(/^\s*(\d+)\s*\|\s*(.+?)\s*$/),o=m&&b[m[1]-1];if(!o)continue;const d=m[2].replace(/\s+/g,' ');if(d.toLowerCase()===o.p.replace(/\s+/g,' ').toLowerCase()){o.d=d;o.s=d!==o.p}}
   disTit(Math.min(k+50,x.length))}
 }catch(e){if(id!==giT)return;ti.err=e.message}
 if(id!==giT)return;ti.pronto=true;disTit()}
function disTit(letti){const x=ti.x,L=$('til'),pr=ti.pronto,ug=x.filter(o=>o.d===o.p),sh=x.filter(o=>o.d!==o.p),n=x.filter(o=>o.s).length,senza=sh.filter(o=>!o.d).length;
 if(!pr){$('tin').textContent=`Chiedo a Gemini: ${letti} titoli su ${x.length}…`;L.innerHTML='';$('tiu').hidden=$('tia').hidden=true;return}
 $('tin').textContent=ti.fatto?(n===1?'1 titolo sistemato.':n+' titoli sistemati.'):`${n===1?'1 titolo':n+' titoli'} da cambiare.`+(ug.length?` Già giusti: ${ug.slice(0,4).map(o=>o.p).join(', ')}${ug.length>4?' e altri '+(ug.length-4):''}.`:'')+(senza?` Senza proposta: ${senza}, puoi correggerli a mano.`:'')+(ti.err?' '+ti.err:'');
 L.innerHTML=x.map((o,j)=>o.d===o.p||ti.fatto&&!o.s?'':`<div class="ri">${ti.fatto?'':`<input type="checkbox" data-tc="${j}" ${o.s?'checked':''} aria-label="Cambia ${esc(o.p)}">`}<span>${ti.ed===j?`<span class="small">${esc(o.p)}</span><input id="tif" aria-label="Titolo corretto">`:`<span class="small">${esc(o.p)}</span><b>${o.s?esc(o.d):'Resta com’è'}</b>`}</span>${ti.fatto?'':`<button data-te="${j}">${ti.ed===j?'Fatto':'Correggi'}</button>`}</div>`).join('');
 if(ti.ed>=0){const f=$('tif');f.value=x[ti.ed].d||x[ti.ed].p;f.focus()}
 $('tiu').hidden=!ti.fatto&&!sh.length;$('tiu').textContent=ti.fatto?'Annulla':n?'Togli tutte le spunte':'Metti tutte le spunte';$('tia').hidden=ti.fatto||!x.some(o=>o.d)}
$('til').onchange=e=>{const j=e.target.dataset.tc;if(j==null)return;const o=ti.x[j];if(e.target.checked&&!o.d){ti.ed=+j;o.s=false}else o.s=e.target.checked;disTit()};
$('til').onclick=e=>{const j=e.target.dataset.te;if(j==null)return;const o=ti.x[j];if(ti.ed===+j){const v=$('tif').value.trim();if(!v)return $('tim').textContent='Il titolo non può essere vuoto.';o.d=v;o.s=v!==o.p;ti.ed=-1;$('tim').textContent='';if(v===o.p)o.d=null}else{if(ti.ed>=0)return $('tim').textContent='Prima tocca Fatto sul titolo aperto.';ti.ed=+j}disTit()};
$('tiu').onclick=()=>{if(ti.fatto){ti.x.forEach(o=>{const b=B(o.i);if(!b)return;if(o.s&&b.t===o.d)b.t=o.p;delete b.tk});save();ti.fatto=false;$('tim').textContent='Titoli tornati come prima.'}else{const v=!ti.x.some(o=>o.s);ti.x.forEach(o=>o.s=v&&!!o.d&&o.d!==o.p);ti.ed=-1}disTit();ridE()};
$('tia').onclick=()=>{if(ti.ed>=0)return $('tim').textContent='Prima tocca Fatto sul titolo aperto.';$('tim').textContent='';
 ti.x.forEach(o=>{const b=B(o.i);if(!b||b.t!==o.p)return;if(o.s)b.t=o.d;if(o.d)b.tk=b.t});save();ti.fatto=true;disTit();ridE()};
$('tix').onclick=()=>$('dti').close();$('dti').addEventListener('close',()=>giT++);$('btt').onclick=apriTitoli;

/* ---------- svuota ---------- */
const KU='la-mia-libreria-annulla';
const provv=m=>!!m.provv&&!m.rip.some(r=>r.length); // mobile segnaposto, quando la casa è vuota
let sv=null;
function apriSvuota(s){sv=s;const ids=s.k!=null?s.m.rip[s.k]:s.m?s.m.rip.flat():all(),n=ids.length,se=ids.filter(i=>B(i).st||haV(B(i))).length;
 $('svh').textContent=s.k!=null?'Svuota la casella':s.m?'Svuota '+s.m.nome:'Svuota tutta la libreria';
 $('svp').textContent=(s.k!=null?posto(s)+'. ':'')+`Togli ${n===1?'1 libro':n+' libri'}${se?`, ${se===1?'uno segnato':se+' segnati'} come letto, votato o da leggere`:''}.`;
 $('svt').hidden=!!s.m;$('svq').value='l';$('svs').dataset.si='';$('svs').textContent='Svuota';$('dsv').showModal()}
$('svq').onchange=()=>{$('svs').dataset.si='';$('svs').textContent='Svuota'};
$('svc').onclick=()=>$('esp').click();$('svx').onclick=()=>$('dsv').close();
$('svs').onclick=()=>{const b=$('svs');if(!b.dataset.si){b.dataset.si=1;b.textContent='Tocca ancora: svuota davvero';return}
 const snap=JSON.stringify(st),tutto=!sv.m,mob_=!!tutto&&$('svq').value==='m',via=sv.k!=null?[...sv.m.rip[sv.k]]:sv.m?sv.m.rip.flat():all();
 if(sv.k!=null)sv.m.rip[sv.k]=[];else for(const m of sv.m?[sv.m]:st.mobili)m.rip=m.rip.map(()=>[]);
 if(tutto)st.libri={};else via.forEach(i=>delete st.libri[i]);
 if(mob_)st.mobili=[{id:'m'+Date.now().toString(36),nome:'Mobile da disegnare',rip:[[]],provv:true}];
 if(!st.mobili.some(m=>m.id===cur))cur=st.mobili[0].id;st.old=null;save();
 const ok=scriviLS(KU,JSON.stringify({prima:snap,dopo:JSON.stringify(st),n:via.length}));
 if(boz){if(!st.mobili.some(m=>m.id===boz.m)){boz=foto=null;scriviLS(KB,null)}else{abbina();scriviLS(KB,JSON.stringify(boz))}$('riv').innerHTML=''}
 $('fes').innerHTML='';clear();pallino();$('dsv').close();casa();SC.scrollTo(0,0);toast(ok?`${via.length} libri tolti. Puoi annullare da questa pagina`:`${via.length} libri tolti`)};
function annullabile(){let u=null;try{u=JSON.parse(leggiLS(KU))}catch{}if(u&&u.dopo!==JSON.stringify(st)){scriviLS(KU,null);u=null}return u}
function avvisiCasa(){const u=annullabile();$('avv').innerHTML=(legge?'<div class="note"><b>Sto leggendo una foto</b><button data-av="r" style="margin-top:6px">Vedi</button></div>':boz?'<div class="note"><b>Hai un elenco di libri da salvare</b><button data-av="r" style="margin-top:6px">Controlla e salva</button></div>':'')+(u?`<div class="note"><b>Hai svuotato ${u.n} libri</b>Puoi annullare finché non fai altre modifiche.<button data-av="u" style="display:block;margin-top:8px">Annulla svuotamento</button></div>`:'')}
$('avv').onclick=e=>{const a=e.target.dataset.av;if(a==='r')go('R');if(a==='u'){const u=annullabile();if(u){st=JSON.parse(u.prima);scriviLS(KU,null);save();if(!st.mobili.some(m=>m.id===cur))cur=st.mobili[0].id;clear();toast('Libri ripristinati')}casa()}};
$('svtutto').onclick=()=>apriSvuota({});

// scorre solo <main>: la barra in basso non è più "fissa", che su iPhone si stacca dopo la tastiera
// dopo la tastiera l'iPhone può lasciare lo schermo più basso o i punti toccabili spostati: si fa rimisurare la pagina
let rimisure=0;{const scrive=()=>document.activeElement?.matches('input:not([type=checkbox]):not([type=color]):not([type=file]),textarea');let tr,giu=false,tasti=false;const V=visualViewport;
 const rimetti=(ms=140)=>{clearTimeout(tr);tr=setTimeout(()=>{if(scrive())return;if(giu)return rimetti(200);if(!tasti&&!scrollY&&!(V?.offsetTop>1))return;tasti=false;rimisure++;window.scrollTo(0,0);const el=[SC,...document.querySelectorAll('dialog[open]')].map(e=>[e,e.scrollTop]),D=document.body;D.style.display='none';void D.offsetHeight;D.style.display='';el.forEach(([e,y])=>e.scrollTop=y);window.scrollTo(0,0)},ms)};
 addEventListener('pointerdown',()=>giu=true,true);for(const t of['pointerup','pointercancel'])addEventListener(t,()=>giu=false,true);
 addEventListener('focusin',()=>{if(scrive())tasti=true});addEventListener('focusout',()=>rimetti());V?.addEventListener('resize',()=>rimetti(200))}
// un errore del programma si vede, invece di un tasto che non risponde
{const er=m=>{if(m&&!/ResizeObserver|AbortError/.test(m))toast(`Errore ${VERSIONE}: ${String(m).slice(0,160)}. Mandami questa schermata`,()=>{})};addEventListener('error',e=>{if(e.message)er(e.message)});addEventListener('unhandledrejection',e=>er(e.reason?.message||e.reason))}
/* ---------- navigazione e copertina ---------- */
sistema();save();

function refresh(){({S:draw,E:elenco,C:casa,A:bannerQui,R(){ripFoto();if(!$('bsi'))rivedi();if(!bz)riprendiBz()},M(){menu();vediChiave()},G:()=>consigli()})[view]()}
function go(v){if(typeof nascondiBz==='function')nascondiBz();if(v!=='A'&&v!=='R')pb=null;if(v!=='A'&&v!=='E')qui=null;if(v!=='A')stopCam();view=v;for(const k of'SECAMRG')$('v'+k).hidden=k!==v;document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===(v==='R'?'C':v)));refresh();SC.scrollTo(0,0)}
document.querySelector('nav').onclick=e=>{const b=e.target.closest('[data-v]');if(b){qui=pb=null;go(b.dataset.v)}};
{const C=['#c8232d','#1f6c6c','#e3a52e','#26306b','#e9e4da','#2f9160','#dc6a2c','#8fc1e3','#7a1f33','#e48bb3','#17181a','#2680c2'];let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 const libro=(x,y,w,h,c)=>{const d=c==='#e9e4da'||c==='#8fc1e3'||c==='#e3a52e'?'#17181a':'#fff',k=Math.floor(rnd()*4);return`<g transform="translate(${x} ${y-h})"><rect width="${w}" height="${h}" rx="2" fill="${c}"/><rect width="${w*.16}" height="${h}" rx="2" fill="#fff" opacity=".2"/><rect x="${w*.84}" width="${w*.16}" height="${h}" fill="#000" opacity=".16"/>${k===0?`<path d="M0 ${h*.14}h${w}M0 ${h*.18}h${w}M0 ${h*.84}h${w}" stroke="${d}" stroke-width="1.6" opacity=".8"/>`:k===1?`<rect x="${w*.24}" y="${h*.16}" width="${w*.52}" height="${h*.44}" rx="1" fill="${d}" opacity=".85"/>`:k===2?`<circle cx="${w/2}" cy="${h*.8}" r="${w*.22}" fill="${d}" opacity=".85"/><rect x="${w*.4}" y="${h*.14}" width="${w*.2}" height="${h*.48}" fill="${d}" opacity=".6"/>`:`<rect x="${w*.38}" y="${h*.12}" width="${w*.24}" height="${h*.7}" rx="1" fill="${d}" opacity=".75"/>`}</g>`};
 const fila=(y,x0,x1,p)=>{let o='',x=x0,i=p;while(x<x1-20){const w=20+rnd()*22,h=128+rnd()*44;o+=libro(x,y,w,h,C[i++%C.length]);x+=w+1}return o};
 const piano=y=>`<rect x="-400" y="${y}" width="1190" height="13" fill="url(#p)"/><path d="M-400 ${y+.5}H790" stroke="#cfd0d4"/><rect x="-400" y="${y+13}" width="1190" height="16" fill="url(#o)"/>`;
 $('cop').innerHTML=`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="p" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e6e7ea"/></linearGradient><linearGradient id="o" x2="0" y2="1"><stop stop-color="#000" stop-opacity=".13"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect x="-400" width="1190" height="844" fill="#fff"/>
 ${fila(214,-395,790,0)}${piano(214)}
 <g font-family="Jost,Futura,sans-serif" fill="#17181a"><text x="34" y="352" font-size="56" font-weight="700">La mia</text><text x="34" y="410" font-size="56" font-weight="700">libreria</text></g>
 <g transform="translate(291 454) rotate(-14)">${libro(0,0,31,158,'#c8232d')}</g><g>${libro(323,454,34,150,'#26306b')}${libro(358,454,26,166,'#e3a52e')}${fila(454,385,790,5)}</g>${piano(454)}
 ${fila(694,-395,232,4)}<g transform="translate(246 694)">${[[0,-26,118,26,'#2f9160','#fff'],[8,-48,104,22,'#e9e4da','#17181a'],[3,-72,112,24,'#dc6a2c','#fff']].map(([x,y,w,h,c,d])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x}" y="${y+h-4}" width="${w}" height="4" fill="#000" opacity=".16"/><rect x="${x+w*.24}" y="${y+h*.4}" width="${w*.52}" height="${h*.2}" rx="1" fill="${d}" opacity=".8"/>`).join('')}</g>${fila(694,376,790,2)}${piano(694)}
 <text x="195" y="778" text-anchor="middle" font-family="Jost,Futura,sans-serif" font-size="19" fill="#63666b">Tocca per entrare</text></svg>`;
 $('cop').onclick=()=>{$('cop').classList.add('via');setTimeout(()=>$('cop').hidden=true,380)}}
setTimeout(imgCarica,0);go('S');pallino();
if('serviceWorker'in navigator&&location.protocol==='https:'||location.hostname==='localhost')navigator.serviceWorker?.register('sw.js').catch(()=>{});
