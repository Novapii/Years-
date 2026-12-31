{
// F et I viennent de chansons.js ; esc, DEC, col, pt, ecart, proches et friseHTML de commun.js ; Chanson de artistes.js
const $=id=>document.getElementById(id),app=$('app'),KEY='years1',thisYear=new Date().getFullYear();
const parse=(txt,o)=>txt.split('\n').map(l=>l.split(o==='p'?/\s*[;|]\s*/:'|').map(x=>x.trim())).filter(a=>a.length>=3&&a[0]&&a[1]&&+a[2]>=1900&&+a[2]<=thisYear).map(a=>({k:a[0]+'|'+a[1],t:a[0],a:a[1],y:+a[2],o,yt:o==='p'?(a.slice(3).join(' ').match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/)||[])[1]:a[3],sp:o==='p'?(a.slice(3).join(' ').match(/track[\/:](\w{22})/)||[])[1]:a[4],h:o==='p'||a[5]==='1'}));
const base=[...parse(F,'f'),...parse(I,'i')];
// s : home, play (un seul téléphone), lobby et tel (chacun son téléphone), end
const fresh=()=>({s:'home',mode:'solo',room:null,r:null,n:0,names:['',''],v:4,goal:7,src:'all',big:0,dec:DEC.map(()=>1),own:'',fix:{},seen:[],pl:[],turn:0,first:0,cur:null,g:null,gs:{},rev:0,bonus:null,bart:0,quit:0});
let S=fresh(),SONGS=new Map();
const load=d=>{if(d&&d.names&&d.pl){S={...fresh(),...d};if(d.v!==4){S.s='home';S.pl=[];S.room=S.r=S.cur=null;S.rev=0;S.v=4}}};
const index=()=>{SONGS=new Map([...base,...parse(S.own,'p')].map(x=>[x.k,{...x,y:S.fix[x.k]||x.y}]))};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const pool=()=>[...SONGS.values()].filter(x=>(!S.big||x.h)&&(x.o==='p'||S.src==='all'||x.o===S.src)&&S.dec[DEC.findIndex(d=>x.y>=d[1]&&x.y<=d[2])]);
const draw=()=>{const held=new Set(S.pl.flatMap(p=>p.tl));if(S.cur)held.add(S.cur);
  let p=pool().filter(x=>!held.has(x.k)&&!S.seen.includes(x.k));
  if(!p.length){S.seen=[];p=pool().filter(x=>!held.has(x.k))}
  // longue partie : quand tout a déjà été gagné, on repasse sur l'ensemble
  if (!p.length) p = pool().filter(x => x.k !== S.cur);
  if(!p.length)return null;
  // une décennie au hasard d'abord, pour varier les époques, puis pas deux fois de suite le même artiste
  const dn=x=>DEC.findIndex(d=>x.y>=d[1]&&x.y<=d[2]),ds=[...new Set(p.map(dn))],d=ds[Math.random()*ds.length|0];p=p.filter(x=>dn(x)===d);
  const last=new Set(S.seen.slice(-15).map(k=>SONGS.get(k)?.a)),q=p.filter(x=>!last.has(x.a));if(q.length)p=q;
  const k=p[Math.random()*p.length|0].k;S.seen.push(k);return k};
const tl=p=>p.tl.map(k=>SONGS.get(k)).filter(Boolean).sort((a,b)=>a.y-b.y);
const lo=()=>Math.min(1945,...[...SONGS.values()].map(x=>x.y));
// points : 1 pour l'année la plus proche, PILE si elle est exacte, TITRE si le titre est trouvé, ARTISTE si c'est l'artiste seul ; p.x = points en plus de ceux des chansons gagnées
const PILE=2,CHRONO=5,TITRE=3,ARTISTE=2,DELAI=30,MILIEU=1990,pts=p=>p.tl.length+(p.x||0),song=()=>SONGS.get(S.cur);
// un seul téléphone : points du joueur i pour cette chanson ; un titre ou un artiste trouvé l'emporte sur les années
const earn=i=>{const y=song().y;return S.bonus!=null?(S.bonus===i?(S.bart?ARTISTE:TITRE):0):proches(S.gs,y).includes(String(i))?(S.gs[i]===y?PILE:1):0};
const frise=(pins,marks,slide)=>friseHTML(lo(),thisYear,pins,marks,slide?S.g??MILIEU:null);
// ---- mode fantôme : extrait Deezer de 30 s joué sans titre ni pochette
const au=new Audio();au.preload='auto';
let G={k:null,st:'',at:0,n:0};
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/gi,'oe').toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'');
const BAD=/\blive\b|remix|\bmix\b|karaok|cover|tribute|instrumental|acoust|sped|slowed|re-?record|reprise|symphon|en concert|medley|made famous|originally performed|demo/i;
const jsonp=q=>new Promise((ok,ko)=>{const c='dz'+Math.random().toString(36).slice(2),e=document.createElement('script'),fin=()=>{clearTimeout(t);delete window[c];e.remove()},t=setTimeout(()=>{fin();ko()},9000);
 window[c]=d=>{fin();d&&Array.isArray(d.data)?ok(d.data):ko()};e.onerror=()=>{fin();ko()};e.src='https://api.deezer.com/search?limit=25&output=jsonp&callback='+c+'&q='+encodeURIComponent(q);document.head.append(e)});
