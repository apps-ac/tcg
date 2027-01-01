// Strumento per i nuovi set, l'app non lo usa. Serve carte_eff.json (testi da opjson, CC BY 4.0) e sfc.json: adattare i percorsi, poi mettere fx.json in FX di sfida.js.
// testi inglesi (opjson) -> effetti in codice per sfida.js. Una carta entra solo se TUTTO il testo è capito.
const fs=require('fs'),C=JSON.parse(fs.readFileSync('/home/claude/prova/carte_eff.json')),SF0=JSON.parse(fs.readFileSync('/home/claude/prova/sfc.json'));
const src=fs.readFileSync('/home/claude/prova/sfida48.js','utf8');
const fatte=new Set([...src.matchAll(/^'([A-Z0-9]+-\d+)':\{t:/gm)].map(x=>x[1]));Object.keys(JSON.parse(src.match(/const PRONTE=(\{.*?\});\n/s)[1])).forEach(n=>fatte.add(n));
const num=s=>/^an?$|^one$/i.test(s)?1:+s;
const NM='\\[[^\\]]+\\]',TP='\\{[^}]+\\}',QT='"[^"]+"',TL=`${TP}(?:(?:,? or |, |/)${TP})*`,NL=`${NM}(?:(?:,? or |, |/)${NM})*`,QL=`${QT}(?:(?: or |, )${QT})*`;
const KW={Blocker:'B',Rush:'R','Rush: Character':'C','Double Attack':'D',Banish:'N',Unblockable:'U'};
const lista=s=>[...s.matchAll(/[\[{"]([^\]}"]+)[\]}"]/g)].map(x=>x[1]);
/* filtro di carta */
function filt(s){const f={};let m,nome=0;s=s.trim();
 const T=(re,fn)=>{if(m=s.match(new RegExp('^(?:'+re+')'))){fn(m);s=s.slice(m[0].length);return true}return false};
 for(;;){
  if(T('active ',()=>f.r=0)||T('rested ',()=>f.r=1)||T('(red|green|blue|purple|black|yellow)(?:(?: or |/)(red|green|blue|purple|black|yellow))? ',m=>f.c=[m[1],m[2]].filter(Boolean)))continue;
  if(T(`(${NM}) or (${TP}) type `,m=>f.o=[{m:lista(m[1])},{t:lista(m[2])}])||T(`(${TP}) type or (${NM})(?= |$)`,m=>{f.o=[{t:lista(m[1])},{m:lista(m[2])}];nome=1}))continue;
  if(T(`(${TL}) type `,m=>f.t=lista(m[1]))){continue}
  if(!nome&&T(`(${NL})(?= |$)`,m=>{f.m=lista(m[1]);nome=1})){s=s.replace(/^ (?=cards?|Characters?|Leaders?)/,'');continue}
  break}
 if(T('Leaders? or Characters?(?: cards?)?|Leaders? and Characters?(?: cards?)?|Characters? or Leaders?(?: cards?)?',()=>f.y='LC')||T('Leaders?(?: cards?)?',()=>f.y='L')||T('Characters?(?: cards?)?',()=>f.y='C')||T('Events?(?: cards?)?',()=>f.y='E')||T('Stages?(?: cards?)?',()=>f.y='S')||T('cards?',()=>f.y='*'));else if(!nome)return null;
 for(;s;){
  if(T(`,? (?:with|and) (?:an? )?type including (${QL})`,m=>f.i=lista(m[1])))continue;
  if(T(`,? (?:and|with) the (${TL}) type`,m=>f.t=lista(m[1])))continue;
  if(T("(?: with| and)? a (base |original )?cost equal to or less than the number of your opponent's Life cards",m=>f.l='A')||T("(?: with| and)? a (base |original )?cost equal to or less than the total of your and your opponent's Life cards",m=>f.l='T')||T("(?: with| and)? a cost equal to or less than the number of DON!! cards on your field",m=>f.l='D'))continue;
  if(T('(?: with| and) (?:an? )?(base |original )?cost of (\\d+)(?: to (\\d+)| (or less|or more))?',m=>{if(m[1])f.kb=1;if(m[3]){f.kM=+m[2];f.km=+m[3]}else{if(m[4]!='or more')f.km=+m[2];if(m[4]!='or less')f.kM=+m[2]}}))continue;
  if(T('(?: with| and) (?:an? )?(\\d+) (base |original )?power(?: (or less|or more))?',m=>{if(m[2])f.pb=1;if(m[3]!='or more')f.pm=+m[1];if(m[3]!='or less')f.pM=+m[1]}))continue;
  if(T(`,? other than (${NL})`,m=>f.x=lista(m[1]))||T(',? other than this (?:Character|card)',()=>f.xs=1))continue;
  if(T('(?: with| and) a @TR@',()=>f.g=1)||T('(?: with| and) (?:the )?<(Wisdom|Special)>(?: attribute)?',m=>f.a=m[1])||T(' with \\[Blocker\\]',()=>f.b='B'))continue;
  return null}
 return f}
/* durata */
const DU='(?: (during this turn|during this battle|until the (?:end|start) of your opponent\'s next (?:turn|End Phase)|until the start of your next turn|until the end of your next turn|during your opponent\'s next turn))?';
const dur=s=>!s?'':/battle/.test(s)?'b':/this turn/.test(s)?'t':/start of your next turn/.test(s)?'m':/during your opponent/.test(s)?null:/End Phase/.test(s)?'e':/end of your next turn/.test(s)?null:'n';
const N='(\\d+|an?|one)',UP='(?:up to )?(?:a total of )?';
/* condizioni */
const sg=s=>/more/.test(s)?1:0;
function cond(s){s=s.trim().replace(/^[Ii]f /,'');let m;const M=re=>m=s.match(new RegExp('^(?:'+re+')$'));
 if(M(`your Leader is (${NL})`))return[['L',{m:lista(m[1])}]];if(M('your Leader is multicolored'))return[['L2']];
 if(M(`your Leader has the (${TL}) type`)||M(`your Leader is (${TL}) type`))return[['L',{t:lista(m[1])}]];
 if(M(`your Leader's type includes (${QL})`)||M(`your Leader has a type including (${QL})`))return[['L',{i:lista(m[1])}]];
 if(M('your Leader has the <(Wisdom|Special)> attribute'))return[['L',{a:m[1]}]];
 if(M('you have (\\d+) or (more|less) cards in your (hand|trash)'))return[[m[3]=='hand'?'mano':'scarti',sg(m[2]),+m[1]]];
 if(M('you have (\\d+) (?:or (more|less) )?Life cards?'))return m[2]?[['vita',sg(m[2]),+m[1]]]:[['vita',0,+m[1]],['vita',1,+m[1]]];
 if(M('you have (\\d+) or (more|less) DON!! cards on your field'))return[['don',sg(m[2]),+m[1]]];
 if(M('you have (\\d+) DON!! cards on your field'))return[['don',0,+m[1]],['don',1,+m[1]]];
 if(M('your opponent has (\\d+) or (more|less) cards in their (hand|trash)'))return[[m[3]=='hand'?'Amano':'Ascarti',sg(m[2]),+m[1]]];
 if(M('your opponent has (\\d+) or (more|less) Life cards?'))return[['Avita',sg(m[2]),+m[1]]];
 if(M('your opponent has (\\d+) or (more|less) DON!! cards on their field'))return[['Adon',sg(m[2]),+m[1]]];
 if(M('the number of DON!! cards on your field is equal to or less than the number on your opponent\'s field'))return[['donpari']];
 if(M('the number of DON!! cards on your field is at least (\\d+) less than the number on your opponent\'s field'))return[['donmeno',+m[1]]];
 if(M('you have less Life cards than your opponent'))return[['vitameno']];if(M('you and your opponent have a total of (\\d+) or (more|less) Life cards'))return[['vitatot',sg(m[2]),+m[1]]];
 if(M('this (?:Character|card) was played on this turn'))return[['entrata']];if(M('this Character has (\\d+) power or more'))return[['mia',+m[1]]];
 if(M('(?:it is|this is) your second turn or later'))return[['secondo']];
 if(M('you have (\\d+) or (more|less) (.+?)(?: on your field| in play)?')){if(/ in your trash$/.test(m[3])){const f=filt(m[3].replace(/ in your trash$/,''));return f&&[['cs',sg(m[2]),+m[1],f]]}const f=filt(m[3]);return f&&(f.y=='C'||f.m||f.y=='S')&&!f.xs?[['ci',sg(m[2]),+m[1],f]]:f&&f.xs?[['ci',sg(m[2]),+m[1],f]]:null}
 if(M('you have no other (.+)')){const f=filt(m[1]);return f&&[['ci',0,0,{...f,xs:1}]]}
 if(M("you (?:don't|do not) have (?:an? )?(?:other )?(.+)")){const f=filt(m[1]);return f&&[['ci',0,0,/have (?:an? )?other/.test(s)?{...f,xs:1}:f]]}
 if(M('you have (?:an? )?(other )?(.+?)(?: on your field)?')){const f=filt(m[2]);if(!f||f.y=='*'&&!f.m)return null;if(m[1])f.xs=1;return[['ci',1,1,f]]}
 if(M('your opponent has (\\d+) or (more|less) (.+)')){const f=filt(m[3]);return f&&f.y=='C'?[['ca',sg(m[2]),+m[1],f]]:null}
 if(M('your opponent has an? (.+)')){const f=filt(m[1]);return f&&f.y=='C'?[['ca',1,1,f]]:null}
 if(M('there is an? (.+)')){const f=filt(m[1]);return f&&f.y=='C'?[['cq',1,1,f]]:null}
 if(M(`the only Characters on your field are (${TL}) type Characters`))return[['soli',{t:lista(m[1])}]];
 // due condizioni insieme
 for(const x of s.matchAll(/,? and (?:if )?/g)){const a=cond(s.slice(0,x.index)),r=s.slice(x.index+x[0].length);if(a){let b=cond(r);if(!b&&/^(your|a |an |\d|no )/.test(r)===true)b=/^you have/.test(s)?cond('you have '+r):null;if(b)return[...a,...b]}}
 return null}
/* costi prima dei due punti */
function costo(s){s=s.trim().replace(/^(?:[Yy]ou may )/,'').replace(/[,.]$/,'');let m;const M=re=>m=s.match(new RegExp('^(?:'+re+')$'));
 if(!s)return[];const cir='➀➁➂➃➄➅➆➇➈➉',ci2='①②③④⑤⑥⑦⑧⑨⑩';
 if(s.length==1&&(cir+ci2).includes(s))return[['rd',(cir.includes(s)?cir:ci2).indexOf(s)+1]];
 if(M('DON!! -(\\d+)'))return[['dm',+m[1]]];if(M('return (\\d+) DON!! cards? from your field to your DON!! deck')||M('return (\\d+) of your DON!! cards to your DON!! deck'))return[['dm',+m[1]]];
 if(M('rest (\\d+) of your DON!! cards'))return[['rd',+m[1]]];if(M('rest this (?:Character|card|Stage|Leader)'))return[['rs']];
 if(M('trash this (?:Character|card|Stage)'))return[['ts']];if(M('place this (?:Character|Stage) at the bottom of (?:the owner\'s|your) deck'))return[['fs']];if(M('return this Character to the owner\'s hand'))return[['ms']];
 if(M(`trash ${N} (.+?) from your hand`)){const f=filt(m[2]);return f&&[['sm',num(m[1]),f]]}
 if(M(`reveal ${N} (.+?) from your hand`)){const f=filt(m[2]);return f&&[['mo',num(m[1]),f]]}
 if(M(`add ${N} cards? from the top( or bottom)? of your Life cards to your hand`))return[['vh',num(m[1]),m[2]?1:0]];if(M(`trash ${N} cards? from the top(?: or bottom)? of your Life cards`))return[['vs',num(m[1])]];
 if(M(`trash ${N} cards? from the top of your deck`))return[['ml',num(m[1])]];
 if(M(`(?:place|return) ${N} (.+?) from your trash (?:at|to) the bottom of your deck(?: in any order)?`)){const f=filt(m[2]);return f&&[['sf',num(m[1]),f]]}
 if(M(`rest ${N} of your cards`))return[['rq',num(m[1])]];if(M('rest your (?:1 )?(.*Leader)'))return[['rc',1,filt(m[1])]];
 if(M(`rest ${N} of your (.+)`)){const f=filt(m[2]);return f&&(f.y=='C'||f.m||f.y=='LC'||f.y=='L'||f.y=='S')?[['rc',num(m[1]),f]]:null}
 if(M(`KO ${N} of your (.+)`)){const f=filt(m[2]);return f&&[['kc',num(m[1]),f]]}
 if(M(`trash ${N} of your (.+)`)){const f=filt(m[2]);return f&&f.y=='C'?[['tc',num(m[1]),f]]:null}
 if(M(`return ${N} of your (.+) to the owner's hand`)){const f=filt(m[2]);return f&&[['mc',num(m[1]),f]]}
 if(M('give your (?:1 )?active Leader -(\\d+) power during this turn'))return[['lm',+m[1]]];
 if(M('rest (\\d+) of your DON!! cards and this (?:Character|Stage|card)'))return[['rd',+m[1]],['rs']];
 for(const x of s.matchAll(/,? and |, /g)){const a=costo(s.slice(0,x.index));if(a&&a.length){const b=costo(s.slice(x.index+x[0].length));if(b&&b.length)return[...a,...b]}}
 const q=s.match(/^(DON!! -\d+|[➀-➉①-⑩]) +(.+)$/);if(q){const a=costo(q[1]),b=costo(q[2]);if(a&&b)return[...a,...b]}
 return null}
/* azioni: ogni voce [codice, ...] */
function azione(s,self){s=s.trim().replace(/\.$/,'').replace(/^Then, /,'');let m;const M=re=>m=s.match(new RegExp('^(?:'+re+')$','i')),F=(x,fn)=>{const f=filt(x);return f?fn(f):null};
 const o="(?:of )?your opponent's ";
 if(s.startsWith('@')){const j=JSON.parse(s.slice(1));return j}
 if(M(`draw ${N} cards?`))return[['pe',num(m[1])]];if(M(`draw ${N} cards? and trash ${N} cards? from your hand`))return[['pe',num(m[1])],['sc',num(m[2])]];
 if(M(`draw ${N} cards? and place ${N} cards? from your hand at the (bottom|top or bottom) of your deck(?: in any order)?`))return[['pe',num(m[1])],['mf',num(m[2])]];
 if(M(`trash ${UP}${N} cards? from your hand`))return[['sc',num(m[1])]];
 if(M(`trash ${N} cards? from the top of your deck`))return[['ml',num(m[1])]];
 if(M(`your opponent trashes ${N} cards? from their hand`))return[['sa',num(m[1])]];
 if(M(`your opponent places ${N} cards? from their trash at the bottom of their deck(?: in any order)?`))return[['as',num(m[1])]];
 if(M(`KO ${UP}${N} ${o}(.+) and ${UP}${N} ${o}(.+)`)){const a=filt(m[2]),b=filt(m[4]);if(a&&b)return[['ko',num(m[1]),a],['ko',num(m[3]),b]]}
 if(M(`KO ${UP}${N} ${o}(.+)`))return F(m[2],f=>f.y=='C'?[['ko',num(m[1]),f]]:f.y=='S'?[['ks',f]]:null);
 if(M(`trash ${UP}${N} ${o}(Characters?.*)`))return F(m[2],f=>[['tr',num(m[1]),f]]);
 if(M(`return ${UP}${N} ${o}(.+) to the owner's hand`))return F(m[2],f=>f.y=='C'?[['ma',num(m[1]),f]]:null);
 if(M(`return ${UP}${N} (?!of )(Characters? .+|Characters?) to the owner's hand`))return F(m[2],f=>[['ma',num(m[1]),f,1]]);
 if(M(`place ${UP}${N} ${o}(.+) at the bottom of the owner's deck(?: in any order)?`))return F(m[2],f=>f.y=='C'?[['fo',num(m[1]),f]]:null);
 if(M(`place ${UP}${N} (?!of )(Characters?.*) at the bottom of the owner's deck(?: in any order)?`))return F(m[2],f=>[['fo',num(m[1]),f,1]]);
 if(M(`rest ${UP}${N} ${o}DON!! cards?`))return[['rD',num(m[1])]];
 if(M(`rest ${UP}${N} ${o}(.+)`))return F(m[2],f=>f.y=='C'||f.y=='LC'?[['rp',num(m[1]),f]]:null);
 if(M(`give ${UP}${N} ${o}(.+?) -(\\d+) (power|cost)${DU}`))return F(m[2],f=>{const u=dur(m[5]);return(f.y=='C'||f.y=='LC'||f.y=='L')&&u?[[m[4]=='cost'?'ec':'ep',num(m[1]),f,-m[3],u]]:null});
 if(M(`give all of your opponent's (Characters.*?) -(\\d+) (power|cost)${DU}`))return F(m[1],f=>{const u=dur(m[4]);return u?[[m[3]=='cost'?'ec':'ep',99,f,-m[2],u]]:null});
 if(M(`${UP}${N} of your (.+?) gains? \\+(\\d+) (power|cost)${DU}`))return F(m[2],f=>{const u=dur(m[5]);return u&&f.y!='E'&&f.y!='S'?[[m[4]=='cost'?'ec':'ep',num(m[1]),{...f,y:f.y=='*'||!f.y?'LC':f.y},+m[3],u,1]]:null});
 if(M(`(?:all of )?your (.+?) gain \\+(\\d+) (power|cost)${DU}`))return F(m[1],f=>{const u=dur(m[4]);return u?[[m[3]=='cost'?'ec':'ep',99,{...f,y:f.y=='*'||!f.y?'LC':f.y},+m[2],u,1]]:null});
 if(M(`your Leader gains \\+(\\d+) power${DU}`)){const u=dur(m[2]);return u?[['ep',1,{y:'L'},+m[1],u,1]]:null}
 if(M(`(?:this (?:Character|Leader|card)|it) gains \\+(\\d+) (power|cost)${DU}`)){const u=dur(m[3]);return u?[['me',m[2]=='cost'?1:0,+m[1],u]]:null}
 if(M(`(?:this (?:Character|Leader|card)|it) gains \\[([^\\]]+)\\]${DU}`)){const u=dur(m[2]);return u&&KW[m[1]]?[['mk',KW[m[1]],u]]:null}
 if(M(`(?:this (?:Character|Leader|card)|it) gains \\[([^\\]]+)\\] and \\+(\\d+) power${DU}`)){const u=dur(m[3]);return u&&KW[m[1]]?[['mk',KW[m[1]],u],['me',0,+m[2],u]]:null}
 if(M(`${UP}${N} of your (.+?) gains? \\[([^\\]]+)\\]${DU}`))return F(m[2],f=>{const u=dur(m[4]);return u&&KW[m[3]]?[['gk',num(m[1]),f.y=='*'||!f.y?{...f,y:'LC'}:f,KW[m[3]],u]]:null});
 if(M(`add ${UP}${N} DON!! cards? from your DON!! deck(?: and set (?:it|them) as active| as active)`))return[['dn',num(m[1]),1]];
 if(M(`add ${UP}${N} DON!! cards? from your DON!! deck(?: and rest (?:it|them)| as rested)`)||M(`add ${UP}${N} DON!! cards? as rested from your DON!! deck`)||M(`add ${UP}${N} additional DON!! cards? and rest (?:it|them)`))return[['dn',num(m[1]),0]];
 if(M(`set ${UP}${N} of your DON!! cards? as active at the end of this turn`))return[['df',num(m[1])]];
 if(M(`set ${UP}${N} of your DON!! cards? as active`))return[['da',num(m[1])]];
 if(M(`give ${UP}${N} rested DON!! cards? to (?:your Leader or ${N} of your Characters|its owner's Leader or ${N} of their Characters)`))return[['dd',num(m[1]),{y:'LC'}]];
 if(M(`give ${UP}${N} rested DON!! cards? to (your (?:${TP} type )?Leader|this (?:Character|Leader)|${N} of your .+)`)){if(/^this/i.test(m[2]))return[['dd',num(m[1]),0]];return F(m[2].replace(/^(?:\d+ of )?your /i,''),f=>[['dd',num(m[1]),f.y=='*'||!f.y?{...f,y:'LC'}:f]])}
 if(M(`set this (?:Character|Leader|card) as active`))return[['am']];if(M(`set ${UP}${N} of your (.+) as active`))return F(m[2],f=>f.y=='C'||f.y=='LC'||f.y=='L'||f.m?[['af',num(m[1]),f.y?f:{...f,y:'LC'}]]:null);
 if(M(`play ${UP}${N} (.+?) from your (hand or trash|hand|trash)( rested)?`))return F(m[2],f=>f.y!='E'&&f.y!='LC'?[['gi',num(m[1]),f,{hand:'m',trash:'s','hand or trash':'ms'}[m[3].toLowerCase()],m[4]?1:0]]:null);
 if(M(`add ${UP}${N} (.+?) from your trash to your hand`))return F(m[2],f=>[['ri',num(m[1]),f]]);
 if(M(`look at ${N} cards? from the top of your deck,? and place them at the top or bottom of (?:the|your) deck in any order`))return[['ro',num(m[1])]];
 if(M(`add ${UP}${N} cards? from the top of your deck to the top of your Life cards`))return[['vm',num(m[1])]];
 if(M(`add ${N} cards? from the top(?: or bottom)? of your Life cards to your hand`))return[['vh',num(m[1]),/or bottom/.test(s)?1:0]];
 if(M(`trash ${UP}${N} cards? from the top of your opponent's Life cards`))return[['vt',num(m[1])]];if(M(`trash ${UP}${N} cards? from the top of your Life cards`))return[['vs',num(m[1])]];
 if(M(`add ${UP}${N} cards? from the top of your opponent's Life cards to the owner's hand`))return[['vo',num(m[1])]];
 if(M(`add ${UP}${N} (.+?) from your hand to the top of your Life cards(?: face-up| face-down)?`))return F(m[2],f=>[['hv',num(m[1]),f]]);
 if(M(`look at ${UP}1 card from the top of your or your opponent's Life cards,? and place it at the top or bottom of the Life cards`))return[['vg']];
 if(M(`${UP}${N} ${o}(.+?) will not become active in your opponent's next Refresh Phase`))return F(m[2],f=>f.y=='C'||f.y=='LC'?[['nr',num(m[1]),f]]:null);
 if(M(`${UP}${N} ${o}(.+?) cannot attack${DU}`))return F(m[2],f=>{const u=dur(m[3]);return u&&f.y=='C'?[['na',num(m[1]),f,u]]:null});
 if(M(`${UP}${N} ${o}(.+?) cannot be rested${DU}`))return F(m[2],f=>'ne'.includes(dur(m[3])||'x')&&f.y=='C'?[['ns',num(m[1]),f]]:null);
 if(M(`your opponent cannot activate \\[Blocker\\]${DU}`)){const u=dur(m[1]);return u=='t'||u=='b'?[['nb',u]]:null}
 if(M('you cannot play Character cards during this turn'))return[['st']];
 if(M(`your opponent returns ${N} DON!! cards? from their field to their DON!! deck`))return[['ad',num(m[1])]];
 if(M(`negate the effects? of ${UP}${N} ${o}(.+?) during this turn`))return F(m[2],f=>f.y=='C'||f.y=='LC'||f.y=='L'?[['ne',num(m[1]),f]]:null);
 if(M('play this (?:Character )?card(?: from your trash)?( rested)?'))return[['pt',m[1]?1:0]];if(M('add this (?:Character )?card (?:from your trash )?to your hand'))return[['th']];
 if(M('trash this Character'))return[['ts']];if(M('rest this Character'))return[['rs']];if(M('KO this Character'))return[['ts']];if(M('place this Character at the bottom of (?:the owner\'s|your) deck'))return[['fs']];
 if(M('(?:this (?:Character|Leader|card)|it)\'s base power becomes the same as your opponent\'s Leader(?:\'s power)?(?: during this turn)'))return[['bl']];
 if(M(`set the power of ${UP}${N} ${o}(.+?) to 0 during this turn`))return F(m[2],f=>[['p0',num(m[1]),f]]);
 if(M('shuffle your deck'))return[['mz']];
 if(M(`${UP}${N} of your (.+?) can also attack active Characters during this turn`))return null;
 return null}
function frase(s){ // [{c,f}] oppure null
 s=s.trim().replace(/\.$/,'').replace(/^Then, /,'');if(!s)return[];let c=[],m;
 const a0=azione(s);if(a0)return[{f:a0}];
 if(m=s.match(/^[Ii]f (?!you do)/)){for(const x of s.matchAll(/, /g)){const k=cond(s.slice(0,x.index));if(k){const r=frase(s.slice(x.index+2).replace(/^then /,''));if(r)return[{c:k,f:r.every(z=>!z.c&&!z.k)?r.flatMap(z=>z.f):[['gr',r]]}]}}return null}
 if(m=s.match(/^(.+?) (if .+)$/)){const k=cond(m[2]),a=azione(m[1]);if(k&&a)return[{c:k,f:a}]}
 for(const x of s.matchAll(/, then |,? and |, /g)){const a=azione(s.slice(0,x.index));if(a){const r=frase(s.slice(x.index+x[0].length));if(r)return r.length==1&&!r[0].c&&!r[0].k?[{f:[...a,...r[0].f]}]:[{f:a},...r]}}
 return null}
const gr=(s)=>s.replace(/^([a-z])/,x=>x.toUpperCase());
function corpo(s){s=s.trim();
 // guardare le prime carte
 s=s.replace(new RegExp(`[Ll]ook at (\\d+) cards? from the top of your deck[;:,] (?:and )?(reveal|play|add|trash)? ?(?:a total of )?up to (?:a total of )?(\\d+) (.+?)( and add (?:it|them) to your hand|, add (?:it|them) to your hand|)(?:\\. Then, |\\.? ?,? and |, then )(place the rest at the (?:bottom|top or bottom) of (?:your|the) deck(?: in any order)?|trash the rest)`,'g'),(z,n,v,k,f,ag,fi)=>{const q=filt(f.replace(/ to your hand$/,''));if(!q||!(v=='reveal'&&ag||v=='add'&&/ to your hand$/.test(f)||v=='play'&&!ag))return z;return'@'+JSON.stringify([['ce',+n,+k,q,/trash/.test(fi)?1:/top or/.test(fi)?2:0,v=='play'?1:0]]).replace(/\. /g,'.\u00a0').replace(/, /g,',\u00a0')});
 s=s.replace(/[Ll]ook at (\d+) cards? from the top of your deck[;:,] (?:and )?add up to (\d+) cards? to your hand\. Then, place the rest at the bottom of your deck in any order/g,(z,n,k)=>'@'+JSON.stringify([['ce',+n,+k,{y:'*'},0,0]]));
 const r=[];for(let x of s.split(/\. (?=[A-Z@])/)){x=x.trim();if(!x)continue;
  const m=x.match(/^(?:Then, )?(@\[\[.*?\]\])(.*)$/);if(m){r.push({f:JSON.parse(m[1].slice(1).replace(/\u00a0/g,' '))});const q=m[2].replace(/^(?:,? and |,? then |\. )/,'').trim().replace(/^\.$/,'');if(q){const z=frase(q);if(!z)return null;r.push(...z)}continue}
  // "se ..., @"
  const mc=x.match(/^(?:Then, )?(If .+?), (@\[\[.*?\]\])(.*)$/);if(mc){const k=cond(mc[1]);if(!k)return null;r.push({c:k,f:JSON.parse(mc[2].slice(1).replace(/\u00a0/g,' '))});const q=mc[3].replace(/^(?:,? and |,? then |\. )/,'').trim().replace(/^\.$/,'');if(q){const z=frase(q);if(!z)return null;r.push(...z)}continue}
  let g;if(g=x.match(/^(?:Then, )?[Yy]ou may (.+?)(?:\.)?$/)){r.push({pend:g[1].replace(/\.$/,'')});continue}
  if(g=x.match(/^If you do, (.+)$/)){const p=r[r.length-1];if(!p||!p.pend)return null;const k=costo(p.pend),z=frase(g[1]);if(!k||!z)return null;r[r.length-1]={k,f:z.every(y=>!y.c&&!y.k)?z.flatMap(y=>y.f):[['gr',z]]};continue}
  if(g=x.match(/^(?:That card|It|The selected card) gains an additional \+(\d+) power during this battle/))return null;
  const z=frase(x);if(!z)return null;r.push(...z)}
 for(let i=0;i<r.length;i++)if(r[i].pend){const k=costo(r[i].pend),a=azione(r[i].pend);if(a)r[i]={op:1,f:a};else if(k)r[i]={k,f:[]};else return null}
 // la condizione iniziale vale per tutto il resto
 if(r.length>1&&r[0].c&&!r[0].k){const c=r[0].c;for(let i=1;i<r.length;i++)r[i]={...r[i],c:[...c,...(r[i].c||[])]}}
 return r}
const TAG={'On Play':'P','When Attacking':'A','Activate: Main':'M',Main:'Y',Counter:'C',Trigger:'T','On KO':'K','End of Your Turn':'F',"On Your Opponent's Attack":'O','On Block':'B'};
const RT=/\[(On Play|When Attacking|Activate: Main|Main|Counter|Trigger|On KO|Once Per Turn|DON!! x\d|Your Turn|Opponent's Turn|End of Your Turn|On Your Opponent's Attack|On Block)\]/;
/* effetti sempre attivi */
function fisso(s,cc){let m;s=s.trim().replace(/\.$/,'');let c=cc;
 if(/^\[(Blocker|Rush|Double Attack|Banish|Unblockable|Rush: Character)\]$/.test(s))return[];
 if(/^Under the rules of this game, you may have any number of this card in your deck$/.test(s))return[];
 if(m=s.match(/^If (.+)$/)){for(const x of s.matchAll(/, /g)){const k=cond(s.slice(0,x.index));if(k){const r=fisso(gr(s.slice(x.index+2)),[...c,...k]);if(r)return r}}return null}
 if(m=s.match(/^This (?:Character|Leader|card) gains (.+)$/)){const r=[];for(const x of m[1].split(/,? and /)){let q;if(q=x.match(/^\+(\d+) (power|cost)$/))r.push({w:'S',c,z:[q[2]=='cost'?'co':'fz',+q[1]]});else if((q=x.match(/^\[([^\]]+)\]$/))&&KW[q[1]])r.push({w:'S',c,z:['kw',KW[q[1]]]});else return null}return r}
 if(m=s.match(/^(?:All of your|Your) (.+?) gain \+(\d+) (power|cost)$/)){const f=filt(m[1]);return f&&(f.y=='C'||f.y=='LC'||f.y=='L'||f.m)?[{w:'S',c,z:['au',f,m[3]=='cost'?1:0,+m[2],0]}]:null}
 if(m=s.match(/^Your Leader gains \+(\d+) power$/))return[{w:'S',c,z:['au',{y:'L'},0,+m[1],0]}];
 if(m=s.match(/^Give all of your opponent's (Characters.*?) -(\d+) (power|cost)$/)){const f=filt(m[1]);return f?[{w:'S',c,z:['au',f,m[3]=='cost'?1:0,-m[2],1]}]:null}
 if(m=s.match(/^Give this (?:Leader|Character|card) -(\d+) power$/))return[{w:'S',c,z:['fz',-m[1]]}];
 if(/^This (?:Leader|Character) cannot attack$/.test(s))return[{w:'S',c,z:['na']}];
 if(/^This Character cannot be KO'd by (?:your opponent's )?effects$/.test(s))return[{w:'S',c,z:['ik']}];
 if(/^This Character cannot be KO'd in battle$/.test(s))return[{w:'S',c,z:['ib']}];
 return null}
function carta(n){let t=C[n][6].replace(/\u2212|\u2013/g,'-').replace(/\u2019/g,"'").replace(/K\.O\./g,'KO').replace(/\u00a0/g,' ');
 t=t.replace(/\([^)]*\)/g,'').replace(/Activate this card's \[(Main|Counter|On Play|Activate: Main)\] effect/g,(z,w)=>'@[["at","'+TAG[w]+'"]]');
 t=t.replace(/(with|and) a \[Trigger\]/g,'$1 a @TR@');t=t.replace(/\[On K\.?O\.?\]/g,'[On KO]');const E=[];
 // blocchi: ogni gruppo di etichette apre un effetto
 const pezzi=[];for(const l of t.split('\n')){if(/^\s*•/.test(l)){if(!pezzi.length)return null;pezzi[pezzi.length-1].sub.push(l.replace(/^\s*•\s*/,''));continue}
  let r=l.trim();if(!r)continue;const g=new RegExp('((?:'+RT.source+'/?\\s*)+)','g');let p=0,tag='';const out=[];for(const x of r.matchAll(g)){const pre=r.slice(p,x.index);if(tag||pre.trim())out.push([tag,pre]);tag=x[0];p=x.index+x[0].length}out.push([tag,r.slice(p)]);
  for(const[a,b]of out)pezzi.push({tag:a,s:b.trim(),sub:[]})}
 for(let z of pezzi){let s=z.s;const tg=[...z.tag.matchAll(new RegExp(RT.source,'g'))].map(x=>x[1]),w=tg.map(x=>TAG[x]).filter(Boolean),c=[];let u=0,dx=0;
  for(const x of tg){if(x=='Once Per Turn')u=1;if(x=='Your Turn')c.push(['mio']);if(x=="Opponent's Turn")c.push(['suo']);if(/^DON/.test(x))c.push(['dx',+x.slice(7)])}
  s=s.replace(/^(?:\[(?:Blocker|Rush|Double Attack|Banish|Unblockable|Rush: Character)\]\s*)+(?=\S)/,'').replace(/(?:\[(?:Blocker|Rust)\]\s*)+$/,x=>x);
  if(/@TR@/.test(s)&&0)return null;
  if(!w.length){if(u)return null;if(!s&&!z.sub.length)continue;if(z.sub.length)return null;let r=[];const ps=s.split(/\. (?=[A-Z])/);for(const q of ps){const a=fisso(q,c);if(!a)return null;r.push(...a)}E.push(...r);continue}
  // costi
  let k=null,op=0;s=s.replace(/^DON!! -(\d+) ?[:：]? ?(?!.*?: )/,(q,x)=>{k=[['dm',+x]];return''});
  let m;if(!k&&(m=s.match(/^((?:(?!\. ).)*?): (.+)$/s))&&!m[1].startsWith('@')&&!/Choose one|Look at/i.test(m[1])){let pre=m[1],ic=null,y;if(y=pre.match(/^(If .+?), (?:you may )(.+)$/)){ic=cond(y[1]);if(!ic)return null;pre=y[2]}k=costo(pre);if(!k)return null;if(ic)c.push(...ic);op=1;s=m[2]}
  else if(!k&&(m=s.match(/^([➀-➉①-⑩]) *(?::)? *(.+)$/s))){k=costo(m[1]);s=m[2]}
  let f;const so=s.match(/^(?:(If .+?), )?(Your opponent chooses one|[Cc]hoose one):?\s*$/);
  if(so&&z.sub.length){if(so[1]){const q=cond(so[1]);if(!q)return null;c.push(...q)}const a=z.sub.map(corpo);if(a.some(x=>!x))return null;f=[{f:[['un',a,/^Your/.test(so[2])?1:0]]}]}
  else{if(z.sub.length)return null;
   // "quella carta prende altri +N"
   let ag=null;const q=s.match(/^(.*?)\. Then, (if .+?), that card gains an additional \+(\d+) power during this battle\.?$/i);if(q){const cc=cond(q[2]);if(!cc)return null;ag=[cc,+q[3]];s=q[1]}
   f=corpo(s);if(!f||!f.length)return null;if(ag){if(f[0].f.length!=1||f[0].f[0][0]!='ep'||f[0].f[0][4]!='b')return null;f[0].ag=ag}}
  const e={w:w.join('')};if(c.length)e.c=c;if(u)e.u=1;if(k)e.k=k;e.f=f;E.push(e)}
 return E}
if(require.main===module||process.argv[1].endsWith('impara.js')){const R={},no=[];for(const n in C){if(fatte.has(n)||!(SF0[n]||'').includes('o'))continue;let r=null;try{r=carta(n)}catch(e){no.push(n+' ERR '+e.message)}if(r&&r.length)R[n]=r;else no.push(n)}
 fs.writeFileSync('/home/claude/prova/fx.json',JSON.stringify(R));fs.writeFileSync('/home/claude/prova/no.json',JSON.stringify(no));
 console.log('capite',Object.keys(R).length,'no',no.length,'totale auto',610+Object.keys(R).length,'byte',JSON.stringify(R).length,no.filter(x=>x.includes('ERR')).slice(0,3))}
module.exports={carta,cond,costo,filt,frase,corpo,azione,C};
