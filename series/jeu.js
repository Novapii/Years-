{
// Pilote : même moteur que Trailer. F (séries françaises) et I (séries étrangères) viennent de series.js
const $ = id => document.getElementById(id), app = $('app'), stage = $('stage'), KEY = 'series1', thisYear = new Date().getFullYear();

// ---- séries
const vids = s => (s || '').split(',').filter(Boolean).map(v => { const [id, d] = v.split(':'); return { id, d: +d }; });
const parse = (txt, o) => txt.split('\n').filter(Boolean).map(l => l.split('|')).map(a => ({ k: a[0] + '|' + a[2], t: a[0], vo: a[1], y: +a[2], h: a[3] === '1', im: a[4], fr: vids(a[5]), en: vids(a[6]), o }));
const parseOwn = txt => txt.split('\n').map(l => {
  const id = (l.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/) || [])[1], a = l.split(/\s*[;|]\s*/), y = +a[1];
  return id && a[0].trim() && y >= 1900 && y <= thisYear ? { k: a[0].trim() + '|' + y, t: a[0].trim(), vo: '', y, h: true, im: '', fr: [{ id, d: 0 }], en: [], o: 'p' } : null;
}).filter(Boolean);
const base = [...parse(F, 'f'), ...parse(I, 'i')];


// ---- état
// s : home, play (un seul téléphone), lobby et tel (chacun son téléphone), end
const fresh = () => ({ v: 4, s: 'home', mode: 'solo', room: null, r: null, n: 0, names: ['', ''], goal: 7, src: 'all', big: 1, lang: 'vo', dec: DEC.map(() => 1), own: '', fix: {}, seen: [], pl: [], turn: 0, first: 0, cur: null, g: null, gs: {}, rev: 0, bonus: null, quit: 0 });
let S = fresh(), FILMS = new Map();
const index = () => { FILMS = new Map([...base, ...parseOwn(S.own)].map(x => [x.k, { ...x, y: S.fix[x.k] || x.y }])); };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const pool = () => [...FILMS.values()].filter(x => (!S.big || x.h) && (x.o === 'p' || S.src === 'all' || x.o === S.src) && S.dec[dn(x.y)]);
const draw = () => {
  const held = new Set(S.pl.flatMap(p => p.tl)); if (S.cur) held.add(S.cur);
  const seen = new Set(S.seen);
  let p = pool().filter(x => !held.has(x.k) && !seen.has(x.k));
  if (!p.length) { S.seen = []; p = pool().filter(x => !held.has(x.k)); }
  // longue partie : quand tout a déjà été gagné, on repasse sur l'ensemble
  if (!p.length) p = pool().filter(x => x.k !== S.cur);
  if (!p.length) return null;
  // une décennie au hasard d'abord, pour varier les époques
  const ds = [...new Set(p.map(x => dn(x.y)))], d = ds[Math.random() * ds.length | 0]; p = p.filter(x => dn(x.y) === d);
  const k = p[Math.random() * p.length | 0].k; S.seen.push(k); return k;
};
const nextFilm = () => { S.g = S.bonus = null; S.gs = {}; S.rev = S.quit = 0; S.cur = draw(); if (!S.cur) S.s = 'end'; };

// ---- règles
// points : 1 pour l'année la plus proche, PILE si elle est exacte, TITRE si le titre est trouvé ; p.x = points en plus de ceux des séries gagnées
const PILE = 2, CHRONO = 5, TITRE = 3, DELAI = 30, MILIEU = 1990, pts = p => p.tl.length + (p.x || 0);
const lo = () => Math.min(1930, ...[...FILMS.values()].map(x => x.y));
const tl = p => p.tl.map(k => FILMS.get(k)).filter(Boolean).sort((a, b) => a.y - b.y);
// un seul téléphone : points du joueur i pour cette série ; un titre trouvé l'emporte sur les années
const earn = i => { const y = film().y; return S.bonus != null ? (S.bonus === i ? TITRE : 0) : proches(S.gs, y).includes(String(i)) ? (S.gs[i] === y ? PILE : 1) : 0; };