const main=a=>a.split(/ et |, (?!Wind|the )/)[0];
const choose=(x,l)=>{const T=norm(x.t),R=norm(main(x.a)).replace(/^the/,'');
 return l.filter(d=>{const t=norm(d.title_short||d.title),a=norm(d.artist.name);return d.preview&&(t===T||t.length>3&&T.length>3&&(t.includes(T)||T.includes(t)))&&(R.length<3?a===R:a.includes(R)||R.includes(a)&&a.length>3)&&!BAD.test(d.title.replace(x.t,'')+' '+d.album.title.replace(x.t,''))})
 .sort((a,b)=>(norm(b.title_short||b.title)===T)-(norm(a.title_short||a.title)===T)||b.rank-a.rank)[0]};
const loose=(x,l)=>l.find(d=>d.preview&&d.rank>5e5&&norm(d.title_short||d.title)===norm(x.t)&&!BAD.test(d.title+' '+d.album.title+' '+d.artist.name));
const inPlay=()=>S.s==='play'||S.s==='tel';
const cue=async()=>{if(!inPlay()||!S.cur||S.rev)return;const k=S.cur,x=SONGS.get(k);if(!x||G.k===k&&(G.st==='wait'||G.st==='ok'&&Date.now()-G.at<6e5))return;
 au.pause();G={k,st:'wait',at:0,n:G.n};paint();
 try{const a=main(x.a),t=x.t.replace(/"/g,'');const l=await jsonp(`artist:"${a}" track:"${t}"`);let d=choose(x,l)||loose(x,l);if(!d&&G.k===k)d=choose(x,await jsonp(a+' '+t));
  if(G.k!==k)return;
  if(d){au.src=d.preview;au.load();G.st='ok';G.at=Date.now();G.n=0;if(S.s==='tel'&&!S.r?.buzz)listenTo()}
  else if(S.g==null&&G.n<4&&!Object.keys(S.r?.ans||S.gs).length){G.n++;S.s==='tel'?newRound():nextSong();return render()}
  else G.st='none'}catch(e){if(G.k===k)G.st='net'}
 paint()};
const LAB={wait:'Je prépare la chanson...',none:'Pas d\'extrait pour cette chanson',net:'Connexion impossible, réessayer'};
const onAir=()=>!au.paused&&!au.ended;
const paint=()=>{const b=$('gh'),on=onAir(),bz=S.r?.buzz;if(b){b.textContent=LAB[G.st]||(on?'Pause':au.currentTime>0?'Réécouter':'Écouter la chanson mystère');b.disabled=G.st==='wait'||G.st==='none'||!!bz}
 app.querySelector('.deck svg g')?.classList.toggle('spin',on);push()};
for(const e of['play','pause','ended'])au.addEventListener(e,()=>{if(e==='play'&&S.s==='tel'&&S.r)S.r.go=1;paint()});
// lance l'extrait ; si le navigateur refuse le départ automatique, le bouton de l'écran reste là pour le faire
const listenTo=()=>{hide();au.play().then(hide).catch(e=>{if(e?.name==='NotSupportedError')G.st='net';paint()})};
au.addEventListener('error',()=>{if(G.st==='ok'){G.st='net';paint()}});
const hide=()=>{try{navigator.mediaSession.metadata=new MediaMetadata({title:'Chanson mystère',artist:'Years ??',album:''})}catch(e){}};
const links=(x,q)=>`<div class="row"><a class="go yt" href="${x.yt?`https://www.youtube.com/watch?v=${x.yt}`:`https://www.youtube.com/results?search_query=${q}`}" target="_blank" rel="noopener">YouTube</a><a class="go sp" href="${x.sp?`https://open.spotify.com/track/${x.sp}`:`https://open.spotify.com/search/${q}`}" target="_blank" rel="noopener">Spotify</a></div>`;
const nextSong=()=>{au.pause();S.g=S.bonus=null;S.bart=0;S.gs={};S.rev=S.quit=0;S.cur=draw();if(!S.cur)S.s='end'};
const vinyl=(on)=>`<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="106" cy="107" r="92" fill="#000" opacity=".2"/><g class="${on?'spin':''}"><circle cx="100" cy="100" r="94" fill="#1b0d26"/>${[84,75,66,57,48].map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="#4a3159" stroke-width="1.5"/>`).join('')}<path d="M100 100 38 30A94 94 0 0 1 74 10ZM100 100l62 70a94 94 0 0 1-36 20Z" fill="#fff" opacity=".13"/><circle cx="100" cy="100" r="35" fill="#ffcf1a"/><path d="M100 65a35 35 0 0 1 0 70Z" fill="#f7a8c4"/><path d="M92 76v26a8 7 0 1 0 5 6V86l14-4v14a8 7 0 1 0 5 6V70Z" fill="#1b0d26"/></g><circle cx="100" cy="100" r="3.5" fill="#fff"/></svg>`;
const card=x=>`<li class="c" style="--d:${col(x.y)}"><span class="big">${x.y}</span><span><b>${esc(x.t)}</b>${esc(x.a)}</span></li>`;
const B=(a,v,t,c='',x='')=>`<button type="button" data-a="${a}" data-v="${v}" class="${c}" ${x}>${t}</button>`;
const press=b=>`aria-pressed="${!!b}"`;
const home=()=>{const n=pool().length,tel=S.mode==='tel'&&NET;return `<div class="hero">${vinyl(1)}<div><h1>Years ??</h1><p>Écoute la chanson et devine son année.</p></div></div>
<a class="other" href="../">Changer de jeu</a><h3 style="margin-top:8px">Comment jouer ?</h3>${modesHTML(tel,NET)}
${tel?'<p>Cet appareil joue la musique : une télé, un ordinateur, une tablette ou un téléphone sur une enceinte. Les autres scannent un code et répondent tous en même temps, avec un buzzer.</p>':`${NET===0?'<p class="small">Pour jouer avec plusieurs téléphones, le jeu doit être en ligne en « Web Service ».</p>':''}<h3>Joueurs ou équipes</h3>${S.names.map((x,i)=>`<div class="pl"><input id="n${i}" data-n="${i}" maxlength="18" autocomplete="off" aria-label="Nom du joueur ${i+1}" placeholder="Joueur ${i+1}" value="${esc(x)}">${S.names.length>2?B('del',i,'×','',`aria-label="Retirer le joueur ${i+1}"`):''}</div>`).join('')}
${S.names.length<8?B('add','','Ajouter un joueur','','style="width:100%"'):''}`}
${reglagesHTML(`${S.goal} points, ${S.big?'grands tubes':'tous les titres'}${S.src==='all'?'':S.src==='f'?', françaises':', internationales'}${S.dec.every(Boolean)?'':', époques choisies'}`,`<h3>Points à atteindre</h3><div class="row">${[5,7,10,20].map(g=>B('goal',g,g,'',press(S.goal===g))).join('')}</div>
<h3>Chansons</h3><div class="row">${[['all','Tout'],['f','Françaises'],['i','Internationales']].map(([v,t])=>B('src',v,t,'',press(S.src===v))).join('')}</div>
<div class="row" style="margin-top:8px">${[[1,'Grands tubes'],[0,'Tous les titres']].map(([v,t])=>B('big',v,t,'',press(S.big===v))).join('')}</div>
<h3>Décennies</h3><div class="row">${DEC.map((d,i)=>B('dec',i,d[0],'',press(S.dec[i]))).join('')}</div>`)}
<details><summary>Règles du jeu</summary><ul><li>Appuie sur Écouter : un extrait de 30 secondes démarre sans afficher le titre ni l'artiste.</li><li>Chacun choisit une année à son tour, puis passe le téléphone. Les réponses restent cachées jusqu'à la fin.</li><li>Le plus proche de la bonne année gagne 1 point, ou ${PILE} si elle est exacte. À égalité, chacun marque.</li><li>Celui qui dit le titre avant la réponse gagne ${TITRE} points, ou ${ARTISTE} s'il dit seulement l'artiste. L'année ne compte alors plus.</li><li>Le premier au nombre de points choisi gagne.</li><li>L'année retenue est celle de la première sortie, en single ou en album.</li><li>Les extraits viennent de Deezer. Il faut une connexion internet.</li></ul></details>
<details><summary>Règles avec plusieurs téléphones</summary><ul><li>Tout le monde écoute le même extrait et choisit une année sur son téléphone, en même temps.</li><li>Dès qu'un joueur valide, les autres ont ${CHRONO} secondes pour répondre. À zéro, l'année réglée sur leur téléphone est envoyée automatiquement.</li><li>Le plus proche de la bonne année gagne 1 point, ou ${PILE} si elle est exacte. À égalité, chacun marque.</li><li>Tu connais le titre ou l'artiste ? Buzze : tout s'arrête et tu as ${DELAI} secondes pour écrire l'un des deux. Le titre rapporte ${TITRE} points, l'artiste seul ${ARTISTE}, et la manche est finie sans passer par l'année.</li><li>Raté, tu ne peux plus buzzer pour cette chanson. À deux, c'est à l'autre de répondre ; à plusieurs, le buzzer rouvre pour les autres.</li><li>Un seul des deux suffit, et le nom de famille aussi s'il désigne un seul artiste. Pour un duo, un des deux noms suffit. Les petites fautes sont acceptées.</li><li>Le premier au nombre de points choisi gagne.</li></ul></details>
<details ${S.own?'open':''}><summary>Ajouter mes chansons</summary><p>Une par ligne : titre ; artiste ; année ; lien YouTube ou Spotify. Le lien est facultatif, l'extrait est cherché tout seul.</p><textarea id="own" rows="5" placeholder="Titre ; Artiste ; 1998 ; https://youtu.be/...">${esc(S.own)}</textarea><p class="small" id="ownc">${ownc()}</p></details>
<div class="act">${B(tel?'create':'start','',tel?'Ouvrir la partie':'Lancer la partie','main',n<30?'disabled':'')}<span class="small" style="text-align:center">${n<30?`${n} chansons : il en faut au moins 30, ajoute une décennie.`:`${n} chansons en jeu`}</span></div>`};
const ownc=()=>{const n=parse(S.own,'p').length,l=S.own.split('\n').filter(x=>x.trim()).length;return n+(n>1?' chansons ajoutées':' chanson ajoutée')+(l>n?`, ${l-n} à corriger`:'')};
const score=()=>`<div class="top"><b>Years ??</b>${S.quit?`<span class="row">${B('quit2','','Arrêter la partie')}${B('quit0','','Continuer','plain')}</span>`:B('quit','','Quitter','plain')}</div><div class="score">${S.pl.map((p,i)=>`<span class="${S.rev?'':i===S.turn?'on':S.gs[i]!=null?'ok':''}"><b>${esc(p.n)}</b>${pts(p)}/${S.goal} points</span>`).join('')}</div>`;
// réponses de tous, de la plus proche à la plus lointaine
const reveal=(x,q)=>{const w=S.pl.map((p,i)=>i).filter(i=>earn(i)),who=esc(w.map(i=>S.pl[i].n).join(' et ')),l=Object.keys(S.gs).map(Number).sort((a,b)=>Math.abs(S.gs[a]-x.y)-Math.abs(S.gs[b]-x.y));
return score()+`<div class="rev" style="--d:${col(x.y)}"><div class="big">${x.y}</div><h2>${esc(x.t)}</h2><p>${esc(x.a)}</p></div>
<p class="msg" role="status">${S.bonus!=null?`${who} a trouvé ${S.bart?`l'artiste : ${ARTISTE}`:`le titre : ${TITRE}`} points.`:w.length>1?`Égalité : ${who} gagnent ${pt(earn(w[0]))}.`:earn(w[0])===PILE?`Année exacte ! ${who} gagne ${PILE} points.`:`${who} est le plus proche : 1 point.`}</p>
${frise([...l].sort((a,b)=>S.gs[a]-S.gs[b]).map(i=>({y:S.gs[i],w:earn(i)})),[[x.y,String(x.y),'r']])}
${classementHTML(S.pl.map((p,i)=>({n:p.n,v:S.gs[i],y:x.y,pts:earn(i),titre:S.bonus===i?(S.bart?'A trouvé l\'artiste':'A trouvé le titre'):''})),'')}
<h3>Quelqu'un a dit le titre avant ? (${TITRE} points)</h3><div class="row">${S.pl.map((p,i)=>B('bonus',i,esc(p.n),'',press(S.bonus===i&&!S.bart))).join('')}</div>
<h3>Ou seulement l'artiste ? (${ARTISTE} points)</h3><div class="row">${S.pl.map((p,i)=>B('bonusa',i,esc(p.n),'',press(S.bonus===i&&!!S.bart))).join('')}</div>
<h3>Écouter en entier</h3>${links(x,q)}
<details><summary>Année fausse ?</summary><p>Ta correction est gardée pour les prochaines parties.</p><div class="pl"><input id="fix" type="number" inputmode="numeric" aria-label="Année corrigée" value="${x.y}">${B('fix','','OK')}</div></details>
<div class="act">${B('next','',S.pl.some((o,i)=>pts(o)+earn(i)>=S.goal)?'Voir le gagnant':'Chanson suivante','main')}</div>`};
const play=()=>{const x=song(),q=encodeURIComponent(x.a+' '+x.t);if(S.rev)return reveal(x,q);
const p=S.pl[S.turn],done=Object.keys(S.gs),next=S.pl[(S.turn+1)%S.pl.length];
return score()+`<div class="deck">${vinyl(0)}<div><h2>À ${esc(p.n)} de répondre</h2><p>Le titre et l'artiste restent cachés jusqu'à la réponse.</p></div></div>
<button type="button" id="gh" data-a="ghost" class="main red">Je prépare la chanson...</button>
<div class="yr" style="margin-top:14px">${B('step',-1,'−','','aria-label="Un an de moins"')}<div class="big year" id="big" aria-live="polite">${S.g??'????'}</div>${B('step',1,'+','','aria-label="Un an de plus"')}</div>
${frise([],[],1)}
<p id="hint" style="font-weight:800;text-align:center;min-height:24px">Le plus proche de la bonne année gagne.</p>
${done.length?'':`${B('skip','','Changer de chanson','small','style="width:100%"')}
<details><summary>Écouter en entier</summary><p>Attention, YouTube et Spotify affichent le titre et l'artiste.</p>${links(x,q)}<p></p></details>`}
<div class="act">${B('reveal','',done.length===S.pl.length-1?'Valider et révéler':`Valider, puis passer à ${esc(next.n)}`,'main',S.g==null?'disabled':'')}</div>`};
const end=()=>{const r=[...S.pl].sort((a,b)=>pts(b)-pts(a)),w=r[0],tie=r.filter(p=>pts(p)===pts(w));
return `<div class="hero">${vinyl(1)}<div><h2 style="font-size:32px">${tie.length>1?'Égalité':esc(w.n)}</h2><p>${tie.length>1?esc(tie.map(p=>p.n).join(' et ')):`gagne la partie avec ${pt(pts(w))}`}</p></div></div>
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
 // un son muet pendant le toucher : le navigateur acceptera ensuite de lancer les extraits tout seul
 au.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';au.play().catch(()=>{});awake();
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
const telstart=()=>{S.pl.forEach(p=>{p.tl=[];p.x=0});S.cur=null;S.n=0;S.s='tel';G.n=0;newRound();render(1)};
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
 if(m.t==='ans'&&r.ans[p.id]==null&&Number.isInteger(m.v)&&m.v>=lo()&&m.v<=thisYear){r.ans[p.id]=m.v;render();check()}
 else if(m.t==='undo'&&r.ans[p.id]!=null){delete r.ans[p.id];render();check()}
 else if(m.t==='buzz')buzz(p);
 else if(m.t==='title'&&r.buzz===p.id)title(p,m.v);
 else if(m.t==='pass'&&r.buzz===p.id)title(p,null);
 else if(m.t==='again'&&!r.buzz&&!onAir())A.ghost()};
