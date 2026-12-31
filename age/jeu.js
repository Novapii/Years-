{
// F (France et francophones) et I (international) viennent de personnes.js ; esc, DEC, col, pt, ecart, proches et friseHTML de commun.js ; Titres de titres.js ; Photos de photos.js
const $=id=>document.getElementById(id),app=$('app'),KEY='age1',MIN=18,MAX=100;
// âge aujourd'hui ; les moins de 18 ans ne sont jamais proposés
const age=d=>{const [y,m,j]=d.split('-').map(Number),n=new Date(),a=n.getFullYear()-y;return n.getMonth()+1<m||n.getMonth()+1===m&&n.getDate()<j?a-1:a};
const who=(t,d,c,vo,o)=>({k:t,t,d,c:c.filter(Boolean),vo:vo||'',y:age(d),o});
const adult=x=>x.y>=MIN&&x.y<=MAX&&x.c.length;
const parse=(txt,o)=>txt.split('\n').filter(Boolean).map(l=>l.split('|')).map(a=>who(a[0],a[1],a.slice(2,5),a[5],o)).filter(adult);
// « nom ; 12/05/1980 ; indice ; indice »
const parseOwn=txt=>txt.split('\n').map(l=>{const a=l.split(/\s*;\s*/).map(x=>x.trim()),m=(a[1]||'').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);return a[0]&&m&&a[2]?who(a[0],`${m[3]}-${m[2]}-${m[1]}`,a.slice(2,5),'','p'):null}).filter(x=>x&&adult(x));
const base=[...parse(F,'f'),...parse(I,'i')];
// s : home, play (un seul téléphone), lobby et tel (chacun son téléphone), end
const fresh=()=>({s:'home',mode:'solo',room:null,r:null,n:0,names:['',''],v:4,goal:7,src:'all',dec:DEC.map(()=>1),own:'',seen:[],pl:[],turn:0,first:0,cur:null,g:null,gs:{},ind:1,rev:0,bonus:null,quit:0,photo:2});
let S=fresh(),SONGS=new Map();
const load=d=>{if(d&&d.names&&d.pl){S={...fresh(),...d};if(d.v!==4){S.s='home';S.pl=[];S.room=S.r=S.cur=null;S.rev=0;S.v=4}}};
const index=()=>{SONGS=new Map([...base,...parseOwn(S.own)].map(x=>[x.k,x]))};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const pool=()=>[...SONGS.values()].filter(x=>(x.o==='p'||S.src==='all'||x.o===S.src)&&S.dec[DEC.findIndex(d=>x.y>=d[1]&&x.y<=d[2])]);
const draw=()=>{const held=new Set(S.pl.flatMap(p=>p.tl));if(S.cur)held.add(S.cur);
  let p=pool().filter(x=>!held.has(x.k)&&!S.seen.includes(x.k));
  if(!p.length){S.seen=[];p=pool().filter(x=>!held.has(x.k))}
  // longue partie : quand tout a déjà été gagné, on repasse sur l'ensemble
  if (!p.length) p = pool().filter(x => x.k !== S.cur);
  if(!p.length)return null;
  // une tranche d'âge au hasard d'abord, pour varier
  const ds=[...new Set(p.map(x=>dn(x.y)))],d=ds[Math.random()*ds.length|0];p=p.filter(x=>dn(x.y)===d);
  const k=p[Math.random()*p.length|0].k;S.seen.push(k);return k};