// ---- projecteur : lecteur YouTube caché derrière le rideau
// st : wait (chargement), ready, load (lancement), touch (toucher l'écran), on, off, net, file, none
const CLIP = 30, MORE = 20;
let P = { st: 'wait', k: null, list: [], i: 0, from: 0, to: 0, tries: 0, full: 0 }, yt = null, ytOK = false, timer = 0, late = 0;
const film = () => FILMS.get(S.cur), inPlay = () => S.s === 'play' || S.s === 'tel';
const loadAPI = () => {
  if (location.protocol === 'file:') { P.st = 'file'; return paint(); }
  if (window.YT?.Player) return makePlayer();
  window.onYouTubeIframeAPIReady = makePlayer;
  const e = document.createElement('script'); e.src = 'https://www.youtube.com/iframe_api';
  e.onerror = () => { e.remove(); P.st = 'net'; paint(); }; document.head.append(e);
};
const makePlayer = () => {
  if (yt) return;
  yt = new YT.Player('yt', { width: '100%', height: '100%', playerVars: { controls: 0, disablekb: 1, fs: 0, rel: 0, playsinline: 1, iv_load_policy: 3, modestbranding: 1, origin: location.origin },
    events: { onReady: () => { ytOK = true; const f = yt.getIframe?.(); if (f) { f.title = 'Bande-annonce mystère'; f.tabIndex = -1; } P.k = null; cue(); }, onStateChange: e => onState(e.data), onError: e => onError(e.data), onAutoplayBlocked: () => { if (P.st === 'load') { P.st = 'touch'; paint(); } } } });
};
// prépare la bande-annonce de la série en cours ; on évite le tout début (logos) et la fin (titre et date de sortie)
const cue = () => {
  if (!inPlay() || !S.cur || S.rev) return;
  if (P.k === S.cur) return;
  const x = film(); P = { st: 'wait', k: S.cur, list: S.lang === 'fr' ? [...x.fr, ...x.en] : [...x.en, ...x.fr], i: 0, from: 0, to: 0, tries: P.tries, full: 0, auto: S.s === 'tel' && S.n > 1 ? 1 : 0 };
  if (!ytOK) return yt ? paint() : loadAPI();
  arm();
};
const arm = () => {
  const v = P.list[P.i]; if (!v) return missing();
  P.from = v.d > 75 || !v.d ? 6 : 4; P.max = Math.max(P.from + 20, (v.d || 90) * .74); P.to = Math.min(P.from + CLIP, P.max); P.at = P.from;
  yt.cueVideoById({ videoId: v.id, startSeconds: P.from }); P.st = 'ready'; paint();
  if (P.auto) { P.auto = 0; setTimeout(() => { if (P.st === 'ready' && S.s === 'tel' && !S.r?.buzz) play(); }, 700); }
};
const missing = () => {
  if (S.g == null && !S.rev && !Object.keys(S.r?.ans || S.gs).length && P.tries < 6) { P.tries++; S.s === 'tel' ? newRound() : nextFilm(); return render(1); }
  P.st = 'none'; paint();
};
const onError = c => {
  if (c === 153) { P.st = 'file'; return paint(); }
  const was = P.st; if (P.full) { P.full = 0; P.st = 'none'; return paint(); }
  P.i++; clearTimeout(late); if (P.list[P.i]) arm(); else missing();
  if (P.st === 'ready' && (was === 'load' || was === 'touch')) play();
};
const onState = s => {
  if (s === 1) { clearTimeout(late); P.tries = 0; if (!inPlay() || S.r?.buzz) return yt.pauseVideo(); P.st = 'on'; limits(); if (S.r && !S.r.go) S.r.go = 1; clearInterval(timer); timer = setInterval(tick, 200); try { yt.unloadModule('captions'); } catch (e) {} paint(); }
  else if ((s === 2 || s === 0) && P.st === 'on') { clearInterval(timer); P.st = 'off'; if (s === 2) P.at = yt.getCurrentTime(); paint(); }
};
// durée inconnue dans la liste : on la lit une fois la vidéo lancée, pour s'arrêter avant la fin
const limits = () => { const v = P.list[P.i], d = !P.full && v && !v.d && yt.getDuration?.(); if (d > 10) { v.d = d; P.max = Math.max(Math.min(P.from + 20, d - 2), d * .74); P.to = Math.min(P.to, P.max); } };
const tick = () => {
  if (P.full || !yt.getCurrentTime) return; const t = yt.getCurrentTime();
  $('bar').style.transform = `scaleX(${Math.max(0, Math.min(1, (P.to - t) / (P.to - P.from)))})`;
  if (t >= P.to) { P.at = P.to; P.st = 'off'; clearInterval(timer); yt.pauseVideo(); paint(); }
};
const play = () => {
  P.st = 'load'; yt.playVideo(); paint(); clearTimeout(late);
  // sur iPhone, le premier lancement doit parfois venir d'un toucher sur la vidéo elle-même
  late = setTimeout(() => { if (P.st === 'load') { P.st = 'touch'; paint(); } }, 3500);
};
const stop = () => { clearInterval(timer); clearTimeout(late); if (ytOK) yt.pauseVideo(); if (P.st === 'on' || P.st === 'load' || P.st === 'touch') P.st = 'off'; };

const paint = () => {
  document.body.classList.toggle('petit', (S.s === 'lobby' || S.s === 'end' || !!S.rev) && !P.full);
  const playing = inPlay(), buzz = S.r?.buzz && S.pl.find(p => p.id === S.r.buzz), on = playing && P.st === 'on', card = $('card'), go = $('go'), tap = $('tap'), full = playing && P.full;
  card.hidden = playing; $('film').className = full ? 'full' : '';
  stage.className = !playing ? 'open' : on ? 'play' : 'shut'; if (playing && P.st === 'touch') stage.classList.add('touch');
  $('shield').hidden = !!full; $('bar').style.visibility = on && !full ? '' : 'hidden';
  const can = playing && !(S.rev && !full && P.st !== 'on');
  const lab = { ready: 'Lancer la bande-annonce', on: full ? 'Fermer' : 'Pause', off: P.at >= P.to ? '' : 'Reprendre', net: 'Réessayer' }[P.st];
  go.hidden = !can || !lab || buzz || (full && !on); go.textContent = lab || '';
  const info = playing && (!S.rev || P.full) && { wait: 'Je prépare la bande-annonce...', load: 'Ça commence...', touch: "Touche l'écran pour lancer", net: '', file: "Ouvre le jeu depuis son adresse en ligne : YouTube refuse la lecture d'un fichier ouvert directement.", none: "Cette bande-annonce n'est plus disponible." }[P.st];
  const txt = buzz ? (S.r.hand ? `Au tour de ${buzz.n}` : `${buzz.n} a buzzé !`) : info; tap.hidden = !txt; tap.textContent = txt || ''; tap.className = buzz ? 'buzz' : '';
  const a = $('after'); if (a) { const end = P.st === 'off'; a.hidden = !end || !!buzz; $('more').hidden = P.to >= P.max - 1; }
  push();
};