// le premier buzz reçu l'emporte et bloque la partie ; le joueur écrit le titre ou l'artiste
const ask=(p,hand)=>{const r=S.r;r.buzz=p.id;r.hand=hand;r.vague=0;r.bn++;clearTimeout(buzzT);buzzT=setTimeout(()=>title(p,null),DELAI*1000+700)};
const buzz=p=>{const r=S.r;if(!r.go||r.buzz||r.out.includes(p.id))return;r.resume=onAir();au.pause();clearTimeout(endT);r.fin=0;beep(620,.28);ask(p,0);render()};
const unbuzz=()=>{const r=S.r;clearTimeout(buzzT);r.buzz=null;r.hand=0;if(r.resume&&G.st==='ok'&&!au.ended)setTimeout(()=>{if(S.r===r&&!r.buzz&&!S.rev)listenTo()},500);r.resume=0};
const title=(p,v)=>{const r=S.r;if(r?.buzz!==p.id||S.rev)return;const [ok,quoi]=v==null?[0]:Chanson(v,song(),[...SONGS.values()]);
 if(ok===2){r.vague++;return render()}
 if(ok){r.title=p.id;r.art=quoi==='artiste'?1:0;beep(880,.12);setTimeout(()=>beep(1320,.25),130);return doReveal()}
 // la main passée par l'autre peut être refusée sans perdre son propre buzz
 const refused=r.hand&&v==null;if(!refused){r.out.push(p.id);beep(170,.4);if(v)r.wrong.push({id:p.id,v})}
 // à deux, l'erreur donne directement la main à l'autre ; à plusieurs, le buzzer rouvre pour les autres
 const left=S.pl.filter(o=>o.on&&!r.out.includes(o.id)),duo=S.pl.filter(o=>o.on).length===2;
 if(!refused&&duo&&left.length)ask(left[0],1);else unbuzz();render();check()};
