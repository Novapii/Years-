{
// F et I viennent de chansons.js ; esc, DEC, col, jet, place et friseHTML de commun.js
const $=id=>document.getElementById(id),app=$('app'),KEY='years1',thisYear=new Date().getFullYear();
const parse=(txt,o)=>txt.split('\n').map(l=>l.split(o==='p'?/\s*[;|]\s*/:'|').map(x=>x.trim())).filter(a=>a.length>=3&&a[0]&&a[1]&&+a[2]>=1900&&+a[2]<=thisYear).map(a=>({k:a[0]+'|'+a[1],t:a[0],a:a[1],y:+a[2],o,yt:o==='p'?(a.slice(3).join(' ').match(/(?:v=|youtu\.be\/|shorts\/)([\w-]{11})/)||[])[1]:a[3],sp:o==='p'?(a.slice(3).join(' ').match(/track[\/:](\w{22})/)||[])[1]:a[4],h:o==='p'||a[5]==='1'}));
const base=[...parse(F,'f'),...parse(I,'i')];
// s : home, play (un seul téléphone), lobby et tel (chacun son téléphone), end
const fresh=()=>({s:'home',mode:'solo',room:null,r:null,n:0,names:['',''],v:3,goal:7,tol:0,src:'all',big:0,dec:DEC.map(()=>1),own:'',fix:{},seen:[],pl:[],turn:0,cur:null,g:null,ch:null,rev:0,buy:0,bonus:0,open:0,quit:0});
let S=fresh(),SONGS=new Map();
const rnd=()=>1965+(Math.random()*48|0);
const load=d=>{if(d&&d.names&&d.pl){S={...fresh(),...d,v:3};if(!(d.v>=2)){S.s='home';S.pl=[];S.cur=S.ch=null}if(!(d.v>=3))S.tol=0;for(const p of S.pl)p.st??=rnd()}};
const index=()=>{SONGS=new Map([...base,...parse(S.own,'p')].map(x=>[x.k,{...x,y:S.fix[x.k]||x.y}]))};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const pool=()=>[...SONGS.values()].filter(x=>(!S.big||x.h)&&(x.o==='p'||S.src==='all'||x.o===S.src)&&S.dec[DEC.findIndex(d=>x.y>=d[1]&&x.y<=d[2])]);
const draw=()=>{const held=new Set(S.pl.flatMap(p=>p.tl));if(S.cur)held.add(S.cur);
  let p=pool().filter(x=>!held.has(x.k)&&!S.seen.includes(x.k));
  if(!p.length){S.seen=[];p=pool().filter(x=>!held.has(x.k))}
  if(!p.length)return null;
  // une décennie au hasard d'abord, pour varier les époques, puis pas deux fois de suite le même artiste
  const dn=x=>DEC.findIndex(d=>x.y>=d[1]&&x.y<=d[2]),ds=[...new Set(p.map(dn))],d=ds[Math.random()*ds.length|0];p=p.filter(x=>dn(x)===d);
  const last=new Set(S.seen.slice(-15).map(k=>SONGS.get(k)?.a)),q=p.filter(x=>!last.has(x.a));if(q.length)p=q;
  const k=p[Math.random()*p.length|0].k;S.seen.push(k);return k};
const tl=p=>p.tl.map(k=>SONGS.get(k)).filter(Boolean).sort((a,b)=>a.y-b.y);
const lo=()=>Math.min(1945,...[...SONGS.values()].map(x=>x.y));
// repères du joueur : année de départ + cartes gagnées
const pn=p=>[...tl(p),{y:p.st,s:1}].sort((a,b)=>a.y-b.y);
const near=(g,y,p=S.pl[S.turn])=>g!=null&&(S.tol?Math.abs(g-y)<=S.tol:g===y||!pn(p).some(c=>c.y===g||(c.y>g&&c.y<y)||(c.y<g&&c.y>y)));
// numéro de l'intervalle, et son nom
const slot=g=>pn(S.pl[S.turn]).reduce((n,c)=>n+(c.y<g?1:c.y===g?.5:0),0);
const side=g=>place(g,pn(S.pl[S.turn]).map(c=>c.y));
const same=()=>S.ch&&S.ch.g!=null&&(S.tol?S.ch.g===S.g:slot(S.ch.g)===slot(S.g));
const hint=()=>{const g=who().g;return g==null?(S.tol?'Fais glisser le curseur, puis ajuste avec − et +.':`Avant ou après ${S.pl[S.turn].tl.length?'tes repères':S.pl[S.turn].st} ? Fais glisser le curseur.`):S.tol?'':'Tu la places '+side(g)+'.'};
const verdict=()=>{const y=SONGS.get(S.cur).y;if(S.buy||near(S.g,y))return S.turn;if(S.ch&&near(S.ch.g,y))return S.ch.p;return -1};
const who=()=>S.ch||S;
const frise=(pins,marks,slide,zone)=>friseHTML(lo(),thisYear,pins,marks,slide?who().g??S.pl[S.turn].st:null,zone);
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
  else if(S.g==null&&G.n<4&&!Object.keys(S.r?.ans||{}).length){G.n++;S.s==='tel'?newRound():nextSong();return render()}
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
const nextSong=()=>{au.pause();S.g=S.ch=null;S.rev=S.buy=S.bonus=S.open=S.quit=0;S.cur=draw();if(!S.cur)S.s='end'};
const vinyl=(on)=>`<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="106" cy="107" r="92" fill="#000" opacity=".2"/><g class="${on?'spin':''}"><circle cx="100" cy="100" r="94" fill="#1b0d26"/>${[84,75,66,57,48].map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="#4a3159" stroke-width="1.5"/>`).join('')}<path d="M100 100 38 30A94 94 0 0 1 74 10ZM100 100l62 70a94 94 0 0 1-36 20Z" fill="#fff" opacity=".13"/><circle cx="100" cy="100" r="35" fill="#ffcf1a"/><path d="M100 65a35 35 0 0 1 0 70Z" fill="#f7a8c4"/><path d="M92 76v26a8 7 0 1 0 5 6V86l14-4v14a8 7 0 1 0 5 6V70Z" fill="#1b0d26"/></g><circle cx="100" cy="100" r="3.5" fill="#fff"/></svg>`;
const card=x=>`<li class="c" style="--d:${col(x.y)}"><span class="big">${x.y}</span><span><b>${esc(x.t)}</b>${esc(x.a)}</span></li>`;
const B=(a,v,t,c='',x='')=>`<button type="button" data-a="${a}" data-v="${v}" class="${c}" ${x}>${t}</button>`;
const press=b=>`aria-pressed="${!!b}"`;
const home=()=>{const n=pool().length,tel=S.mode==='tel'&&NET;return `<div class="hero">${vinyl(1)}<div><h1>Years ??</h1><p>Écoute la chanson et devine son année.</p></div></div>
<a class="other" href="../">Changer de jeu</a><h3 style="margin-top:8px">Comment jouer ?</h3><div class="row">${B('mode','solo','Un seul téléphone','',press(!tel))}${B('mode','tel','Chacun son téléphone','',press(tel)+(NET?'':' disabled'))}</div>
${tel?'<p>Cet appareil joue la musique : une télé, un ordinateur, une tablette ou un téléphone sur une enceinte. Les autres scannent un code et répondent tous en même temps, avec un buzzer.</p>':`${NET===0?'<p class="small">Pour jouer avec plusieurs téléphones, le jeu doit être en ligne en « Web Service ».</p>':''}<h3>Joueurs ou équipes</h3>${S.names.map((x,i)=>`<div class="pl"><input id="n${i}" data-n="${i}" maxlength="18" autocomplete="off" aria-label="Nom du joueur ${i+1}" placeholder="Joueur ${i+1}" value="${esc(x)}">${S.names.length>2?B('del',i,'×','',`aria-label="Retirer le joueur ${i+1}"`):''}</div>`).join('')}
${S.names.length<8?B('add','','Ajouter un joueur','','style="width:100%"'):''}`}
<h3>Cartes à réunir pour gagner</h3><div class="row">${[5,7,10].map(g=>B('goal',g,g,'',press(S.goal===g))).join('')}</div>
<h3>Pour gagner la carte</h3><div class="row">${[0,5,3,1].map(g=>B('tol',g,g?`À ${g} an${g>1?'s':''} près`:'Avant ou après','',press(S.tol===g))).join('')}</div>
<h3>Chansons</h3><div class="row">${[['all','Tout'],['f','Françaises'],['i','Internationales']].map(([v,t])=>B('src',v,t,'',press(S.src===v))).join('')}</div>
<div class="row" style="margin-top:8px">${[[1,'Grands tubes'],[0,'Tous les titres']].map(([v,t])=>B('big',v,t,'',press(S.big===v))).join('')}</div>
<h3>Décennies</h3><div class="row">${DEC.map((d,i)=>B('dec',i,d[0],'',press(S.dec[i]))).join('')}</div>
<div class="act">${B(tel?'create':'start','',tel?'Ouvrir la partie':'Lancer la partie','main',n<30?'disabled':'')}<span class="small" style="text-align:center">${n<30?`${n} chansons : il en faut au moins 30, ajoute une décennie.`:`${n} chansons en jeu`}</span></div>
<details><summary>Règles du jeu</summary><ul><li>Chacun commence avec 2 jetons et une année de départ tirée au hasard.</li><li>À chaque tour, appuie sur Écouter : un extrait de 30 secondes démarre sans afficher le titre.</li><li>Tu choisis une année sur la frise. Si la chanson est bien avant, après ou entre tes repères comme tu l'as dit, tu gagnes la carte et elle devient un nouveau repère.</li><li>Pour corser le jeu, règle la victoire à 5, 3 ou 1 an près.</li><li>L'année exacte rapporte 1 jeton en plus.</li><li>Tu donnes le titre et l'artiste avant de révéler : 1 jeton gagné, 5 au maximum.</li><li>1 jeton sert à changer de chanson, ou à contester : tu proposes une autre année et tu voles la carte si le joueur s'est trompé et toi non.</li><li>3 jetons achètent la carte sans deviner.</li><li>L'année retenue est celle de la première sortie, en single ou en album.</li><li>Les extraits viennent de Deezer. Il faut une connexion internet.</li></ul></details>
<details><summary>Règles avec plusieurs téléphones</summary><ul><li>Tout le monde écoute le même extrait et place la chanson sur sa propre frise, en même temps.</li><li>Bien placée, la carte est gagnée. Plusieurs joueurs peuvent gagner la même.</li><li>Tu reconnais la chanson ? Buzze. La musique s'arrête et tu as 12 secondes pour choisir la bonne parmi 4 : 1 jeton gagné. Raté, tu ne buzzes plus pour cette chanson.</li><li>L'année exacte rapporte 1 jeton. 3 jetons achètent la carte du tour.</li><li>Le premier au nombre de cartes choisi gagne. À égalité, les jetons départagent.</li></ul></details>
<details ${S.own?'open':''}><summary>Ajouter mes chansons</summary><p>Une par ligne : titre ; artiste ; année ; lien YouTube ou Spotify. Le lien est facultatif, l'extrait est cherché tout seul.</p><textarea id="own" rows="5" placeholder="Titre ; Artiste ; 1998 ; https://youtu.be/...">${esc(S.own)}</textarea><p class="small" id="ownc">${ownc()}</p></details>`};
const ownc=()=>{const n=parse(S.own,'p').length,l=S.own.split('\n').filter(x=>x.trim()).length;return n+(n>1?' chansons ajoutées':' chanson ajoutée')+(l>n?`, ${l-n} à corriger`:'')};
const score=()=>`<div class="top"><b>Years ??</b>${S.quit?`<span class="row">${B('quit2','','Arrêter la partie')}${B('quit0','','Continuer','plain')}</span>`:B('quit','','Quitter','plain')}</div><div class="score">${S.pl.map((p,i)=>`<span class="${i===S.turn?'on':''}"><b>${esc(p.n)}</b>${p.tl.length}/${S.goal}, ${jet(p.j)}</span>`).join('')}</div>`;
const span=y=>{if(S.tol)return [y-S.tol,y+S.tol];const l=pn(S.pl[S.turn]).map(c=>c.y);return [l.filter(c=>c<y).pop()??lo(),l.find(c=>c>y)??thisYear]};
const gap=(a,b)=>{const n=Math.abs(a-b);return n+(n>1?' ans':' an')};
const play=()=>{const p=S.pl[S.turn],x=SONGS.get(S.cur),l=tl(p),dj=S.pl[(S.turn+1)%S.pl.length],q=encodeURIComponent(x.a+' '+x.t);
if(S.rev){const w=verdict();return score()+`<div class="rev" style="--d:${col(x.y)}"><div class="big">${x.y}</div><h2>${esc(x.t)}</h2><p>${esc(x.a)}</p></div>
${frise(pn(p),[...(S.buy||S.g==null||S.g===x.y?[]:[[S.g,p.n+' : '+S.g]]),...(w!==S.turn&&S.ch&&S.ch.g!==x.y?[[S.ch.g,S.pl[S.ch.p].n+' : '+S.ch.g,'k']]:[]),[x.y,'','r']],0,span(x.y))}
<p class="msg" role="status">${S.buy?`${esc(p.n)} achète la carte.`:S.g===x.y?`Année exacte ! ${esc(p.n)} gagne la carte et 1 jeton.`:(m=>w===S.turn?`${S.tol?m:'Bien placée'} : ${esc(p.n)} gagne la carte.`:w>=0?`${S.tol?m:'Raté'}. ${esc(S.pl[w].n)} vole la carte !`:S.tol?`${m} : la carte est perdue.`:`Raté, c'était ${side(x.y).split(',')[0]}. La carte est perdue.`)(gap(S.g,x.y)+' d\'écart')}</p>
${S.buy?'':B('bonus','',`Titre et artiste trouvés : +1 jeton`,'',press(S.bonus)+' style="width:100%"')}
<h3>Écouter en entier</h3>${links(x,q)}
<div class="act">${B('next','',S.pl.some((o,i)=>o.tl.length+(i===w?1:0)>=S.goal)?'Voir le gagnant':'Joueur suivant','main')}</div>
<details><summary>Année fausse ?</summary><p>Ta correction est gardée pour les prochaines parties.</p><div class="pl"><input id="fix" type="number" inputmode="numeric" aria-label="Année corrigée" value="${x.y}">${B('fix','','OK')}</div></details>
${l.length?`<h3>Cartes de ${esc(p.n)}</h3><ul class="tl">${l.map(card).join('')}</ul>`:''}`}
const g=who().g,cn=S.ch?S.pl[S.ch.p].n:p.n;
const others=S.pl.map((o,i)=>i).filter(i=>i!==S.turn&&S.pl[i].j>0);
return score()+`<div class="deck">${vinyl(0)}<div><h2>À ${esc(p.n)} de jouer</h2><p>Le titre reste caché jusqu'à la réponse.</p></div></div>
<button type="button" id="gh" data-a="ghost" class="main" style="background:var(--red);color:light-dark(#fff,#1f0f2b)">Je prépare la chanson...</button>
<details><summary>Écouter en entier</summary><p>Attention, YouTube et Spotify affichent le titre. Demande à ${esc(dj.n)} de lancer la chanson.</p>${links(x,q)}<p></p></details>
<div class="row" style="margin-top:8px">${B('skip','','Changer (1 jeton)','small',p.j<1||S.ch?'disabled':'')}${B('buy','','Acheter (3 jetons)','small',p.j<3||S.ch?'disabled':'')}</div>
<h3>${S.ch?`${esc(cn)}, choisis une autre année`:S.tol?`${esc(cn)}, en quelle année est-elle sortie ?`:`${esc(cn)}, avant ou après ?`}</h3>
<div class="yr">${B('step',-1,'−','','aria-label="Un an de moins"')}<div class="big year" id="big" aria-live="polite">${g??'????'}</div>${B('step',1,'+','','aria-label="Un an de plus"')}</div>
${frise(pn(p),S.ch?[[S.g,p.n+' : '+S.g]]:[],1)}
<p id="hint" style="font-weight:800;text-align:center;min-height:24px">${hint()}</p>
<p class="small">Point rouge : l'année de départ de ${esc(p.n)} (${p.st}).${l.length?' Points noirs : ses cartes gagnées.':''}</p>
${S.g!=null&&others.length?`<h3>Quelqu'un conteste ? (1 jeton)</h3><div class="row">${others.map(i=>B('ch',i,esc(S.pl[i].n),'',press(S.ch&&S.ch.p===i))).join('')}</div>`:''}
<div class="act">${B('reveal','','Valider et révéler','main',g==null||same()?'disabled':'')}</div>`};
const end=()=>{const J=p=>S.room?p.j:0,r=[...S.pl].sort((a,b)=>b.tl.length-a.tl.length||J(b)-J(a)),w=r[0],tie=r.filter(p=>p.tl.length===w.tl.length&&J(p)===J(w));
return `<div class="hero">${vinyl(1)}<div><h2 style="font-size:32px">${tie.length>1?'Égalité':esc(w.n)}</h2><p>${tie.length>1?esc(tie.map(p=>p.n).join(' et ')):`gagne la partie avec ${w.tl.length} cartes`}</p></div></div>
${r.map(p=>`<h3>${esc(p.n)} : ${p.tl.length} ${p.tl.length>1?'cartes':'carte'}</h3>${frise(pn(p),[])}<ul class="tl">${tl(p).map(card).join('')}</ul>`).join('')}
<div class="act">${B(S.room?'telstart':'start','','Revanche','main')}${B('home','','Changer les réglages')}</div>`};

// ==== chacun son téléphone : cet écran mène la partie, les téléphones répondent
// S.room = {code,key,me} ; S.r = manche : {go, ans:{id: année ou 'buy'}, buzz, opts, out:[id], title:id, resume, win:{id:1}, exact:{id:1}}
let NET=null,es=null,queued=0,buzzT=0,endT=0;
const post=(a,d)=>fetch('api/'+a,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});
const link=()=>new URL('manette?code='+S.room.code,location.href).href;
const awake=async()=>{try{await navigator.wakeLock?.request('screen')}catch(e){}};
const create=async()=>{
 // un son muet pendant le toucher : le navigateur acceptera ensuite de lancer les extraits tout seul
 au.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';au.play().catch(()=>{});awake();
 try{const r=await post('new',{});if(!r.ok)throw 0;S.room={...await r.json(),me:0}}catch(e){NET=0;return render()}
 index();S.pl=[];S.r=null;S.cur=null;S.n=0;S.s='lobby';listen();render(1)};
const listen=()=>{es?.close();es=new EventSource(`api/host?code=${S.room.code}&key=${encodeURIComponent(S.room.key)}`);
 es.onmessage=e=>heard(JSON.parse(e.data));
 // connexion refusée : le navigateur n'insiste pas tout seul
 es.onerror=()=>{if(es?.readyState===2&&S.room)setTimeout(()=>S.room&&es?.readyState===2&&listen(),4000)}};
const close=()=>{if(S.room){post('push',{code:S.room.code,key:S.room.key,all:{phase:'closed'},me:{}}).catch(()=>{});es?.close();es=null}S.room=S.r=null;clearTimeout(buzzT);clearTimeout(endT)};
const drop=id=>{S.pl=S.pl.filter(p=>p.id!==id);if(S.r?.buzz===id)unbuzz();render();check()};
const newRound=()=>{clearTimeout(buzzT);clearTimeout(endT);nextSong();S.n++;S.r={go:0,ans:{},buzz:null,out:[],title:null,win:{},exact:{}}};
const telstart=()=>{S.pl.forEach(p=>{p.tl=[];p.j=2;p.st=rnd()});S.cur=null;S.n=0;S.s='tel';G.n=0;newRound();render(1)};
const telnext=()=>{if(!S.rev)return;if(S.pl.some(p=>p.tl.length>=S.goal))S.s='end';else newRound();render(1)};
const heard=m=>{
 if(m.t==='hello'){S.pl.forEach(p=>{p.on=m.on.includes(p.id)?1:0});return render()}
 let p=S.pl.find(x=>x.id===m.id);
 if(m.t==='join'){if(p){p.n=m.n;p.on=1}else S.pl.push(p={id:m.id,n:m.n,tl:[],j:2,st:rnd(),on:1});return render()}
 if(!p)return;
 if(m.t==='off'){p.on=0;if(S.r?.buzz===p.id)unbuzz();render();return check()}
 if(m.t==='bye')return drop(p.id);
 if(m.t==='start'){if(S.s==='lobby'||S.s==='end')telstart();return}
 if(S.s!=='tel'||m.r!==S.n)return;
 if(m.t==='next')return telnext();
 if(S.rev)return;
 const r=S.r;
 if(m.t==='ans'&&r.ans[p.id]==null&&Number.isInteger(m.v)&&m.v>=lo()&&m.v<=thisYear){r.ans[p.id]=m.v;render();check()}
 else if(m.t==='buy'&&r.ans[p.id]==null&&p.j>=3){p.j-=3;r.ans[p.id]='buy';render();check()}
 else if(m.t==='undo'&&r.ans[p.id]!=null){if(r.ans[p.id]==='buy')p.j+=3;delete r.ans[p.id];clearTimeout(endT);render()}
 else if(m.t==='buzz')buzz(p);
 else if(m.t==='title'&&r.buzz===p.id)title(p,m.v);
 else if(m.t==='again'&&!r.buzz&&!onAir())A.ghost()};
// le premier buzz reçu l'emporte ; la musique s'arrête et le joueur choisit parmi 4 chansons
const buzz=p=>{const r=S.r;if(!r.go||r.buzz||r.title||r.out.includes(p.id))return;
 const x=SONGS.get(S.cur),by=w=>[...SONGS.values()].filter(f=>f.a!==x.a&&f.t!==x.t&&Math.abs(f.y-x.y)<=w&&(f.o==='f')===(x.o==='f')&&(f.h||!x.h));
 let c=by(5);if(c.length<12)c=by(15);if(c.length<3)c=[...SONGS.values()].filter(f=>f.a!==x.a&&f.t!==x.t);
 const o=[];while(o.length<3){const f=c[Math.random()*c.length|0];if(!o.some(g=>g.a===f.a||g.t===f.t))o.push(f)}
 o.splice(Math.random()*4|0,0,x);r.opts=o.map(f=>f.k);r.resume=onAir();r.buzz=p.id;au.pause();
 clearTimeout(endT);beep(620,.28);clearTimeout(buzzT);buzzT=setTimeout(()=>title(p,-1),12600);render()};
const unbuzz=()=>{const r=S.r;clearTimeout(buzzT);r.buzz=r.opts=null;if(r.resume&&G.st==='ok'&&!au.ended)setTimeout(()=>{if(S.r===r&&!r.buzz&&!S.rev)listenTo()},500);r.resume=0};
const title=(p,v)=>{const r=S.r;if(r?.buzz!==p.id)return;
 if(r.opts[v]===S.cur){r.title=p.id;p.j=Math.min(5,p.j+1);beep(880,.12);setTimeout(()=>beep(1320,.25),130)}else{r.out.push(p.id);beep(170,.4)}
 unbuzz();render();check()};
// tout le monde a répondu : on laisse 3 secondes pour un dernier buzz
const check=()=>{clearTimeout(endT);if(S.s!=='tel'||S.rev||S.r.buzz)return;const l=S.pl.filter(p=>p.on);if(l.length&&l.every(p=>S.r.ans[p.id]!=null))endT=setTimeout(doReveal,S.r.title?900:3000)};
const doReveal=()=>{if(S.s!=='tel'||S.rev)return;const r=S.r,y=SONGS.get(S.cur).y;clearTimeout(endT);clearTimeout(buzzT);r.buzz=r.opts=null;
 for(const p of S.pl){const g=r.ans[p.id];if(g==null)continue;if(g===y){r.exact[p.id]=1;p.j=Math.min(5,p.j+1)}if(g==='buy'||near(g,y,p))r.win[p.id]=1}
 for(const p of S.pl)if(r.win[p.id])p.tl.push(S.cur);
 S.rev=1;render(1)};
let ac=null;document.addEventListener('pointerdown',()=>{try{ac??=new AudioContext();ac.resume()}catch(e){}});
const beep=(f,d)=>{if(!ac)return;try{const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}};
// ce que chaque téléphone doit savoir ; la chanson n'y figure qu'une fois révélée
const push=()=>{if(!S.room||queued)return;queued=1;setTimeout(()=>{queued=0;if(!S.room)return;
 const r=S.r,tel=S.s==='tel',x=tel&&S.rev?SONGS.get(S.cur):null,b=r?.buzz&&S.pl.find(p=>p.id===r.buzz);
 const all={phase:tel?(S.rev?'reveal':'round'):S.s,r:S.n,goal:S.goal,tol:S.tol,lo:lo(),hi:thisYear,go:r?.go?1:0,off:G.st==='ok'&&r?.go&&!onAir()?1:0,buzz:b?b.n:null,title:r?.title?S.pl.find(p=>p.id===r.title)?.n||'':null,
  pl:S.pl.map(p=>({n:p.n,b:p.tl.length,j:p.j,on:p.on,ok:tel&&r.ans[p.id]!=null?1:0,win:r?.win[p.id]?1:0})),song:x?{t:x.t,a:x.a,y:x.y}:null};
 const me={};for(const p of S.pl)me[p.id]={j:p.j,st:p.st,tl:tl(p).map(f=>({y:f.y,t:f.t,a:f.a})),ans:tel?r.ans[p.id]??null:null,out:r?.out.includes(p.id)?1:0,buzz:r?.buzz===p.id?r.opts.map(k=>{const f=SONGS.get(k);return{t:f.t,a:f.a}}):null,win:r?.win[p.id]?1:0,exact:r?.exact[p.id]?1:0,title:r?.title===p.id?1:0};
 post('push',{code:S.room.code,key:S.room.key,all,me}).catch(()=>{})},40)};
// manette affichée sous l'écran, pour jouer aussi sur cet appareil ; gardée hors du reste pour ne pas se recharger
const mine=()=>{const box=$('mine'),on=S.room?.me&&S.s!=='home',src=on?'manette?embed=1&code='+S.room.code:'';box.hidden=!on;if((box.dataset.src||'')!==src){box.dataset.src=src;box.innerHTML=on?`<iframe src="${src}" title="Ma manette"></iframe>`:''}};
const crew=()=>`<ul class="crew">${S.pl.map(p=>{const r=S.r,b=r?.buzz===p.id,a=S.s==='tel'&&r.ans[p.id]!=null,win=S.rev&&r.win[p.id];
 const st=!p.on?'Déconnecté':S.s==='lobby'?'Prêt':S.rev?(win?(r.ans[p.id]==='buy'?'Achetée':r.exact[p.id]?`${r.ans[p.id]}, pile !`:`${r.ans[p.id]}, gagné`):a?`${r.ans[p.id]}, raté`:'Pas de réponse'):b?'Buzz !':a?'A répondu':'Réfléchit...';
 return `<li class="${b?'bz':win?'win':a||S.s==='lobby'&&p.on?'ok':''}${p.on?'':' gone'}"><b>${esc(p.n)}</b><span>${st}</span>${S.s==='lobby'?B('kick',p.id,'×','x',`aria-label="Retirer ${esc(p.n)}"`):`<small>${p.tl.length}/${S.goal}, ${jet(p.j)}</small>`}</li>`}).join('')}</ul>`;
const also=()=>B('me','',S.room.me?'Ne plus jouer sur cet appareil':'Jouer aussi sur cet appareil','plain small');
const lobby=()=>{const q=qrcode(0,'M');q.addData(link());q.make();
 return `<div class="top"><b>Years ??</b></div><div class="join"><div class="qr">${q.createSvgTag({cellSize:4,margin:8,scalable:true})}</div><div><h2>Scanne pour jouer</h2><p>Ou ouvre <b>${esc(new URL('manette',location.href).href.replace(/^https?:\/\//,''))}</b> et tape ce code :</p><div class="big code">${S.room.code}</div></div></div>
${S.pl.length?crew():'<p class="msg">En attente du premier joueur...</p>'}<div class="row">${also()}${B('quit2','','Annuler','plain small')}</div>
<div class="act">${B('telstart','','Lancer la partie','main',S.pl.length?'':'disabled')}</div>`};
const party=()=>{const r=S.r,x=SONGS.get(S.cur),last=S.pl.some(p=>p.tl.length>=S.goal),tb=r.title&&S.pl.find(p=>p.id===r.title),bz=r.buzz&&S.pl.find(p=>p.id===r.buzz),q=encodeURIComponent(x.a+' '+x.t);
 const foot=`<div class="row">${also()}${S.quit?B('quit2','','Arrêter la partie')+B('quit0','','Continuer','plain'):B('quit','','Quitter','plain small')}<span class="small code2">Code ${S.room.code}</span></div>`;
 if(S.rev)return `<div class="rev" style="--d:${col(x.y)}"><div class="big">${x.y}</div><h2>${esc(x.t)}</h2><p>${esc(x.a)}</p>${tb?`<p>Titre trouvé par ${esc(tb.n)}</p>`:''}</div>${crew()}
<div class="act">${B('telnext','',last?'Voir le gagnant':'Chanson suivante','main')}</div>
<details><summary>Écouter en entier</summary>${links(x,q)}<p></p></details>
<details><summary>Année fausse ?</summary><p>Ta correction est gardée pour les prochaines parties.</p><div class="pl"><input id="fix" type="number" inputmode="numeric" aria-label="Année corrigée" value="${x.y}">${B('fix','','OK')}</div></details>${foot}`;
 return `<div class="deck">${vinyl(0)}<div>${bz?`<h2 class="bang">${esc(bz.n)} a buzzé !</h2>`:`<h2>${tb?`${esc(tb.n)} a trouvé le titre`:'Avant ou après ?'}</h2><p>${tb?"Et l'année ? Place la chanson sur ta frise.":'Place la chanson sur ta frise. Tu la reconnais ? Buzze !'}</p>`}</div></div>
<button type="button" id="gh" data-a="ghost" class="main red">Je prépare la chanson...</button>${crew()}
<div class="row">${B('telskip','','Changer de chanson')}${B('telreveal','','Révéler maintenant')}</div>${foot}`};

const render=top=>{const f=document.activeElement,a=f?.dataset?.a,v=f?.dataset?.v,open=[...app.querySelectorAll('details')].map(d=>d.open);
  if(S.s==='play'&&!SONGS.get(S.cur))nextSong();
  if(S.s==='tel'&&!SONGS.get(S.cur))newRound();
  document.body.className=S.s==='tel'||S.s==='lobby'||S.room&&S.s==='end'?'tel':'';mine();
  const y=scrollY;app.innerHTML=S.s==='home'?home():S.s==='play'?play():S.s==='lobby'?lobby():S.s==='tel'?party():end();
  if(!top){app.querySelectorAll('details').forEach((d,i)=>{if(open[i])d.open=true});scrollTo(0,y);if(a)app.querySelector(`[data-a="${a}"][data-v="${v}"]`)?.focus({preventScroll:true})}else scrollTo(0,0);save();if(!inPlay())au.pause();paint();cue()};
const A={
 add(){S.names.push('');render();$('n'+(S.names.length-1))?.focus()},
 del(i){S.names.splice(i,1);render()},goal(v){S.goal=+v;render()},tol(v){S.tol=+v;render()},src(v){S.src=v;render()},big(v){S.big=+v;render()},dec(i){S.dec[i]=S.dec[i]?0:1;render()},
 start(){index();S.pl=S.names.map((n,i)=>({n:n.trim()||'Joueur '+(i+1),tl:[],j:2,st:rnd()}));S.cur=null;S.turn=Math.random()*S.pl.length|0;S.s='play';nextSong();render(1)},
 step(v){const w=who();w.g=Math.max(lo(),Math.min(thisYear,(w.g??S.pl[S.turn].st)+ +v));render()},
 ch(i){i=+i;S.ch=S.ch&&S.ch.p===i?null:{p:i,g:null};render()},
 skip(){S.pl[S.turn].j--;nextSong();render(1)},
 buy(){S.pl[S.turn].j-=3;S.buy=S.rev=1;render(1)},
 reveal(){if(S.ch)S.pl[S.ch.p].j--;S.rev=1;render(1)},
 bonus(){S.bonus=S.bonus?0:1;render()},
 fix(){const y=+$('fix').value;if(y>=1900&&y<=thisYear){S.fix[S.cur]=y;index();render(1)}},
 next(){const w=verdict(),p=S.pl[S.turn];p.j=Math.min(5,p.j+(S.bonus?1:0)+(!S.buy&&S.g===SONGS.get(S.cur).y?1:0));if(w>=0)S.pl[w].tl.push(S.cur);
  if(S.pl.some(o=>o.tl.length>=S.goal))S.s='end';else{S.turn=(S.turn+1)%S.pl.length;nextSong()}render(1)},
 ghost(){if(G.st==='net'||Date.now()-G.at>6e5){G.k=null;return cue()}if(onAir())return au.pause();listenTo()},
 mode(v){S.mode=v;render()},create,telstart(){awake();telstart()},telnext,telreveal(){doReveal()},telskip(){G.n=0;newRound();render(1)},me(){S.room.me=S.room.me?0:1;render()},
 kick(id){post('kick',{code:S.room.code,key:S.room.key,id});drop(id)},
 quit(){S.quit=1;render()},quit0(){S.quit=0;render()},quit2(){close();S.s='home';S.quit=0;render(1)},home(){close();S.s='home';render(1)}};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset.v)});
app.addEventListener('input',e=>{const t=e.target;if(t.dataset.n!=null){S.names[t.dataset.n]=t.value;save()}
 if(t.id==='yr'){who().g=+t.value;$('big').textContent=t.value;$('hint').textContent=hint();save()}
 if(t.id==='own'){S.own=t.value;index();$('ownc').textContent=ownc();save()}});
app.addEventListener('change',e=>{if(e.target.id==='own'||e.target.id==='yr')render()});
try{load(JSON.parse(localStorage.getItem(KEY)))}catch(e){}
index();if(S.room){S.pl.forEach(p=>{p.on=0});if(S.r)S.r.buzz=null;listen()}
render(1);
fetch('api/ping').then(r=>r.json()).then(d=>{NET=d.ok?1:0}).catch(()=>{NET=0}).finally(()=>{if(S.s==='home')render()});
}