// ---- affichage
const B = (a, v, t, c = '', x = '') => `<button type="button" data-a="${a}" data-v="${v}" class="${c}" ${x}>${t}</button>`;
const press = b => `aria-pressed="${!!b}"`;
const ticket = x => `<li class="c" style="--d:${col(x.y)}"><span class="big">${x.y}</span><span>${esc(x.t)}</span></li>`;
const frise = (pins, marks, slide) => friseHTML(lo(), thisYear, pins, marks, slide ? S.g ?? MILIEU : null);
const ownc = () => { const n = parseOwn(S.own).length, l = S.own.split('\n').filter(x => x.trim()).length; return n + (n > 1 ? ' séries ajoutées' : ' série ajoutée') + (l > n ? `, ${l - n} à corriger` : ''); };

const home = () => {
  const n = pool().length; $('card').innerHTML = '<h1>Pilote</h1><p>Regarde la bande-annonce, devine l\'année de la première saison.</p>';
  const tel = S.mode === 'tel' && NET;
  return `<a class="other" href="../">Changer de jeu</a><h3 style="margin-top:8px">Comment jouer ?</h3>${modesHTML(tel,NET)}
${tel ? '<p>Cet appareil montre les bandes-annonces : une télé, un ordinateur ou une tablette, c\'est l\'idéal. Les autres scannent un code et jouent tous en même temps, avec un buzzer.</p>' : `${NET === 0 ? '<p class="small">Pour jouer avec plusieurs téléphones, le jeu doit être en ligne en « Web Service ».</p>' : ''}<h3>Joueurs ou équipes</h3>${S.names.map((x, i) => `<div class="pl"><input id="n${i}" data-n="${i}" maxlength="18" autocomplete="off" aria-label="Nom du joueur ${i + 1}" placeholder="Joueur ${i + 1}" value="${esc(x)}">${S.names.length > 2 ? B('del', i, '×', '', `aria-label="Retirer le joueur ${i + 1}"`) : ''}</div>`).join('')}
${S.names.length < 8 ? B('add', '', 'Ajouter un joueur', 'wide') : ''}`}
${reglagesHTML(`${S.goal} points, ${S.big ? 'grandes séries' : 'toutes les séries'}${S.src === 'all' ? '' : S.src === 'f' ? ', françaises' : ', étrangères'}${S.dec.every(Boolean) ? '' : ', époques choisies'}`,`<h3>Points à atteindre</h3><div class="row">${[5,7,10,20].map(g => B('goal', g, g, '', press(S.goal === g))).join('')}</div>
<h3>Séries</h3><div class="row">${[[1, 'Grandes séries'], [0, 'Toutes les séries']].map(([v, t]) => B('big', v, t, '', press(S.big === v))).join('')}</div>
<div class="row" style="margin-top:8px">${[['all', 'Tout'], ['f', 'Françaises'], ['i', 'Étrangères']].map(([v, t]) => B('src', v, t, '', press(S.src === v))).join('')}</div>
<h3>Décennies</h3><div class="row">${DEC.map((d, i) => B('dec', i, d[0], '', press(S.dec[i]))).join('')}</div>`)}
<details><summary>Règles du jeu</summary><ul><li>Le rideau s'ouvre sur 30 secondes de bande-annonce, sans le titre. Vous pouvez la revoir ou regarder la suite.</li><li>Chacun choisit une année à son tour, puis passe le téléphone. Les réponses restent cachées jusqu'à la fin.</li><li>Le plus proche de la bonne année gagne 1 point, ou ${PILE} si elle est exacte. À égalité, chacun marque.</li><li>Celui qui dit le titre de la série avant la réponse gagne ${TITRE} points, et l'année ne compte plus.</li><li>Le premier au nombre de points choisi gagne.</li><li>L'année retenue est celle de la première diffusion de la première saison.</li></ul></details>
<details><summary>Règles avec plusieurs téléphones</summary><ul><li>Tout le monde regarde la même bande-annonce et choisit une année sur son téléphone, en même temps.</li><li>Dès qu'un joueur valide, les autres ont ${CHRONO} secondes pour répondre. À zéro, l'année réglée sur leur téléphone est envoyée automatiquement.</li><li>Le plus proche de la bonne année gagne 1 point, ou ${PILE} si elle est exacte. À égalité, chacun marque.</li><li>Tu connais le titre ? Buzze : tout s'arrête et tu as ${DELAI} secondes pour l'écrire. S'il est juste, tu gagnes ${TITRE} points et la manche est finie, sans passer par l'année.</li><li>Raté, tu ne peux plus donner le titre de cette série. À deux, c'est à l'autre de répondre ; à plusieurs, le buzzer rouvre pour les autres.</li><li>Titre français ou original, les petites fautes sont acceptées.</li><li>Le premier au nombre de points choisi gagne.</li></ul></details>
<details ${S.own ? 'open' : ''}><summary>Ajouter mes séries</summary><p>Une par ligne : titre ; année ; lien YouTube de la bande-annonce.</p><textarea id="own" rows="4" placeholder="Titre ; 1998 ; https://youtu.be/...">${esc(S.own)}</textarea><p class="small" id="ownc">${ownc()}</p></details>
<p class="small">Bandes-annonces lues sur YouTube. Données et affiches : TMDB. Ce jeu utilise TMDB mais n'est ni approuvé ni certifié par TMDB.</p>
<div class="act">${B(tel ? 'create' : 'start', '', tel ? 'Ouvrir la partie' : 'Lancer la partie', 'main', n < 30 ? 'disabled' : '')}<span class="small" style="text-align:center">${n < 30 ? `${n} séries : il en faut au moins 30, ajoute une décennie.` : `${n} séries en jeu`}</span></div>`;
};
const score = () => `<div class="score">${S.pl.map((p, i) => `<span class="${S.rev?'':i===S.turn?'on':S.gs[i]!=null?'ok':''}"><b>${esc(p.n)}</b>${pts(p)}/${S.goal} points</span>`).join('')}</div>`;
const leave = () => `<div class="row" style="margin-top:12px">${S.quit ? B('quit2', '', 'Arrêter la partie') + B('quit0', '', 'Continuer', 'plain') : B('quit', '', 'Quitter la partie', 'plain small')}</div>`;
// réponses de tous, de la plus proche à la plus lointaine
const reveal = x => {
  const w = S.pl.map((p, i) => i).filter(i => earn(i)), who = esc(w.map(i => S.pl[i].n).join(' et ')), l = Object.keys(S.gs).map(Number).sort((a, b) => Math.abs(S.gs[a] - x.y) - Math.abs(S.gs[b] - x.y));
  return score() + `<div class="rev" style="--d:${col(x.y)}">${x.im ? `<img src="https://image.tmdb.org/t/p/w342/${x.im}.jpg" alt="Affiche de ${esc(x.t)}">` : ''}<div><div class="big">${x.y}</div><h2>${esc(x.t)}</h2>${x.vo ? `<p>${esc(x.vo)}</p>` : ''}</div></div>
<p class="msg" role="status">${S.bonus != null ? `${who} a trouvé le titre : ${TITRE} points.` : w.length > 1 ? `Égalité : ${who} gagnent ${pt(earn(w[0]))}.` : earn(w[0]) === PILE ? `Année exacte ! ${who} gagne ${PILE} points.` : `${who} est le plus proche : 1 point.`}</p>
${frise([...l].sort((a, b) => S.gs[a] - S.gs[b]).map(i => ({ y: S.gs[i], w: earn(i) })), [[x.y, String(x.y), 'r']])}
${classementHTML(S.pl.map((p,i)=>({n:p.n,v:S.gs[i],y:x.y,pts:earn(i),titre:S.bonus===i?'A dit le titre':''})),'')}
<h3>Quelqu'un a dit le titre avant ? (${TITRE} points)</h3><div class="row">${S.pl.map((p, i) => B('bonus', i, esc(p.n), '', press(S.bonus === i))).join('')}</div>
<div class="row" style="margin-top:14px">${B('full', '', 'Voir la bande-annonce en entier', '', ytOK && P.list[P.i] ? '' : 'disabled')}</div>
<details><summary>Année fausse ?</summary><p>Ta correction est gardée pour les prochaines parties.</p><div class="pl"><input id="fix" type="number" inputmode="numeric" aria-label="Année corrigée" value="${x.y}">${B('fix', '', 'OK')}</div></details>${leave()}
<div class="act">${B('next', '', S.pl.some((o, i) => pts(o) + earn(i) >= S.goal) ? 'Voir le gagnant' : 'Série suivante', 'main')}</div>`;
};
const turn = () => {
  const x = film(); if (S.rev) return reveal(x);
  const p = S.pl[S.turn], done = Object.keys(S.gs), last = done.length === S.pl.length - 1;
  return `<div class="row after" id="after" hidden>${B('again', '', 'Revoir')}${B('more', '', 'Voir la suite', '', 'id="more"')}</div>` + score() + `
<h2 style="margin-top:16px">À ${esc(p.n)} de répondre</h2>
<div class="yr">${B('step', -1, '−', '', 'aria-label="Un an de moins"')}<div class="big year" id="big" aria-live="polite">${S.g ?? '????'}</div>${B('step', 1, '+', '', 'aria-label="Un an de plus"')}</div>
${frise([], [], 1)}
<p id="hint">Le plus proche de la bonne année gagne.</p>
${done.length?'':`<div style="margin-top:14px">${B('broken', '', 'Changer de série', 'small wide')}</div>`}${leave()}
<div class="act">${B('reveal', '', last ? 'Valider et révéler' : `Valider, puis passer à ${esc(S.pl[(S.turn + 1) % S.pl.length].n)}`, 'main', S.g == null ? 'disabled' : '')}</div>`;
};
const end = () => {
  const r = [...S.pl].sort((a, b) => pts(b) - pts(a)), w = r[0], tie = r.filter(p => pts(p) === pts(w));
  $('card').innerHTML = tie.length > 1 ? `<h2>Égalité</h2><p>${esc(tie.map(p => p.n).join(' et '))}</p>` : `<h2>${esc(w.n)}</h2><p>gagne la partie avec ${pt(pts(w))}</p>`;
  return `${podiumHTML(S.pl.map(p => ({ n: p.n, p: pts(p) })))}
<details><summary>Voir les réponses gagnées</summary>${r.map(p => `<h3>${esc(p.n)} : ${pt(pts(p))}</h3><ul class="tl">${tl(p).map(ticket).join('')}</ul>`).join('')}</details>
<div class="act">${B(S.room ? 'telstart' : 'start', '', 'Revanche', 'main')}${B('home', '', 'Changer les réglages')}</div>`;
};