// réponse refusée à tort : on peut le compter après coup
// annonce à voix haute, un seul téléphone : titre (a=0) ou artiste seul (a=1)
const bonus=(i,a)=>{const deja=S.bonus===i&&!!S.bart===!!a;S.bonus=deja?null:i;S.bart=deja?0:a;render()};
const grant=(id,a)=>{const r=S.r,p=S.pl.find(o=>o.id===id);if(!S.rev||!p||!r.wrong.some(w=>w.id===id))return;r.wrong=r.wrong.filter(w=>w.id!==id);if(!r.win[id])p.tl.push(S.cur);p.x=(p.x||0)+(a?ARTISTE:TITRE)-(r.exact[id]?PILE:1);r.win[id]=1;if(a)r.da=[...(r.da||[]),id];r.given=[...(r.given||[]),id];render()};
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
const doReveal=garde=>{if(S.s!=='tel'||S.rev)return;const r=S.r,y=SONGS.get(S.cur).y;r.avant=Object.fromEntries(S.pl.map(p=>[p.id,[p.tl.length,p.x||0]]));clearTimeout(endT);clearTimeout(buzzT);r.buzz=null;r.y=y;au.pause();
 if(r.title){const p=S.pl.find(o=>o.id===r.title);if(p){r.win[p.id]=1;p.x=(p.x||0)+(r.art?ARTISTE:TITRE)-1}}
 else for(const id of proches(r.ans,y)){const p=S.pl.find(o=>o.id===id);if(!p)continue;r.win[id]=1;if(r.ans[id]===y){r.exact[id]=1;p.x=(p.x||0)+PILE-1}}
 for(const p of S.pl)if(r.win[p.id])p.tl.push(S.cur);
 S.rev=1;render(1)};