const tl=p=>p.tl.map(k=>SONGS.get(k)).filter(Boolean).sort((a,b)=>a.y-b.y);
// points : 1 pour l'âge le plus proche, PILE si elle est exacte, TITRE si le nom est trouvé ; p.x = points en plus de ceux des personnalités gagnées
const PILE=2,CHRONO=5,TITRE=3,DELAI=30,MILIEU=45,pts=p=>p.tl.length+(p.x||0),song=()=>SONGS.get(S.cur);
// un seul téléphone : points du joueur i pour cette personnalité ; un nom trouvé l'emporte sur les âges
const earn=i=>{const y=song().y;return S.bonus!=null?(S.bonus===i?TITRE:0):proches(S.gs,y).includes(String(i))?(S.gs[i]===y?PILE:1):0};
const frise=(pins,marks,slide)=>friseHTML(MIN,MAX,pins,marks,slide?S.g??MILIEU:null);
// ---- indices : 1 au départ, puis un de plus à chaque fois, et enfin le nom
const inPlay=()=>S.s==='play'||S.s==='tel',named=()=>S.ind>song().c.length;
const clues=()=>{const x=song();return `<ol class="clues">${x.c.slice(0,S.ind).map(c=>`<li>${esc(c)}</li>`).join('')}</ol>${named()?`<p class="nom">${esc(x.t)}</p>`:''}`};
const more=()=>S.ind<=song().c.length;
const moreBtn=()=>more()?B('more','',S.ind<song().c.length?'Indice suivant':'Montrer le nom','main red'):'';
const paint=()=>{push();cue()};
// ---- photo : S.photo vaut 2 (dès le début), 1 (avec la réponse) ou 0 (jamais)
const pic=x=>{const p=Photos.voir(x);return p?.st==='ok'?`<img src="${esc(p.src)}" alt="${S.rev?esc(x.t):'Photo de la personnalité mystère'}" draggable="false">`:portrait()+(p&&p.st!=='wait'?'<span>Pas de photo</span>':'')};
const photo=()=>S.photo===2?`<div class="photo" data-p>${pic(song())}</div>`:'';
// à la réponse, rien ne s'affiche s'il n'y a pas de photo
const visage=x=>{const p=S.photo&&Photos.voir(x);return `<div class="visage" data-p>${p?.st==='ok'?pic(x):''}</div>`};
const credit=x=>{const p=S.photo&&Photos.voir(x);return `<p class="small credit" data-c>${p?.st==='ok'?`Photo : <a href="${esc(p.lien)}" target="_blank" rel="noopener">${esc(p.credit)}</a>`:''}</p>`};
const montre=()=>{const x=song();if(!x||!inPlay())return;const a=app.querySelector('[data-p]'),c=app.querySelector('[data-c]');if(a)a.innerHTML=a.className==='photo'||Photos.voir(x)?.st==='ok'?pic(x):'';if(c)c.outerHTML=credit(x);const w=app.querySelector('[data-w]');if(w)w.outerHTML=wiki(x);push()};
const cue=()=>{const x=inPlay()&&S.photo&&song();if(x)Photos.charge(x,y=>{if(y.k===S.cur)montre()})};
// image introuvable ou bloquée : on remet la silhouette
app.addEventListener('error',e=>{const b=e.target.tagName==='IMG'&&e.target.closest('[data-p]');if(b)b.innerHTML=b.className==='photo'?portrait()+'<span>Pas de photo</span>':''},true);
const wiki=x=>`<a class="go" data-w href="https://fr.wikipedia.org/wiki/${encodeURIComponent((Photos.voir(x)?.page||x.t).replace(/ /g,'_'))}" target="_blank" rel="noopener">Voir sa page Wikipédia</a>`;
const born=x=>new Date(x.d+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}).replace(/^1 /,'1er ');
// un nom de famille suffit s'il ne désigne qu'une personne de la liste
const nom=(v,x,all)=>{const r=Titres(v,x,all);if(r===1)return 1;const n=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,''),last=p=>n(p.t.split(' ').slice(1).join(' ')),g=n(v);
 if(!g||g!==last(x))return r;return all.some(p=>p.k!==x.k&&last(p)===g)?2:1};