// ==== chacun son téléphone : cet écran mène la partie, les téléphones répondent
// S.room = { code, key, me } ; S.r = manche : { go, ans: {id: année}, buzz: id, bn, hand, vague, wrong: [{ id, v }], out: [id], title: id, resume, win: {id: 1}, exact: {id: 1} }
let NET = null, es = null, queued = 0, buzzT = 0, endT = 0;
const post = (a, d) => fetch('api/' + a, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
const link = () => new URL('manette?code=' + S.room.code, location.href).href;
const create = async () => {
  try { const r = await post('new', {}); if (!r.ok) throw 0; S.room = { ...await r.json(), me: 0 }; } catch (e) { NET = 0; return render(); }
  index(); S.pl = []; S.r = null; S.cur = null; S.n = 0; S.s = 'lobby'; listen(); render(1);
};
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
const close = () => { if (S.room) { post('push', { code: S.room.code, key: S.room.key, all: { phase: 'closed' }, me: {} }).catch(() => {}); es?.close(); es = null; } S.room = S.r = null; clearTimeout(buzzT); clearTimeout(endT); };
const drop = id => { S.pl = S.pl.filter(p => p.id !== id); if (S.r?.buzz === id) unbuzz(); render(); check(); };
const newRound = () => { clearTimeout(buzzT); clearTimeout(endT); nextFilm(); S.n++; S.r = { go: 0, ans: {}, buzz: null, out: [], wrong: [], bn: 0, hand: 0, vague: 0, title: null, win: {}, exact: {} }; };
const telstart = () => { S.pl.forEach(p => { p.tl = []; p.x = 0; }); S.cur = null; S.n = 0; S.s = 'tel'; P.tries = 0; newRound(); render(1); };
const telnext = () => { if (!S.rev) return; stop(); if (S.pl.some(p => pts(p) >= S.goal)) S.s = 'end'; else newRound(); render(1); };

const heard = m => {
  if (m.t === 'hello') { S.pl.forEach(p => { p.on = m.on.includes(p.id) ? 1 : 0; }); return render(); }
  let p = S.pl.find(x => x.id === m.id);
  if (m.t === 'join') { if (p) { p.n = m.n; p.on = 1; } else S.pl.push(p = { id: m.id, n: m.n, tl: [], x: 0, on: 1 }); return render(); }
  if (!p) return;
  if (m.t === 'off') { p.on = 0; if (S.r?.buzz === p.id) unbuzz(); render(); return check(); }
  if (m.t === 'bye') return drop(p.id);
  if (m.t === 'start') { if (S.s === 'lobby' || S.s === 'end') telstart(); return; }
  if (S.s !== 'tel' || m.r !== S.n) return;
  if (m.t === 'next') return telnext();
  if (S.rev) return;
  const r = S.r;
  // un buzz bloque tout le reste
  if (r.buzz && m.t !== 'title' && m.t !== 'pass') return;
  if (m.t === 'ans' && r.ans[p.id] == null && Number.isInteger(m.v) && m.v >= lo() && m.v <= thisYear) { r.ans[p.id] = m.v; render(); check(); }
  else if (m.t === 'undo' && r.ans[p.id] != null) { delete r.ans[p.id]; render();check(); }
  else if (m.t === 'buzz') buzz(p);
  else if (m.t === 'title' && r.buzz === p.id) title(p, m.v);
  else if (m.t === 'pass' && r.buzz === p.id) title(p, null);
  else if (m.t === 'again' && P.st === 'off' && !r.buzz) A.again();
  else if (m.t === 'more' && P.st === 'off' && !r.buzz && P.to < P.max - 1) A.more();
};
// le premier buzz reçu l'emporte et bloque la partie ; le joueur tape le titre
const ask = (p, hand) => { const r = S.r; r.buzz = p.id; r.hand = hand; r.vague = 0; r.bn++; clearTimeout(buzzT); buzzT = setTimeout(() => title(p, null), DELAI * 1000 + 700); };
const buzz = p => {
  const r = S.r; if (!r.go || r.buzz || r.out.includes(p.id)) return;
  r.resume = P.st === 'on' || P.st === 'load';
  clearTimeout(endT);r.fin=0; if (r.resume) { clearTimeout(late); yt.pauseVideo(); if (P.st === 'load') P.st = 'off'; }
  beep(620, .28); ask(p, 0); render();
};
const unbuzz = () => { const r = S.r; clearTimeout(buzzT); r.buzz = null; r.hand = 0; if (r.resume && ytOK && P.at < P.to) play(); r.resume = 0; };
const title = (p, v) => {
  const r = S.r; if (r?.buzz !== p.id || S.rev) return; const ok = v == null ? 0 : Titres(v, film(), [...FILMS.values()]);
  if (ok === 2) { r.vague++; return render(); }
  if (ok) { r.title = p.id; beep(880, .12); setTimeout(() => beep(1320, .25), 130); return doReveal(); }
  // la main passée par l'autre peut être refusée sans perdre son propre buzz
  const refused = r.hand && v == null; if (!refused) { r.out.push(p.id); beep(170, .4); if (v) r.wrong.push({ id: p.id, v }); }
  // à deux, l'erreur donne directement la main à l'autre ; à plusieurs, le buzzer rouvre pour les autres
  const left = S.pl.filter(o => o.on && !r.out.includes(o.id)), duo = S.pl.filter(o => o.on).length === 2;
  if (!refused && duo && left.length) ask(left[0], 1); else unbuzz();
  render(); check();
};
// titre refusé à tort : on peut le compter après coup
const grant = id => { const r = S.r, p = S.pl.find(o => o.id === id); if (!S.rev || !p || !r.wrong.some(w => w.id === id)) return; r.wrong = r.wrong.filter(w => w.id !== id); if (!r.win[id]) p.tl.push(S.cur); p.x = (p.x || 0) + TITRE - (r.exact[id] ? PILE : 1); r.win[id] = 1; r.given = [...(r.given || []), id]; render(); };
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
const doReveal = garde => {
  if (S.s !== 'tel' || S.rev) return; const r = S.r, y = film().y;r.avant=Object.fromEntries(S.pl.map(p=>[p.id,[p.tl.length,p.x||0]])); clearTimeout(endT); clearTimeout(buzzT); r.buzz = null;
  if (r.title) { const p = S.pl.find(o => o.id === r.title); if (p) { r.win[p.id] = 1; p.x = (p.x || 0) + TITRE - 1; } }
  else for (const id of proches(r.ans, y)) { const p = S.pl.find(o => o.id === id); if (!p) continue; r.win[id] = 1; if (r.ans[id] === y) { r.exact[id] = 1; p.x = (p.x || 0) + PILE - 1; } }
  r.y = y;
  for (const p of S.pl) if (r.win[p.id]) p.tl.push(S.cur);
  S.rev = 1; stop(); render(1);
};
let ac = null; document.addEventListener('pointerdown', () => { try { ac ??= new AudioContext(); ac.resume(); } catch (e) {} });
const beep = (f, d) => { if (!ac) return; try { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(.12, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch (e) {} };

// ce que chaque téléphone doit savoir ; la série n'y figure qu'une fois révélée
const push = () => {
  if (!S.room || queued) return; queued = 1;
  setTimeout(() => {
    queued = 0; if (!S.room) return; const r = S.r, tel = S.s === 'tel', x = tel && S.rev ? film() : null, b = r?.buzz && S.pl.find(p => p.id === r.buzz);
    const all = { reste:S.s==='tel'&&!S.rev&&!r?.buzz&&r?.fin?Math.max(0,r.fin-Date.now()):0,phase: S.s === 'tel' ? (S.rev ? 'reveal' : 'round') : S.s, r: S.n, goal: S.goal, gain: TITRE, pile: PILE, lo: lo(), hi: thisYear, go: r?.go ? 1 : 0, off: P.st === 'off' ? 1 : 0, more: P.to < P.max - 1 ? 1 : 0, buzz: b ? b.n : null, title: r?.title ? S.pl.find(p => p.id === r.title)?.n || '' : null,
      pl: S.pl.map(p => ({ n: p.n, b: pts(p), on: p.on, ok: tel && r.ans[p.id] != null ? 1 : 0, win: r?.win[p.id] ? 1 : 0, ...(tel && S.rev ? { g: r.ans[p.id] ?? null, plus: gain(p) } : {}) })), film: x ? { t: x.t, vo: x.vo, y: x.y, im: x.im } : null };
    const me = {}; for (const p of S.pl) me[p.id] = { b: pts(p),i:S.pl.indexOf(p), tl: tl(p).map(f => ({ y: f.y, t: f.t })), ans: tel ? r.ans[p.id] ?? null : null, out: r?.out.includes(p.id) ? 1 : 0, buzz: r?.buzz === p.id ? { n: r.bn, hand: r.hand, vague: r.vague, sec: DELAI } : null, win: r?.win[p.id] ? 1 : 0, exact: r?.exact[p.id] ? 1 : 0, title: r?.title === p.id || r?.given?.includes(p.id) ? 1 : 0 };
    post('push', { code: S.room.code, key: S.room.key, all, me }).catch(() => {});
  }, 40);
};
// manette affichée sous l'écran, pour jouer aussi sur cet appareil ; gardée hors du reste pour ne pas se recharger
const mine = () => {
  const box = $('mine'), on = S.room?.me && S.s !== 'home', src = on ? 'manette?embed=1&code=' + S.room.code : '';
  box.hidden = !on; if (box.dataset.src !== src) { box.dataset.src = src; box.innerHTML = on ? `<iframe src="${src}" title="Ma manette"></iframe>` : ''; }
};
// points de la manche pour le joueur p, et tableau des réponses
const gain=p=>{const r=S.r;return r.title===p.id||r.given?.includes(p.id)?TITRE:r.win[p.id]?(r.exact[p.id]?PILE:1):0};
const tableau=()=>classementHTML(S.pl.map(p=>({n:p.n,v:S.r.ans[p.id],y:S.r.y,pts:gain(p),titre:gain(p)===TITRE?'A trouvé le titre':'',total:pt(pts(p))})),'');
// année corrigée après coup : on rejoue le calcul des points de la manche
const recompte=()=>{const r=S.r;for(const p of S.pl){const a=r.avant?.[p.id];if(a){p.tl=p.tl.slice(0,a[0]);p.x=a[1]}}r.win={};r.exact={};S.rev=0;const d=r.given||[];r.given=null;doReveal(1);for(const id of d){r.wrong.push({id,v:''});grant(id)}};
const crew = () => `<ul class="crew">${S.pl.map(p => { const r = S.r, b = r?.buzz === p.id, a = S.s === 'tel' && r.ans[p.id] != null, win = S.rev && r.win[p.id];
  const st = !p.on ? 'Déconnecté' : S.s === 'lobby' ? 'Prêt' : S.rev ? (r.title === p.id || r.given?.includes(p.id) ? `Titre trouvé, +${TITRE} points` : r.title ? 'Pas de point' : a ? `${r.ans[p.id]}, ${ecart(r.ans[p.id], r.y)}${win ? ` : +${r.exact[p.id] ? PILE : 1}` : ''}` : 'Pas de réponse') : b ? (r.hand ? 'À son tour' : 'Buzz !') : r.buzz ? 'Bloqué' : a ? 'A répondu' : 'Réfléchit...';
  return `<li class="${b ? 'bz' : win ? 'win' : a || S.s === 'lobby' && p.on ? 'ok' : ''}${p.on ? '' : ' gone'}"><b>${esc(p.n)}</b><span>${st}</span>${S.s === 'lobby' ? B('kick', p.id, '×', 'x', `aria-label="Retirer ${esc(p.n)}"`) : `<small>${pts(p)}/${S.goal} points</small>`}</li>`; }).join('')}</ul>`;
const also = () => B('me', '', S.room.me ? 'Ne plus jouer sur cet appareil' : 'Jouer aussi sur cet appareil', 'plain small');
const lobby = () => {
  const q = qrcode(0, 'M'); q.addData(link()); q.make();
  $('card').innerHTML = `<p style="margin:0">Code de la partie</p><h1 class="code">${S.room.code}</h1>`;
  return `<div class="join"><div class="qr">${q.createSvgTag({ cellSize: 4, margin: 8, scalable: true })}</div><div><h2>Scanne pour jouer</h2><p>Ou ouvre <b>${esc(new URL('manette', location.href).href.replace(/^https?:\/\//, ''))}</b> et tape le code <b>${S.room.code}</b>.</p></div></div>
${S.pl.length ? crew() : '<p class="msg">En attente du premier joueur...</p>'}${sourd ? `<p class="msg" role="alert">${sourd}</p>` : ''}<div class="row">${also()}${B('quit2', '', 'Annuler', 'plain small')}</div>
<div class="act">${B('telstart', '', 'Lancer la partie', 'main', S.pl.length ? '' : 'disabled')}</div>`;
};
const party = () => {
  const r = S.r, x = film(), last = S.pl.some(p => pts(p) >= S.goal), tb = r.title && S.pl.find(p => p.id === r.title);
  const foot = `<div class="row">${also()}${S.quit ? B('quit2', '', 'Arrêter la partie') + B('quit0', '', 'Continuer', 'plain') : B('quit', '', 'Quitter', 'plain small')}<span class="small code2">Code ${S.room.code}</span></div>`;
  if (S.rev) return `<div class="rev" style="--d:${col(x.y)}">${x.im ? `<img src="https://image.tmdb.org/t/p/w342/${x.im}.jpg" alt="Affiche de ${esc(x.t)}">` : ''}<div><div class="big">${x.y}</div><h2>${esc(x.t)}</h2>${x.vo ? `<p>${esc(x.vo)}</p>` : ''}${tb ? `<p>Titre trouvé par ${esc(tb.n)}</p>` : ''}</div></div>${tableau()}${r.wrong.map(w => `<div class="said"><span>${esc(S.pl.find(p => p.id === w.id)?.n || '')} avait dit « ${esc(w.v)} »</span>${B('grant', w.id, 'Compter juste', 'small')}</div>`).join('')}
<div class="row">${B('full', '', 'Voir la bande-annonce en entier', '', ytOK && P.list[P.i] ? '' : 'disabled')}${B('telnext', '', last ? 'Voir le gagnant' : 'Série suivante', 'gold')}</div>
<details><summary>Année fausse ?</summary><p>Ta correction est gardée pour les prochaines parties.</p><div class="pl"><input id="fix" type="number" inputmode="numeric" aria-label="Année corrigée" value="${x.y}">${B('fix', '', 'OK')}</div></details>${foot}`;
  const w = r.wrong.at(-1), miss = w ? `${esc(S.pl.find(p => p.id === w.id)?.n || '')} a dit « ${esc(w.v)} » : raté. ` : '', bz = r.buzz && S.pl.find(p => p.id === r.buzz);
  return `<div class="row after" id="after" hidden>${B('again', '', 'Revoir')}${B('more', '', 'Voir la suite', '', 'id="more"')}</div>
<p class="msg" role="status">${miss}${bz ? `${esc(bz.n)} cherche le titre, tout est bloqué.` : `Le plus proche de l'année gagne 1 point, ${PILE} si c'est pile. Tu connais le titre ? Buzze : ${TITRE} points !`}</p>${crew()}
<div class="row">${B('telskip', '', 'Changer de série')}${B('telreveal', '', 'Révéler maintenant')}</div>${foot}`;
};

let vu='';
const render = top => {
  const f = document.activeElement, a = f?.dataset?.a, v = f?.dataset?.v, open = [...app.querySelectorAll('details')].map(d => d.open), y = scrollY;
  if (S.s === 'play' && !film()) nextFilm();
  if (S.s === 'tel' && !film()) newRound();
  if (!inPlay()) { stop(); P.k = null; }
  document.body.className = S.s === 'tel' || S.s === 'lobby' || S.room && S.s === 'end' ? 'tel' : ''; mine();
  app.innerHTML = S.s === 'home' ? home() : S.s === 'play' ? turn() : S.s === 'lobby' ? lobby() : S.s === 'tel' ? party() : end();
  app.classList.toggle('top-rev',!!(top&&S.rev));if(top&&S.rev)roule(app.querySelector('.rev .big'));if(S.s==='end'&&vu!=='end')confettis(['#62dfd0','#d92f78','#e3d32f','#2f45d6','#fff']);vu=S.s;
  if (!top) { app.querySelectorAll('details').forEach((d, i) => { if (open[i]) d.open = true; }); scrollTo(0, y); if (a) app.querySelector(`[data-a="${a}"][data-v="${v}"]`)?.focus({ preventScroll: true }); } else scrollTo(0, 0);
  montreCompte();save(); paint(); cue();
};

const set = (k, n) => v => { S[k] = n ? +v : v; render(); };
const A = {
  add() { S.names.push(''); render(); $('n' + (S.names.length - 1))?.focus(); },
  del(i) { S.names.splice(i, 1); render(); },
  goal: set('goal', 1), big: set('big', 1), src: set('src'), lang: set('lang'),
  dec(i) { S.dec[i] = S.dec[i] ? 0 : 1; render(); },
  start() { index(); S.pl = S.names.map((n, i) => ({ n: n.trim() || 'Joueur ' + (i + 1), tl: [], x: 0 })); S.cur = null; S.turn = S.first = Math.random() * S.pl.length | 0; S.s = 'play'; P.tries = 0; nextFilm(); render(1); },
  play() {
    if (P.st === 'net') { P.k = null; P.st = 'wait'; paint(); return ytOK ? cue() : loadAPI(); }
    if (P.st === 'on') return yt.pauseVideo();
    if (ytOK) play();
  },
  again() { yt.seekTo(P.from, true); P.at = P.from; play(); },
  more() { P.from = P.at = P.to; P.to = Math.min(P.to + MORE, P.max); play(); },
  full() { const v = P.list[P.i]; P.full = 1; P.st = 'load'; yt.loadVideoById({ videoId: v.id, startSeconds: 0 }); scrollTo(0, 0); paint(); late = setTimeout(() => { if (P.st === 'load') { P.st = 'touch'; paint(); } }, 3500); },
  step(v) { S.g = Math.max(lo(), Math.min(thisYear, (S.g ?? MILIEU) + +v)); render(); },
  broken() { stop(); P.tries = 0; nextFilm(); render(1); },
  reveal() { if (S.g == null) return; S.gs[S.turn] = S.g; S.g = null; S.turn = (S.turn + 1) % S.pl.length; if (Object.keys(S.gs).length >= S.pl.length) { S.rev = 1; stop(); } render(1); },
  bonus(i) { S.bonus = S.bonus === +i ? null : +i; render(); },
  fix() { const y = +$('fix').value; if (y >= 1900 && y <= thisYear) { S.fix[S.cur] = y; index(); if(S.s==='tel'&&S.rev)return recompte();render(1); } },
  next() {
    S.pl.map((p, i) => earn(i)).forEach((n, i) => { if (n) { S.pl[i].tl.push(S.cur); S.pl[i].x = (S.pl[i].x || 0) + n - 1; } });
    stop(); if (S.pl.some(o => pts(o) >= S.goal)) S.s = 'end'; else { S.turn = S.first = (S.first + 1) % S.pl.length; nextFilm(); } render(1);
  },
  mode: set('mode'), create, telstart, telnext, telreveal() { doReveal(); }, grant, telskip() { stop(); P.tries = 0; newRound(); render(1); }, me() { S.room.me = S.room.me ? 0 : 1; render(); },
  kick(id) { post('kick', { code: S.room.code, key: S.room.key, id }); drop(id); },
  quit() { S.quit = 1; render(); }, quit0() { S.quit = 0; render(); }, quit2() { close(); S.s = 'home'; S.quit = 0; render(1); }, home() { close(); S.s = 'home'; render(1); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v); });
app.addEventListener('input', e => {
  const t = e.target; if (t.dataset.n != null) { S.names[t.dataset.n] = t.value; save(); }
  if (t.id === 'yr') { S.g = +t.value; $('big').textContent = t.value; save(); }
  if (t.id === 'own') { S.own = t.value; index(); $('ownc').textContent = ownc(); save(); }
});
app.addEventListener('change', e => { if (e.target.id === 'own' || e.target.id === 'yr') render(); });
app.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden && P.st === 'on') yt.pauseVideo(); });

try { const d = JSON.parse(localStorage.getItem(KEY)); if (d?.names && d?.pl) { S = { ...fresh(), ...d }; if (d.v !== 4) { S.s = 'home'; S.pl = []; S.room = S.r = S.cur = null; S.rev = 0; S.v = 4; } } } catch (e) {}
index(); if (S.room) { S.pl.forEach(p => { p.on = 0; }); if(S.r){S.r.buzz=null;S.r.fin=0}listen();setTimeout(check,1500); }
render(1);
fetch('api/ping').then(r => r.json()).then(d => { NET = d.ok ? 1 : 0; }).catch(() => { NET = 0; }).finally(() => { if (S.s === 'home') render(); });
}