let ac=null;document.addEventListener('pointerdown',()=>{try{ac??=new AudioContext();ac.resume()}catch(e){}});
const beep=(f,d)=>{if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}};
// ce que chaque téléphone doit savoir ; la chanson n'y figure qu'une fois révélée
const push=()=>{if(!S.room||queued)return;queued=1;setTimeout(()=>{queued=0;if(!S.room)return;
 const r=S.r,tel=S.s==='tel',x=tel&&S.rev?SONGS.get(S.cur):null,b=r?.buzz&&S.pl.find(p=>p.id===r.buzz);
 const all={reste:S.s==='tel'&&!S.rev&&!r?.buzz&&r?.fin?Math.max(0,r.fin-Date.now()):0,phase:tel?(S.rev?'reveal':'round'):S.s,r:S.n,goal:S.goal,gain:TITRE,garti:ARTISTE,pile:PILE,lo:lo(),hi:thisYear,go:r?.go?1:0,off:G.st==='ok'&&r?.go&&!onAir()?1:0,buzz:b?b.n:null,title:r?.title?S.pl.find(p=>p.id===r.title)?.n||'':null,quoi:r?.title?quoi(r.title):'',
  pl:S.pl.map(p=>({n:p.n,b:pts(p),on:p.on,ok:tel&&r.ans[p.id]!=null?1:0,win:r?.win[p.id]?1:0,...(tel&&S.rev?{g:r.ans[p.id]??null,plus:gain(p),quoi:quoi(p.id)}:{})})),song:x?{t:x.t,a:x.a,y:x.y}:null};
 const me={};for(const p of S.pl)me[p.id]={b:pts(p),i:S.pl.indexOf(p),tl:tl(p).map(f=>({y:f.y,t:f.t,a:f.a})),ans:tel?r.ans[p.id]??null:null,out:r?.out.includes(p.id)?1:0,buzz:r?.buzz===p.id?{n:r.bn,hand:r.hand,vague:r.vague,sec:DELAI}:null,win:r?.win[p.id]?1:0,exact:r?.exact[p.id]?1:0,title:r?.title===p.id||r?.given?.includes(p.id)?1:0,quoi:r?quoi(p.id):''};
 post('push',{code:S.room.code,key:S.room.key,all,me}).catch(()=>{})},40)};