const nextSong=()=>{S.g=S.bonus=null;S.gs={};S.rev=S.quit=0;S.ind=1;S.cur=draw();if(!S.cur)S.s='end'};
const portrait=()=>`<svg viewBox="0 0 200 200" aria-hidden="true"><defs><clipPath id="rond"><circle cx="100" cy="100" r="84"/></clipPath></defs><circle cx="100" cy="100" r="96" fill="#fff"/><circle cx="100" cy="100" r="84" fill="#ff8a1f"/><g clip-path="url(#rond)" fill="#2a1259"><path d="M22 200c0-46 34-64 78-64s78 18 78 64Z"/><path d="M82 112h36v34q-18 14-36 0Z"/><rect x="58" y="32" width="84" height="98" rx="41"/></g><path d="M83 69c1-24 36-23 36 0c0 15-18 14-18 29" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><circle cx="101" cy="114" r="7" fill="#fff"/></svg>`;
const card=x=>`<li class="c" style="--d:${col(x.y)}"><span class="big">${x.y}</span><span><b>${esc(x.t)}</b>${esc(x.c[0])}</span></li>`;
const B=(a,v,t,c='',x='')=>`<button type="button" data-a="${a}" data-v="${v}" class="${c}" ${x}>${t}</button>`;
const press=b=>`aria-pressed="${!!b}"`;
const home=()=>{const n=pool().length,tel=S.mode==='tel'&&NET;return `<div class="hero">${portrait()}<div><h1>Guess My Age</h1><p>Regarde la photo et les indices, devine son âge.</p></div></div>
<a class="other" href="../">Changer de jeu</a><h3 style="margin-top:8px">Comment jouer ?</h3>${modesHTML(tel,NET)}
${tel?'<p>Cet appareil montre la photo et les indices : une télé, un ordinateur ou une tablette, c\'est l\'idéal. Les autres scannent un code et répondent tous en même temps, avec un buzzer.</p>':`${NET===0?'<p class="small">Pour jouer avec plusieurs téléphones, le jeu doit être en ligne en « Web Service ».</p>':''}<h3>Joueurs ou équipes</h3>${S.names.map((x,i)=>`<div class="pl"><input id="n${i}" data-n="${i}" maxlength="18" autocomplete="off" aria-label="Nom du joueur ${i+1}" placeholder="Joueur ${i+1}" value="${esc(x)}">${S.names.length>2?B('del',i,'×','',`aria-label="Retirer le joueur ${i+1}"`):''}</div>`).join('')}
${S.names.length<8?B('add','','Ajouter un joueur','','style="width:100%"'):''}`}
${reglagesHTML(`${S.goal} points${S.src==='all'?', tout le monde':S.src==='f'?', France et francophones':', international'}${S.dec.every(Boolean)?'':', âges choisis'}${S.photo===2?', avec photo':''}`,`<h3>Points à atteindre</h3><div class="row">${[5,7,10,20].map(g=>B('goal',g,g,'',press(S.goal===g))).join('')}</div>
<h3>Personnalités</h3><div class="row">${[['all','Tout'],['f','France et francophones'],['i','International']].map(([v,t])=>B('src',v,t,'',press(S.src===v))).join('')}</div>
<h3>Photo</h3><div class="row">${[[2,'Dès le début'],[1,'Avec la réponse'],[0,'Sans photo']].map(([v,t])=>B('photo',v,t,'',press(S.photo===v))).join('')}</div>
<h3>Tranches d'âge</h3><div class="row">${DEC.map((d,i)=>B('dec',i,d[0],'',press(S.dec[i]))).join('')}</div>`)}
<details><summary>Règles du jeu</summary><ul><li>La photo d'une personnalité et un premier indice s'affichent. Vous pouvez en demander d'autres, puis voir son nom.</li><li>Chacun choisit un âge à son tour, puis passe le téléphone. Les réponses restent cachées jusqu'à la fin.</li><li>Le plus proche du bon âge gagne 1 point, ou ${PILE} s'il est exact. À égalité, chacun marque.</li><li>Celui qui dit le nom avant qu'il s'affiche gagne ${TITRE} points, et l'âge ne compte plus.</li><li>Le premier au nombre de points choisi gagne.</li><li>L'âge est calculé à la date du jour. La photo peut dater de plusieurs années.</li><li>Les photos viennent de Wikipédia. Tu peux les garder pour la réponse ou les retirer dans les réglages.</li></ul></details>
<details><summary>Règles avec plusieurs téléphones</summary><ul><li>Tout le monde voit la même photo et les mêmes indices, et choisit un âge sur son téléphone, en même temps.</li><li>Dès qu'un joueur valide, les autres ont ${CHRONO} secondes pour répondre. À zéro, l'âge réglé sur leur téléphone est envoyé automatiquement.</li><li>Le plus proche du bon âge gagne 1 point, ou ${PILE} s'il est exact. À égalité, chacun marque.</li><li>Tu sais qui c'est ? Buzze avant que le nom s'affiche : tout s'arrête et tu as ${DELAI} secondes pour l'écrire. S'il est juste, tu gagnes ${TITRE} points et la manche est finie, sans passer par l'âge.</li><li>Raté, tu ne peux plus donner ce nom. À deux, c'est à l'autre de répondre ; à plusieurs, le buzzer rouvre pour les autres.</li><li>Le nom de famille suffit. Les petites fautes sont acceptées.</li><li>Le premier au nombre de points choisi gagne.</li></ul></details>
<details ${S.own?'open':''}><summary>Ajouter mes personnalités</summary><p>Une par ligne : nom ; date de naissance ; indice ; indice ; indice. Pourquoi pas vos amis ? Uniquement des adultes.</p><textarea id="own" rows="5" placeholder="Tonton Marc ; 12/05/1968 ; Il ronfle ; Il adore la pêche">${esc(S.own)}</textarea><p class="small" id="ownc">${ownc()}</p></details>
<div class="act">${B(tel?'create':'start','',tel?'Ouvrir la partie':'Lancer la partie','main',n<30?'disabled':'')}<span class="small" style="text-align:center">${n<30?`${n} personnalités : il en faut au moins 30, ajoute une tranche d'âge.`:`${n} personnalités en jeu`}</span></div>`};
const ownc=()=>{const n=parseOwn(S.own).length,l=S.own.split('\n').filter(x=>x.trim()).length;return n+(n>1?' personnalités ajoutées':' personnalité ajoutée')+(l>n?`, ${l-n} à corriger`:'')};
const score=()=>`<div class="top"><b>Guess My Age</b>${S.quit?`<span class="row">${B('quit2','','Arrêter la partie')}${B('quit0','','Continuer','plain')}</span>`:B('quit','','Quitter','plain')}</div><div class="score">${S.pl.map((p,i)=>`<span class="${S.rev?'':i===S.turn?'on':S.gs[i]!=null?'ok':''}"><b>${esc(p.n)}</b>${pts(p)}/${S.goal} points</span>`).join('')}</div>`;
// réponses de tous, de la plus proche à la plus lointaine
const reveal=x=>{const w=S.pl.map((p,i)=>i).filter(i=>earn(i)),who=esc(w.map(i=>S.pl[i].n).join(' et ')),l=Object.keys(S.gs).map(Number).sort((a,b)=>Math.abs(S.gs[a]-x.y)-Math.abs(S.gs[b]-x.y));
return score()+`<div class="rev" style="--d:${col(x.y)}">${visage(x)}<div class="big">${x.y} ans</div><h2>${esc(x.t)}</h2><p>Date de naissance : ${born(x)}</p></div>
<p class="msg" role="status">${S.bonus!=null?`${who} a trouvé le nom : ${TITRE} points.`:w.length>1?`Égalité : ${who} gagnent ${pt(earn(w[0]))}.`:earn(w[0])===PILE?`Âge exact ! ${who} gagne ${PILE} points.`:`${who} est le plus proche : 1 point.`}</p>
${frise([...l].sort((a,b)=>S.gs[a]-S.gs[b]).map(i=>({y:S.gs[i],w:earn(i)})),[[x.y,String(x.y),'r']])}
${classementHTML(S.pl.map((p,i)=>({n:p.n,v:S.gs[i],y:x.y,pts:earn(i),titre:S.bonus===i?'A dit le nom':''})),' ans')}
<h3>Quelqu'un a dit le nom avant ? (${TITRE} points)</h3><div class="row">${S.pl.map((p,i)=>B('bonus',i,esc(p.n),'',press(S.bonus===i))).join('')}</div>
${wiki(x)}${credit(x)}
<div class="act">${B('next','',S.pl.some((o,i)=>pts(o)+earn(i)>=S.goal)?'Voir le gagnant':'Personnalité suivante','main')}</div>`};
const play=()=>{const x=song();if(S.rev)return reveal(x);
const p=S.pl[S.turn],done=Object.keys(S.gs),next=S.pl[(S.turn+1)%S.pl.length];
return score()+`<div class="sheet${S.photo===2?' avec':''}">${photo()}<div><h2>Quel âge a cette personnalité ?</h2>${clues()}${moreBtn()}</div></div>
<h3>À ${esc(p.n)} de répondre</h3>
<div class="yr" style="margin-top:14px">${B('step',-1,'−','','aria-label="Un an de moins"')}<div class="big year" id="big" aria-live="polite">${S.g??'??'}</div>${B('step',1,'+','','aria-label="Un an de plus"')}</div>
${frise([],[],1)}
<p id="hint" style="font-weight:800;text-align:center;min-height:24px">Le plus proche du bon âge gagne.</p>
${done.length?'':`${B('skip','','Changer de personnalité','small','style="width:100%"')}`}
<div class="act">${B('reveal','',done.length===S.pl.length-1?'Valider et révéler':`Valider, puis passer à ${esc(next.n)}`,'main',S.g==null?'disabled':'')}</div>`};
const end=()=>{const r=[...S.pl].sort((a,b)=>pts(b)-pts(a)),w=r[0],tie=r.filter(p=>pts(p)===pts(w));
return `<div class="hero">${portrait()}<div><h2 style="font-size:32px">${tie.length>1?'Égalité':esc(w.n)}</h2><p>${tie.length>1?esc(tie.map(p=>p.n).join(' et ')):`gagne la partie avec ${pt(pts(w))}`}</p></div></div>
${podiumHTML(S.pl.map(p=>({n:p.n,p:pts(p)})))}
<details><summary>Voir les réponses gagnées</summary>${r.map(p=>`<h3>${esc(p.n)} : ${pt(pts(p))}</h3><ul class="tl">${tl(p).map(card).join('')}</ul>`).join('')}</details>
<div class="act">${B(S.room?'telstart':'start','','Revanche','main')}${B('home','','Changer les réglages')}</div>`};

// ==== chacun son téléphone : cet écran mène la partie, les téléphones répondent
// S.room = {code,key,me} ; S.r = manche : {go, ans:{id: année}, buzz:id, bn, hand, vague, wrong:[{id,v}], out:[id], title:id, resume, win:{id:1}, exact:{id:1}}
let NET=null,es=null,queued=0,buzzT=0,endT=0;
const post=(a,d)=>fetch('api/'+a,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
const link=()=>new URL('manette?code='+S.room.code,location.href).href;
const awake=async()=>{try{await navigator.wakeLock?.request('screen')}catch(e){}};
const create=async()=>{
 awake();
 try{const r=await post('new',{});if(!r.ok)throw 0;S.room={...await r.json(),me:0}}catch(e){NET=0;return render()}
 index();S.pl=[];S.r=null;S.cur=null;S.n=0;S.s='lobby';listen();render(1)};
// sourd : ce qui empêche cet écran d'entendre les téléphones, affiché dans l'attente des joueurs
let sourd = '', sourdT = 0;
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.room) listen(); });
const listen = () => {
  eveil();
  es?.close(); sourd = ''; clearTimeout(sourdT); const l = es = new Lien(`api/host?code=${S.room.code}&key=${encodeURIComponent(S.room.key)}`);
  sourdT = setTimeout(() => { if (es === l && l.readyState !== 1) { sourd = 'Cet écran n\'arrive pas à joindre le serveur. Vérifie sa connexion internet, puis recharge la page.'; render(); } }, 7000);
  l.onmessage = m => { sourd = ''; heard(m); };
  // la partie est ouverte dans un autre onglet : on la reprend dès qu'on revient sur celui-ci
  l.onstop = () => { if (es !== l || !S.room) return; sourd = 'Cette partie est aussi ouverte dans un autre onglet. Touche l\'écran pour la reprendre ici.'; render(); const ici = () => { removeEventListener('focus', ici); removeEventListener('pointerdown', ici); if (es === l && S.room) listen(); }; addEventListener('focus', ici); addEventListener('pointerdown', ici); };
  l.onerror = () => { if (es === l && S.room) setTimeout(() => S.room && es === l && listen(), 4000); };
};
const close=()=>{if(S.room){post('push',{code:S.room.code,key:S.room.key,all:{phase:'closed'},me:{}}).catch(()=>{});es?.close();es=null}S.room=S.r=null;clearTimeout(buzzT);clearTimeout(endT)};
const drop=id=>{S.pl=S.pl.filter(p=>p.id!==id);if(S.r?.buzz===id)unbuzz();render();check()};
const newRound=()=>{clearTimeout(buzzT);clearTimeout(endT);nextSong();S.n++;S.r={go:0,ans:{},buzz:null,out:[],wrong:[],bn:0,hand:0,vague:0,title:null,win:{},exact:{}}};
const telstart=()=>{S.pl.forEach(p=>{p.tl=[];p.x=0});S.cur=null;S.n=0;S.s='tel';newRound();render(1)};
const telnext=()=>{if(!S.rev)return;if(S.pl.some(p=>pts(p)>=S.goal))S.s='end';else newRound();render(1)};
const heard=m=>{
 if(m.t==='hello'){S.pl.forEach(p=>{p.on=m.on.includes(p.id)?1:0});return render()}
 let p=S.pl.find(x=>x.id===m.id);
 if(m.t==='join'){if(p){p.n=m.n;p.on=1}else S.pl.push(p={id:m.id,n:m.n,tl:[],x:0,on:1});return render()}
 if(!p)return;
 if(m.t==='off'){p.on=0;if(S.r?.buzz===p.id)unbuzz();render();return check()}
 if(m.t==='bye')return drop(p.id);
 if(m.t==='start'){if(S.s==='lobby'||S.s==='end')telstart();return}
 if(S.s!=='tel'||m.r!==S.n)return;
 if(m.t==='next')return telnext();
 if(S.rev)return;
 const r=S.r;
 // un buzz bloque tout le reste
 if(r.buzz&&m.t!=='title'&&m.t!=='pass')return;
 if(m.t==='ans'&&r.ans[p.id]==null&&Number.isInteger(m.v)&&m.v>=MIN&&m.v<=MAX){r.ans[p.id]=m.v;render();check()}
 else if(m.t==='undo'&&r.ans[p.id]!=null){delete r.ans[p.id];render();check()}
 else if(m.t==='buzz')buzz(p);
 else if(m.t==='title'&&r.buzz===p.id)title(p,m.v);
 else if(m.t==='pass'&&r.buzz===p.id)title(p,null);
 else if(m.t==='more')A.more()};
// le premier buzz reçu l'emporte et bloque la partie ; le joueur écrit le nom
const ask=(p,hand)=>{const r=S.r;r.buzz=p.id;r.hand=hand;r.vague=0;r.bn++;clearTimeout(buzzT);buzzT=setTimeout(()=>title(p,null),DELAI*1000+700)};
const buzz=p=>{const r=S.r;if(named()||r.buzz||r.out.includes(p.id))return;clearTimeout(endT);r.fin=0;beep(620,.28);ask(p,0);render()};
const unbuzz=()=>{const r=S.r;clearTimeout(buzzT);r.buzz=null;r.hand=0};
const title=(p,v)=>{const r=S.r;if(r?.buzz!==p.id||S.rev)return;const ok=v==null?0:nom(v,song(),[...SONGS.values()]);
 if(ok===2){r.vague++;return render()}
 if(ok){r.title=p.id;beep(880,.12);setTimeout(()=>beep(1320,.25),130);return doReveal()}
 // la main passée par l'autre peut être refusée sans perdre son propre buzz
 const refused=r.hand&&v==null;if(!refused){r.out.push(p.id);beep(170,.4);if(v)r.wrong.push({id:p.id,v})}
 // à deux, l'erreur donne directement la main à l'autre ; à plusieurs, le buzzer rouvre pour les autres
 const left=S.pl.filter(o=>o.on&&!r.out.includes(o.id)),duo=S.pl.filter(o=>o.on).length===2;
 if(!refused&&duo&&left.length)ask(left[0],1);else unbuzz();render();check()};
// titre refusé à tort : on peut le compter après coup
const grant=id=>{const r=S.r,p=S.pl.find(o=>o.id===id);if(!S.rev||!p||!r.wrong.some(w=>w.id===id))return;r.wrong=r.wrong.filter(w=>w.id!==id);if(!r.win[id])p.tl.push(S.cur);p.x=(p.x||0)+TITRE-(r.exact[id]?PILE:1);r.win[id]=1;r.given=[...(r.given||[]),id];render()};
// dès qu'un joueur valide, les autres ont CHRONO secondes ; quand tous ont répondu, on laisse 3 secondes pour un dernier buzz
// un buzz arrête le compte à rebours, qui repart ensuite du début
const check = () => {
  clearTimeout(endT); const r = S.r; if (S.s !== 'tel' || S.rev || !r) return montreCompte(); if (r.buzz) { r.fin = 0; return montreCompte(); }
  const l = S.pl.filter(p => p.on), a = p => r.ans[p.id] != null, tous = l.length > 0 && l.every(a), t = Date.now();
  if (!S.pl.some(a)) r.fin = 0; else { r.fin ||= t + CHRONO * 1000; if (tous) r.fin = Math.min(r.fin, t + 3000); }
  // un court délai en plus pour recevoir la réponse envoyée par les téléphones à la dernière seconde
  if (r.fin) endT = setTimeout(() => doReveal(), Math.max(0, r.fin - t) + (tous ? 0 : 900));
  montreCompte(); push();
};
const montreCompte = () => compte(S.s === 'tel' && !S.rev && !S.r?.buzz && S.r?.fin > Date.now() ? S.r.fin : 0);
const doReveal=garde=>{if(S.s!=='tel'||S.rev)return;const r=S.r,y=SONGS.get(S.cur).y;r.avant=Object.fromEntries(S.pl.map(p=>[p.id,[p.tl.length,p.x||0]]));clearTimeout(endT);clearTimeout(buzzT);r.buzz=null;r.y=y;
 if(r.title){const p=S.pl.find(o=>o.id===r.title);if(p){r.win[p.id]=1;p.x=(p.x||0)+TITRE-1}}
 else for(const id of proches(r.ans,y)){const p=S.pl.find(o=>o.id===id);if(!p)continue;r.win[id]=1;if(r.ans[id]===y){r.exact[id]=1;p.x=(p.x||0)+PILE-1}}
 for(const p of S.pl)if(r.win[p.id])p.tl.push(S.cur);
 S.rev=1;render(1)};
let ac=null;document.addEventListener('pointerdown',()=>{try{ac??=new AudioContext();ac.resume()}catch(e){}});
const beep=(f,d)=>{if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}};
// ce que chaque téléphone doit savoir ; le nom et l'âge n'y figurent qu'une fois révélés
const push=()=>{if(!S.room||queued)return;queued=1;setTimeout(()=>{queued=0;if(!S.room)return;
 const r=S.r,tel=S.s==='tel',x=tel&&S.rev?SONGS.get(S.cur):null,b=r?.buzz&&S.pl.find(p=>p.id===r.buzz);
 const all={reste:S.s==='tel'&&!S.rev&&!r?.buzz&&r?.fin?Math.max(0,r.fin-Date.now()):0,phase:tel?(S.rev?'reveal':'round'):S.s,r:S.n,goal:S.goal,gain:TITRE,pile:PILE,lo:MIN,hi:MAX,go:1,clues:tel&&!S.rev?song().c.slice(0,S.ind):[],nom:tel&&named()?song().t:null,more:tel&&more()?(S.ind<song().c.length?1:2):0,buzz:b?b.n:null,title:r?.title?S.pl.find(p=>p.id===r.title)?.n||'':null,
  pl:S.pl.map(p=>({n:p.n,b:pts(p),on:p.on,ok:tel&&r.ans[p.id]!=null?1:0,win:r?.win[p.id]?1:0,...(tel&&S.rev?{g:r.ans[p.id]??null,plus:gain(p)}:{})})),song:x?{t:x.t,a:x.c[0],y:x.y,p:S.photo&&Photos.voir(x)?.src||''}:null};
 const me={};for(const p of S.pl)me[p.id]={b:pts(p),i:S.pl.indexOf(p),tl:tl(p).map(f=>({y:f.y,t:f.t,a:f.c[0]})),ans:tel?r.ans[p.id]??null:null,out:r?.out.includes(p.id)?1:0,buzz:r?.buzz===p.id?{n:r.bn,hand:r.hand,vague:r.vague,sec:DELAI}:null,win:r?.win[p.id]?1:0,exact:r?.exact[p.id]?1:0,title:r?.title===p.id||r?.given?.includes(p.id)?1:0};
 post('push',{code:S.room.code,key:S.room.key,all,me}).catch(()=>{})},40)};
// manette affichée sous l'écran, pour jouer aussi sur cet appareil ; gardée hors du reste pour ne pas se recharger
const mine=()=>{const box=$('mine'),on=S.room?.me&&S.s!=='home',src=on?'manette?embed=1&code='+S.room.code:'';box.hidden=!on;if((box.dataset.src||'')!==src){box.dataset.src=src;box.innerHTML=on?`<iframe src="${src}" title="Ma manette"></iframe>`:''}};
// points de la manche pour le joueur p, et tableau des réponses
const gain=p=>{const r=S.r;return r.title===p.id||r.given?.includes(p.id)?TITRE:r.win[p.id]?(r.exact[p.id]?PILE:1):0};
const tableau=()=>classementHTML(S.pl.map(p=>({n:p.n,v:S.r.ans[p.id],y:S.r.y,pts:gain(p),titre:gain(p)===TITRE?'A trouvé le nom':'',total:pt(pts(p))})),' ans');
// année corrigée après coup : on rejoue le calcul des points de la manche
const recompte=()=>{const r=S.r;for(const p of S.pl){const a=r.avant?.[p.id];if(a){p.tl=p.tl.slice(0,a[0]);p.x=a[1]}}r.win={};r.exact={};S.rev=0;const d=r.given||[];r.given=null;doReveal(1);for(const id of d){r.wrong.push({id,v:''});grant(id)}};
const crew=()=>`<ul class="crew">${S.pl.map(p=>{const r=S.r,b=r?.buzz===p.id,a=S.s==='tel'&&r.ans[p.id]!=null,win=S.rev&&r.win[p.id];
 const st=!p.on?'Déconnecté':S.s==='lobby'?'Prêt':S.rev?(r.title===p.id||r.given?.includes(p.id)?`Nom trouvé, +${TITRE} points`:r.title?'Pas de point':a?`${r.ans[p.id]}, ${ecart(r.ans[p.id],r.y)}${win?` : +${r.exact[p.id]?PILE:1}`:''}`:'Pas de réponse'):b?(r.hand?'À son tour':'Buzz !'):r.buzz?'Bloqué':a?'A répondu':'Réfléchit...';
 return `<li class="${b?'bz':win?'win':a||S.s==='lobby'&&p.on?'ok':''}${p.on?'':' gone'}"><b>${esc(p.n)}</b><span>${st}</span>${S.s==='lobby'?B('kick',p.id,'×','x',`aria-label="Retirer ${esc(p.n)}"`):`<small>${pts(p)}/${S.goal} points</small>`}</li>`}).join('')}</ul>`;
const also=()=>B('me','',S.room.me?'Ne plus jouer sur cet appareil':'Jouer aussi sur cet appareil','plain small');
const lobby=()=>{const q=qrcode(0,'M');q.addData(link());q.make();
 return `<div class="top"><b>Guess My Age</b></div><div class="join"><div class="qr">${q.createSvgTag({cellSize:4,margin:8,scalable:true})}</div><div><h2>Scanne pour jouer</h2><p>Ou ouvre <b>${esc(new URL('manette',location.href).href.replace(/^https?:\/\//,''))}</b> et tape ce code :</p><div class="big code">${S.room.code}</div></div></div>
${S.pl.length?crew():'<p class="msg">En attente du premier joueur...</p>'}${sourd ? `<p class="msg" role="alert">${sourd}</p>` : ''}<div class="row">${also()}${B('quit2','','Annuler','plain small')}</div>
<div class="act">${B('telstart','','Lancer la partie','main',S.pl.length?'':'disabled')}</div>`};
const party=()=>{const r=S.r,x=SONGS.get(S.cur),last=S.pl.some(p=>pts(p)>=S.goal),tb=r.title&&S.pl.find(p=>p.id===r.title),bz=r.buzz&&S.pl.find(p=>p.id===r.buzz);
 const foot=`<div class="row">${also()}${S.quit?B('quit2','','Arrêter la partie')+B('quit0','','Continuer','plain'):B('quit','','Quitter','plain small')}<span class="small code2">Code ${S.room.code}</span></div>`;
 if(S.rev)return `<div class="rev" style="--d:${col(x.y)}">${visage(x)}<div class="big">${x.y} ans</div><h2>${esc(x.t)}</h2><p>Date de naissance : ${born(x)}</p>${tb?`<p>Nom trouvé par ${esc(tb.n)}</p>`:''}</div>${tableau()}${r.wrong.map(w=>`<div class="said"><span>${esc(S.pl.find(p=>p.id===w.id)?.n||'')} avait dit « ${esc(w.v)} »</span>${B('grant',w.id,'Compter juste','small')}</div>`).join('')}
<div class="act">${B('telnext','',last?'Voir le gagnant':'Personnalité suivante','main')}</div>
${wiki(x)}${credit(x)}${foot}`;
 const w=r.wrong.at(-1),miss=w?`${esc(S.pl.find(p=>p.id===w.id)?.n||'')} a dit « ${esc(w.v)} » : raté. `:'';
 return `<div class="sheet${S.photo===2?' avec':''}">${photo()}<div><h2>Quel âge a cette personnalité ?</h2>${clues()}${bz?`<h2 class="bang">${r.hand?`Au tour de ${esc(bz.n)}`:`${esc(bz.n)} a buzzé !`}</h2><p>${miss}Tout est bloqué en attendant le nom.</p>`:`${moreBtn()}<p>${miss}Le plus proche gagne 1 point, ${PILE} si c'est pile.${named()?'':` Tu sais qui c'est ? Buzze : ${TITRE} points !`}</p>`}</div></div>${crew()}
<div class="row">${B('telskip','','Changer de personnalité')}${B('telreveal','','Révéler maintenant')}</div>${foot}`};

let vu='';
const render=top=>{const f=document.activeElement,a=f?.dataset?.a,v=f?.dataset?.v,open=[...app.querySelectorAll('details')].map(d=>d.open);
  if(S.s==='play'&&!SONGS.get(S.cur))nextSong();
  if(S.s==='tel'&&!SONGS.get(S.cur))newRound();
  document.body.className=S.s==='tel'||S.s==='lobby'||S.room&&S.s==='end'?'tel':'';mine();
  const y=scrollY;app.innerHTML=S.s==='home'?home():S.s==='play'?play():S.s==='lobby'?lobby():S.s==='tel'?party():end();
  app.classList.toggle('top-rev',!!(top&&S.rev));if(top&&S.rev)roule(app.querySelector('.rev .big'));if(S.s==='end'&&vu!=='end')confettis(['#ff8a1f','#6a2be0','#fff','#ffd166','#ff7fa0']);vu=S.s;
  if(!top){app.querySelectorAll('details').forEach((d,i)=>{if(open[i])d.open=true});scrollTo(0,y);if(a)app.querySelector(`[data-a="${a}"][data-v="${v}"]`)?.focus({preventScroll:true})}else scrollTo(0,0);montreCompte();save();paint()};
const A={
 add(){S.names.push('');render();$('n'+(S.names.length-1))?.focus()},
 del(i){S.names.splice(i,1);render()},goal(v){S.goal=+v;render()},src(v){S.src=v;render()},photo(v){S.photo=+v;render()},dec(i){S.dec[i]=S.dec[i]?0:1;render()},
 start(){index();S.pl=S.names.map((n,i)=>({n:n.trim()||'Joueur '+(i+1),tl:[],x:0}));S.cur=null;S.turn=S.first=Math.random()*S.pl.length|0;S.s='play';nextSong();render(1)},
 step(v){S.g=Math.max(MIN,Math.min(MAX,(S.g??MILIEU)+ +v));render()},
 more(){if(S.r?.buzz||S.rev||!more())return;S.ind++;render()},
 skip(){nextSong();render(1)},
 reveal(){if(S.g==null)return;S.gs[S.turn]=S.g;S.g=null;S.turn=(S.turn+1)%S.pl.length;if(Object.keys(S.gs).length>=S.pl.length)S.rev=1;render(1)},
 bonus(i){S.bonus=S.bonus===+i?null:+i;render()},grant,
 next(){S.pl.map((p,i)=>earn(i)).forEach((n,i)=>{if(n){S.pl[i].tl.push(S.cur);S.pl[i].x=(S.pl[i].x||0)+n-1}});
  if(S.pl.some(o=>pts(o)>=S.goal))S.s='end';else{S.turn=S.first=(S.first+1)%S.pl.length;nextSong()}render(1)},
 mode(v){S.mode=v;render()},create,telstart(){awake();telstart()},telnext,telreveal(){doReveal()},telskip(){newRound();render(1)},me(){S.room.me=S.room.me?0:1;render()},
 kick(id){post('kick',{code:S.room.code,key:S.room.key,id});drop(id)},
 quit(){S.quit=1;render()},quit0(){S.quit=0;render()},quit2(){close();S.s='home';S.quit=0;render(1)},home(){close();S.s='home';render(1)}};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset.v)});
app.addEventListener('input',e=>{const t=e.target;if(t.dataset.n!=null){S.names[t.dataset.n]=t.value;save()}
 if(t.id==='yr'){S.g=+t.value;$('big').textContent=t.value;save()}
 if(t.id==='own'){S.own=t.value;index();$('ownc').textContent=ownc();save()}});
app.addEventListener('change',e=>{if(e.target.id==='own'||e.target.id==='yr')render()});
try{load(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
index();if(S.room){S.pl.forEach(p=>{p.on=0});if(S.r){S.r.buzz=null;S.r.fin=0}listen();setTimeout(check,1500)}
render(1);
fetch('api/ping').then(r=>r.json()).then(d=>{NET=d.ok?1:0}).catch(()=>{NET=0}).finally(()=>{if(S.s==='home')render()});
}
