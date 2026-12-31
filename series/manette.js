{
const pad = document.getElementById('pad'), $ = id => document.getElementById(id), qs = new URLSearchParams(location.search), embed = qs.has('embed');
const KEY = embed ? 'series-ici' : 'series-manette'; if (embed) document.body.className = 'embed';
let M = {}; try { M = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
M.id ||= Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(M)); } catch (e) {} };
const asked = (qs.get('code') || '').toUpperCase().slice(0, 4), known = asked && M.code === asked;
if (asked) M.code = asked;

let es = null, all = null, me = null, st = 'form', g = null, round = -1, err = '', shown = '', sent = '', tries = 0, muet = 0, lent = 0, patience = 0;
// cette partie a été ouverte sur ce même téléphone : c'est lui l'écran, le lien vient de le remplacer
const maison = () => { try { const d = JSON.parse(localStorage.getItem('series1')); return !embed && d.s !== 'home' && d.room?.code === M.code ? d : null; } catch (e) { return null; } };
const connect = () => {
  es?.close(); st = 'wait'; lent = 0; clearTimeout(patience); patience = setTimeout(() => { if (st === 'wait' || st === 'in' && (!me || shown === 'wait')) { lent = 1; if (!me && maison()) { es?.close(); st = 'ici'; } draw(); } }, 8000); save();
  es = new Lien(`api/play?code=${M.code}&id=${M.id}&n=${encodeURIComponent(M.n)}`);
  es.onmessage = d => {
    if (d.go) { es.close(); return location.replace(d.go); } // ce code est celui de l'autre jeu
    // le serveur vient peut-être de redémarrer : l'écran rouvre la partie en quelques secondes
    if (d.gone && all && tries < 20) { tries++; es.close(); es = null; st = 'wait'; draw(); return setTimeout(() => st === 'wait' && !es && connect(), 2000); }
    if (d.kick) { es.close(); es = null; all = null; compte(0); st = 'form'; err = 'Tu as été retiré de la partie.'; return draw(); }
    if (d.gone || d.full) { es.close(); es = null; all = null; compte(0); st = 'form'; err = d.full ? 'Cette partie est complète.' : 'Aucune partie avec ce code. Vérifie-le sur l\'écran.'; return draw(); }
    if (d.all.phase === 'closed') { es.close(); es = null; all = null; compte(0); st = 'form'; err = 'La partie est terminée.'; return draw(); }
    all = d.all; me = d.me; muet = d.muet || 0; st = 'in'; tries = 0; err = ''; sent = '';
    if (!me) return; if (all.r !== round) { round = all.r; g = null; } chrono();
    if (me.buzz && shown !== 'quiz' + me.buzz.n) navigator.vibrate?.(120);
    draw();
  };
  es.onbug = () => { window.recharge?.(500); }; // une erreur dans la page : on repart d'une page neuve
  es.onerror = () => { if (es?.readyState === 2) setTimeout(() => es?.readyState === 2 && connect(), 3000); };
};
// compte à rebours lancé par le premier qui valide ; à zéro, la réponse réglée part toute seule
const chrono = () => compte(all.phase === 'round' && all.reste > 0 ? Date.now() + all.reste : 0, () => { drag = 0; if (all?.phase === 'round' && me && me.ans == null && !me.buzz && !all.buzz && g != null && sent !== 'ans') A.ans(); });
const say = (t, v = '') => fetch('api/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: M.code, id: M.id, t, v, r: round }) }).then(r => { if (!r.ok) connect(); }).catch(() => { sent = ''; draw(); });
const wake = async () => { try { await navigator.wakeLock?.request('screen'); } catch (e) {} };

const B = (a, v, t, c = '', x = '') => `<button type="button" data-a="${a}" data-v="${esc(v)}" class="${c}" ${x}>${t}</button>`;
const head = () => `<header><b>${esc(M.n)}</b><span>${me.b}/${all.goal} points</span></header>`;
const tickets = () => me.tl.length ? `<h3>Mes séries</h3><ul class="tl">${me.tl.map(x => `<li class="c" style="--d:${col(x.y)}"><span class="big">${x.y}</span><span>${esc(x.t)}</span></li>`).join('')}</ul>` : '';

const view = () => {
  if (st === 'ici') return ['ici', `<h2 style="margin:40px 0 12px">Cette partie est déjà sur cet appareil</h2><p>C'est lui qui sert d'écran : il doit rester sur la page du jeu pour que les autres puissent jouer.</p><p>Tu peux afficher la partie et y répondre toi aussi. Les autres scannent le code avec leur téléphone.</p><div class="foot">${B('ici', '', 'Reprendre et jouer ici', 'main')}${B('quand', '', 'Rejoindre comme un autre joueur', 'plain small')}</div>`];
  if (st === 'form') return ['form', `<h1 style="color:var(--laiton);font-size:40px;margin:20px 0 8px">Pilote</h1><p>Rejoins la partie affichée sur l'écran.</p>
<form id="f"><h3>Code de la partie</h3><input id="code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="4 lettres" value="${esc(M.code || '')}">
<h3>Ton prénom</h3><input id="n" maxlength="18" autocomplete="off" placeholder="Prénom ou équipe" value="${esc(M.n || '')}">${err ? `<p class="msg" role="alert">${esc(err)}</p>` : ''}
<div class="foot" style="padding-top:18px"><button class="main">Rejoindre</button></div></form>`];
  if (st === 'wait' || !me) return ['wait', `<p class="msg" style="margin-top:40px">Connexion à la partie...</p>${lent ? `<p style="text-align:center">${st === 'in' ? 'L\'appareil qui affiche le code '+(muet > 5 ? 'est en veille ou a quitté la page du jeu.' : 'ne répond pas.')+' Rallume-le et garde le jeu ouvert dessus : tu entreras tout seul. Sinon, recharge sa page.' : 'C\'est plus long que prévu. Vérifie ta connexion internet.'}</p><div class="foot">${B('retry', '', 'Réessayer', 'main')}${B('bye', '', 'Changer de partie', 'plain small')}</div>` : ''}`];
  if (all.phase === 'lobby') return ['lobby', head() + `<h2 style="margin-top:28px">C'est bon, tu es dans la partie</h2><p>${all.pl.map(p => esc(p.n)).join(', ')}</p><p>Garde ton téléphone en main et regarde l'écran.</p><div class="foot">${B('start', '', 'Lancer la partie', 'main')}${B('bye', '', 'Quitter', 'plain small')}</div>`];
  if (all.phase === 'end') { const r = [...all.pl].sort((a, b) => b.b - a.b); return ['end', head() + `<h2 style="margin:22px 0 12px">${r.length>1&&r[0].b===r[1].b?'Égalité !':`${esc(r[0].n)} gagne la partie`}</h2>${podiumHTML(all.pl.map(p=>({n:p.n,p:p.b})))}${tickets()}<div class="foot">${B('start', '', 'Revanche', 'main')}${B('bye', '', 'Quitter', 'plain small')}</div>`]; }
  if (all.phase === 'reveal') {
    const f = all.film, a = me.ans, w = me.win;
    return ['reveal', head() + `<div class="rev" style="--d:${col(f.y)}">${f.im ? `<img src="https://image.tmdb.org/t/p/w342/${f.im}.jpg" alt="">` : ''}<div><div class="big">${f.y}</div><h2>${esc(f.t)}</h2></div></div>
<div class="res ${w ? 'win' : ''}" role="status">${me.title ? `Titre trouvé : +${all.gain} points` : all.title ? `${esc(all.title)} a trouvé le titre` : me.exact ? `Année exacte : +${all.pile} points` : a == null ? 'Tu n\'as pas répondu' : `${a}, ${ecart(a, f.y)}<br>${w ? 'Le plus proche : +1 point' : `Plus proche : ${esc(all.pl.filter(p => p.win).map(p => p.n).join(', '))}`}`}</div>${classementHTML(all.pl.map((p,i)=>({n:p.n,v:p.g,y:f.y,pts:p.plus,titre:p.plus===all.gain?'A trouvé le titre':'',total:pt(p.b),moi:i===me.i})),'')}<div class="foot">${B('next', '', all.pl.some(p => p.b >= all.goal) ? 'Voir le gagnant' : 'Série suivante', 'main')}</div>`];
  }
  if (me.buzz) return ['quiz' + me.buzz.n, head() + `<h2 style="margin:22px 0 12px">${me.buzz.hand ? 'À toi ! Quelle est cette série ?' : 'Quelle est cette série ?'}</h2><div class="clock" style="animation-duration:${me.buzz.sec}s"></div>
<form id="t" class="quiz"><input id="title" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" autofocus aria-label="Titre de la série" placeholder="Écris le titre"><p id="vague" role="status" hidden>Tu y es presque : laquelle exactement ? Écris le titre complet.</p><button class="main">Valider le titre</button></form>${B('pass', '', 'Je ne sais pas', 'plain')}`];
  if (all.buzz) return ['block', head() + `<div class="stopped"><h2>${esc(all.buzz)} cherche le titre</h2><p>Le jeu est bloqué en attendant sa réponse.</p></div>`];
  const off = !all.go ? 'Attends la vidéo' : me.out ? 'Raté pour cette série' : sent === 'buzz' ? '...' : '';
  const bz = `<button type="button" id="buzz" ${off ? 'disabled' : ''} aria-label="${off || 'Buzzer pour donner le titre'}">${off || 'Buzz'}</button>`;
  const vid = all.off && !all.buzz ? `<div class="row">${B('again', '', 'Revoir', 'small')}${all.more ? B('more', '', 'Voir la suite', 'small') : ''}</div>` : '';
  if (me.ans != null) return ['done', head() + bz + `<div class="res">Tu as dit ${me.ans}</div>${friseHTML(all.lo, all.hi, [], [[me.ans, String(me.ans)]], null)}<p id="hint">On attend ${esc(all.pl.filter(p => p.on && !p.ok).map(p => p.n).join(', ')) || 'la réponse'}...</p>${vid}<div class="foot">${B('undo', '', 'Changer ma réponse', 'plain')}</div>`];
  return ['play', head() + bz + `<div class="yr">${B('step', -1, '−', '', 'aria-label="Un an de moins"')}<div class="big year" id="big" aria-live="polite">${g ?? '????'}</div>${B('step', 1, '+', '', 'aria-label="Un an de plus"')}</div>
${friseHTML(all.lo, all.hi, [], [], g ?? 1990)}<p id="hint">Le plus proche de la bonne année gagne.</p>${vid}<div class="foot">${B('ans', '', 'Valider mon année', 'main', g == null || sent ? 'disabled' : '')}</div>`];
};
// manette affichée sous l'écran : le cadre prend la hauteur du contenu
const fit = () => { if (embed) requestAnimationFrame(() => { try { frameElement.style.height = pad.offsetHeight + 'px'; } catch (e) {} }); };
let html = '', drag = 0;
const draw = () => {
  if (drag && all?.phase === 'round' && me && !me.buzz && !all.buzz && me.ans == null) return; // ne pas arracher le curseur pendant qu'on le déplace
  const [k, h] = view();
  // on ne touche pas au champ pendant que le joueur écrit
  if (k === shown && k.startsWith('quiz')) { const v = $('vague'); if (v) v.hidden = !me.buzz.vague; const b = pad.querySelector('#t button'); if (b) b.disabled = !!sent; if (me.buzz.vague && !sent) $('title').focus(); return; }
  if (h === html && k === shown) return; const y = scrollY, a = document.activeElement?.dataset?.a, v = document.activeElement?.dataset?.v; html = h;
  pad.innerHTML = h; if (k === shown) { scrollTo(0, y); if (a) pad.querySelector(`[data-a="${a}"][data-v="${CSS.escape(v)}"]`)?.focus({ preventScroll: true }); } else scrollTo(0, 0); if (k !== shown && k.startsWith('quiz')) $('title').focus(); if(k!==shown){pad.classList.toggle('top-rev',k==='reveal');if(k==='reveal')roule(pad.querySelector('.rev .big'));if(k==='end'&&shown)confettis(['#62dfd0','#d92f78','#e3d32f','#2f45d6','#fff'])} fit(); shown = k;
};
const A = {
  ici() { const d = maison(); if (!d) return connect(); d.room.me = 1; try { localStorage.setItem('series1', JSON.stringify(d)); } catch (e) {} location.replace('./'); },
  quand() { st = 'form'; draw(); if (M.n) { wake(); connect(); draw(); } },
  retry() { location.reload(); },
  start() { say('start'); }, next() { say('next'); }, again() { say('again'); }, more() { say('more'); }, undo() { g = typeof me.ans === 'number' ? me.ans : null; say('undo'); },
  bye() { say('bye'); es?.close(); es = null; all = null; compte(0); st = 'form'; err = ''; draw(); },
  step(v) { g = Math.max(all.lo, Math.min(all.hi, (g ?? 1990) + +v)); draw(); },
  ans() { sent = 'ans'; say('ans', g); draw(); }, pass() { say('pass'); }
};
// le buzz part dès que le doigt touche, sans attendre qu'il se relève
pad.addEventListener('pointerdown', e => { const b = e.target.closest('#buzz'); if (b && !b.disabled && !sent) { navigator.vibrate?.(60); sent = 'buzz'; say('buzz'); setTimeout(() => { if (sent === 'buzz') { sent = ''; draw(); } }, 1500); } if (e.target.id === 'yr') drag = 1; });
for (const t of ['pointerup', 'pointercancel', 'touchend']) addEventListener(t, () => { if (drag) { drag = 0; setTimeout(draw, 0); } });
pad.addEventListener('keydown', e => { if (e.target.id === 'buzz' && !e.target.disabled && !e.repeat && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sent = 'buzz'; say('buzz'); } });
pad.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](b.dataset.v); });
pad.addEventListener('input', e => { if (e.target.id === 'yr') { g = +e.target.value; $('big').textContent = g; pad.querySelector('[data-a=ans]').disabled = false; html = ''; } });
pad.addEventListener('change', e => { if (e.target.id === 'yr') { drag = 0; draw(); } });
pad.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.remove(); }, true);
pad.addEventListener('submit', e => {
  e.preventDefault(); if (e.target.id === 't') { const v = $('title').value.trim(); if (v && !sent) { sent = 'title'; say('title', v); draw(); } return; }
  M.code = $('code').value.trim().toUpperCase(); M.n = $('n').value.trim();
  if (!/^[A-Z]{4}$/.test(M.code)) { err = 'Le code a 4 lettres. Il est affiché sur l\'écran.'; return draw(); }
  if (!M.n) { err = 'Écris ton prénom pour rejoindre.'; return draw(); }
  err = ''; wake(); connect(); draw();
});
// au retour sur la page (téléphone déverrouillé), on se reconnecte tout de suite
document.addEventListener('visibilitychange', () => { if (!document.hidden && st !== 'form' && st !== 'ici') { wake(); connect(); } });
if (asked && maison()) st = 'ici'; else if (known && M.n) connect();
draw();
}