// manette affichée sous l'écran, pour jouer aussi sur cet appareil ; gardée hors du reste pour ne pas se recharger
const mine=()=>{const box=$('mine'),on=S.room?.me&&S.s!=='home',src=on?'manette?embed=1&code='+S.room.code:'';box.hidden=!on;if((box.dataset.src||'')!==src){box.dataset.src=src;box.innerHTML=on?`<iframe src="${src}" title="Ma manette"></iframe>`:''}};
// points de la manche pour le joueur p, et tableau des réponses
// ce que le joueur a trouvé au buzzer, ou ce qu'on lui a compté juste après coup (r.given, et r.da pour l'artiste seul)
const quoi=id=>{const r=S.r;return r.title===id?(r.art?'l\'artiste':'le titre'):r.given?.includes(id)?(r.da?.includes(id)?'l\'artiste':'le titre'):''};
const gain=p=>{const r=S.r;return quoi(p.id)?(quoi(p.id)==='le titre'?TITRE:ARTISTE):r.win[p.id]?(r.exact[p.id]?PILE:1):0};
const tableau=()=>classementHTML(S.pl.map(p=>({n:p.n,v:S.r.ans[p.id],y:S.r.y,pts:gain(p),titre:quoi(p.id)&&`A trouvé ${quoi(p.id)}`,total:pt(pts(p))})),'');
// année corrigée après coup : on rejoue le calcul des points de la manche
const recompte=()=>{const r=S.r;for(const p of S.pl){const a=r.avant?.[p.id];if(a){p.tl=p.tl.slice(0,a[0]);p.x=a[1]}}r.win={};r.exact={};S.rev=0;const d=r.given||[],da=r.da||[];r.given=r.da=null;doReveal(1);for(const id of d){r.wrong.push({id,v:''});grant(id,da.includes(id)?1:0)}};
const crew=()=>`<ul class="crew">${S.pl.map(p=>{const r=S.r,b=r?.buzz===p.id,a=S.s==='tel'&&r.ans[p.id]!=null,win=S.rev&&r.win[p.id];
 const st=!p.on?'Déconnecté':S.s==='lobby'?'Prêt':S.rev?(quoi(p.id)?`A trouvé ${quoi(p.id)}, +${gain(p)} points`:r.title?'Pas de point':a?`${r.ans[p.id]}, ${ecart(r.ans[p.id],r.y)}${win?` : +${r.exact[p.id]?PILE:1}`:''}`:'Pas de réponse'):b?(r.hand?'À son tour':'Buzz !'):r.buzz?'Bloqué':a?'A répondu':'Réfléchit...';
 return `<li class="${b?'bz':win?'win':a||S.s==='lobby'&&p.on?'ok':''}${p.on?'':' gone'}"><b>${esc(p.n)}</b><span>${st}</span>${S.s==='lobby'?B('kick',p.id,'×','x',`aria-label="Retirer ${esc(p.n)}"`):`<small>${pts(p)}/${S.goal} points</small>`}</li>`}).join('')}</ul>`;
const also=()=>B('me','',S.room.me?'Ne plus jouer sur cet appareil':'Jouer aussi sur cet appareil','plain small');
const lobby=()=>{const q=qrcode(0,'M');q.addData(link());q.make();
 return `<div class="top"><b>Years ??</b></div><div class="join"><div class="qr">${q.createSvgTag({cellSize:4,margin:8,scalable:true})}</div><div><h2>Scanne pour jouer</h2><p>Ou ouvre <b>${esc(new URL('manette',location.href).href.replace(/^https?:\/\//,''))}</b> et tape ce code :</p><div class="big code">${S.room.code}</div></div></div>
${S.pl.length?crew():'<p class="msg">En attente du premier joueur...</p>'}${sourd ? `<p class="msg" role="alert">${sourd}</p>` : ''}<div class="row">${also()}${B('quit2','','Annuler','plain small')}</div>
<div class="act">${B('telstart','','Lancer la partie','main',S.pl.length?'':'disabled')}</div>`};
const party=()=>{const r=S.r,x=SONGS.get(S.cur),last=S.pl.some(p=>pts(p)>=S.goal),tb=r.title&&S.pl.find(p=>p.id===r.title),bz=r.buzz&&S.pl.find(p=>p.id===r.buzz),q=encodeURIComponent(x.a+' '+x.t);
 const foot=`<div class="row">${also()}${S.quit?B('quit2','','Arrêter la partie')+B('quit0','','Continuer','plain'):B('quit','','Quitter','plain small')}<span class="small code2">Code ${S.room.code}</span></div>`;
 if(S.rev)return `<div class="rev" style="--d:${col(x.y)}"><div class="big">${x.y}</div><h2>${esc(x.t)}</h2><p>${esc(x.a)}</p>${tb?`<p>${esc(tb.n)} a trouvé ${quoi(tb.id)}</p>`:''}</div>${tableau()}${r.wrong.map(w=>`<div class="said"><span>${esc(S.pl.find(p=>p.id===w.id)?.n||'')} avait dit « ${esc(w.v)} »</span>${B('grant',w.id,`Titre juste, +${TITRE}`,'small')}${B('granta',w.id,`Artiste juste, +${ARTISTE}`,'small')}</div>`).join('')}
<div class="act">${B('telnext','',last?'Voir le gagnant':'Chanson suivante','main')}</div>
<details><summary>Écouter en entier</summary>${links(x,q)}<p></p></details>
<details><summary>Année fausse ?</summary><p>Ta correction est gardée pour les prochaines parties.</p><div class="pl"><input id="fix" type="number" inputmode="numeric" aria-label="Année corrigée" value="${x.y}">${B('fix','','OK')}</div></details>${foot}`;
 const w=r.wrong.at(-1),miss=w?`${esc(S.pl.find(p=>p.id===w.id)?.n||'')} a dit « ${esc(w.v)} » : raté. `:'';
 return `<div class="deck">${vinyl(0)}<div>${bz?`<h2 class="bang">${r.hand?`Au tour de ${esc(bz.n)}`:`${esc(bz.n)} a buzzé !`}</h2><p>${miss}Tout est bloqué en attendant la réponse de ${esc(bz.n)}.</p>`:`<h2>Quelle année ?</h2><p>${miss}Le plus proche gagne 1 point, ${PILE} si c'est pile. Au buzzer, le titre rapporte ${TITRE} points et l'artiste ${ARTISTE}.</p>`}</div></div>
<button type="button" id="gh" data-a="ghost" class="main red">Je prépare la chanson...</button>${crew()}
<div class="row">${B('telskip','','Changer de chanson')}${B('telreveal','','Révéler maintenant')}</div>${foot}`};

let vu='';
const render=top=>{const f=document.activeElement,a=f?.dataset?.a,v=f?.dataset?.v,open=[...app.querySelectorAll('details')].map(d=>d.open);
  if(S.s==='play'&&!SONGS.get(S.cur))nextSong();
  if(S.s==='tel'&&!SONGS.get(S.cur))newRound();
  document.body.className=S.s==='tel'||S.s==='lobby'||S.room&&S.s==='end'?'tel':'';mine();
  const y=scrollY;app.innerHTML=S.s==='home'?home():S.s==='play'?play():S.s==='lobby'?lobby():S.s==='tel'?party():end();
  app.classList.toggle('top-rev',!!(top&&S.rev));if(top&&S.rev)roule(app.querySelector('.rev .big'));if(S.s==='end'&&vu!=='end')confettis(['#e2301a','#1f0f2b','#f7a8c4','#5fd3e6','#fff']);vu=S.s;
  if(!top){app.querySelectorAll('details').forEach((d,i)=>{if(open[i])d.open=true});scrollTo(0,y);if(a)app.querySelector(`[data-a="${a}"][data-v="${v}"]`)?.focus({preventScroll:true})}else scrollTo(0,0);montreCompte();save();if(!inPlay())au.pause();paint();cue()};
const A={
 add(){S.names.push('');render();$('n'+(S.names.length-1))?.focus()},
 del(i){S.names.splice(i,1);render()},goal(v){S.goal=+v;render()},src(v){S.src=v;render()},big(v){S.big=+v;render()},dec(i){S.dec[i]=S.dec[i]?0:1;render()},
 start(){index();S.pl=S.names.map((n,i)=>({n:n.trim()||'Joueur '+(i+1),tl:[],x:0}));S.cur=null;S.turn=S.first=Math.random()*S.pl.length|0;S.s='play';nextSong();render(1)},
 step(v){S.g=Math.max(lo(),Math.min(thisYear,(S.g??MILIEU)+ +v));render()},
 skip(){G.n=0;nextSong();render(1)},
 reveal(){if(S.g==null)return;S.gs[S.turn]=S.g;S.g=null;S.turn=(S.turn+1)%S.pl.length;if(Object.keys(S.gs).length>=S.pl.length)S.rev=1;render(1)},
 bonus(i){bonus(+i,0)},bonusa(i){bonus(+i,1)},grant(id){grant(id,0)},granta(id){grant(id,1)},
 fix(){const y=+$('fix').value;if(y>=1900&&y<=thisYear){S.fix[S.cur]=y;index();if(S.s==='tel'&&S.rev)return recompte();render(1)}},
 next(){S.pl.map((p,i)=>earn(i)).forEach((n,i)=>{if(n){S.pl[i].tl.push(S.cur);S.pl[i].x=(S.pl[i].x||0)+n-1}});
  if(S.pl.some(o=>pts(o)>=S.goal))S.s='end';else{S.turn=S.first=(S.first+1)%S.pl.length;nextSong()}render(1)},
 ghost(){if(G.st==='net'||Date.now()-G.at>6e5){G.k=null;return cue()}if(onAir())return au.pause();listenTo()},
 mode(v){S.mode=v;render()},create,telstart(){awake();telstart()},telnext,telreveal(){doReveal()},telskip(){G.n=0;newRound();render(1)},me(){S.room.me=S.room.me?0:1;render()},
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
